import { useRef, useState, useEffect } from 'react'
import { Library, legacyDesign, type Entry, type RecordData } from './library'
import { Vector3 } from 'three'
import { daylight, sameLighting, type Lighting } from './appearance'
import { serialize } from './projectFile'
import cottage from '../examples/hill-lane.sculta?raw'
import radio from '../examples/radio.sculta?raw'
import { design, type Design, type Change, type Shape, newShape, sourceFor, num } from './scene'
import { Viewport, type Tool, type Model, decode } from './viewport'
import { evaluate } from './engine/client'
import type { Format } from './engine/compile'

export const scenes = [
  design(cottage, '山麓小屋'),
  design(radio, '复古收音机'),
  design('units("m")\nblock = box(2,2,2) | move(0,0,1) | color(0.52,0.56,0.96)\n', '未命名项目'),
]
export function message(e: unknown) {
  return e instanceof Error ? e.message : String(e)
}
export function download(name: string, blob: Blob) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name.replace(/[<>:"/\\|?*]/g, '_')
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
type State = { doc: Design; id: string }
type Action = 'restore' | 'undo' | 'redo' | 'record' | 'init' | 'open'
type SaveOptions = { open?: Entry | null; before?: string }
export function useStudio() {
  const canvas = useRef<HTMLDivElement>(null),
    view = useRef<Viewport | null>(null)
  const [library] = useState(() => new Library())
  const [project, setProject] = useState('')
  const pending = useRef(Promise.resolve(true))
  const [doc, setDoc] = useState(scenes[0]),
    [model, setModel] = useState<Model>()
  const [selected, pick] = useState(''),
    [tool, setTool] = useState<Tool>('select'),
    [grid, setGrid] = useState(true)
  const [draft, setDraft] = useState<State>()
  const [busy, setBusy] = useState('加载 Sculta…'),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [saved, setSaved] = useState<boolean | null>(null)
  const history = useRef({ past: [] as State[], future: [] as State[] }).current
  const lock = useRef(false)
  const parts = model?.parts || []
  const part = parts.find((p) => p.id === selected)
  const preview = draft?.id === selected ? draft.doc : doc
  const value = part ? preview.edits[selected] || part : undefined
  const source = () => sourceFor(doc, parts)
  const radius = () => (model ? model.bounds.getSize(new Vector3()).length() / 2 : 5)
  function save(next: Design, count: number, options: SaveOptions) {
    setSaved(null)
    const task = library
      .save(next, count, options)
      .then(({ entry, conflict }) => {
        if (conflict) setNotice('另一窗口已更新此项目。当前改动已自动另存为独立项目。')
        if (pending.current === task) {
          setSaved(true)
          setProject(entry.id)
        }
        return true
      })
      .catch(() => {
        if (pending.current === task) {
          if (options.open !== undefined) setProject('')
          setSaved(false)
        }
        return false
      })
    pending.current = task
    return task
  }
  async function captureCover() {
    if (!(await pending.current)) return
    try {
      const image = view.current?.cover()
      if (image) await library.cover(image)
    } catch {
      /* A thumbnail is optional. Saving the script takes priority. */
    }
  }
  function update(
    next: Design,
    id = selected,
    action: Action = 'record',
    count = parts.length,
    options: SaveOptions = {},
    persisted = false,
  ) {
    const before = { doc, id: selected }
    if (action === 'open') {
      history.past = []
      history.future = []
      setTool('select')
    }
    if (action === 'record' || action === 'restore') {
      history.past.push(before)
      if (history.past.length > 50) history.past.shift()
      history.future = []
    } else if (action === 'undo') {
      history.past.pop()
      history.future.push(before)
    } else if (action === 'redo') {
      history.future.pop()
      history.past.push(before)
    }
    setDraft(undefined)
    pick(id)
    setDoc(next)
    if (!persisted) void save(next, count, options)
  }
  function commit(next: Design, id = selected) {
    if (lock.current) return
    update(next, id)
  }
  function edit(next: Change, temporary = false, id = selected) {
    if (lock.current || !id) return
    const change = {
      position: next.position,
      scale: next.scale,
      rotation: next.rotation,
      color: next.color,
      rough: next.rough,
      metal: next.metal,
    }
    const updated = { ...doc, edits: { ...doc.edits, [id]: change } }
    if (temporary) setDraft({ doc: updated, id })
    else {
      setDraft(undefined)
      const base = doc.edits[id] || parts.find((p) => p.id === id)
      if (
        base &&
        Object.keys(change).every(
          (k) => String(base[k as keyof Change]) === String(change[k as keyof Change]),
        )
      )
        return
      commit(updated, id)
    }
  }
  function relight(lighting: Lighting, temporary = false) {
    if (lock.current) return
    const updated = { ...doc, lighting }
    if (temporary) setDraft({ doc: updated, id: selected })
    else {
      setDraft(undefined)
      if (!sameLighting(doc.lighting ?? daylight, lighting)) commit(updated)
    }
  }
  const mover = useRef(edit)
  mover.current = edit
  async function apply(
    next: Design,
    id = selected,
    reset = false,
    action: Action = 'record',
    options: SaveOptions = {},
  ) {
    if (lock.current) return false
    setError('')
    setDraft(undefined)
    if (next.source === doc.source && model && !reset && !options.before) {
      update(next, id, action, parts.length, options)
      return true
    }
    lock.current = true
    setBusy('正在构建模型…')
    try {
      if (action === 'open' || options.before) {
        const safe = await pending.current
        if (!safe && action === 'restore') throw Error('当前改动未能保存，请先导出项目，暂不恢复。')
        if (
          !safe &&
          action === 'open' &&
          !window.confirm('当前场景未能写入浏览器，切换可能丢失改动。请先导出项目。仍要切换吗？')
        )
          return false
        if (safe) await captureCover()
      }
      const fresh = await decode(await evaluate(next.source))
      if (!view.current) return false
      const ready = { ...next, hidden: next.hidden.filter((p) => fresh.items.has(p)) }
      // Restoring replaces the current version. Commit its backup and the new
      // document in one transaction before touching the live view or undo stack.
      const restore = action === 'restore'
      if (restore && !(await save(ready, fresh.parts.length, options))) {
        // The transaction failed atomically. The original is still persisted.
        pending.current = Promise.resolve(true)
        setSaved(true)
        throw Error('恢复前自动备份失败，已保留当前场景。请先导出项目。')
      }
      view.current.setModel(fresh, reset || model?.unit !== fresh.unit)
      setModel(fresh)
      const target =
        [id, 'tiles', 'cabinet', 'Settee_Fabric_02'].find((p) => p && fresh.items.has(p)) ||
        fresh.parts[0].id
      update(ready, target, action, fresh.parts.length, options, restore)
      return true
    } catch (e) {
      setError(message(e))
      return false
    } finally {
      lock.current = false
      setBusy('')
    }
  }
  async function switchProject(next: Design, opening?: Entry) {
    return apply(next, '', true, 'open', { open: opening ?? null })
  }
  async function restoreVersion(record: RecordData) {
    if (record.entry.parent !== library.current?.id) throw Error('请重新打开当前项目的版本记录。')
    const restored = { ...record.doc, title: doc.title }
    return apply(restored, selected, true, 'restore', { before: '恢复版本前' })
  }
  async function checkpoint(name: string) {
    if (!(await pending.current)) throw Error('本机写入失败，请下载源码以保留当前进度。')
    await captureCover()
    return library.checkpoint(name)
  }
  useEffect(() => {
    let cancelled = false
    async function boot() {
      let startup: RecordData | undefined
      try {
        startup = await library.start()
      } catch {
        setSaved(false)
      }
      if (cancelled) return
      let original: Design | undefined
      if (!startup) {
        try {
          original = legacyDesign(localStorage)
        } catch {}
      }
      const scene = startup?.doc || original || scenes[0]
      if (!(await apply(scene, '', true, 'init', { open: startup?.entry ?? null }))) {
        // Keep the failed document in storage. Let the user export or repair it.
        setDoc(scene)
        setSaved(false)
        pending.current = Promise.resolve(false)
      }
    }
    try {
      view.current = new Viewport(canvas.current!, {
        pick,
        move: (id, v, final) => mover.current(v, !final, id),
      })
      void boot()
    } catch (e) {
      setError('无法创建 WebGL 视口，请开启浏览器硬件加速。' + message(e))
      setBusy('')
    }
    return () => {
      cancelled = true
      library.close()
      view.current?.dispose()
      view.current = null
    }
  }, [])
  useEffect(
    () => view.current?.sync(preview, selected, tool, grid),
    [preview, selected, tool, grid, model],
  )
  useEffect(() => {
    if (saved !== true && model) {
      const warn = (event: BeforeUnloadEvent) => {
        event.preventDefault()
        event.returnValue = true
      }
      window.addEventListener('beforeunload', warn)
      return () => window.removeEventListener('beforeunload', warn)
    }
  }, [saved, model])
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(''), 3600)
      return () => clearTimeout(timer)
    }
  }, [notice])
  function travel(action: 'undo' | 'redo') {
    const item = (action === 'undo' ? history.past : history.future).at(-1)
    if (item)
      void apply(
        item.doc,
        item.id,
        item.doc.title !== doc.title && item.doc.source !== doc.source,
        action,
      )
  }
  function hide(ids: string[]) {
    const hidden = new Set(doc.hidden)
    if (ids.every((id) => hidden.has(id))) ids.forEach((id) => hidden.delete(id))
    else ids.forEach((id) => hidden.add(id))
    commit({ ...doc, hidden: [...hidden] })
  }
  function rewrite(code: string, id = selected, before = '应用脚本前') {
    return apply({ ...doc, source: code, edits: {} }, id, false, 'record', { before })
  }
  async function add(s: Shape) {
    const { id, line } = newShape(s, parts, radius(), doc.source)
    if (await apply({ ...doc, source: doc.source.trimEnd() + '\n' + line + '\n' }, id))
      setTool('translate')
  }
  function remove() {
    if (!part) return
    if (parts.length === 1) {
      setNotice('请至少保留一个部件')
      return
    }
    void apply({ ...doc, source: doc.source.trimEnd() + '\ndel("' + part.id + '")\n' }, '')
  }
  async function copy() {
    if (!part) return
    let n = 1
    while (doc.source.includes(part.id + '_copy' + n)) n++
    const id = part.id + '_copy' + n
    const offset = num(Math.max(part.size[0] * 0.6, radius() * 0.12))
    if (await rewrite(source() + id + ' = ' + part.id + ' | move(' + offset + ',0,0)\n', id, ''))
      setTool('translate')
  }
  async function output(format: Format | 'sculta' | 'png' | 'transparent' | 'project') {
    if (format === 'sculta') {
      download(doc.title + '.sculta', new Blob([source()], { type: 'text/plain;charset=utf-8' }))
      return
    }
    if (lock.current) return
    setBusy('正在导出 ' + format.toUpperCase() + '…')
    lock.current = true
    setError('')
    try {
      if (format === 'project') {
        download(doc.title + '.studio.json', new Blob([serialize(doc)], { type: 'application/json' }))
        return
      }
      if (format === 'png' || format === 'transparent') {
        if (!view.current) throw Error('视口未就绪')
        download(
          doc.title + (format === 'transparent' ? '-透明' : '') + '.png',
          await view.current.png(format === 'transparent'),
        )
        return
      }
      const { bytes } = await evaluate(sourceFor(doc, parts, true), format)
      download(doc.title + '.' + format, new Blob([bytes], { type: 'application/octet-stream' }))
    } catch (e) {
      setError(message(e))
    } finally {
      setBusy('')
      lock.current = false
    }
  }
  return {
    doc,
    project,
    library,
    checkpoint,
    switchProject,
    restoreVersion,
    captureCover,
    model,
    canvas,
    view,
    parts,
    part,
    value,
    preview,
    selected,
    pick,
    tool,
    setTool,
    grid,
    setGrid,
    busy,
    saved,
    error,
    setError,
    notice,
    setNotice,
    history,
    travel,
    commit,
    edit,
    relight,
    apply,
    hide,
    rewrite,
    add,
    remove,
    copy,
    output,
    source,
  }
}
export type Studio = ReturnType<typeof useStudio>
