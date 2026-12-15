import { useEffect, useRef, useState } from 'react'
import { maxImages, maxImageBytes, maxSide } from './protocol'
import { localBridge } from '../environment'
import { message, type Studio } from '../Studio'

export type Picture = { id: string; url: string; width: number; height: number }
export const accepted = 'image/jpeg,image/png,image/webp'
const tooMany = '一次最多添加 ' + maxImages + ' 张参考图。'
function encode(source: ImageBitmap | HTMLCanvasElement): Picture {
  const { width: w, height: h } = source
  if (!w || !h || w * h > 40_000_000)
    throw Error('图片尺寸过大或无法读取，请选用 4000 万像素以内的图片。')
  const factor = Math.min(1, maxSide / Math.max(w, h))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w * factor))
  canvas.height = Math.max(1, Math.round(h * factor))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw Error('浏览器无法处理图片。')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
  // Re-encode the drawn pixels, omitting filenames, location and camera metadata.
  for (const quality of [0.9, 0.76, 0.58]) {
    const url = canvas.toDataURL('image/jpeg', quality)
    if (url.startsWith('data:image/jpeg;base64,') && url.length < (4 * maxImageBytes) / 3)
      return { id: crypto.randomUUID(), url, width: canvas.width, height: canvas.height }
  }
  throw Error('图片压缩后仍超过 2 MB，请选择较小的图片。')
}
async function prepare(file: File) {
  if (!accepted.split(',').includes(file.type)) throw Error('请选择 PNG、JPEG 或 WebP 参考图。')
  if (file.size > 10 * 1024 * 1024) throw Error('单张参考图不能超过 10 MB。')
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const header = String.fromCharCode(...bytes)
  if (
    !header.startsWith('\x89PNG\r\n\x1a\n') &&
    !header.startsWith('\xff\xd8\xff') &&
    !(header.startsWith('RIFF') && header.slice(8) === 'WEBP')
  )
    throw Error('图片内容与格式不符，请重新选择。')
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => {
    throw Error('图片无法解码，请重新选择。')
  })
  try {
    return encode(bitmap)
  } finally {
    bitmap.close()
  }
}

export function useReferences(s: Studio, running: boolean) {
  const [pictures, set] = useState<Picture[]>([])
  const [dragging, drag] = useState(false)
  const [processing, process] = useState(false)
  const lock = useRef(false)
  const input = useRef<HTMLInputElement>(null)
  const disabled = processing || running || !!s.busy
  async function add(files: File[]) {
    if (!localBridge || disabled || lock.current || !files.length) return
    s.setError('')
    if (files.length + pictures.length > maxImages) {
      s.setError(tooMany)
      return
    }
    process(true)
    lock.current = true
    try {
      const batch: Picture[] = []
      for (const file of files) batch.push(await prepare(file))
      set((prev) => [...prev, ...batch])
      document.querySelector<HTMLTextAreaElement>('.entry textarea')?.focus()
    } catch (e) {
      s.setError(message(e))
    } finally {
      lock.current = false
      process(false)
    }
  }
  function capture() {
    if (!localBridge || disabled || !s.view.current) return
    s.setError('')
    if (pictures.length >= maxImages) {
      s.setError(tooMany)
      return
    }
    try {
      const item = encode(s.view.current.reference())
      set((prev) => [...prev, item])
    } catch (e) {
      s.setError(message(e))
    }
  }
  useEffect(() => {
    if (!localBridge) return
    const available = () => !disabled && !document.querySelector('dialog[open],.overlay')
    const paste = (e: ClipboardEvent) => {
      const target = e.target
      if (
        !available() ||
        (target instanceof Element &&
          target.closest('input,[contenteditable],textarea:not(.entry textarea)'))
      )
        return
      const files = Array.from(e.clipboardData?.files || []).filter((f) => f.type.startsWith('image/'))
      if (files.length) {
        e.preventDefault()
        void add(files)
      }
    }
    const over = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return
      e.preventDefault()
      e.dataTransfer.dropEffect = available() ? 'copy' : 'none'
      drag(available())
    }
    const leave = (e: DragEvent) => {
      if (!e.relatedTarget) drag(false)
    }
    const drop = (e: DragEvent) => {
      drag(false)
      if (!e.dataTransfer?.types.includes('Files')) return
      e.preventDefault()
      if (available()) void add(Array.from(e.dataTransfer.files))
    }
    document.addEventListener('paste', paste)
    window.addEventListener('dragover', over)
    window.addEventListener('dragleave', leave)
    window.addEventListener('drop', drop)
    return () => {
      document.removeEventListener('paste', paste)
      window.removeEventListener('dragover', over)
      window.removeEventListener('dragleave', leave)
      window.removeEventListener('drop', drop)
    }
  })
  return {
    pictures,
    dragging,
    processing,
    add,
    capture,
    input,
    disabled,
    full: pictures.length >= maxImages,
    remove: (id: string) => set((prev) => prev.filter((item) => item.id !== id)),
    clear: () => set([]),
  }
}
