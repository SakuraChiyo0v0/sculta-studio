import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Design } from './scene'
import { readDesign } from './projectFile'

export type Entry = {
  id: string
  parent: string
  revision: string
  name: string
  time: number
  count: number
  kind: 'project' | 'manual' | 'automatic'
  cover?: string
}
export type RecordData = { entry: Entry; doc: Design }
interface Shelf extends DBSchema {
  meta: { key: string; value: string }
  entries: { key: string; value: Entry; indexes: { byParent: string } }
  documents: { key: string; value: Design }
}
export const dbName = 'sculta-studio:projects'
export const legacyKey = 'sculta-studio:1'
export const maxAutomatic = 20
const uid = () => crypto.randomUUID()
const newest = (a: Entry, b: Entry) => b.time - a.time
const listKeys = ['entries', 'documents', 'meta'] as const

// Store metadata separately so the library can list hundreds of projects
// without loading the complete scene scripts. The parent of a project is ''.
function connect(name: string) {
  return openDB<Shelf>(name, 1, {
    upgrade(db) {
      db.createObjectStore('meta')
      db.createObjectStore('documents')
      db.createObjectStore('entries', { keyPath: 'id' }).createIndex('byParent', 'parent')
    },
  })
}

export function legacyDesign(storage: Pick<Storage, 'getItem'>): Design | undefined {
  try {
    const doc = JSON.parse(storage.getItem(legacyKey) || 'null')
    if (doc) return readDesign(doc)
  } catch {
    /* Preserve inaccessible or unrecognized v1 storage verbatim. */
  }
}
type Options = {
  // null creates a new project. An Entry switches to a stored project.
  open?: Entry | null
  before?: string
  cover?: string
}
type Tx = ReturnType<Library['transaction']>
async function snapshot(tx: Tx, record: RecordData, name: string, kind: 'manual' | 'automatic') {
  const entry: Entry = {
    ...record.entry,
    id: uid(),
    parent: record.entry.id,
    name,
    kind,
    time: Date.now(),
  }
  await Promise.all([
    tx.objectStore('documents').put(record.doc, entry.id),
    tx.objectStore('entries').put(entry),
  ])
  return entry
}
async function erase(tx: Tx, id: string) {
  await Promise.all([tx.objectStore('entries').delete(id), tx.objectStore('documents').delete(id)])
}

export class Library {
  private db?: IDBPDatabase<Shelf>
  private active?: RecordData
  private pending: Promise<unknown> = Promise.resolve()
  constructor(private name = dbName) {}
  get current() {
    return this.active?.entry
  }
  transaction() {
    if (!this.db) throw Error('此浏览器无法保存项目，请导出源码。')
    const tx = this.db.transaction(listKeys, 'readwrite')
    void tx.done.catch(() => {})
    return tx
  }
  private queue<T>(op: () => Promise<T>) {
    // Serialize requests from this tab. Cross-tab conflict detection happens
    // inside the same IndexedDB transaction as the document write.
    const task = this.pending.then(op)
    this.pending = task.catch(() => {})
    return task
  }
  async start() {
    this.db = await connect(this.name)
    const id = await this.db.get('meta', 'active')
    if (!id) return
    return this.read(id)
  }
  async read(id: string): Promise<RecordData> {
    await this.pending
    if (!this.db) throw Error('没有可用的本地项目库')
    const tx = this.db.transaction(['entries', 'documents'])
    const [entry, doc] = await Promise.all([
      tx.objectStore('entries').get(id),
      tx.objectStore('documents').get(id),
    ])
    if (!entry || !doc) throw Error('项目或版本已不存在，请刷新列表。')
    return { entry, doc: readDesign(doc) }
  }
  async list(parent = '') {
    await this.pending
    if (!this.db) throw Error('浏览器存储不可用，请用 Ctrl + S 下载源码。')
    return (await this.db.getAllFromIndex('entries', 'byParent', parent)).sort(newest)
  }
  save(doc: Design, count: number, options: Options = {}) {
    return this.queue(async () => {
      const { open, before, cover } = options
      // A failed switch must never let the next edit overwrite the old project.
      if (open !== undefined) this.active = undefined
      const tx = this.transaction()
      const entries = tx.objectStore('entries')
      const prior = open === undefined ? this.active?.entry : open
      const current = prior ? await entries.get(prior.id) : undefined
      const conflict =
        !!prior && (!current || current.revision !== prior.revision || current.kind !== 'project')
      const previous = conflict ? undefined : current
      const entry: Entry = {
        id: previous?.id || uid(),
        name: doc.title,
        time: Date.now(),
        count,
        parent: '',
        kind: 'project',
        revision: uid(),
        cover: open === undefined ? (cover ?? previous?.cover) : previous?.cover,
      }
      if (before && this.active && open === undefined) {
        const old = { ...this.active, entry: { ...this.active.entry, id: entry.id } }
        const auto = (await entries.index('byParent').getAll(entry.id))
          .filter((e) => e.kind === 'automatic')
          .sort(newest)
        await snapshot(tx, old, before, 'automatic')
        for (const stale of auto.slice(maxAutomatic - 1)) await erase(tx, stale.id)
      }
      // Reopening an unchanged project must not invalidate the other tab.
      if (open && previous) entry.revision = previous.revision
      await Promise.all([
        entries.put(entry),
        tx.objectStore('documents').put(doc, entry.id),
        tx.objectStore('meta').put(entry.id, 'active'),
        tx.done,
      ])
      this.active = { entry, doc }
      return { entry, conflict }
    })
  }
  cover(image: string) {
    return this.queue(async () => {
      const record = this.active
      if (!record || !image || record.entry.cover === image) return
      const tx = this.transaction()
      const entries = tx.objectStore('entries')
      const current = await entries.get(record.entry.id)
      if (current?.revision === record.entry.revision) {
        const entry = { ...current, cover: image }
        await entries.put(entry)
        await tx.done
        this.active = { entry, doc: record.doc }
      } else await tx.done
    })
  }
  checkpoint(name: string) {
    return this.queue(async () => {
      if (!this.active) throw Error('请先打开项目')
      if (!name.trim()) throw Error('请输入版本名称')
      const tx = this.transaction()
      const parent = await tx.objectStore('entries').get(this.active.entry.id)
      if (!parent || parent.revision !== this.active.entry.revision)
        throw Error('另一窗口已修改项目，请先另存副本。')
      const entry = await snapshot(tx, this.active, name.trim().slice(0, 64), 'manual')
      await tx.done
      return entry
    })
  }
  remove(target: Entry) {
    return this.queue(async () => {
      if (this.current?.id === target.id) throw Error('请先切换至其他项目。')
      const tx = this.transaction()
      const entries = tx.objectStore('entries')
      const entry = await entries.get(target.id)
      if (!entry || entry.revision !== target.revision) throw Error('项目已变化，请刷新列表后重试。')
      if (entry.kind === 'project') {
        const children = await entries.index('byParent').getAllKeys(entry.id)
        for (const id of children) await erase(tx, id)
        const meta = tx.objectStore('meta')
        if ((await meta.get('active')) === entry.id) {
          if (this.current) await meta.put(this.current.id, 'active')
          else await meta.delete('active')
        }
      }
      await erase(tx, entry.id)
      await tx.done
    })
  }
  close() {
    this.db?.close()
  }
}
