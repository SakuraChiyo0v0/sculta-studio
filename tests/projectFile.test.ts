import { presetLighting } from '../src/appearance'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { design, type Change } from '../src/scene'
import { serialize, deserialize, importFile } from '../src/projectFile'
import { legacyDesign } from '../src/library'
const change: Change = {
  position: [2, -3, 4],
  rotation: [10, 90, -12],
  scale: [1, 2, 1],
  color: '#fa7245',
  rough: 0.2,
  metal: 0.84,
}
const doc = { ...design('block = box(1,1,1)\n', '书桌'), edits: { block: change }, hidden: ['block'] }
test('portable Studio projects retain editable values and omit unrelated properties', async () => {
  const data = serialize({
    ...doc,
    ...{ history: ['private'] },
    edits: { block: { ...change, ...{ session: 'private' } } },
  })
  assert.ok(!data.includes('private'))
  assert.deepEqual(deserialize(data), doc)
  assert.deepEqual(await importFile(new File([data], '书桌.studio.json')), doc)
  assert.deepEqual(await importFile(new File([doc.source], '书桌.sculta')), design(doc.source, '书桌'))
})
test('unrecognized formats, unsafe keys and invalid saved values are rejected before use', () => {
  for (const bad of [
    'not json',
    '{}',
    serialize(doc).replace('"version":1', '"version":9'),
    serialize(doc).replace('"block":', '"__proto__":'),
  ])
    assert.throws(() => deserialize(bad))
  for (const entry of [
    null,
    { ...change, rotation: [2, 4] },
    { ...change, position: ['1', 2, 3] },
    { ...change, scale: [-1, 1, 1] },
    { ...change, color: 'x' },
    { ...change, metal: 1.1 },
    { ...change, rough: null },
  ]) {
    const raw = { ...doc, edits: { block: entry } }
    assert.throws(() => deserialize(JSON.stringify({ ...JSON.parse(serialize(doc)), design: raw })))
    assert.equal(legacyDesign({ getItem: () => JSON.stringify(raw) }), undefined)
  }
})
test('legacy projects get default lighting, project lighting is validated and round-trips', () => {
  assert.equal(deserialize(serialize(doc)).lighting, undefined)
  for (const key of ['daylight', 'studio', 'sunset', 'dusk'] as const) {
    const next = {
      ...doc,
      lighting: { ...presetLighting(key), background: '#c1f2ef', angle: -100, shadows: false },
    }
    assert.deepEqual(deserialize(serialize(next)), next)
    for (const patch of [
      { preset: 'constructor' },
      { angle: -181 },
      { exposure: Infinity },
      { background: 'url(https://example.org)' },
    ]) {
      const invalid = { ...next, lighting: { ...next.lighting, ...patch } }
      assert.throws(
        () => deserialize(JSON.stringify({ ...JSON.parse(serialize(doc)), design: invalid })),
        /光照/,
      )
    }
  }
})
