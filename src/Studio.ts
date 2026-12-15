import { useRef, useState, useEffect } from 'react'
import { Vector3 } from 'three'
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
const key = 'sculta-studio:1'
function restore() {
  try {
    const doc = JSON.parse(localStorage.getItem(key) || 'null')
    if (
      doc &&
      typeof doc.title === 'string' &&
      typeof doc.source === 'string' &&
      doc.edits &&
      Array.isArray(doc.hidden)
    )
      return doc as Design
  } catch {}
  return scenes[0]
}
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
type Action = 'undo' | 'redo' | 'record' | 'init'
export function useStudio() {
  const canvas = useRef<HTMLDivElement>(null),
    view = useRef<Viewport | null>(null)
  const [doc, setDoc] = useState(restore),
    [model, setModel] = useState<Model>()
  const [selected, pick] = useState(''),
    [tool, setTool] = useState<Tool>('select'),
    [grid, setGrid] = useState(true)
  const [draft, setDraft] = useState<State>()
  const [busy, setBusy] = useState('加载 Sculta…'),
    [error, setError] = useState(''),
    [notice, setNotice] = useState(''),
    [saved, setSaved] = useState(true)
  const history = useRef({ past: [] as State[], future: [] as State[] }).current
  const lock = useRef(false)
  const parts = model?.parts || []
  const part = parts.find((p) => p.id === selected)
  const preview = draft?.id === selected ? draft.doc : doc
  const value = part ? preview.edits[selected] || part : undefined
  const source = () => sourceFor(doc, parts)
  const radius = () => (model ? model.bounds.getSize(new Vector3()).length() / 2 : 5)
  function save(next: Design) {
    setDoc(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }
  function update(next: Design, id = selected, action: Action = 'record') {
    const before = { doc, id: selected }
    if (action === 'record') {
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
    save(next)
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
  const mover = useRef(edit)
  mover.current = edit
  async function apply(next: Design, id = selected, reset = false, action: Action = 'record') {
    if (lock.current) return false
    setError('')
    setDraft(undefined)
    if (next.source === doc.source && model && !reset) {
      update(next, id, action)
      return true
    }
    lock.current = true
    setBusy('正在构建模型…')
    try {
      const fresh = await decode(await evaluate(next.source))
      if (!view.current) return false
      view.current.setModel(fresh, reset || model?.unit !== fresh.unit)
      setModel(fresh)
      const target =
        [id, 'tiles', 'cabinet', 'Settee_Fabric_02'].find((p) => p && fresh.items.has(p)) ||
        fresh.parts[0].id
      update({ ...next, hidden: next.hidden.filter((p) => fresh.items.has(p)) }, target, action)
      return true
    } catch (e) {
      setError(message(e))
      return false
    } finally {
      lock.current = false
      setBusy('')
    }
  }
  useEffect(() => {
    try {
      view.current = new Viewport(canvas.current!, {
        pick,
        move: (id, v, final) => mover.current(v, !final, id),
      })
      void apply(doc, '', true, 'init')
    } catch (e) {
      setError('无法创建 WebGL 视口，请开启浏览器硬件加速。' + message(e))
      setBusy('')
    }
    return () => {
      view.current?.dispose()
      view.current = null
    }
  }, [])
  useEffect(
    () => view.current?.sync(preview, selected, tool, grid),
    [preview, selected, tool, grid, model],
  )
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
  function rewrite(code: string, id = selected) {
    return apply({ ...doc, source: code, edits: {} }, id)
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
    if (await rewrite(source() + id + ' = ' + part.id + ' | move(' + offset + ',0,0)\n', id))
      setTool('translate')
  }
  async function output(format: Format | 'sculta') {
    if (format === 'sculta') {
      download(doc.title + '.sculta', new Blob([source()], { type: 'text/plain;charset=utf-8' }))
      return
    }
    if (lock.current) return
    setBusy('正在导出 ' + format.toUpperCase() + '…')
    lock.current = true
    setError('')
    try {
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
