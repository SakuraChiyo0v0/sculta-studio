import { useState, useEffect, useRef } from 'react'
import {
  Archive,
  Box,
  Clock3,
  Copy,
  Ellipsis,
  FolderOpen,
  GitBranch,
  History,
  LoaderCircle,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import type { Entry } from './library'
import { type Studio, message } from './Studio'
import { IconButton } from './Panels'
import './library.css'

export type LibraryTab = 'library' | 'versions'
type Props = { s: Studio; initial: LibraryTab; close: () => void; opened: () => void }
const formatter = new Intl.DateTimeFormat('zh-CN', {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})
export function LibraryDialog({ s, initial, close, opened }: Props) {
  const [tab, setTab] = useState(initial),
    [list, setList] = useState<Entry[]>([])
  const [loading, load] = useState(true),
    [fault, fail] = useState(''),
    [search, find] = useState(''),
    [name, setName] = useState('')
  const [options, menu] = useState('')
  const projects = tab === 'library',
    root = useRef<HTMLDialogElement>(null)
  const refresh = async () => {
    const id = s.library.current?.id
    if (!projects && !id) throw Error('当前项目尚未保存，请先导出项目。')
    setList(await s.library.list(projects ? '' : id))
  }
  async function act(task: () => Promise<void>) {
    menu('')
    load(true)
    fail('')
    try {
      await task()
    } catch (e) {
      fail(message(e))
    } finally {
      load(false)
    }
  }
  useEffect(() => {
    const modal = root.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  useEffect(() => {
    find('')
    setList([])
    void act(async () => {
      await s.captureCover()
      await refresh()
    })
  }, [tab])
  async function open(item: Entry, copy = false) {
    if (projects && item.id === s.project && !copy) {
      close()
      return
    }
    const record = await s.library.read(item.id)
    if (!projects && !copy && !window.confirm('恢复「' + item.name + '」？恢复前会自动保存当前版本。'))
      return
    const ok = copy
      ? await s.switchProject({ ...record.doc, title: record.doc.title + ' 副本' })
      : projects
        ? await s.switchProject(record.doc, record.entry)
        : await s.restoreVersion(record)
    if (ok) {
      opened()
      if (!projects && !copy) s.setNotice('已恢复「' + item.name + '」')
    }
  }
  const matches = list.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase()))
  const disabled = loading || !!s.busy
  return (
    <dialog
      ref={root}
      className="shelf"
      aria-label="本机项目库"
      onCancel={(e) => {
        e.preventDefault()
        if (!disabled) close()
      }}
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('.shelf-actions')) menu('')
      }}
    >
      <div className="shelf-head">
        <button disabled={disabled} className={projects ? 'here' : ''} onClick={() => setTab('library')}>
          <FolderOpen />
          我的项目
        </button>
        <button
          disabled={disabled}
          className={!projects ? 'here' : ''}
          onClick={() => setTab('versions')}
        >
          <History />
          版本记录
        </button>
        <IconButton title="关闭项目库" disabled={disabled} onClick={close}>
          <X />
        </IconButton>
      </div>
      <div className="shelf-nav">
        {projects ? (
          <>
            <label>
              <Search />
              <input
                type="search"
                value={search}
                onChange={(e) => find(e.target.value)}
                aria-label="搜索项目"
                placeholder="搜索项目"
              />
            </label>
            <button
              disabled={disabled}
              className="primary"
              onClick={() =>
                act(async () => {
                  if (await s.switchProject({ ...s.doc, title: s.doc.title + ' 副本' })) opened()
                })
              }
            >
              <Copy />
              另存副本
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (disabled) return
              void act(async () => {
                const title = name.trim() || '版本 ' + formatter.format(Date.now())
                await s.checkpoint(title)
                setName('')
                await refresh()
              })
            }}
          >
            <label>
              <GitBranch />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="版本名称"
                maxLength={64}
                placeholder="给当前进度起个名字"
              />
            </label>
            <button className="primary" disabled={disabled}>
              <Plus />
              保存版本
            </button>
          </form>
        )}
      </div>
      {!!(fault || s.error) && (
        <div className="error" role="alert">
          {fault || s.error}
        </div>
      )}
      <div className="shelf-body">
        {loading ? (
          <div className="empty">
            <LoaderCircle className="spin" />
            {s.busy || '正在读取项目…'}
          </div>
        ) : !matches.length ? (
          <div className="empty">
            <Archive />
            <b>{search ? '没有匹配的项目' : projects ? '暂无项目' : '还没有保存的版本'}</b>
            <span>{projects ? '项目保存在当前浏览器内' : '在上方保存当前进度，随时可以回到这里。'}</span>
          </div>
        ) : (
          <div className="shelf-list">
            {matches.map((item) => {
              const active = projects && item.id === s.project
              return (
                <article key={item.id} className={active ? 'current' : ''}>
                  <button
                    className="shelf-card"
                    type="button"
                    disabled={disabled}
                    title={item.name}
                    onClick={() => void act(() => open(item))}
                  >
                    <div className="miniature">
                      {item.cover ? <img loading="lazy" alt="" src={item.cover} /> : <Box />}
                      {(active || item.kind === 'automatic') && (
                        <small>{active ? '当前项目' : '自动备份'}</small>
                      )}
                    </div>
                    <strong>{item.name}</strong>
                    <span>
                      <Clock3 />
                      {formatter.format(item.time)} · {item.count} 部件
                    </span>
                  </button>
                  <div className="shelf-actions">
                    <IconButton
                      title={item.name + ' 的操作'}
                      onClick={() => menu(options === item.id ? '' : item.id)}
                    >
                      <Ellipsis />
                    </IconButton>
                    {options === item.id && (
                      <div className="menu">
                        {!projects && (
                          <button onClick={() => void act(() => open(item))}>
                            <RotateCcw />
                            恢复此版本
                          </button>
                        )}
                        <button onClick={() => void act(() => open(item, true))}>
                          <Copy />
                          另存为新项目
                        </button>
                        {!active && (
                          <button
                            className="destructive"
                            onClick={() =>
                              void act(async () => {
                                if (
                                  !window.confirm(
                                    '永久删除「' +
                                      item.name +
                                      '」' +
                                      (projects ? '及其所有版本' : '') +
                                      '？此操作无法撤销。',
                                  )
                                )
                                  return
                                await s.library.remove(item)
                                await refresh()
                              })
                            }
                          >
                            <Trash2 />
                            删除{projects ? '项目' : '版本'}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
      <div className="shelf-foot">
        {projects
          ? '仅保存在当前浏览器。重要作品请下载 Studio 项目文件。'
          : s.doc.title + ' · 命名版本长期保留，自动备份保留最近 20 个。'}
      </div>
    </dialog>
  )
}
