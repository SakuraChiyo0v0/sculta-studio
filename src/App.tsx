import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownToLine,
  Check,
  ChevronDown,
  CodeXml,
  FilePlus2,
  FolderOpen,
  House,
  Radio,
  Undo2,
  Redo2,
  Keyboard,
  MousePointer2,
  Move3d,
  Rotate3d,
  Scale3d,
  Scan,
  Grid2x2,
  Armchair,
  X,
  LoaderCircle,
  PenLine,
  FileCode2,
  Box,
  Play,
  Triangle,
  Boxes,
  CloudOff,
  View,
  Mouse,
  PanelLeft,
  PanelRight,
  Github,
  History,
  Folders,
  Image as ImageIcon,
} from 'lucide-react'
import { design } from './scene'
import { daylight } from './appearance'
import { importFile } from './projectFile'
import { scenes, useStudio, message } from './Studio'
import { SceneTree, Inspector, IconButton } from './Panels'
import type { CameraPose } from './viewport'
import Composer from './Composer'
import { useModel } from './ai/session'
import { LibraryDialog } from './LibraryDialog'
import { playground, repository } from './environment'
const tools = [
  ['select', '选择 (V)', MousePointer2],
  ['translate', '移动 (G)', Move3d],
  ['rotate', '旋转 (R)', Rotate3d],
  ['scale', '缩放 (S)', Scale3d],
] as const
const views = { iso: '轴测视图', front: '正视图', right: '右视图', top: '顶视图' }
const exports = [
  ['project', 'Studio 项目', '变换、材质、显隐和环境'],
  ['sculta', 'Sculta 源码', '全部部件 · 可继续编辑'],
  ['png', '场景图片', '2400 × 1800 · 无网格'],
  ['transparent', '透明 PNG', '2400 × 1800 · 透明背景'],
  ['glb', 'glTF 二进制', '材质和分组 · Blender'],
  ['stl', 'STL', '三维打印'],
  ['3mf', '3MF', '增材制造'],
  ['obj', 'Wavefront OBJ', '通用网格'],
  ['step', 'STEP', '多面体模型'],
] as const
const bindings = [
  ['旋转视角', '左键拖动'],
  ['平移视角', '右键拖动'],
  ['缩放视角', '鼠标滚轮'],
  ['选择 / 移动 / 旋转 / 缩放', 'V / G / R / S'],
  ['聚焦部件', 'F 或双击'],
  ['重置视角', 'Home'],
  ['复制 / 删除', 'Ctrl D / Del'],
  ['撤销 / 重做', 'Ctrl Z / Ctrl Shift Z'],
  ['导出源码', 'Ctrl S'],
  ['保存与恢复版本', 'Ctrl Shift S'],
  ['应用脚本', 'Ctrl Enter'],
]
export default function App() {
  const s = useStudio()
  const assistant = useModel()
  const { doc, model, selected, tool, part, view } = s
  const [menu, open] = useState(''),
    [dialog, show] = useState(''),
    [code, setCode] = useState('')
  const [drawer, setDrawer] = useState(''),
    [camera, pose] = useState<CameraPose>('iso')
  const file = useRef<HTMLInputElement>(null),
    lines = useRef<HTMLPreElement>(null)
  const busy = !!s.busy
  const toggle = (key: string) => open((m) => (m === key ? '' : key))
  const focus = (id = selected) => view.current?.focus(id)
  const setView = (v: CameraPose) => {
    view.current?.view(v)
    pose(v)
    open('')
  }
  function openDoc(next: typeof doc) {
    open('')
    setDrawer('')
    void s.switchProject(next).then((ok) => {
      if (ok) {
        pose('iso')
        s.setTool('select')
      }
    })
  }
  function closeDialog() {
    if (busy || (dialog === 'code' && code !== s.source() && !window.confirm('放弃未应用的代码修改？')))
      return
    show('')
    s.setError('')
  }
  async function applyCode() {
    if (await s.rewrite(code)) {
      show('')
      s.setNotice('脚本已应用')
    }
  }
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      if (!(e.target as Element).closest('.dropdown')) open('')
    }
    const keys = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase(),
        mod = e.ctrlKey || e.metaKey
      if (e.isComposing || busy || document.querySelector('.model-dialog[open],.reference-zoom[open]'))
        return
      if (dialog === 'library' || dialog === 'versions') return
      if (dialog) {
        if (key === 'escape') closeDialog()
        if (dialog === 'code' && mod && key === 'enter') {
          e.preventDefault()
          void applyCode()
        }
        return
      }
      if ((e.target as HTMLElement)?.matches('input,textarea')) return
      if (mod) {
        if (!['z', 'y', 'd', 's'].includes(key)) return
        e.preventDefault()
        if (key === 'd') void s.copy()
        else if (key === 's' && e.shiftKey) show('versions')
        else if (key === 's') void s.output('sculta')
        else s.travel(key === 'y' || e.shiftKey ? 'redo' : 'undo')
      } else if (key === 'escape') {
        open('')
        setDrawer('')
        s.setTool('select')
        s.setError('')
      } else if (key === 'f') focus()
      else if (key === 'home') setView('iso')
      else if (key === 'delete') s.remove()
      else if (['v', 'g', 'r', 's'].includes(key)) s.setTool(tools['vgrs'.indexOf(key)][0])
    }
    window.addEventListener('keydown', keys)
    window.addEventListener('pointerdown', dismiss)
    return () => {
      window.removeEventListener('keydown', keys)
      window.removeEventListener('pointerdown', dismiss)
    }
  })
  const triangles = s.parts.reduce((acc, p) => acc + (doc.hidden.includes(p.id) ? 0 : p.triangles), 0)
  const error = s.error && (
    <div className="error" role="alert">
      <span>{s.error}</span>
      <IconButton title="关闭错误" onClick={() => s.setError('')}>
        <X />
      </IconButton>
    </div>
  )
  return (
    <div className={'studio ' + (drawer ? 'show-' + drawer : '')}>
      <header>
        <div className="brand">
          <img src={import.meta.env.BASE_URL + 'mark.svg'} alt="" />
          <strong>
            Sculta <span>Studio</span>
          </strong>
        </div>
        <i className="divider" />
        <div className="dropdown">
          <button className="project" onClick={() => toggle('file')}>
            {s.saved === false && (
              <span className="storage-warning" title="保存失败，请导出项目">
                <CloudOff />
              </span>
            )}
            <strong>{doc.title}</strong>
            <ChevronDown />
          </button>
          {menu === 'file' && (
            <div className="menu filemenu">
              {playground && (
                <a className="github-link" href={repository} target="_blank" rel="noreferrer">
                  <Github /> GitHub · 查看源码
                </a>
              )}
              <button
                onClick={() => {
                  open('')
                  show('library')
                }}
              >
                <Folders />
                我的项目
              </button>
              <button
                onClick={() => {
                  open('')
                  show('versions')
                }}
              >
                <History />
                版本记录
              </button>
              <hr />
              <button onClick={() => openDoc(scenes[2])}>
                <FilePlus2 />
                新建项目
              </button>
              <button
                onClick={() => {
                  open('')
                  file.current?.click()
                }}
              >
                <FolderOpen />
                打开项目或 .sculta 文件
              </button>
              <button
                onClick={() => {
                  open('')
                  const title = window.prompt('项目名称', doc.title)?.trim().slice(0, 60)
                  if (title && title !== doc.title) s.commit({ ...doc, title })
                }}
              >
                <PenLine />
                重命名
              </button>
              <hr />
              <small>打开示例</small>
              <button onClick={() => openDoc(scenes[0])}>
                <House />
                山麓小屋
              </button>
              <button
                onClick={async () =>
                  openDoc(design((await import('../examples/interior.sculta?raw')).default, '小屋内饰'))
                }
              >
                <Armchair />
                小屋内饰
              </button>
              <button onClick={() => openDoc(scenes[1])}>
                <Radio />
                复古收音机
              </button>
            </div>
          )}
        </div>
        <input
          hidden
          ref={file}
          aria-label="导入项目或脚本"
          type="file"
          accept=".sculta,.txt,.studio.json,.json"
          onChange={async (e) => {
            const f = e.target.files?.[0]
            e.target.value = ''
            if (!f) return
            try {
              openDoc(await importFile(f))
            } catch (e) {
              s.setError(message(e))
            }
          }}
        />
        <button className="saved" title="查看项目和版本" onClick={() => show('library')}>
          {s.saved === null ? (
            '正在保存…'
          ) : s.saved ? (
            <>
              <Check />
              已保存到本机
            </>
          ) : (
            <>
              <CloudOff />
              保存失败，请导出项目
            </>
          )}
        </button>
        <div className="push" />
        {playground && (
          <a
            href={repository}
            className="github-link github-top"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 源码"
          >
            <Github />
            GitHub
          </a>
        )}
        <IconButton
          title="版本记录 (Ctrl+Shift+S)"
          className="version-button"
          onClick={() => show('versions')}
        >
          <History />
        </IconButton>
        <IconButton
          title="撤销 (Ctrl+Z)"
          disabled={!s.history.past.length || busy}
          onClick={() => s.travel('undo')}
        >
          <Undo2 />
        </IconButton>
        <IconButton
          title="重做 (Ctrl+Shift+Z)"
          disabled={!s.history.future.length || busy}
          onClick={() => s.travel('redo')}
        >
          <Redo2 />
        </IconButton>
        <i className="divider" />
        <button
          className="codebtn"
          title="编辑代码"
          onClick={() => {
            setCode(s.source())
            show('code')
          }}
        >
          <CodeXml />
          <span>代码</span>
        </button>
        <div className="dropdown">
          <button className="primary export" onClick={() => toggle('export')}>
            <ArrowDownToLine />
            导出
            <ChevronDown />
          </button>
          {menu === 'export' && (
            <div className="menu exportmenu">
              <small>模型仅导出可见部件</small>
              {exports.map(([ext, name, detail]) => (
                <button
                  key={ext}
                  onClick={() => {
                    open('')
                    void s.output(ext)
                  }}
                >
                  {ext === 'project' ? (
                    <Folders />
                  ) : ext === 'sculta' ? (
                    <FileCode2 />
                  ) : ext === 'png' || ext === 'transparent' ? (
                    <ImageIcon />
                  ) : (
                    <Box />
                  )}
                  <span>
                    {name}
                    <small>{detail}</small>
                  </span>
                  <kbd>.{ext === 'transparent' ? 'png' : ext === 'project' ? 'studio.json' : ext}</kbd>
                </button>
              ))}
            </div>
          )}
        </div>
      </header>
      {drawer && <button className="scrim" aria-label="关闭侧栏" onClick={() => setDrawer('')} />}
      <SceneTree
        key={s.project}
        parts={s.parts}
        selected={selected}
        pick={s.pick}
        focus={focus}
        hidden={doc.hidden}
        hide={s.hide}
        add={(shape) => {
          void s.add(shape)
          setDrawer('')
        }}
      />
      <main>
        <div className="viewport" ref={s.canvas}>
          <div className="axis-widget" aria-label="方向">
            {['X', 'Y', 'Z'].map((a, i) => (
              <button
                key={a}
                title={['右视图', '正视图', '顶视图'][i]}
                className={'axis ' + a}
                data-axis={i}
                onClick={() => setView((['right', 'front', 'top'] as const)[i])}
              >
                <i />
                <b>{a}</b>
              </button>
            ))}
          </div>
        </div>
        <div className="toolbar">
          {tools.map(([mode, title, Icon]) => (
            <IconButton key={mode} title={title} active={mode === tool} onClick={() => s.setTool(mode)}>
              <Icon fill={mode === 'select' ? 'currentColor' : 'none'} />
            </IconButton>
          ))}
          <i className="divider" />
          <IconButton title="重置视角 (Home)" onClick={() => setView('iso')}>
            <Scan />
          </IconButton>
          <IconButton
            title={s.grid ? '隐藏网格' : '显示网格'}
            className={s.grid ? 'enabled' : ''}
            onClick={() => s.setGrid(!s.grid)}
          >
            <Grid2x2 />
          </IconButton>
        </div>
        <div className="dropdown viewmenu">
          <button title="切换视角" onClick={() => toggle('view')}>
            <View />
            {views[camera]}
            <ChevronDown />
          </button>
          {menu === 'view' && (
            <div className="menu">
              {(Object.keys(views) as CameraPose[]).map((v) => (
                <button key={v} onClick={() => setView(v)}>
                  {views[v]}
                </button>
              ))}
            </div>
          )}
        </div>
        <IconButton className="mobile tree-toggle" title="场景树" onClick={() => setDrawer('left')}>
          <PanelLeft />
        </IconButton>
        <IconButton className="mobile panel-toggle" title="部件属性" onClick={() => setDrawer('right')}>
          <PanelRight />
        </IconButton>
        <Composer s={s} key={s.project} model={assistant} />
        {s.notice && !s.error && (
          <div className="notice" role="status">
            {s.notice}
          </div>
        )}
        {!dialog && error}
      </main>
      <Inspector
        lighting={s.preview.lighting ?? daylight}
        relight={s.relight}
        part={part}
        value={s.value}
        unit={model?.unit || 'm'}
        edit={s.edit}
        remove={s.remove}
        copy={() => void s.copy()}
        focus={() => focus()}
      />
      <footer>
        <div className="engine">
          <i className={'dot ' + (busy ? '' : model ? 'ready' : 'bad')} />
          Sculta WASM<span>{busy ? '计算中' : model ? '就绪' : '未就绪'}</span>
        </div>
        <i className="divider" />
        <span>
          <Boxes />
          {s.parts.length} 个部件
        </span>
        <span>
          <Triangle />
          {triangles.toLocaleString()} 三角面
        </span>
        <span className="time">{model?.time ?? 0} ms</span>
        {!!model?.warnings.length && (
          <button className="warn" onClick={() => s.setError(model.warnings.join('\n'))}>
            {model.warnings.length} 条提示
          </button>
        )}
        <div className="push" />
        {playground && (
          <a className="license" target="_blank" rel="noreferrer" href="./licenses.txt">
            开源许可
          </a>
        )}
        <span className="tips">
          <Mouse />
          左键旋转 · 右键平移 · 滚轮缩放
        </span>
        <button className="help" onClick={() => show('keys')}>
          <Keyboard />
          快捷键
        </button>
      </footer>
      {(dialog === 'library' || dialog === 'versions') && (
        <LibraryDialog
          s={s}
          initial={dialog}
          close={closeDialog}
          opened={() => {
            show('')
            pose('iso')
            open('')
            setDrawer('')
          }}
        />
      )}
      {(dialog === 'code' || dialog === 'keys') && (
        <div className="overlay">
          <div role="dialog" aria-modal="true" className={'modal ' + dialog}>
            <div className="split">
              <b>
                {dialog === 'code' ? (
                  <>
                    <CodeXml />
                    {doc.title}.sculta
                  </>
                ) : (
                  <>
                    <Keyboard />
                    快捷键
                  </>
                )}
              </b>
              <IconButton title="关闭" onClick={closeDialog}>
                <X />
              </IconButton>
            </div>
            {dialog === 'code' ? (
              <>
                <div className="editor">
                  <pre ref={lines}>
                    {code
                      .split('\n')
                      .map((_, i) => i + 1)
                      .join('\n')}
                  </pre>
                  <textarea
                    autoFocus
                    aria-label="Sculta 源码"
                    spellCheck={false}
                    wrap="off"
                    value={code}
                    onScroll={(e) => {
                      if (lines.current) lines.current.scrollTop = e.currentTarget.scrollTop
                    }}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>
                {error}
                <div className="modalbar">
                  <span>应用后以新脚本为变换基准</span>
                  <button onClick={closeDialog}>取消</button>
                  <button className="primary" onClick={applyCode}>
                    <Play />
                    应用脚本
                  </button>
                </div>
              </>
            ) : (
              <div className="bindings">
                {bindings.map(([a, b]) => (
                  <div className="split" key={a}>
                    {a}
                    <kbd>{b}</kbd>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {busy && (
        <div className="wait">
          <div>
            <LoaderCircle className="spin" />
            {s.busy}
          </div>
        </div>
      )}
    </div>
  )
}
