export type Protocol = 'chat' | 'responses'
export type Connection = { baseURL: string; protocol: Protocol; model: string; apiKey: string }
export type Provider = 'local' | 'codex' | 'openai'
export const maxImages = 4
export const maxImageBytes = 2 * 1024 * 1024
export const maxSide = 1536
export const route = { chat: '/chat/completions', responses: '/responses' }
export class ModelError extends Error {}

export function normalizeBase(input: string) {
  let url: URL
  try {
    url = new URL(input.trim())
  } catch {
    throw new ModelError('请填写完整的 Base URL，包括 http:// 或 https://。')
  }
  const h = url.hostname
  const local =
    h === 'localhost' ||
    h === '[::1]' ||
    (/^\d+\.\d+\.\d+\.\d+$/.test(h) && /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h))
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local))
    throw new ModelError('公网接口请使用 HTTPS。本机和私有局域网 IP 可用 HTTP。')
  if (
    input.length > 1024 ||
    url.username ||
    url.password ||
    /[?#]/.test(input) ||
    /[\u0000-\u001f\\]/.test(input)
  )
    throw new ModelError('地址不能包含用户名、密码、参数或片段。请将密钥填在 API Key 中。')
  const path = url.pathname.replace(/\/+$/, '').replace(/\/(?:chat\/completions|responses|models)$/, '')
  return url.origin + (path || '/v1')
}
export function connection(input: unknown, requireModel = true): Connection {
  if (!input || typeof input !== 'object') throw new ModelError('请先配置模型接口。')
  const { baseURL, model, apiKey, protocol } = input as Connection
  if (
    typeof baseURL !== 'string' ||
    typeof model !== 'string' ||
    typeof apiKey !== 'string' ||
    (protocol !== 'chat' && protocol !== 'responses')
  )
    throw new ModelError('模型配置不完整。')
  if ((requireModel && !model.trim()) || model.length > 256 || /[\u0000-\u001f]/.test(model))
    throw new ModelError('请填写有效的模型 ID。')
  if (apiKey.length > 4096 || /[^\x21-\x7e]/.test(apiKey.trim()))
    throw new ModelError('API Key 不能含空格或换行。')
  return { baseURL: normalizeBase(baseURL), protocol, model: model.trim(), apiKey: apiKey.trim() }
}
