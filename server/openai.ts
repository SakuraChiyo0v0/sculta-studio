import { connection, ModelError, route, type Connection } from '../src/ai/protocol'
import { context, instruction, patch, type Query } from './sceneEdit'

type Json = Record<string, unknown>
function object(x: unknown): x is Json {
  return typeof x === 'object' && x !== null && !Array.isArray(x)
}
export async function payload(config: Connection, q: Query) {
  const rules = await instruction(),
    text = context(q),
    model = config.model
  if (config.protocol === 'responses') {
    const content = [
      { type: 'input_text', text },
      ...q.images.map((image_url) => ({ type: 'input_image', image_url, detail: 'auto' })),
    ]
    return { model, store: false, instructions: rules, input: [{ role: 'user', content }] }
  }
  const content = q.images.length
    ? [{ type: 'text', text }, ...q.images.map((url) => ({ type: 'image_url', image_url: { url } }))]
    : text
  return {
    model,
    messages: [
      { role: 'system', content: rules },
      { role: 'user', content },
    ],
  }
}
function contentText(parts: unknown) {
  if (typeof parts === 'string') return parts
  if (!Array.isArray(parts)) return ''
  return parts
    .map((p) =>
      object(p) && (p.type === 'text' || p.type === 'output_text') && typeof p.text === 'string'
        ? p.text
        : '',
    )
    .join('')
}
export function readAnswer(result: unknown, protocol: Connection['protocol']) {
  let text = ''
  if (object(result)) {
    if (protocol === 'responses') {
      if (result.status === 'incomplete')
        throw new ModelError('模型输出被截断，请缩小修改范围或更换模型。')
      if (typeof result.output_text === 'string') text = result.output_text
      else if (Array.isArray(result.output))
        text = result.output
          .filter((p) => object(p) && p.type === 'message')
          .map((p) => contentText(p.content))
          .join('')
    } else if (Array.isArray(result.choices)) {
      const top = result.choices[0]
      if (top?.finish_reason === 'length')
        throw new ModelError('模型输出被截断，请缩小修改范围或更换模型。')
      text = contentText(top?.message?.content)
    }
  }
  if (!text.trim()) throw new ModelError('接口没有返回可用的文字。请核对模型和接口类型。')
  // Some compatible models wrap the requested JSON in a single Markdown block.
  const cleaned = text.trim().replace(/^<think>[\s\S]*?<\/think>\s*/, '')
  const fence = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i)
  try {
    return JSON.parse(fence?.[1] ?? cleaned) as unknown
  } catch {
    throw new ModelError('模型没有按要求返回 JSON 修改，场景未改变。请换个描述或模型再试。')
  }
}

function statusMessage(status: number, listing: boolean, hasImages: boolean) {
  if (status === 401 || status === 403) return '认证失败，请检查 API Key 和模型访问权限。'
  if (status === 404 || status === 405)
    return listing
      ? '接口不支持获取模型列表，可直接手动填写模型 ID。'
      : '接口或模型不存在，请核对 Base URL、接口类型和模型 ID。'
  if (status === 429) return '服务限流或额度不足，请稍后重试或检查账户额度。'
  if (status === 413) return '输入超过服务限制，请减少参考图或简化场景。'
  if (status >= 300 && status < 400) return '已阻止跳转。请直接填写最终接口地址，避免转发密钥。'
  if (status >= 500) return '模型服务暂时不可用，请稍后重试。'
  if (hasImages) return '服务拒绝了请求，请确认该模型支持图片，或减少参考图和脚本长度。'
  return '请核对模型 ID、接口类型和上下文长度。'
}

// Never relay upstream error bodies, echoed credentials, or raw request headers.
async function upstream(config: Connection, signal: AbortSignal, body?: object, hasImages = false) {
  const url = config.baseURL + (body ? route[config.protocol] : '/models')
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (config.apiKey) headers.Authorization = 'Bearer ' + config.apiKey
  if (body) headers['Content-Type'] = 'application/json'
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers,
    body: body ? JSON.stringify(body) : undefined,
    redirect: 'manual',
    signal,
  })
  if (!response.ok || !response.body) {
    await response.body?.cancel()
    throw new ModelError(
      'HTTP ' + response.status + ' · ' + statusMessage(response.status, !body, hasImages),
    )
  }
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let size = 0,
    raw = ''
  try {
    while (true) {
      const item = await reader.read()
      if (item.done) break
      size += item.value.byteLength
      if (size > 4 * 1024 * 1024) throw new ModelError('接口返回内容过大，请简化请求。')
      raw += decoder.decode(item.value, { stream: true })
    }
    raw += decoder.decode()
  } finally {
    await reader.cancel().catch(() => {})
  }
  try {
    return JSON.parse(raw) as unknown
  } catch {
    throw new ModelError('接口返回的内容不是 JSON，请核对 Base URL 和接口类型。')
  }
}
export async function listModels(input: unknown, signal: AbortSignal) {
  const config = connection(input, false)
  const data = await upstream(config, signal)
  const rows = object(data) ? data.data : data
  if (!Array.isArray(rows)) throw new ModelError('无法读取模型列表，可手动填写模型 ID。')
  const models = [
    ...new Set(
      rows
        .map((x) => (object(x) ? x.id : x))
        .filter(
          (s): s is string =>
            typeof s === 'string' && !!s.trim() && s.length <= 256 && !/[\x00-\x1f]/.test(s),
        ),
    ),
  ].sort()
  if (!models.length) throw new ModelError('没有可用的模型列表，可手动填写模型 ID。')
  return { models: models.slice(0, 5000) }
}
export async function editWithAPI(input: unknown, q: Query, signal: AbortSignal) {
  const config = connection(input)
  const response = await upstream(config, signal, await payload(config, q), !!q.images.length)
  return patch(q.source, readAnswer(response, config.protocol))
}
