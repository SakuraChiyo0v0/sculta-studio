import { label, num, shapes, names, type Shape, type Vec, type Part, type Change } from './scene'
import { units, type Unit } from './engine/compile'

export const palette = {
  红: '#db4d43',
  蓝: '#577adf',
  黄: '#f0bf53',
  绿: '#69ae7b',
  黑: '#242632',
  白: '#fcfbf6',
  紫: '#8a72dc',
  橙: '#f38a45',
  灰: '#929bad',
  粉: '#f59eb9',
  樱花粉: '#f59eb9',
  薄荷绿: '#7acdab',
  陶土红: '#d25c3a',
  奶油白: '#f6e5c1',
  芥末黄: '#d6ac38',
  深绿: '#255a49',
  天蓝: '#78bfe9',
  金: '#d1a250',
  red: '#db4d43',
  blue: '#577adf',
  green: '#69ae7b',
  pink: '#f59eb9',
  gold: '#d1a250',
  white: '#fcfbf6',
  black: '#242632',
}
type Action =
  | { kind: 'add'; shape: Shape }
  | { kind: 'undo' | 'redo' | 'home' | 'focus' | 'tree' }
  | { kind: 'change'; id: string; value: Change }
  | { kind: 'roof'; pink: boolean; tree: boolean }
const unitAliases: Record<string, Unit> = {
  米: 'm',
  毫米: 'mm',
  厘米: 'cm',
  英寸: 'in',
  英尺: 'ft',
  微米: 'um',
}
export function colorValue(input: string) {
  const name = input.toLowerCase().replace(/色$/, '')
  if (/^#[\da-f]{6}$/.test(name)) return name
  return Object.hasOwn(palette, name) ? palette[name as keyof typeof palette] : undefined
}
export function parseCommand(
  query: string,
  parts: Part[],
  selected: string,
  edits: Record<string, Change>,
  unit: Unit,
): Action | null {
  const t = query
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '')
    .replace(/[。.！!]+$/, '')
  if (/^(?:撤销|撤销上一步|undo)$/.test(t)) return { kind: 'undo' }
  if (/^(?:重做|redo)$/.test(t)) return { kind: 'redo' }
  if (/^(?:重置视角|回到全景|home)$/.test(t)) return { kind: 'home' }
  if (/^(?:聚焦|focus)$/.test(t)) return { kind: 'focus' }
  const full = parts.some((p) => p.id === 'tiles') && parts.some((p) => p.id === 'lawn')
  if (full && /^(?:在?院子里)?(?:种|添加|加)(?:一棵)?樱花树$/.test(t)) return { kind: 'tree' }
  const roof = t.match(
    /^把?屋顶(?:换成|改成|改为|换回|变成|变为|设为)(樱花粉|粉色?|陶土红)(?:[,，、。]?(?:并|再)?(?:在?院子里)?(种|添加|加)(?:一棵)?樱花树)?$/,
  )
  if (full && roof) return { kind: 'roof', pink: roof[1] !== '陶土红', tree: !!roof[2] }
  for (const shape of shapes)
    if ([names[shape], shape].includes(t.replace(/^(?:添加|新增|加|add)(?:一个)?/, '')))
      return { kind: 'add', shape }
  const dye = t.match(/^(?:把|将)?(.*?)(?:换成|改成|改为|涂成|设为|变成|变为|调成|改色|颜色|color)(.+)$/)
  let p = parts.find((p) => p.id === selected)
  if (dye?.[1] && !/^(?:选中|当前|所选)(?:的)?(?:部件|对象|物体|模型)?$/.test(dye[1])) {
    const candidates = parts.filter((p) =>
      [p.id.toLowerCase(), label(p.id).toLowerCase().replaceAll(' ', '')].includes(dye[1]),
    )
    if (candidates.length !== 1) return null
    p = candidates[0]
  }
  if (!p) return null
  const v = edits[p.id] ?? p
  const change = (delta: Partial<Change>): Action => ({
    kind: 'change',
    id: p.id,
    value: { ...v, ...delta },
  })
  const color = colorValue(dye ? dye[2] : t)
  if (color) return change({ color })
  const pos = t.match(
    /^(?:向|往|沿)?(上|下|左|右|前|后|x|y|z)(?:轴)?(?:平移|移动|移|挪)?(-?\d+(?:\.\d+)?)(毫米|米|厘米|英寸|英尺|微米|cm|mm|m|ft|in|um)?$/,
  )
  if (pos) {
    const axis = '左右x'.includes(pos[1]) ? 0 : '前后y'.includes(pos[1]) ? 1 : 2
    const from = pos[3] ? unitAliases[pos[3]] || (pos[3] as Unit) : unit
    const position = [...v.position] as Vec
    position[axis] = num(
      position[axis] + ((+pos[2] * units[from]) / units[unit]) * ('左前下'.includes(pos[1]) ? -1 : 1),
    )
    if (position.every((n) => Math.abs(n) <= 1e7)) return change({ position })
  }
  const rot = t.match(/^(?:绕)?([xyz])?(?:轴)?旋转(-?\d+(?:\.\d+)?)(?:°|度)?$/)
  if (rot && Math.abs(+rot[2]) <= 36000) {
    const rotation = [...v.rotation] as Vec
    const axis = 'xyz'.indexOf(rot[1] || 'z')
    rotation[axis] = num(rotation[axis] + Number(rot[2]))
    return change({ rotation })
  }
  const scale = t.match(/^(?:等比)?(?:缩放|放大)(?:至|到|为)?(\d+(?:\.\d+)?)(倍|%)$/)
  if (scale) {
    const k = Number(scale[1]) / (scale[2] === '%' ? 100 : 1)
    const values = v.scale.map((n) => num(n * k)) as Vec
    if (values.every((n) => n >= 0.001 && n <= 10000)) return change({ scale: values })
  }
  return null
}
