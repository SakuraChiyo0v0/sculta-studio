import 'fake-indexeddb/auto'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { design } from '../src/scene'
import { Library, legacyDesign, legacyKey, maxAutomatic } from '../src/library'

const model = (n = 1) => design('block = box(' + n + ',1,1)', '试验 ' + n)
test('legacy autosave can be read without modifying the old key', () => {
  const original = { ...model(), hidden: ['block'] }
  assert.deepEqual(
    legacyDesign({
      getItem(k) {
        assert.equal(k, legacyKey)
        return JSON.stringify(original)
      },
    }),
    original,
  )
  assert.equal(
    legacyDesign({
      getItem() {
        throw new Error('disabled')
      },
    }),
    undefined,
  )
  assert.equal(legacyDesign({ getItem: () => '{bad' }), undefined)
})
test('opening the library in a second tab does not fork until both edit', async () => {
  const name = crypto.randomUUID()
  const left = new Library(name),
    right = new Library(name)
  assert.equal(await left.start(), undefined)
  const initial = (await left.save(model(), 1)).entry
  const same = await right.start()
  assert.equal(same?.entry.id, initial.id)
  await right.save(same!.doc, 1, { open: same!.entry })
  assert.equal((await left.save(model(2), 1)).conflict, false)
  const fork = await right.save(model(3), 1)
  assert.equal(fork.conflict, true)
  assert.notEqual(fork.entry.id, initial.id)
  assert.equal((await left.list()).length, 2)
  assert.deepEqual((await right.read(initial.id)).doc, model(2))
  assert.deepEqual((await left.read(fork.entry.id)).doc, model(3))
  await assert.rejects(right.remove(initial), /已变化/)
  left.close()
  right.close()
})
test('a project switch isolates revisions. History trimming keeps named checkpoints', async () => {
  const db = new Library(crypto.randomUUID())
  await db.start()
  const initial = (await db.save(model(), 1)).entry
  await db.cover('test-image')
  const original = await db.checkpoint('固定版本')
  assert.equal(original.cover, 'test-image')
  await Promise.all(
    Array.from({ length: maxAutomatic + 4 }, (_, i) => db.save(model(i + 2), 1, { before: '自动备份' })),
  )
  const rows = await db.list(initial.id)
  assert.equal(rows.filter((r) => r.kind === 'automatic').length, maxAutomatic)
  assert.equal(rows.filter((r) => r.kind === 'manual').length, 1)
  assert.deepEqual((await db.read(original.id)).doc, model())
  assert.deepEqual((await db.read(initial.id)).doc, model(maxAutomatic + 5))
  await db.save(model(80), 1, { open: null })
  assert.equal((await db.list()).length, 2)
  assert.deepEqual(await db.list(db.current!.id), [])
  await assert.rejects(db.remove(db.current!), /切换/)
  await db.remove((await db.read(initial.id)).entry)
  assert.equal((await db.list()).length, 1)
  assert.equal((await db.list(initial.id)).length, 0)
  await assert.rejects(db.read(original.id))
  db.close()
})
test('explicit project deletion elsewhere never causes subsequent edits to overwrite another project', async () => {
  const name = crypto.randomUUID(),
    a = new Library(name),
    b = new Library(name)
  await a.start()
  const first = (await a.save(model(), 1)).entry
  await b.start()
  const next = await b.save(model(2), 1, { open: null })
  await b.remove(first)
  const third = await a.save(model(3), 1)
  assert.equal(third.conflict, true)
  assert.notEqual(third.entry.id, first.id)
  assert.deepEqual((await b.read(next.entry.id)).doc, model(2))
  assert.deepEqual((await b.read(third.entry.id)).doc, model(3))
  a.close()
  b.close()
})
