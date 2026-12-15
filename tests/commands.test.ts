import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCommand } from '../src/commands'
import type { Part } from '../src/scene'
const base: Part = {
  id: 'needle',
  group: 'tuner',
  position: [68, -50, 110],
  rotation: [0, 0, 0],
  scale: [1, 1, 1],
  color: '#FF0000',
  rough: 0.5,
  metal: 0,
  vertices: 8,
  triangles: 12,
  size: [1, 1, 1],
}
const cmd = (q: string) => parseCommand(q, [base], base.id, {}, 'mm')
test('local commands convert units and never mutate the base mesh', () => {
  for (const text of ['向右移动 1.2 厘米', '右移 12mm', 'X 12', '沿 X 轴平移 0.012 米']) {
    const result = cmd(text)
    assert.ok(result?.kind === 'change')
    assert.equal(result.value.position[0], 80)
  }
  assert.equal(base.position[0], 68)
  const color = cmd('把指针改成樱花粉')
  assert.ok(color?.kind === 'change')
  assert.equal(color.value.color, '#f59eb9')
  const turn = cmd('绕 Z 轴旋转 30 度')
  assert.ok(turn?.kind === 'change')
  assert.deepEqual(turn.value.rotation, [0, 0, 30])
  const scale = cmd('缩放 120%')
  assert.ok(scale?.kind === 'change')
  assert.deepEqual(scale.value.scale, [1.2, 1.2, 1.2])
})
test('a local command only changes the named or selected part', () => {
  for (const q of [
    '向上移动 0.3 英里',
    '把不存在的部件换成绿色',
    '不要改成蓝色',
    '先移 1mm 再删除',
    '缩放 0%',
    '缩放 10000000000%',
    'constructor',
    '颜色 #foobar',
    '向上移动 -999999999 米',
  ])
    assert.equal(cmd(q), null, q)
  assert.equal(parseCommand('改成红色', [base], '', {}, 'mm'), null)
})
