import type { Lighting } from './appearance'
export type Vec = [number, number, number]
export type Change = {
  position: Vec
  rotation: Vec
  scale: Vec
  color: string
  metal: number
  rough: number
}
export type Part = Change & { id: string; group: string; triangles: number; vertices: number; size: Vec }
export type Design = {
  title: string
  source: string
  edits: Record<string, Change>
  hidden: string[]
  lighting?: Lighting
}
export const design = (source: string, title: string): Design => ({
  source,
  title,
  edits: {},
  hidden: [],
})
export const num = (v: number) => Number(v.toFixed(8))
const xyz = (a: Vec) => a.map(num).join(',')
export const validName = (name: string) => /^[a-zA-Z][a-zA-Z0-9_]*$/.test(name)
export function changes(part: Part, value: Change) {
  const ops: string[] = []
  const { position, rotation, scale, color, metal, rough } = value
  const delta = position.map((v, i) => v - part.position[i]) as Vec
  if (rotation.some(Boolean) || scale.some((x) => x !== 1)) {
    ops.push('move(' + xyz(part.position.map((v) => -v) as Vec) + ')')
    if (scale.some((x) => x !== 1)) ops.push('scale(' + xyz(scale) + ')')
    rotation.forEach((v, i) => {
      if (v) ops.push('rot(' + xyz([i === 0 ? v : 0, i === 1 ? v : 0, i === 2 ? v : 0]) + ')')
    })
    ops.push('move(' + xyz(position) + ')')
  } else if (delta.some((x) => Math.abs(x) > 1e-9)) ops.push('move(' + xyz(delta) + ')')
  if (color !== part.color || metal !== part.metal || rough !== part.rough) {
    const rgb = [1, 3, 5].map((i) => num(parseInt(color.slice(i, i + 2), 16) / 255))
    ops.push(
      'mat("studio_' +
        part.id +
        '", color=(' +
        rgb +
        '), metallic=' +
        num(metal) +
        ', roughness=' +
        num(rough) +
        ')',
    )
  }
  return ops.length ? part.id + ' = ' + part.id + ' | ' + ops.join(' | ') : ''
}
export function sourceFor(doc: Design, parts: Part[], visibleOnly = false) {
  const tail: string[] = []
  for (const p of parts) {
    if (visibleOnly && doc.hidden.includes(p.id)) {
      tail.push('del("' + p.id + '")')
      continue
    }
    const v = doc.edits[p.id]
    if (v) {
      const line = changes(p, v)
      if (line) tail.push(line)
    }
  }
  return doc.source.trimEnd() + (tail.length ? '\n\n# Studio edits\n' + tail.join('\n') : '') + '\n'
}
export const shapes = ['box', 'sphere', 'cylinder', 'cone', 'torus', 'wedge'] as const
export type Shape = (typeof shapes)[number]
export const names = {
  box: '立方体',
  sphere: '球体',
  cylinder: '圆柱体',
  cone: '圆锥体',
  torus: '圆环',
  wedge: '棱柱',
}
export function newShape(form: Shape, parts: Part[], radius: number, source: string) {
  let i = 1
  while (parts.some((p) => p.id === form + '_' + i) || source.includes(form + '_' + i + ' ')) i++
  const id = form + '_' + i
  const w = num(radius * 0.2) || 1
  const desc = {
    box: 'box(1,1,1)',
    sphere: 'sphere(0.55)',
    cylinder: 'cyl(0.48,1.1)',
    cone: 'cone(0.55,0,1.1)',
    torus: 'torus(0.48,0.18)',
    wedge: 'cyl(0.62,1,segs=6)',
  }[form]
  const loc = parts.length
    ? num(Math.max(...parts.map((p) => p.position[2] + p.size[2] / 2)) + w * 0.65)
    : w * 0.55
  const mid = [0, 1].map((a) =>
    parts.length
      ? num(
          (Math.min(...parts.map((p) => p.position[a] - p.size[a] / 2)) +
            Math.max(...parts.map((p) => p.position[a] + p.size[a] / 2))) /
            2,
        )
      : 0,
  )
  const rgb = [
    '0.52,0.56,0.96',
    '0.96,0.59,0.42',
    '0.43,0.76,0.66',
    '0.94,0.69,0.37',
    '0.74,0.56,0.89',
    '0.43,0.73,0.94',
  ][shapes.indexOf(form)]
  return {
    id,
    line:
      id +
      ' = ' +
      desc +
      ' | scale(' +
      [w, w, w] +
      ') | move(' +
      [...mid, loc] +
      ') | color(' +
      rgb +
      ') | group("Primitives")',
  }
}
export function label(id: string): string {
  const copy = id.match(/^(.+)_copy(\d+)$/)
  if (copy) return label(copy[1]) + ' 副本 ' + copy[2]
  const key = id.replace(/_\d+$/, '')
  if (Object.hasOwn(names, key)) return names[key as Shape] + ' ' + id.split('_').pop()
  return Object.hasOwn(labels, id) ? labels[id] : id.replaceAll('_', ' ')
}
const labels: Record<string, string> = {
  Settee_Fabric_01: '沙发左扶手',
  Settee_Fabric_02: '沙发左坐垫',
  Settee_Fabric_03: '沙发左靠背',
  Settee_Fabric_04: '沙发右扶手',
  Settee_Fabric_05: '沙发右坐垫',
  Settee_Fabric_06: '沙发右靠背',
  block: '方块',
  Sakura: '樱花树',
  sakura: '樱花树冠',
  sakura_trunk: '樱花树干',
  sakura_top: '树冠顶部',
  sakura_side: '右侧花枝',
  sakura_left: '左侧花枝',
  Shell: '房间',
  Parquet: '木地板',
  Joinery: '木作',
  East: '侧墙',
  Lounge: '客厅',
  Kilim: '地毯',
  Settee: '沙发',
  Mochi: '坐垫',
  Chabudai: '茶几',
  ReadingChair: '阅读椅',
  Library: '书房',
  Bookcase: '书架',
  Woodwork: '木饰',
  Print: '装饰画',
  HiFi: '音响',
  Lantern: '落地灯',
  Garden: '绿植',
  Studio: '工作区',
  Workbench: '书桌',
  Terminal: '显示器',
  Keys: '键盘',
  Accessories: '配件',
  Clock: '时钟',
  StudioSeat: '座椅',
  Entry: '玄关',
  Bench: '长凳',
  Threshold: '门槛',
  Nas: '存储设备',
  bush: '灌木',
  bush2: '灌木 2',
  bush3: '灌木 3',
  bush4: '灌木 4',
  bush5: '灌木 5',
  bush6: '灌木 6',
  bush7: '灌木 7',
  greens: '盆栽',
  greens2: '盆栽 2',
  greens3: '盆栽 3',
  trunk2: '后院树干',
  willow: '后院树冠',
  willow_top: '顶部枝叶',
  willow_east: '东侧枝叶',
  willow_front: '前侧枝叶',
  pathside: '庭院石径',
  windowbox: '窗台花箱',
  seedlings: '花苗',
  petals: '花朵',
  chimney: '烟囱',
  chimney_cap: '烟囱盖',
  flue: '烟道',
  feet: '脚垫',
  backplate: '背板',
  vents: '散热孔',
  ear: '提手支架',
  rim: '外圈',
  cone_face: '音盆',
  slats: '格栅',
  border: '表框',
  panel: '调频面板',
  scale_line: '标尺',
  minor: '小刻度',
  major: '大刻度',
  needle: '指针',
  ticks: '频段',
  bezels: '旋钮底座',
  leftdial: '左旋钮',
  rightdial: '右旋钮',
  pointer: '旋钮指示',
  house: '小屋',
  Roof: '屋顶',
  Home: '房屋主体',
  Ground: '庭院',
  Plants: '绿植',
  Front: '门窗',
  Porch: '阳台',
  Extras: '装饰',
  Primitives: '基础几何',
  Scene: '场景部件',
  Radio: '收音机',
  Speaker: '扬声器',
  Case: '机身',
  Handle: '提手',
  Tuner: '调谐器',
  Controls: '旋钮',
  cabinet: '机身外壳',
  grip: '手柄',
  tiles: '主屋顶',
  ridge: '屋脊',
  seams: '右侧瓦楞',
  seams_far: '左侧瓦楞',
  gable: '山墙饰条',
  barge: '横梁',
  vent: '通风格栅',
  eaves: '下层屋檐',
  drip: '檐口',
  island: '地基',
  lawn: '草坪',
  path: '石板路',
  step: '台阶',
  footing: '基座',
  walls: '一层墙体',
  beams: '立柱',
  lintel: '门楣',
  upper: '二层墙体',
  win: '窗框',
  panes: '一层玻璃',
  posts: '窗棂',
  rail: '窗横档',
  sill: '窗台',
  upwin: '上层窗框',
  uppanes: '二层玻璃',
  upposts: '上层窗棂',
  uprail: '上层横档',
  deck: '露台',
  pickets: '木栏杆',
  banister: '扶手',
  sideframes: '侧窗框',
  sideglass: '侧窗玻璃',
  sidestiles: '侧窗棂',
  doorframe: '门框',
  door: '入户门',
  light: '门窗玻璃',
  knob: '门把手',
  awning: '雨棚',
  trunk: '树干',
  branch: '树枝',
  stones: '围墙',
  poles: '围栏立柱',
  fence: '栅栏',
  toprail: '上扶手',
  post: '信箱立柱',
  letterbox: '信箱',
  slot: '信箱投递口',
  address: '门牌',
  pots: '花盆',
  canopy: '树冠',
  canopy_high: '树冠顶部',
  canopy_low: '下层树冠',
  canopy_east: '右侧枝叶',
  canopy_near: '前侧枝叶',
}
