import { useEffect, useState } from 'react'
import { localBridge } from '../environment'
import { connection, type Connection, type Provider } from './protocol'

type Preferences = { provider: Provider; config: Connection; needsKey: boolean }
const preferenceKey = 'sculta-studio:model:1'
const defaults: Connection = {
  baseURL: localBridge ? 'https://api.openai.com/v1' : '',
  protocol: 'chat',
  apiKey: '',
  model: '',
}
function initial(): Preferences {
  const fallback: Preferences = {
    provider: localBridge ? 'codex' : 'local',
    config: defaults,
    needsKey: false,
  }
  if (!localBridge) return fallback
  try {
    const item = JSON.parse(localStorage.getItem(preferenceKey) || 'null')
    if (!item || !['local', 'codex', 'openai'].includes(item.provider)) return fallback
    return {
      provider: item.provider,
      config: connection({ ...item, apiKey: '' }, false),
      needsKey: item.requiresKey === true,
    }
  } catch {
    return fallback
  }
}

// Owned by the page so switching projects doesn't lose an in-memory key.
// The explicit allowlist keeps API keys out of localStorage and project files.
export function useModel() {
  const [prefs, setPrefs] = useState(initial)
  const [status, setStatus] = useState<'offline' | 'missing' | 'login' | 'ready'>('offline')
  const check = async () => {
    if (!localBridge) return
    try {
      const r = await fetch('/api/codex', { headers: { 'X-Studio': '1' } })
      const data = await r.json()
      setStatus(['ready', 'missing', 'login'].includes(data.state) ? data.state : 'offline')
    } catch {
      setStatus('offline')
    }
  }
  useEffect(() => {
    void check()
  }, [])
  const provider =
    !localBridge || (prefs.provider === 'codex' && status !== 'ready') ? 'local' : prefs.provider
  const name =
    provider === 'openai' ? prefs.config.model : provider === 'codex' ? 'Codex CLI' : '本地指令'
  function choose(next: Provider, config = prefs.config) {
    const { baseURL, protocol, model } = config
    const requiresKey = !!config.apiKey || (config === prefs.config && prefs.needsKey)
    if (localBridge) {
      try {
        localStorage.setItem(
          preferenceKey,
          JSON.stringify({ provider: next, baseURL, protocol, model, requiresKey }),
        )
      } catch {
        /* Memory-only mode */
      }
    }
    setPrefs({ provider: next, config, needsKey: requiresKey && !config.apiKey })
  }
  return { provider, name, config: prefs.config, needsKey: prefs.needsKey, choose, status, check }
}
export type ModelSession = ReturnType<typeof useModel>

export async function requestModel(
  route: 'openai' | 'codex' | 'models',
  payload: unknown,
  signal: AbortSignal,
) {
  if (!localBridge) throw Error('模型服务仅在本机版可用。')
  const path =
    route === 'models' ? '/api/openai/models' : route === 'openai' ? '/api/openai' : '/api/codex'
  let result: Response
  try {
    result = await fetch(path, {
      method: 'POST',
      headers: { 'X-Studio': '1', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
      redirect: 'error',
    })
  } catch {
    throw Error('本机服务未连接，请检查 Studio 是否正在运行。')
  }
  const data = await result.json().catch(() => {
    throw Error('本机接口不可用，请重启 Studio 后端。')
  })
  if (!result.ok) throw Error(data.error || '请求失败，请检查模型设置。')
  return data
}
