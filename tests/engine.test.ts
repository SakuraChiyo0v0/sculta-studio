import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, MathUtils } from 'three'
import { loadSculta } from 'sculta-3d'
import { compile } from '../src/engine/compile'
import { decode } from '../src/viewport'
import { design, newShape, shapes, sourceFor, type Change, type Vec } from '../src/scene'
import { patch } from '../server/codex'
const wasm = await loadSculta()
const build = (source: string) => decode(compile(wasm, source))
const example = (name: string) => readFileSync('examples/' + name + '.sculta', 'utf8')
const source = 'units("mm")\na = box(2,4,5,at=(2,3,4)) | color(0.5,0.2,0.3) | group("Outer/Inner")'
test('all examples pass strict mode, retain names, units and group paths', async () => {
  for (const [name, count, unit, id, group] of [
    ['hill-lane', 76, 'm', 'tiles', 'Roof'],
    ['radio', 20, 'mm', 'cabinet', 'Radio/Case'],
    ['interior', 917, 'm', 'Settee_Fabric_01', 'Lounge/Settee'],
  ] as const) {
    const model = await build(example(name))
    assert.equal(model.parts.length, count)
    assert.equal(model.unit, unit)
    assert.equal(model.items.get(id)?.part.group, group)
  }
})
test('Three.js and Sculta agree on Z up, pivot, axis order, scale and PBR after recompiling', async () => {
  const original = await build(source)
  const part = original.parts[0]
  assert.deepEqual(part.position, [2, 3, 4])
  const value: Change = {
    position: [2, 6, 9],
    scale: [2, 1.5, 0.3],
    rotation: [90, 21, 10],
    metal: 0.25,
    rough: 0.72,
    color: '#8a1134',
  }
  const doc = design(source, 'test')
  doc.edits.a = value
  const result = await build(sourceFor(doc, original.parts))
  const live = original.items.get('a')!.parent
  live.position.fromArray(value.position)
  live.scale.fromArray(value.scale)
  live.rotation.set(...(value.rotation.map(MathUtils.degToRad) as Vec), 'ZYX')
  const box = new Box3().setFromObject(live, true)
  for (const key of ['min', 'max'] as const) assert.ok(box[key].distanceTo(result.bounds[key]) < 1e-5)
  const a = result.parts[0]
  assert.equal(a.group, 'Outer/Inner')
  assert.equal(a.color, value.color)
  assert.ok(Math.abs(a.rough - value.rough) < 1e-6)
  assert.equal(a.metal, 0.25)
})
test('hidden parts survive source export, stay out of geometry, new primitives compile', async () => {
  let code = source
  for (const shape of shapes) code += '\n' + newShape(shape, [], 6, code).line
  const model = await build(code),
    doc = design(code, 'test')
  assert.equal(model.parts.length, 7)
  doc.hidden = ['a', 'box_1']
  assert.equal((await build(sourceFor(doc, model.parts))).parts.length, 7)
  const visible = await build(sourceFor(doc, model.parts, true))
  assert.equal(visible.parts.length, 5)
  assert.ok(!visible.items.has('a') && !visible.items.has('box_1'))
})
test('invalid or empty scenes fail without affecting a subsequent compile', async () => {
  assert.throws(() => compile(wasm, 'bad = ???'), /line 1/)
  assert.throws(() => compile(wasm, '# empty'))
  await assert.rejects(build('constructor = box(2,2,2)'), /保留名称/)
  assert.equal((await build(source)).parts.length, 1)
})
test('the five model writers produce non-empty scene files with the expected headers', () => {
  const code = example('hill-lane')
  for (const [format, header] of [
    ['glb', 'glTF'],
    ['obj', '#'],
    ['stl', 'scul'],
    ['step', 'ISO-10303'],
    ['3mf', 'PK'],
  ] as const) {
    const { bytes } = compile(wasm, code, format)
    assert.ok(bytes.length > 10000)
    assert.equal(new TextDecoder().decode(bytes.slice(0, header.length)), header)
  }
})
test('CLI patches require exact unique matches and append only for empty find', () => {
  const answer = {
    summary: 'ok',
    edits: [
      { find: 'a =', replace: 'b =' },
      { find: '', replace: 'c = b | move(1,2,3)' },
    ],
  }
  assert.deepEqual(patch('a = x\n', answer), { source: 'b = x\nc = b | move(1,2,3)\n', summary: 'ok' })
  for (const bad of ['a = x\na = y', 'b = x']) assert.throws(() => patch(bad, answer))
  assert.throws(() => patch(source, { edits: [] }))
  assert.throws(() => patch(source, { summary: 'ok', edits: [{ find: '', replace: 1 }] }))
})
