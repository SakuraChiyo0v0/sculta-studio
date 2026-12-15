import { useEffect, useState, useRef, type ReactNode, type CSSProperties } from 'react'
import {
  Box,
  Sun,
  SlidersHorizontal,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Folder,
  FolderOpen,
  Focus,
  RotateCcw,
  Search,
  Trash2,
  X,
  Palette,
  Check,
  Plus,
  ChevronUp,
  Hexagon,
  Triangle,
  Copy,
} from 'lucide-react'
import { label, shapes, names, type Part, type Vec, type Shape, type Change } from './scene'
import { type Unit } from './engine/compile'
import type { Lighting } from './appearance'
import { AppearancePanel, MaterialPicker } from './AppearancePanel'

export function IconButton({
  title,
  children,
  onClick,
  active = false,
  disabled = false,
  className = '',
}: {
  title: string
  children: ReactNode
  onClick: () => void
  active?: boolean
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      className={'icon ' + (active ? 'active ' : '') + className}
      disabled={disabled}
      title={title}
      aria-label={title}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
function Sample({ shape }: { shape: Shape }) {
  return (
    <svg className="sample" viewBox="0 0 54 48" aria-hidden>
      {shape === 'box' && (
        <>
          <path d="M8 13 26 4l20 8-18 10z" fill="#b8c7ff" />
          <path d="M8 13v21l20 10V22Z" fill="#859ded" />
          <path d="M28 22v22l18-11V12Z" fill="#5877d4" />
        </>
      )}
      {shape === 'sphere' && (
        <>
          <defs>
            <radialGradient id="ball" cx=".33" cy=".24" r=".76">
              <stop stopColor="#ffcfaf" />
              <stop offset=".66" stopColor="#ff9a68" />
              <stop offset="1" stopColor="#d66843" />
            </radialGradient>
          </defs>
          <circle cx="27" cy="24" r="19" fill="url(#ball)" />
        </>
      )}
      {shape === 'cylinder' && (
        <>
          <defs>
            <linearGradient id="cyl">
              <stop stopColor="#58c7b0" />
              <stop offset=".26" stopColor="#8be0ca" />
              <stop offset="1" stopColor="#209980" />
            </linearGradient>
          </defs>
          <path d="M10 12v24a17 7 0 0 0 34 0V12Z" fill="url(#cyl)" />
          <ellipse cx="27" cy="12" rx="17" ry="7" fill="#a3e8d9" />
        </>
      )}
      {shape === 'cone' && (
        <>
          <defs>
            <linearGradient id="gold">
              <stop stopColor="#efa549" />
              <stop offset=".27" stopColor="#ffda81" />
              <stop offset="1" stopColor="#d68820" />
            </linearGradient>
          </defs>
          <path d="M27 3 8 35a19 8 0 0 0 38 0Z" fill="url(#gold)" />
        </>
      )}
      {shape === 'torus' && (
        <>
          <defs>
            <linearGradient id="ring" x2=".34" y2="1">
              <stop stopColor="#ddc4ff" />
              <stop offset=".5" stopColor="#ac88e7" />
              <stop offset="1" stopColor="#8358c3" />
            </linearGradient>
          </defs>
          <g transform="rotate(-28 27 24)" strokeWidth="10.5" fill="none">
            <ellipse cx="26" cy="26" rx="17" ry="10.6" stroke="#8557c4" />
            <ellipse cx="27" cy="23" rx="17" ry="10.6" stroke="url(#ring)" />
          </g>
        </>
      )}
      {shape === 'wedge' && (
        <>
          <path d="m10 10 16-6 16 5 5 7-17 6-17-5Z" fill="#a7d9ef" />
          <path d="M10 10v21l3 6V17Z" fill="#65afd9" />
          <path d="m13 17 17 5v21l-17-6Z" fill="#77c0ea" />
          <path d="m30 22 17-6v20l-17 7Z" fill="#428dbb" />
        </>
      )}
    </svg>
  )
}
type TreeProps = {
  parts: Part[]
  selected: string
  pick: (id: string) => void
  hidden: string[]
  hide: (ids: string[]) => void
  add: (s: Shape) => void
  focus: (id: string) => void
}
export function SceneTree({ parts, selected, pick, hidden, hide, add, focus }: TreeProps) {
  const [filter, setFilter] = useState(''),
    [search, setSearch] = useState(false),
    [library, setLibrary] = useState(true)
  const [expanded, toggle] = useState<string[]>(['Roof', 'Scene'])
  const groups = new Map<string, Part[]>()
  for (const p of parts) {
    if (
      filter &&
      ![p.id, p.group, label(p.id), label(p.group)]
        .join(' ')
        .toLowerCase()
        .includes(filter.trim().toLowerCase())
    )
      continue
    const rows = groups.get(p.group) || []
    rows.push(p)
    groups.set(p.group, rows)
  }
  const group = parts.find((p) => p.id === selected)?.group
  useEffect(() => {
    if (!group) return
    toggle((s) => (s.includes(group) ? s : [...s, group]))
  }, [selected, group])
  const visible = !!group && expanded.includes(group)
  useEffect(() => {
    if (visible) document.querySelector('.row.selected')?.scrollIntoView({ block: 'nearest' })
  }, [visible, selected])
  const first = ['Roof', 'Home', 'Front', 'Porch', 'Ground', 'Plants', 'Extras']
  const rank = (g: string) => (first.includes(g) ? first.indexOf(g) : 10)
  return (
    <aside className="left side">
      <div className="side-top">
        {search ? (
          <input
            className="filter"
            placeholder="搜索部件"
            value={filter}
            autoFocus
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setSearch(false)
                setFilter('')
              }
            }}
          />
        ) : (
          <>
            <b>场景</b>
            <span className="count">{parts.length}</span>
          </>
        )}
        <IconButton
          title={search ? '关闭搜索' : '搜索部件'}
          onClick={() => {
            setSearch(!search)
            setFilter('')
          }}
        >
          {search ? <X /> : <Search />}
        </IconButton>
      </div>
      <div className="tree">
        {[...groups]
          .sort(([a], [b]) => rank(a) - rank(b))
          .map(([g, list]) => {
            const opened = expanded.includes(g) || Boolean(filter)
            const ids = list.map((p) => p.id),
              none = ids.every((id) => hidden.includes(id))
            const groupName = g.split('/').map(label).join(' / ')
            return (
              <section key={g}>
                <div className={'row head ' + (none ? 'dim' : '')}>
                  <button
                    onClick={() => toggle((s) => (s.includes(g) ? s.filter((n) => n !== g) : [...s, g]))}
                    aria-expanded={opened}
                  >
                    {opened ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                    {opened ? <FolderOpen /> : <Folder />}
                    <span>{groupName}</span>
                  </button>
                  <IconButton title={(none ? '显示' : '隐藏') + groupName} onClick={() => hide(ids)}>
                    {none ? <EyeOff /> : <Eye />}
                  </IconButton>
                </div>
                {opened && (
                  <div className="items">
                    {list
                      .sort((a, b) =>
                        a.id === 'tiles'
                          ? -1
                          : b.id === 'tiles'
                            ? 1
                            : a.id === 'ridge'
                              ? -1
                              : b.id === 'ridge'
                                ? 1
                                : 0,
                      )
                      .map((p) => {
                        const off = hidden.includes(p.id)
                        return (
                          <div
                            key={p.id}
                            className={
                              'row part ' + (selected === p.id ? 'selected ' : '') + (off ? 'dim' : '')
                            }
                          >
                            <button
                              title={p.id}
                              onClick={() => pick(p.id)}
                              onDoubleClick={() => focus(p.id)}
                            >
                              <Box />
                              <span>{label(p.id)}</span>
                            </button>
                            <IconButton
                              title={(off ? '显示' : '隐藏') + label(p.id)}
                              onClick={() => hide([p.id])}
                            >
                              {off ? <EyeOff /> : <Eye />}
                            </IconButton>
                          </div>
                        )
                      })}
                  </div>
                )}
              </section>
            )
          })}
        {!groups.size && <p className="muted">{filter ? '没有匹配的部件' : '从下方添加几何体'}</p>}
      </div>
      <div className="library">
        <button className="libhead" onClick={() => setLibrary((v) => !v)}>
          <b>基础几何体</b>
          {library ? <ChevronDown /> : <ChevronUp />}
        </button>
        {library && (
          <div className="shapes">
            {shapes.map((s) => (
              <button key={s} onClick={() => add(s)} title={'添加' + names[s]}>
                <Sample shape={s} />
                <span>{names[s]}</span>
                <Plus />
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
function Section({
  title,
  children,
  reset,
}: {
  title: string
  children: ReactNode
  reset?: () => void
}) {
  const [expanded, set] = useState(true)
  return (
    <section className="section">
      <div className="section-head">
        <button onClick={() => set(!expanded)} aria-expanded={expanded}>
          {expanded ? <ChevronDown /> : <ChevronRight />}
          {title}
        </button>
        {reset && (
          <IconButton title={'重置' + title} onClick={reset}>
            <RotateCcw />
          </IconButton>
        )}
      </div>
      {expanded && children}
    </section>
  )
}
function NumberField({
  axis,
  value,
  onChange,
  name,
}: {
  axis: string
  value: number
  onChange: (v: number) => void
  name: string
}) {
  const [text, set] = useState('')
  const [focus, setFocus] = useState(false)
  const cancel = useRef(false)
  return (
    <label className="number">
      <i className={'axis ' + axis}>{axis}</i>
      <input
        inputMode="decimal"
        aria-label={name + axis}
        value={focus ? text : String(+value.toFixed(4))}
        onFocus={(e) => {
          cancel.current = false
          set(String(value))
          setFocus(true)
          e.target.select()
        }}
        onChange={(e) => set(e.target.value)}
        onBlur={() => {
          setFocus(false)
          if (
            !cancel.current &&
            text.trim() &&
            isFinite(+text) &&
            Math.abs(+text) <= 1e7 &&
            +text !== value
          )
            onChange(+text)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
          if (e.key === 'Escape') {
            cancel.current = true
            set(String(value))
            setFocus(false)
            e.currentTarget.blur()
          }
        }}
      />
    </label>
  )
}
const colors = ['#F6E5C1', '#DD9C62', '#D3543C', '#F5A8BE', '#8BA878', '#498D99', '#6C7EE1', '#41465D']
type Edit = (v: Change, preview?: boolean) => void
type InspectProps = {
  lighting: Lighting
  relight: (value: Lighting, preview?: boolean) => void
  part: Part | undefined
  value: Change | undefined
  unit: Unit
  edit: Edit
  remove: () => void
  focus: () => void
  copy: () => void
}
export function Inspector({
  part: p,
  value: v,
  unit,
  edit,
  remove,
  focus,
  copy,
  lighting,
  relight,
}: InspectProps) {
  const [environment, setEnvironment] = useState(false)
  const side = useRef<HTMLElement>(null)
  function tab(env: boolean) {
    setEnvironment(env)
    if (side.current) side.current.scrollTop = 0
  }
  const [hex, setHex] = useState('')
  useEffect(() => setHex(v?.color.toUpperCase() || ''), [v?.color, p?.id])
  return (
    <aside className="right side" ref={side}>
      <div className="side-top inspector-tabs">
        <button aria-pressed={!environment} onClick={() => tab(false)}>
          <SlidersHorizontal />
          属性
        </button>
        <button aria-pressed={environment} onClick={() => tab(true)}>
          <Sun />
          环境
        </button>
        <IconButton title="聚焦所选部件 (F)" disabled={!p} onClick={focus}>
          <Focus />
        </IconButton>
      </div>
      {environment ? (
        <AppearancePanel value={lighting} change={relight} />
      ) : !p || !v ? (
        <div className="empty">
          <Box size={35} />
          <b>未选中部件</b>
          <span>在视口或场景树中选择部件</span>
        </div>
      ) : (
        <>
          <div className="obj">
            <span className="badge">
              <Box />
            </span>
            <strong title={p.id}>{label(p.id)}</strong>
            <IconButton title="复制部件 (Ctrl+D)" onClick={copy}>
              <Copy />
            </IconButton>
            <IconButton title="删除部件 (Del)" onClick={remove}>
              <Trash2 />
            </IconButton>
          </div>
          <Section
            title="变换"
            reset={() => edit({ ...v, position: p.position, rotation: p.rotation, scale: p.scale })}
          >
            {(['position', 'rotation', 'scale'] as const).map((key, i) => {
              const text = ['位置', '旋转', '缩放'][i]
              return (
                <div className="field" key={key}>
                  <div className="fieldlabel">
                    <span>{text}</span>
                    <small>{[unit, '°', ''][i]}</small>
                  </div>
                  <div className="fields">
                    {['X', 'Y', 'Z'].map((a, k) => (
                      <NumberField
                        key={a + p.id}
                        axis={a}
                        value={v[key][k]}
                        name={text}
                        onChange={(n) => {
                          const next = [...v[key]] as Vec
                          next[k] = key === 'scale' ? Math.max(0.001, n) : n
                          edit({ ...v, [key]: next })
                        }}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </Section>
          <Section
            title="材质"
            reset={() => edit({ ...v, color: p.color, rough: p.rough, metal: p.metal })}
          >
            <div className="field">
              <MaterialPicker value={v} apply={edit} />
              <div className="fieldlabel">基础色</div>
              <div className="colorfield">
                <label className="picker" style={{ background: v.color }}>
                  <input
                    type="color"
                    aria-label="颜色"
                    value={v.color}
                    onChange={(e) => edit({ ...v, color: e.target.value })}
                  />
                </label>
                <input
                  className="hex"
                  aria-label="色值"
                  value={hex}
                  maxLength={7}
                  onChange={(e) => setHex(e.target.value)}
                  onBlur={() => {
                    const raw = hex.replace(/^#/, '')
                    if (/^[a-f0-9]{6}$/i.test(raw)) edit({ ...v, color: '#' + raw.toLowerCase() })
                    else setHex(v.color.toUpperCase())
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                />
                <Palette size={16} />
              </div>
              <div className="swatches">
                {colors.map((c) => (
                  <button
                    title={c}
                    key={c}
                    aria-label={c}
                    onClick={() => edit({ ...v, color: c.toLowerCase() })}
                    style={{ background: c }}
                  >
                    {v.color.toLowerCase() === c.toLowerCase() && <Check size={13} />}
                  </button>
                ))}
              </div>
            </div>
            {(['rough', 'metal'] as const).map((k, i) => (
              <label key={k} className="slider">
                <span>{i ? '金属度' : '粗糙度'}</span>
                <input
                  aria-label={i ? '金属度' : '粗糙度'}
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={v[k]}
                  style={{ '--value': v[k] * 100 + '%' } as CSSProperties}
                  onChange={(e) => edit({ ...v, [k]: +e.target.value }, true)}
                  onPointerUp={(e) => edit({ ...v, [k]: +e.currentTarget.value })}
                  onBlur={(e) => edit({ ...v, [k]: +e.target.value })}
                  onKeyUp={(e) => edit({ ...v, [k]: +e.currentTarget.value })}
                />
                <output>{v[k].toFixed(2)}</output>
              </label>
            ))}
          </Section>
          <Section title="网格信息">
            <div className="stats">
              <span>
                <Hexagon />
                顶点
              </span>
              <strong>{p.vertices.toLocaleString()}</strong>
              <span>
                <Triangle />
                三角面
              </span>
              <strong>{p.triangles.toLocaleString()}</strong>
            </div>
          </Section>
        </>
      )}
    </aside>
  )
}
