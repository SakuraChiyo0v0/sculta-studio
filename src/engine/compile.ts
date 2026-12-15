import type { ScultaEngine, ScultaExportFormat, ScultaInvariants } from 'sculta-3d/edge'
export const units = { m: 1, mm: 0.001, cm: 0.01, um: 0.000001, in: 0.0254, ft: 0.3048 }
export type Unit = keyof typeof units
export type Format = Extract<ScultaExportFormat, 'glb' | 'stl' | 'obj' | '3mf' | 'step'>
export type Result = {
  bytes: Uint8Array<ArrayBuffer>
  parts: Record<string, ScultaInvariants>
  warnings: string[]
  time: number
  unit: Unit
}
export function compile(engine: ScultaEngine, code: string, format: Format = 'glb'): Result {
  const session = engine.createSession()
  try {
    const start = performance.now()
    const obs = session.eval(code, { strict: true })
    if (!obs.ok || obs.boolean_approximate !== false) throw Error('几何计算未通过严格检查')
    if (Object.keys(obs.parts).length === 0) throw Error('场景没有可见部件，请至少保留一个命名部件。')
    const bytes = new Uint8Array(session.exportSceneBytes(format))
    if (!bytes.length) throw Error('模型导出为空')
    let unit: Unit = 'm'
    if (format === 'glb') {
      const size = new DataView(bytes.buffer).getUint32(12, true)
      const gltf = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + size)))
      const id = gltf.asset.extras?.sculta_unit
      if (id && Object.hasOwn(units, id)) unit = id as Unit
    }
    return {
      bytes,
      unit,
      parts: obs.parts,
      warnings: obs.warnings || [],
      time: Math.round(performance.now() - start),
    }
  } finally {
    session.free()
  }
}
