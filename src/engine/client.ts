import type { Format, Result } from './compile'
// A strict evaluation gets its own worker. A failed or excessively costly script
// cannot block navigation, poison another session or replace the live scene.
export function evaluate(code: string, format: Format = 'glb') {
  return new Promise<Result>((resolve, reject) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    const finish = () => {
      clearTimeout(timer)
      worker.terminate()
    }
    const timer = setTimeout(() => {
      finish()
      reject(Error('计算超过 30 秒，请简化模型后重试。'))
    }, 30000)
    worker.onmessage = ({ data }) => {
      finish()
      if (data.error) reject(Error(data.error))
      else resolve(data)
    }
    worker.onerror = (e) => {
      finish()
      reject(Error(e.message || '建模引擎加载失败，请刷新页面。'))
    }
    worker.postMessage({ code, format })
  })
}
