import { useEffect, useRef, useState } from 'react'
import {
  Box,
  Check,
  ChevronDown,
  Cloud,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  LoaderCircle,
  LockKeyhole,
  RefreshCw,
  SlidersHorizontal,
  Terminal,
  X,
  Zap,
} from 'lucide-react'
import { message } from '../Studio'
import { connection, route, type Connection, type Provider } from './protocol'
import { requestModel, type ModelSession } from './session'
import './models.css'

type Props = { model: ModelSession; close: () => void; selected: Provider }
const modes = [
  ['local', '本地指令', Zap],
  ['codex', 'Codex CLI', Terminal],
  ['openai', 'OpenAI 兼容', Cloud],
] as const
const presets = [
  ['OpenAI', 'https://api.openai.com/v1'],
  ['Ollama', 'http://127.0.0.1:11434/v1'],
  ['LM Studio', 'http://127.0.0.1:1234/v1'],
]
const labels = { ready: '已登录', login: '需要登录', missing: '未检测到 CLI', offline: '未连接' }

export function ModelDialog({ model, close, selected }: Props) {
  const modal = useRef<HTMLDialogElement>(null)
  const [mode, select] = useState(selected)
  const [config, setConfig] = useState(model.config)
  const [visible, reveal] = useState(false)
  const [problem, fail] = useState('')
  const [models, list] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const controller = useRef<AbortController | null>(null)
  useEffect(() => {
    const node = modal.current!
    node.showModal()
    return () => {
      controller.current?.abort()
      node.close()
    }
  }, [])
  function update(patch: Partial<Connection>) {
    fail('')
    const different = patch.baseURL !== undefined && patch.baseURL !== config.baseURL
    if (different || patch.apiKey !== undefined) list([])
    if (different) reveal(false)
    setConfig({ ...config, ...(different ? { apiKey: '' } : {}), ...patch })
  }
  async function load() {
    if (busy) return
    setBusy(true)
    fail('')
    list([])
    const ctrl = new AbortController()
    controller.current = ctrl
    try {
      const valid = connection(config, false)
      const data = await requestModel('models', { config: valid }, ctrl.signal)
      if (!ctrl.signal.aborted) list(data.models)
    } catch (e) {
      if (!ctrl.signal.aborted) fail(message(e))
    } finally {
      if (!ctrl.signal.aborted) setBusy(false)
    }
  }
  function save() {
    if (busy) return
    try {
      if (mode === 'openai') model.choose(mode, connection(config))
      else model.choose(mode)
      close()
    } catch (e) {
      fail(message(e))
    }
  }
  const custom = mode === 'openai'
  const disabled = busy || (mode === 'codex' && model.status !== 'ready')
  let endpoint = ''
  try {
    endpoint = connection(config, false).baseURL + route[config.protocol]
  } catch {}
  return (
    <dialog
      ref={modal}
      aria-label="模型设置"
      className="model-dialog"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
    >
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault()
          save()
        }}
      >
        <div className="model-head">
          <i>
            <SlidersHorizontal />
          </i>
          <strong>模型设置</strong>
          <button className="icon" type="button" title="关闭模型设置" onClick={close}>
            <X />
          </button>
        </div>
        <div className="model-body">
          <div className="mode-tabs">
            {modes.map(([key, title, Icon]) => (
              <button
                type="button"
                key={key}
                aria-pressed={key === mode}
                disabled={busy}
                onClick={() => {
                  select(key)
                  fail('')
                  reveal(false)
                }}
              >
                <Icon />
                {title}
              </button>
            ))}
          </div>
          {custom ? (
            <fieldset disabled={busy}>
              <div className="protocol-choices">
                {(['chat', 'responses'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={k === config.protocol}
                    onClick={() => update({ protocol: k })}
                  >
                    <span>{k === 'chat' ? 'Chat Completions' : 'Responses'}</span>
                    <small>{route[k]}</small>
                    {k === config.protocol && <Check />}
                  </button>
                ))}
              </div>
              <div className="model-label">
                <label htmlFor="studio-base">接口地址 · Base URL</label>
                <div>
                  {presets.map(([name, address]) => (
                    <button key={name} type="button" onClick={() => update({ baseURL: address })}>
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="model-input">
                <Link2 />
                <input
                  id="studio-base"
                  spellCheck={false}
                  inputMode="url"
                  placeholder="https://example.com/v1"
                  value={config.baseURL}
                  onChange={(e) => update({ baseURL: e.target.value })}
                />
              </div>
              <div className="model-label">
                <label htmlFor="studio-key">API Key</label>
                <small>仅本页使用 · 无需密钥可留空</small>
              </div>
              <div className="model-input">
                <KeyRound />
                <input
                  id="studio-key"
                  autoComplete="new-password"
                  spellCheck={false}
                  autoCapitalize="none"
                  type={visible ? 'text' : 'password'}
                  placeholder={model.needsKey ? '刷新后请重新输入密钥' : '输入 API Key'}
                  value={config.apiKey}
                  onChange={(e) => update({ apiKey: e.target.value })}
                />
                <button
                  className="icon"
                  type="button"
                  title={visible ? '隐藏密钥' : '显示密钥'}
                  onClick={() => reveal(!visible)}
                >
                  {visible ? <EyeOff /> : <Eye />}
                </button>
              </div>
              <div className="model-label">
                <label htmlFor="studio-model">模型 ID</label>
                <button type="button" className="fetch-models" onClick={load}>
                  {busy ? <LoaderCircle className="spin" /> : <RefreshCw />}获取模型
                </button>
              </div>
              <div className="model-input">
                <Box />
                <input
                  id="studio-model"
                  placeholder="填写服务商提供的模型名称"
                  spellCheck={false}
                  value={config.model}
                  onChange={(e) => update({ model: e.target.value })}
                />
                {!!models.length && (
                  <label className="model-select">
                    选择模型
                    <ChevronDown />
                    <select
                      aria-label="选择模型"
                      value=""
                      onChange={(e) => update({ model: e.target.value })}
                    >
                      <option value="" disabled>
                        已获取 {models.length} 个模型
                      </option>
                      {models.map((id) => (
                        <option key={id} value={id}>
                          {id}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
              {models.length > 0 && (
                <div role="status" className="models-ready">
                  <Check />
                  已获取 {models.length} 个模型，点击「选择模型」切换。
                </div>
              )}
              <p className="model-help">
                参考图需要视觉模型。获取列表只请求 /models，接口不支持时可手动填写。
              </p>
              {endpoint && (
                <div className="model-url" title={endpoint}>
                  <span>POST</span>
                  <code>{endpoint}</code>
                </div>
              )}
              {endpoint.startsWith('http://') &&
                !/^http:\/\/(localhost|127\.|\[::1\])/.test(endpoint) && (
                  <p className="http-warning">局域网 HTTP 不加密，请只在可信网络使用。</p>
                )}
            </fieldset>
          ) : mode === 'codex' ? (
            <div className="model-copy">
              <div className="split">
                <strong>Codex CLI · {labels[model.status]}</strong>
                <button type="button" onClick={() => void model.check()}>
                  <RefreshCw />
                  重新检测
                </button>
              </div>
              <p>通过本机命令行处理建模请求和参考图。使用当前 Codex 登录账号，首次发送前需要确认。</p>
              {model.status !== 'ready' && (
                <p>
                  安装 Codex CLI，运行 <code>codex login</code> 后重新检测。
                </p>
              )}
            </div>
          ) : (
            <div className="model-copy">
              <strong>在浏览器里运行快捷指令</strong>
              <p>
                改色、移动、添加几何体等操作无需模型。点击底部的指令说明查看示例。自由描述和参考图需要切换到
                Codex CLI 或 OpenAI 兼容接口。
              </p>
            </div>
          )}
          {problem && (
            <div role="alert" className="model-fault">
              {problem}
            </div>
          )}
        </div>
        <div className="model-foot">
          <small>
            <LockKeyhole />
            {custom ? '更改地址会清空密钥' : '可随时切换模式'}
          </small>
          <button type="button" onClick={close}>
            取消
          </button>
          <button type="submit" className="primary" disabled={disabled}>
            保存并使用
          </button>
        </div>
      </form>
    </dialog>
  )
}
