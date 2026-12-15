import { loadSculta } from 'sculta-3d/edge'
import url from 'sculta-3d/sculta.wasm?url'
import { compile } from './compile'
const ready = loadSculta(fetch(url))
self.onmessage = async ({ data: { code, format } }) => {
  try {
    const res = compile(await ready, code, format)
    self.postMessage(res, { transfer: [res.bytes.buffer] })
  } catch (e) {
    self.postMessage({ error: e instanceof Error ? e.message : String(e) })
  }
}
