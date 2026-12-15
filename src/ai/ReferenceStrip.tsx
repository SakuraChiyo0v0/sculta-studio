import { useEffect, useRef, useState } from 'react'
import { Camera, ImagePlus, LoaderCircle, X } from 'lucide-react'
import { IconButton } from '../Panels'
import { accepted, type Picture, type useReferences } from './references'

type State = ReturnType<typeof useReferences>
function Preview({ item, close }: { item: Picture; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} className="reference-zoom" aria-label="参考图预览" onCancel={close}>
      <div className="split">
        <b>
          参考图 · {item.width} × {item.height}
        </b>
        <IconButton title="关闭图片预览" onClick={close}>
          <X />
        </IconButton>
      </div>
      <img alt="即将发送的参考图" src={item.url} />
    </dialog>
  )
}

export function ReferenceStrip({ refs, local }: { refs: State; local: boolean }) {
  const [preview, show] = useState<Picture>()
  const { pictures, processing, dragging } = refs
  return (
    <>
      <input
        type="file"
        aria-label="选择参考图"
        hidden
        multiple
        ref={refs.input}
        accept={accepted}
        onChange={(e) => {
          const files = Array.from(e.target.files || [])
          e.target.value = ''
          void refs.add(files)
        }}
      />
      {(pictures.length > 0 || processing || dragging) && (
        <div className={'reference-strip' + (dragging ? ' drag' : '')}>
          {dragging ? (
            <span>
              <ImagePlus />
              松开以添加参考图
            </span>
          ) : (
            <>
              {pictures.map((pic, i) => (
                <div className="reference" key={pic.id}>
                  <button title={'预览参考图 ' + (i + 1)} onClick={() => show(pic)}>
                    <img src={pic.url} alt={'参考图 ' + (i + 1)} />
                  </button>
                  <IconButton
                    title={'移除参考图 ' + (i + 1)}
                    disabled={refs.disabled}
                    onClick={() => refs.remove(pic.id)}
                  >
                    <X />
                  </IconButton>
                </div>
              ))}
              {processing ? (
                <LoaderCircle className="spin" />
              ) : (
                <small>{local ? '请切换到视觉模型' : pictures.length + ' 张参考图'}</small>
              )}
            </>
          )}
        </div>
      )}
      {preview && <Preview item={preview} close={() => show(undefined)} />}
    </>
  )
}
export function ReferenceControls({ refs }: { refs: State }) {
  const disabled = refs.disabled || refs.full
  return (
    <>
      <IconButton
        title="添加参考图"
        className="add-image"
        disabled={disabled}
        onClick={() => refs.input.current?.click()}
      >
        <ImagePlus />
      </IconButton>
      <IconButton
        title="引用当前场景截图"
        className="capture"
        disabled={disabled}
        onClick={refs.capture}
      >
        <Camera />
      </IconButton>
    </>
  )
}
