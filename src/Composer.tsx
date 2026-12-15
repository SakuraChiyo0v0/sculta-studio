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
  Undo2,
} from 'lucide-react'
import { type Studio, message } from './Studio'
import { label, type Change } from './scene'
import { IconButton } from './Panels'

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
  const consent = useRef(false),
    abort = useRef<AbortController | null>(null),
    current = useRef(s)
  current.current = s
  const check = () =>
    fetch('/api/codex', { headers: { 'X-Studio': '1' } })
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
  function color() {
    const edits = { ...s.doc.edits }
    const palette = full
      ? pink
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
    s.commit({ ...s.doc, edits }, full ? 'tiles' : s.selected)
  }
  async function send() {
    const query = question.trim()
    if (!query || running || s.busy) return
    if (state !== 'ready') {
      setup()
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
      if (source !== data.source && !(await now.rewrite(data.source)))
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
  function setup() {
    void check()
    window.alert(
      '当前状态 · ' +
        states[state] +
        '\n\n使用 npm install -g @openai/codex 安装，运行 codex login 登录，再从同一个终端运行 npm run dev 或 npm start。仅支持 127.0.0.1。\n\n发送时 Codex CLI 会将完整脚本、部件名和你的描述提交给模型服务。上方快捷按钮仅在本地执行。',
    )
  }
  return (
    <div className="composer">
      {history && (
        <div className="conversation">
          <div className="split">
            <b>本次会话</b>
            <IconButton title="收起记录" onClick={() => showHistory(false)}>
              <ChevronDown />
            </IconButton>
          </div>
          {!entries.length && <p className="muted">还没有对话。输入描述，让 Codex 修改当前脚本。</p>}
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
            <button title="本地快捷操作 · 无需联网" onClick={color}>
              <Flower2 />
              {full ? (pink ? '屋顶换回陶土红' : '把屋顶换成樱花粉') : '将所选部件改成粉色'}
            </button>
          )}
          {full && !tree ? (
            <button
              title="本地快捷操作 · 无需联网"
              onClick={() =>
                s.apply({ ...s.doc, source: s.doc.source.trimEnd() + '\n' + blossom + '\n' }, 'sakura')
              }
            >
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
            placeholder={running ? 'Codex 正在修改脚本…' : '描述你想对模型做的修改…'}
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
          <button className="cli" title="连接状态与隐私说明" onClick={setup}>
            <Terminal />
            {states[state]}
            <i className={'dot ' + state} />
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
              showHistory(!history)
              setLast('')
            }}
          >
            <History />
          </IconButton>
          <IconButton
            className="primary send"
            title={running ? '停止' : '发送给 Codex'}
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
