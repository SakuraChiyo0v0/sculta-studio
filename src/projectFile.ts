import { readLighting } from './appearance'
import { design, type Design, type Vec, type Change } from './scene'

// A portable project is a single editable document. Do not serialize database
// keys, conversation history, or the rest of the user's project library.
const format = 'sculta-studio'
const version = 1
function object(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}
function vector(value: unknown): value is Vec {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e12)
  )
}
function fraction(value: unknown): value is number {
  return typeof value === 'number' && value >= 0 && value <= 1
}
function validId(key: unknown): key is string {
  return typeof key === 'string' && !!key && !Object.hasOwn(Object.prototype, key)
}
function readChange(entry: unknown): Change {
  if (object(entry)) {
    const { position, rotation, scale, color, metal, rough } = entry
    if (
      vector(position) &&
      vector(rotation) &&
      vector(scale) &&
      scale.every((n) => n > 0) &&
      typeof color === 'string' &&
      /^#[a-f0-9]{6}$/i.test(color) &&
      fraction(metal) &&
      fraction(rough)
    )
      return { position, rotation, scale, color: color.toLowerCase(), metal, rough }
  }
  throw Error('项目中的变换或材质数据无效。')
}
export function readDesign(value: unknown): Design {
  if (
    !object(value) ||
    typeof value.title !== 'string' ||
    typeof value.source !== 'string' ||
    !value.source.trim() ||
    !object(value.edits) ||
    !Array.isArray(value.hidden) ||
    !value.hidden.every(validId)
  )
    throw Error('无法识别项目内容。')
  const doc = design(value.source, value.title.trim().slice(0, 120) || '未命名项目')
  for (const [id, entry] of Object.entries(value.edits)) {
    if (!validId(id)) throw Error('项目包含不支持的部件名。')
    doc.edits[id] = readChange(entry)
  }
  if (value.lighting !== undefined) doc.lighting = readLighting(value.lighting)
  doc.hidden = [...new Set(value.hidden)]
  return doc
}
export function serialize(doc: Design) {
  return JSON.stringify({ format, version, design: readDesign(doc) }) + '\n'
}
export function deserialize(text: string) {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw Error('项目文件不是有效的 JSON。')
  }
  if (!object(data) || data.format !== format || data.version !== version)
    throw Error('此文件不是支持的 Sculta Studio 项目。')
  return readDesign(data.design)
}
export async function importFile(file: File) {
  const project = /\.json$/i.test(file.name)
  if (project && file.size > 16000000) throw Error('项目文件不能超过 16 MB。')
  if (!project && file.size > 2000000) throw Error('暂时只支持 2 MB 以内的脚本')
  const text = await file.text()
  return project ? deserialize(text) : design(text, file.name.replace(/\.(sculta|txt)$/i, ''))
}
