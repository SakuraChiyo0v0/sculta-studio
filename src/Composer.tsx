import { useEffect, useRef, useState } from 'react'
import {
  Sparkles,
  ArrowUp,
  History,
  Flower2,
  Trees,
  Square,
  ChevronDown,
  LoaderCircle,
  Terminal,
  CircleHelp,
  X,
  ArrowUpRight,
  Cloud,
  Undo2,
} from 'lucide-react'
import { type Studio, message } from './Studio'
import { label, type Change } from './scene'
import { IconButton } from './Panels'

import { localBridge, repository } from './environment'
import { parseCommand } from './commands'
import { ModelDialog } from './ai/ModelDialog'
import { useReferences } from './ai/references'
import { ReferenceControls, ReferenceStrip } from './ai/ReferenceStrip'
import { type ModelSession, requestModel } from './ai/session'
import type { Provider } from './ai/protocol'
import './composer.css'

const blossom = [
  'sakura_trunk = cone(0.157,0.08,2.31,segs=9) | move(4.97,-1.94,1.155) | color(0.4,0.2,0.14) | group("Sakura")',
  'sakura = icosphere(0.93,subdiv=1) | move(4.97,-1.94,2.62) | color(1,0.565,0.674) | group("Sakura")',
  'sakura_top = icosphere(0.74,subdiv=1) | move(4.82,-1.94,3.22) | color(1,0.74,0.80) | group("Sakura")',
  'sakura_side = icosphere(0.61,subdiv=1) | move(5.48,-2.38,2.52) | color(1,0.68,0.75) | group("Sakura")',
  'sakura_left = icosphere(0.68,subdiv=1) | move(4.38,-1.89,2.37) | color(0.91,0.45,0.59) | group("Sakura")',
].join('\n')
const imageRequest = '请根据参考图，在当前场景中用独立可编辑的部件搭建图中主体，保留原有内容。'
type Entry = { query: string; reply: string; images?: number }
export default function Composer({ s, model }: { s: Studio; model: ModelSession }) {
  const [question, set] = useState(''),
    [running, setRunning] = useState(false),
    [history, showHistory] = useState(false)
  const [entries, log] = useState<Entry[]>([]),
    [last, setLast] = useState('')
  const [settings, setup] = useState(false)
  const [dialog, open] = useState<Provider>()
  const refs = useReferences(s, running)
  const { pictures } = refs
  const local = model.provider === 'local'
  const custom = model.provider === 'openai'
  const consent = useRef(''),
    abort = useRef<AbortController | null>(null),
    current = useRef(s)
  current.current = s
  useEffect(() => () => abort.current?.abort(), [])
  function configure(provider: Provider = model.provider) {
    showHistory(false)
    setup(false)
    open(provider)
  }
  const full = s.model?.items.has('tiles') && s.model.items.has('lawn')
  const tree = s.model?.items.has('sakura')
  const pink = (s.preview.edits.tiles?.color ?? s.model?.items.get('tiles')?.part.color) === '#f59eb9'
  function painted(current = pink) {
    const edits = { ...s.doc.edits }
    const palette = full
      ? current
        ? {
            tiles: '#d25c3a',
            seams: '#b94828',
            seams_far: '#b94828',
            ridge: '#87321f',
            eaves: '#bc4e30',
            drip: '#87321f',
            awning: '#bc4e30',
          }
        : {
            tiles: '#f59eb9',
            seams: '#df7394',
            seams_far: '#df7394',
            ridge: '#bd4f78',
            eaves: '#e581a2',
            drip: '#bb5778',
            awning: '#eb89aa',
          }
      : { [s.selected]: '#f59eb9' }
    for (const [id, color] of Object.entries(palette)) {
      const p = edits[id] || s.model?.items.get(id)?.part
      if (p && color) edits[id] = { ...p, color } as Change
    }
    return { ...s.doc, edits }
  }
  async function addTree(doc = s.doc) {
    if (tree) {
      s.setNotice('场景中已有樱花树')
      return false
    }
    return s.apply({ ...doc, source: doc.source.trimEnd() + '\n' + blossom + '\n' }, 'sakura')
  }
  async function runLocal(query: string) {
    const cmd = parseCommand(query, s.parts, s.selected, s.doc.edits, s.model?.unit || 'm')
    if (!cmd) {
      setup(true)
      return
    }
    switch (cmd.kind) {
      case 'roof': {
        const paintedDoc = painted(!cmd.pink)
        if (cmd.tree && !tree) {
          if (!(await addTree(paintedDoc))) return
        } else s.commit(paintedDoc, 'tiles')
        break
      }
      case 'tree':
        if (!(await addTree())) return
        break
      case 'add':
        await s.add(cmd.shape)
        break
      case 'home':
        s.view.current?.view('iso')
        break
      case 'focus':
        s.view.current?.focus(s.selected)
        break
      case 'undo':
      case 'redo':
        s.travel(cmd.kind)
        break
      case 'change':
        s.edit(cmd.value, false, cmd.id)
        s.pick(cmd.id)
        break
    }
    set('')
    showHistory(false)
    setLast('')
    log((list) => [{ query, reply: '本地指令' }, ...list].slice(0, 20))
  }
  async function send() {
    const query = question.trim() || (pictures.length ? imageRequest : '')
    if (!query || running || s.busy || refs.processing || abort.current) return
    if (local || !localBridge) {
      if (pictures.length) {
        configure('openai')
        return
      }
      await runLocal(query)
      return
    }
    if (custom && model.needsKey) {
      configure('openai')
      return
    }
    const target = custom
      ? model.config.model + ' · ' + model.config.baseURL
      : '本机 Codex CLI 配置的模型服务'
    const scope = target + (custom ? model.config.protocol : '')
    if (
      (pictures.length || consent.current !== scope) &&
      !window.confirm(
        '发送至 ' +
          target +
          '？\n\n将提交当前完整脚本、所选部件名、你的描述' +
          (pictures.length ? '和 ' + pictures.length + ' 张参考图' : '') +
          '，可能计入账号用量。请确认不含敏感信息。' +
          (pictures.length ? '' : '本页后续纯文字请求将使用同一服务。'),
      )
    )
      return
    if (!pictures.length) consent.current = scope
    const source = s.source()
    const controller = new AbortController()
    abort.current = controller
    s.setError('')
    setRunning(true)
    setLast('')
    showHistory(false)
    setup(false)
    try {
      const result = await requestModel(
        custom ? 'openai' : 'codex',
        {
          request: query,
          source,
          selected: s.selected,
          images: pictures.map((p) => p.url),
          ...(custom ? { config: model.config } : {}),
        },
        controller.signal,
      )
      if (controller.signal.aborted) return
      const now = current.current
      if (
        now.doc !== s.doc ||
        now.busy ||
        now.preview !== now.doc ||
        document.querySelector('.modal.code,.shelf[open]')
      ) {
        throw Error('场景已变更或正在编辑，请确认后重新发送。')
      }
      if (typeof result.source !== 'string') throw Error('模型没有返回可用结果。')
      const changed = source !== result.source
      if (
        changed &&
        !(await now.rewrite(
          result.source,
          now.selected,
          custom ? '应用模型修改前' : '应用 Codex 修改前',
        ))
      )
        return
      const reply = result.summary || (changed ? '已应用修改' : '模型没有提出修改')
      log((list) => [{ query, reply, images: pictures.length }, ...list].slice(0, 20))
      setLast(reply)
      set('')
      refs.clear()
    } catch (e) {
      if (!controller.signal.aborted) s.setError(message(e))
    } finally {
      setRunning(false)
      abort.current = null
    }
  }
  return (
    <div className="composer">
      {localBridge && dialog && (
        <ModelDialog
          model={model}
          selected={dialog}
          close={() => {
            open(undefined)
            consent.current = ''
          }}
        />
      )}
      {settings && (
        <div className="conversation shortcuts">
          <div className="split">
            <b>本地指令</b>
            <IconButton title="关闭指令说明" onClick={() => setup(false)}>
              <X />
            </IconButton>
          </div>
          <p>
            {question.trim() && local
              ? '没有匹配的指令。选择下面的例子再试一次。'
              : '选择一句填入输入框，按回车执行。'}
            这些操作直接在浏览器中完成。
          </p>
          <div className="command-list">
            {[
              ...(full ? ['把屋顶换成樱花粉', ...(!tree ? ['院子里种一棵樱花树'] : [])] : []),
              '改成薄荷绿',
              '颜色 #F59EB9',
              '向上移动 ' + (s.model?.unit === 'mm' ? '5 毫米' : '0.2 米'),
              '绕 Z 轴旋转 30 度',
              '缩放 120%',
              '添加立方体',
              '重置视角',
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  model.choose('local')
                  set(cmd)
                  setup(false)
                  document.querySelector<HTMLTextAreaElement>('.entry textarea')?.focus()
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
          {localBridge ? (
            <div className="split">
              <span>自由描述和参考图需要模型支持</span>
              <button onClick={() => configure('openai')}>模型设置</button>
            </div>
          ) : (
            <p>
              自由对话需要在自己的电脑上运行{' '}
              <a href={repository + '#自定义模型和参考图'} target="_blank" rel="noreferrer">
                本机版 <ArrowUpRight />
              </a>
              。当前页面不会把场景发给模型服务。
            </p>
          )}
        </div>
      )}
      {!settings && history && (
        <div className="conversation">
          <div className="split">
            <b>本次会话</b>
            <IconButton title="收起记录" onClick={() => showHistory(false)}>
              <ChevronDown />
            </IconButton>
          </div>
          {!entries.length && (
            <p className="muted">
              {local
                ? localBridge
                  ? '还没有操作。点击问号查看本地指令。'
                  : '还没有操作。点击「本地指令」查看示例。'
                : '还没有对话。输入描述，让模型修改当前脚本。'}
            </p>
          )}
          {entries.map(({ query, reply, images }, i) => (
            <div key={i}>
              <strong>
                {query}
                {images ? ' · ' + images + ' 张参考图' : ''}
              </strong>
              <p>{reply}</p>
            </div>
          ))}
        </div>
      )}
      {pictures.length || refs.dragging || refs.processing ? null : last && !history ? (
        <button className="reply" onClick={() => showHistory(true)}>
          {last}
        </button>
      ) : (
        <div className="suggestions">
          {s.part && (
            <button
              title="本地快捷操作 · 无需联网"
              onClick={() => s.commit(painted(), full ? 'tiles' : s.selected)}
            >
              <Flower2 />
              {full ? (pink ? '屋顶换回陶土红' : '把屋顶换成樱花粉') : '将所选部件改成粉色'}
            </button>
          )}
          {full && !tree ? (
            <button title="本地快捷操作 · 无需联网" onClick={() => void addTree()}>
              <Trees />
              院子里种一棵樱花树
            </button>
          ) : (
            <button disabled={!s.history.past.length} onClick={() => s.travel('undo')}>
              <Undo2 />
              撤销上一步
            </button>
          )}
        </div>
      )}
      <div className="prompt">
        {localBridge && <ReferenceStrip refs={refs} local={local} />}
        <div className="entry">
          <Sparkles />
          <textarea
            rows={1}
            maxLength={3000}
            aria-label="对话"
            placeholder={
              running
                ? model.name + ' 正在处理…'
                : pictures.length
                  ? imageRequest
                  : local
                    ? '输入本地指令，例如「改成薄荷绿」'
                    : '描述想做的修改，或粘贴参考图…'
            }
            value={question}
            disabled={running || refs.processing}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (!e.nativeEvent.isComposing && e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void send()
              }
            }}
          />
        </div>
        <div className="chatbar">
          <button
            className="cli"
            disabled={running}
            title={localBridge ? '模型设置' : '连接状态与隐私说明'}
            aria-label={localBridge ? '模型设置 · ' + model.name : '本地指令'}
            onClick={() => {
              if (localBridge) configure()
              else {
                setup(!settings)
                showHistory(false)
              }
            }}
          >
            {custom ? <Cloud /> : local ? <CircleHelp /> : <Terminal />}
            <span>{model.name}</span>
            {custom && model.needsKey ? <small>待填密钥</small> : !custom && <i className="dot ready" />}
            {localBridge && <ChevronDown />}
          </button>
          {s.part && (
            <span className="context" title={'当前部件 · ' + s.part.id}>
              @ {label(s.part.id)}
            </span>
          )}
          <div className="chat-actions">
            {localBridge && (
              <>
                <ReferenceControls refs={refs} />
                <IconButton
                  title="本地指令说明"
                  disabled={running}
                  active={settings}
                  onClick={() => {
                    setup(!settings)
                    showHistory(false)
                  }}
                >
                  <CircleHelp />
                </IconButton>
              </>
            )}
            <IconButton
              title="对话记录"
              active={history}
              onClick={() => {
                setup(false)
                showHistory(!history)
                setLast('')
              }}
            >
              <History />
            </IconButton>
            <IconButton
              className="primary send"
              title={
                running
                  ? '停止'
                  : (pictures.length && local) || (custom && model.needsKey)
                    ? '选择模型'
                    : local
                      ? '执行指令'
                      : custom
                        ? '发送给模型'
                        : '发送给 Codex'
              }
              disabled={refs.processing || (!running && !!s.busy)}
              onClick={() =>
                running
                  ? abort.current?.abort()
                  : question.trim() || pictures.length
                    ? void send()
                    : document.querySelector<HTMLTextAreaElement>('.entry textarea')?.focus()
              }
            >
              {running ? (
                <>
                  <LoaderCircle className="spin" />
                  <Square size={10} />
                </>
              ) : (
                <ArrowUp />
              )}
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  )
}
