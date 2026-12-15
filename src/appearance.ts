// These settings belong to the Studio viewport and project file.
// The exported model and plain Sculta source carry only surface properties.
export const lights = {
  daylight: {
    name: '晴日',
    sky: 0xe5f0ff,
    bounce: 0xffdfbf,
    ambient: 1.47,
    sun: 0xffe8c7,
    key: 2.28,
    fill: 0xfff4e3,
    rim: 0.76,
    reflection: 0.43,
    top: '#fafbff',
    base: '#ecf0fa',
    shadow: '#483927',
    opacity: 0.17,
    angle: -38,
    height: 52,
    exposure: 1.04,
  },
  sunset: {
    name: '落日',
    sky: 0xffd6cd,
    bounce: 0xfb9476,
    ambient: 1.1,
    sun: 0xffb060,
    key: 3.12,
    fill: 0xe8d9ff,
    rim: 1.15,
    reflection: 0.42,
    top: '#fff2da',
    base: '#f6cbcb',
    shadow: '#7c3e53',
    opacity: 0.29,
    angle: 48,
    height: 26,
    exposure: 1.06,
  },
  studio: {
    name: '柔光',
    sky: 0xf9faff,
    bounce: 0xd5def4,
    ambient: 1.5,
    sun: 0xf6fbff,
    key: 1.46,
    fill: 0xffffff,
    rim: 0.93,
    reflection: 0.76,
    top: '#ffffff',
    base: '#e5e7ee',
    shadow: '#39466a',
    opacity: 0.13,
    angle: -55,
    height: 64,
    exposure: 1.08,
  },
  dusk: {
    name: '蓝调',
    sky: 0x91afff,
    bounce: 0x827ce2,
    ambient: 0.95,
    sun: 0xbcd7ff,
    key: 2.0,
    fill: 0xff9866,
    rim: 1.58,
    reflection: 0.23,
    top: '#455280',
    base: '#1c2035',
    shadow: '#0b0c20',
    opacity: 0.45,
    angle: -74,
    height: 34,
    exposure: 0.94,
  },
} as const
export type Preset = keyof typeof lights
export type Lighting = {
  preset: Preset
  exposure: number
  angle: number
  height: number
  shadows: boolean
  background?: string
}
export function presetLighting(preset: Preset): Lighting {
  const { exposure, angle, height } = lights[preset]
  return { preset, exposure, angle, height, shadows: true }
}
export const daylight = presetLighting('daylight')
export function readLighting(input: unknown): Lighting {
  if (typeof input === 'object' && input) {
    const { preset, angle, height, exposure, shadows, background } = input as Lighting
    const range = (x: number, min: number, max: number) => Number.isFinite(x) && x >= min && x <= max
    if (
      typeof preset === 'string' &&
      Object.hasOwn(lights, preset) &&
      range(angle, -180, 180) &&
      range(height, 10, 85) &&
      range(exposure, 0.3, 2.5) &&
      typeof shadows === 'boolean' &&
      (background === undefined ||
        (typeof background === 'string' && /^#[0-9a-f]{6}$/i.test(background)))
    )
      return { preset, angle, height, exposure, shadows, ...(background ? { background } : {}) }
  }
  throw Error('项目中的光照参数无效。')
}
export function sameLighting(a: Lighting, b: Lighting) {
  return (
    a.preset === b.preset &&
    a.exposure === b.exposure &&
    a.angle === b.angle &&
    a.height === b.height &&
    a.shadows === b.shadows &&
    a.background === b.background
  )
}
export const materials = [
  { name: '白瓷', color: '#f2ede2', rough: 0.18, metal: 0 },
  { name: '陶土', color: '#cb6a49', rough: 0.88, metal: 0 },
  { name: '黄铜', color: '#e8ac5c', rough: 0.25, metal: 0.96 },
  { name: '铝合金', color: '#c0c8d4', rough: 0.32, metal: 0.94 },
  { name: '青釉', color: '#42968e', rough: 0.13, metal: 0.04 },
  { name: '橡胶', color: '#353746', rough: 0.94, metal: 0 },
] as const
