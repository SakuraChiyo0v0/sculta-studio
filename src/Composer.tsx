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
  Undo2,
} from 'lucide-react'
import { type Studio, message } from './Studio'
import { label, type Change } from './scene'
import { IconButton } from './Panels'

import { localBridge, repository } from './environment'
import { parseCommand } from './commands'
import './composer.css'

const blossom = [
  'sakura_trunk = cone(0.157,0.08,2.31,segs=9) | move(4.97,-1.94,1.155) | color(0.4,0.2,0.14) | group("Sakura")',
  'sakura = icosphere(0.93,subdiv=1) | move(4.97,-1.94,2.62) | color(1,0.565,0.674) | group("Sakura")',
  'sakura_top = icosphere(0.74,subdiv=1) | move(4.82,-1.94,3.22) | color(1,0.74,0.80) | group("Sakura")',
  'sakura_side = icosphere(0.61,subdiv=1) | move(5.48,-2.38,2.52) | color(1,0.68,0.75) | group("Sakura")',
  'sakura_left = icosphere(0.68,subdiv=1) | move(4.38,-1.89,2.37) | color(0.91,0.45,0.59) | group("Sakura")',
].join('\n')
const states = {
  ready: 'Codex CLI',
  missing: '未检测到 Codex',
  login: 'Codex 待登录',
  offline: '本地模式',
}
type Entry = { query: string; reply: string }
export default function Composer({ s }: { s: Studio }) {
  const [state, setState] = useState<keyof typeof states>('offline')
  const [question, set] = useState(''),
    [running, setRunning] = useState(false),
    [history, showHistory] = useState(false)
  const [entries, log] = useState<Entry[]>([]),
    [last, setLast] = useState('')
  const [settings, setup] = useState(false)
  const [offline, setOffline] = useState(!localBridge)
  const local = state !== 'ready' || offline
  const consent = useRef(false),
    abort = useRef<AbortController | null>(null),
    current = useRef(s)
  current.current = s
  const check = () =>
    !localBridge
      ? undefined
      : fetch('/api/codex', { headers: { 'X-Studio': '1' } })
          .then((r) => r.json())
          .then((r) => setState(r.state in states ? r.state : 'offline'))
          .catch(() => setState('offline'))
  useEffect(() => {
    void check()
    return () => abort.current?.abort()
  }, [])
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
    const query = question.trim()
    if (!query || running || s.busy) return
    if (local || !localBridge) {
      await runLocal(query)
      return
    }
    if (
      !consent.current &&
      !window.confirm(
        '本次页面会话将通过本机 Codex CLI 向模型服务发送当前完整脚本、所选部件名和你的描述，可能计入账号用量。请勿提交敏感内容。继续吗？',
      )
    )
      return
    consent.current = true
    const source = s.source()
    setRunning(true)
    setLast('')
    showHistory(false)
    abort.current = new AbortController()
    try {
      const r = await fetch('/api/codex', {
        method: 'POST',
        headers: { 'X-Studio': '1', 'Content-Type': 'application/json' },
        body: JSON.stringify({ source, request: query, selected: s.selected }),
        signal: abort.current.signal,
      })
      const data = await r.json()
      if (!r.ok) throw Error(data.error || 'Codex 请求失败')
      const now = current.current
      if (
        now.doc !== s.doc ||
        now.busy ||
        now.preview !== now.doc ||
        document.querySelector('.modal.code')
      )
        throw Error('场景已变更或正在编辑源码，请确认后重新发送。')
      if (source !== data.source && !(await now.rewrite(data.source, now.selected, '应用 Codex 修改前')))
        throw Error('未应用修改，原场景已保留。')
      const reply = data.summary || '已应用修改'
      log((list) => [{ query, reply }, ...list].slice(0, 20))
      setLast(reply)
      set('')
    } catch (e) {
      if (!abort.current?.signal.aborted) s.setError(message(e))
    } finally {
      setRunning(false)
      abort.current = null
    }
  }
  return (
    <div className="composer">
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
                  setOffline(true)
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
            <>
              <div className="split">
                <b>{states[state]}</b>
                <button onClick={() => void check()}>刷新连接</button>
              </div>
              {state === 'ready' ? (
                <button
                  className="switch-mode"
                  onClick={() => {
                    setOffline(!offline)
                    setup(false)
                  }}
                >
                  {offline ? '使用 Codex 对话' : '切换到本地指令'}
                </button>
              ) : (
                <p>
                  运行 <code>npm install -g @openai/codex</code> 并执行 <code>codex login</code>
                  ，重新启动本机服务。
                </p>
              )}
              <p>主动发送给 Codex 时会提交整份脚本、所选部件名和描述。请勿包含敏感信息。</p>
            </>
          ) : (
            <p>
              自由对话需要在自己的电脑上运行{' '}
              <a href={repository + '#接入-codex'} target="_blank" rel="noreferrer">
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
                ? '还没有操作。点击「本地指令」查看示例。'
                : '还没有对话。输入描述，让 Codex 修改当前脚本。'}
            </p>
          )}
          {entries.map(({ query, reply }, i) => (
            <div key={i}>
              <strong>{query}</strong>
              <p>{reply}</p>
            </div>
          ))}
        </div>
      )}
      {last && !history ? (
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
        <div className="entry">
          <Sparkles />
          <textarea
            rows={1}
            maxLength={3000}
            aria-label="对话"
            placeholder={
              running
                ? 'Codex 正在修改脚本…'
                : local
                  ? '输入本地指令，例如「改成薄荷绿」'
                  : '描述你想对模型做的修改…'
            }
            value={question}
            disabled={running}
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
            title="连接状态与隐私说明"
            onClick={() => {
              setup(!settings)
              showHistory(false)
            }}
          >
            {local ? <CircleHelp /> : <Terminal />}
            {local ? '本地指令' : states[state]}
            <i className={'dot ' + (local ? 'ready' : state)} />
          </button>
          {s.part && (
            <span className="context" title={'当前部件 · ' + s.part.id}>
              @ {label(s.part.id)}
            </span>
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
            title={running ? '停止' : local ? '执行指令' : '发送给 Codex'}
            onClick={() =>
              running
                ? abort.current?.abort()
                : question.trim()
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
  )
}
