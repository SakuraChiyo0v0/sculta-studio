import { execFile, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { delimiter, join, isAbsolute } from 'node:path'
import { promisify } from 'node:util'
import { ModelError, maxImages, maxImageBytes } from '../src/ai/protocol'
import { query, imageFile, patch, instruction, context, type Query } from './sceneEdit'
import { listModels, editWithAPI } from './openai'
import type { Connect } from 'vite'
export { patch } from './sceneEdit'

function locate() {
  if (process.env.CODEX_BIN) return isAbsolute(process.env.CODEX_BIN) ? process.env.CODEX_BIN : ''
  for (const dir of (process.env.PATH || '').split(delimiter).filter(isAbsolute)) {
    if (process.platform !== 'win32') {
      const file = join(dir, 'codex')
      if (existsSync(file)) return file
      continue
    }
    const arch = process.arch === 'arm64' ? 'aarch64' : 'x86_64'
    const vendor = join(
      dir,
      'node_modules',
      '@openai',
      'codex',
      'node_modules',
      '@openai',
      'codex-win32-' + process.arch,
      'vendor',
      arch + '-pc-windows-msvc',
    )
    for (const file of [
      join(dir, 'codex.exe'),
      join(vendor, 'bin', 'codex.exe'),
      join(vendor, 'codex', 'codex.exe'),
    ]) {
      if (existsSync(file)) return file
    }
  }
  return ''
}
const schema = {
  type: 'object',
  required: ['summary', 'edits'],
  additionalProperties: false,
  properties: {
    summary: { type: 'string' },
    edits: {
      type: 'array',
      items: {
        type: 'object',
        required: ['find', 'replace'],
        additionalProperties: false,
        properties: { find: { type: 'string' }, replace: { type: 'string' } },
      },
    },
  },
}
export async function codexEdit(bin: string, input: Query, signal: AbortSignal) {
  const prompt = (await instruction()) + '\n' + context(input)
  const cwd = await mkdtemp(join(tmpdir(), 'sculta-'))
  try {
    await writeFile(join(cwd, 'schema.json'), JSON.stringify(schema))
    const images: string[] = []
    for (const [index, image] of input.images.entries()) {
      const name = 'reference-' + (index + 1) + '.jpg'
      await writeFile(join(cwd, name), imageFile(image), { mode: 0o600 })
      images.push('--image', name)
    }
    const args = [
      'exec',
      '--ephemeral',
      '--ignore-user-config',
      '--sandbox',
      'read-only',
      '--skip-git-repo-check',
      '--disable',
      'shell_tool',
      '--disable',
      'apps',
      '--disable',
      'plugins',
      '-c',
      'web_search="disabled"',
      ...images,
      '--output-schema',
      'schema.json',
      '-',
    ]
    const raw = await new Promise<string>((resolve, reject) => {
      const child = spawn(bin, args, {
        cwd,
        signal,
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'ignore'],
      })
      let out = ''
      child.stdout.setEncoding('utf8').on('data', (s) => {
        out += s
        if (out.length > 500000) child.kill()
      })
      child.on('error', reject)
      child.on('close', (code) => (code === 0 ? resolve(out) : reject(Error('CLI failed'))))
      child.stdin.on('error', () => {})
      child.stdin.end(prompt)
    })
    return patch(input.source, JSON.parse(raw))
  } finally {
    await rm(cwd, { recursive: true, force: true, maxRetries: 3 })
  }
}

// This endpoint is for the loopback editor only. Do not expose it via a proxy.
export function bridge(): Connect.NextHandleFunction {
  let running = false
  return async (req, res, next) => {
    const custom = req.url === '/api/openai'
    const listing = req.url === '/api/openai/models'
    const cli = req.url === '/api/codex'
    if (!custom && !listing && !cli) return next()
    function reply(status: number, data: unknown) {
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      res.end(JSON.stringify(data))
    }
    const host = '127.0.0.1:' + req.socket.localPort
    const origin = req.headers.origin
    if (
      req.socket.remoteAddress !== '127.0.0.1' ||
      req.headers.host !== host ||
      (origin && origin !== 'http://' + host) ||
      req.headers['x-studio'] !== '1'
    )
      return reply(403, { error: '仅支持本机同源访问' })
    const bin = cli ? locate() : ''
    if (cli && req.method === 'GET') {
      if (!bin) return reply(200, { state: 'missing' })
      try {
        await promisify(execFile)(bin, ['login', 'status'], { timeout: 5000, windowsHide: true })
        reply(200, { state: 'ready' })
      } catch {
        reply(200, { state: 'login' })
      }
      return
    }
    if (req.method !== 'POST' || !origin || req.headers['content-type'] !== 'application/json')
      return reply(403, { error: '请求来源无效' })
    if (running) return reply(429, { error: '已有请求在执行' })
    let input: Query | undefined
    let config: unknown
    try {
      const limit = listing ? 12_000 : 2_000_000 + maxImages * (4 * Math.ceil(maxImageBytes / 3) + 100)
      if (Number(req.headers['content-length']) > limit)
        return reply(413, { error: '请求太大，请减少参考图或缩短脚本。' })
      let body = ''
      req.setEncoding('utf8')
      for await (const part of req) {
        body += part
        if (body.length > limit) return reply(413, { error: '请求太大，请减少参考图或缩短脚本。' })
      }
      const data = JSON.parse(body)
      config = data?.config
      if (!listing) input = query(data)
    } catch (e) {
      return reply(400, { error: e instanceof ModelError ? e.message : '请检查输入。' })
    }
    if (cli && !bin) return reply(503, { error: '请安装 Codex CLI 并登录' })
    if (res.destroyed) return
    if (running) return reply(429, { error: '已有请求在执行' })
    running = true
    const controller = new AbortController()
    const { signal } = controller
    res.on('close', () => controller.abort())
    const timer = setTimeout(() => controller.abort(), listing ? 15000 : 120000)
    try {
      const result = listing
        ? await listModels(config, signal)
        : custom
          ? await editWithAPI(config, input!, signal)
          : await codexEdit(bin, input!, signal)
      if (!res.destroyed) reply(200, result)
    } catch (e) {
      if (!res.destroyed)
        reply(502, {
          error: signal.aborted
            ? '请求超时或已停止。'
            : e instanceof ModelError
              ? e.message
              : cli
                ? 'Codex 未返回可用结果。请检查 CLI 版本、登录状态和网络。'
                : '无法连接模型服务。请检查 Base URL、证书和网络。',
        })
    } finally {
      clearTimeout(timer)
      running = false
    }
  }
}
