import { test, expect, type Page } from '@playwright/test'
import { once } from 'node:events'
import { createServer, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { readFile } from 'node:fs/promises'

type Call = { url: string; body: string; token: string | undefined; method?: string }
const key = 'local-integration-test-only'
const answer = {
  summary: '已加一颗蓝色小球',
  edits: [{ find: '', replace: 'pearl = sphere(0.6) | move(0,0,9) | color(0.2,0.5,1)' }],
}
const calls: Call[] = []
let endpoint = ''
let hold: ServerResponse | undefined
let reply: 'ok' | 'reject' | 'broken' | 'hold' | 'redirect' | 'invalid' = 'ok'
function complete(r: ServerResponse, route: string) {
  const text = JSON.stringify(
    reply === 'broken' ? { ...answer, edits: [{ find: '', replace: 'broken = ???' }] } : answer,
  )
  r.end(
    JSON.stringify(
      route.endsWith('/responses')
        ? { output: [{ type: 'message', content: [{ type: 'output_text', text }] }] }
        : { choices: [{ message: { content: reply === 'invalid' ? '???' : text } }] },
    ),
  )
}
const mock = createServer(async (req, res) => {
  let body = ''
  for await (const chunk of req) body += chunk
  const url = req.url!
  calls.push({ url, body, token: req.headers.authorization, method: req.method })
  res.setHeader('Content-Type', 'application/json')
  if (reply === 'redirect') {
    res.writeHead(307, { location: endpoint + '/elsewhere' })
    res.end()
  } else if (reply === 'reject') {
    res.writeHead(401)
    res.end(JSON.stringify({ error: { message: 'private: ' + req.headers.authorization } }))
  } else if (url.endsWith('/models'))
    res.end(JSON.stringify({ data: [{ id: 'vision-alpha' }, { id: 'vision-beta' }] }))
  else if (reply === 'hold') hold = res
  else complete(res, url)
})
test.beforeAll(async () => {
  mock.listen(0, '127.0.0.1')
  await once(mock, 'listening')
  endpoint = 'http://127.0.0.1:' + (mock.address() as AddressInfo).port + '/gateway/v1'
})
test.afterAll(() => {
  mock.closeAllConnections()
  mock.close()
})
test.beforeEach(() => {
  calls.length = 0
  reply = 'ok'
  hold = undefined
})
async function start(p: Page) {
  // This suite never uses a real CLI account, even if the machine has one.
  await p.route('**/api/codex', (route) =>
    route.request().method() === 'GET' ? route.fulfill({ json: { state: 'missing' } }) : route.abort(),
  )
  await p.goto('/')
  await p.locator('.engine').getByText('就绪', { exact: true }).waitFor({ state: 'attached' })
  await expect(p.locator('.saved')).toHaveText('已保存到本机')
}
async function setup(p: Page, responses = false) {
  await p.locator('.cli').click()
  await p.getByRole('button', { name: 'OpenAI 兼容' }).click()
  if (responses) await p.getByRole('button', { name: /Responses/ }).click()
  await p.locator('#studio-base').fill(endpoint)
  if (!responses) await p.locator('#studio-key').fill(key)
  await p.getByLabel('模型 ID', { exact: true }).fill('vision-alpha')
}
const send = async (p: Page, question = '根据参考图加一颗小球') => {
  const prompt = p.getByLabel('对话', { exact: true })
  await prompt.fill(question)
  await prompt.press('Enter')
}
async function synthetic(p: Page, kind: 'drop' | 'paste' | 'file') {
  const base64 = await p.evaluate(async (kind) => {
    const canvas = document.createElement('canvas')
    canvas.width = 2000
    canvas.height = 1000
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#257ee2'
    ctx.fillRect(0, 0, 2000, 1000)
    if (kind === 'file') return canvas.toDataURL('image/png').split(',')[1]
    const blob = await new Promise<Blob>((resolve) => canvas.toBlob((b) => resolve(b!), 'image/png'))
    const dt = new DataTransfer()
    dt.items.add(new File([blob], 'private-reference.png', { type: 'image/png' }))
    document
      .querySelector('.entry textarea')!
      .dispatchEvent(
        kind === 'drop'
          ? new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })
          : new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }),
      )
    return ''
  }, kind)
  if (kind === 'file')
    await p.getByLabel('选择参考图').setInputFiles({
      name: 'private-reference.png',
      mimeType: 'image/png',
      buffer: Buffer.from(base64, 'base64'),
    })
}

test('Chat Completions lists models, submits a real JPEG and applies a reversible edit without persisting secrets', async ({
  page: p,
}) => {
  await start(p)
  await setup(p)
  await p.getByRole('button', { name: '获取模型' }).click()
  await p.getByLabel('选择模型', { exact: true }).selectOption('vision-beta')
  expect(calls).toEqual([{ method: 'GET', url: '/gateway/v1/models', body: '', token: 'Bearer ' + key }])
  await p.getByText('保存并使用').click()
  await expect(p.locator('.cli')).toContainText('vision-beta')
  await synthetic(p, 'file')
  await p.getByTitle('预览参考图 1').click()
  await expect(p.locator('.reference-zoom')).toContainText('1536 × 768')
  await p.getByTitle('关闭图片预览').click()
  await p.getByTitle('引用当前场景截图').click()
  await expect(p.locator('.reference')).toHaveCount(2)
  const prompts: string[] = []
  p.on('dialog', async (d) => {
    prompts.push(d.message())
    if (prompts.length === 1) await d.dismiss()
    else await d.accept()
  })
  await send(p)
  expect(calls).toHaveLength(1)
  await expect(p.locator('.reference')).toHaveCount(2)
  await send(p)
  await expect(p.locator('.count')).toHaveText('77')
  await expect(p.locator('.reply')).toHaveText(answer.summary)
  await expect(p.locator('.reference')).toHaveCount(0)
  expect(prompts).toHaveLength(2)
  expect(prompts[0]).toContain(endpoint)
  expect(prompts[0]).toContain('2 张参考图')
  const call = calls[1]
  expect(call.url).toBe('/gateway/v1/chat/completions')
  expect(call.token).toBe('Bearer ' + key)
  expect(call.body).not.toContain('private-reference')
  expect(call.body).not.toContain(key)
  const body = JSON.parse(call.body)
  expect(body.model).toBe('vision-beta')
  const [text, ref, scene] = body.messages[1].content
  expect(JSON.parse(text.text).selected).toBe('tiles')
  expect(JSON.parse(text.text).source).toContain('units("m")')
  for (const item of [ref, scene]) {
    expect(item.type).toBe('image_url')
    expect(item.image_url.url.startsWith('data:image/jpeg;base64,')).toBeTruthy()
  }
  const pixel = await p.evaluate(async (url) => {
    const image = new Image()
    image.src = url
    await image.decode()
    const ctx = document.createElement('canvas').getContext('2d')!
    ctx.drawImage(image, 0, 0)
    return [...ctx.getImageData(0, 0, 1, 1).data]
  }, ref.image_url.url)
  expect(pixel[2]).toBeGreaterThan(210)
  expect(pixel[0]).toBeLessThan(50)
  await p.locator('.export').click()
  const file = p.waitForEvent('download')
  await p.locator('.exportmenu button').filter({ hasText: 'Studio 项目' }).click()
  const exported = await readFile(await (await file).path(), 'utf8')
  const stored = await p.evaluate(() => JSON.stringify([localStorage, sessionStorage]))
  for (const raw of [stored, exported]) {
    expect(raw).not.toContain(key)
    expect(raw).not.toContain('data:image')
  }
  expect(exported).not.toContain(endpoint)
  await p.getByTitle('撤销 (Ctrl+Z)').click()
  await expect(p.locator('.count')).toHaveText('76')
  await p.getByTitle('版本记录 (Ctrl+Shift+S)').click()
  await expect(p.getByTitle('应用模型修改前', { exact: true })).toBeVisible()
  await p.getByTitle('关闭项目库').click()
  await p.reload()
  await expect(p.locator('.cli')).toContainText('待填密钥')
  await p.locator('.cli').click()
  await expect(p.locator('#studio-key')).toHaveValue('')
  await expect(p.locator('#studio-model')).toHaveValue('vision-beta')
  await p.locator('#studio-key').fill(key)
  await p.getByText('Ollama', { exact: true }).click()
  await expect(p.locator('#studio-key')).toHaveValue('')
})
test('Responses uses input_image for paste and drop, allows image-only inputs, and supports a keyless local service', async ({
  page: p,
}) => {
  await start(p)
  await setup(p, true)
  await p.getByText('保存并使用').click()
  await synthetic(p, 'paste')
  await expect(p.locator('.reference')).toHaveCount(1)
  await synthetic(p, 'drop')
  await expect(p.locator('.reference')).toHaveCount(2)
  await p.getByTitle('移除参考图 1').click()
  await expect(p.locator('.reference')).toHaveCount(1)
  p.on('dialog', (d) => d.accept())
  await p.getByTitle('发送给模型').click()
  await expect(p.locator('.count')).toHaveText('77')
  expect(calls).toHaveLength(1)
  const call = calls[0]
  expect(call.url).toBe('/gateway/v1/responses')
  expect(call.token).toBeUndefined()
  const body = JSON.parse(call.body)
  expect(body.store).toBe(false)
  expect(body.input[0].content).toHaveLength(2)
  expect(body.input[0].content[0].type).toBe('input_text')
  expect(JSON.parse(body.input[0].content[0].text).request).toContain('参考图')
  expect(body.input[0].content[1].type).toBe('input_image')
  expect(body.input[0].content[1].image_url.startsWith('data:image/jpeg;base64,')).toBeTruthy()
})
test('bad credentials, redirects, malformed output and failed compiles preserve the draft and scene', async ({
  page: p,
}) => {
  await start(p)
  await setup(p)
  await p.getByText('保存并使用').click()
  await synthetic(p, 'file')
  await expect(p.locator('.reference')).toHaveCount(1)
  p.on('dialog', (d) => d.accept())
  for (const [mode, fragment] of [
    ['reject', '401'],
    ['redirect', '跳转'],
    ['invalid', 'JSON'],
    ['broken', 'line'],
  ] as const) {
    reply = mode
    await send(p, '保留输入')
    await expect(p.getByRole('alert')).toContainText(fragment)
    await expect(p.getByRole('alert')).not.toContainText(key)
    await expect(p.locator('.count')).toHaveText('76')
    await expect(p.locator('.reference')).toHaveCount(1)
    await expect(p.getByLabel('对话', { exact: true })).toHaveValue('保留输入')
  }
  expect(calls).toHaveLength(4)
  await expect(p.getByTitle('撤销 (Ctrl+Z)')).toBeDisabled()
})
test('stopping a text request cancels the network call and late responses cannot overwrite newer edits', async ({
  page: p,
}) => {
  await start(p)
  await setup(p)
  await p.getByText('保存并使用').click()
  p.on('dialog', (d) => d.accept())
  reply = 'hold'
  await send(p)
  await expect.poll(() => !!hold).toBe(true)
  expect(typeof JSON.parse(calls[0].body).messages[1].content).toEqual('string')
  await p.getByTitle('停止', { exact: true }).click()
  await expect.poll(() => hold?.destroyed).toBe(true)
  await expect(p.getByLabel('对话', { exact: true })).toBeEnabled()
  hold = undefined
  await send(p, '新的尝试')
  await expect.poll(() => !!hold).toBe(true)
  await p.getByText('把屋顶换成樱花粉').click()
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
  complete(hold!, '/chat/completions')
  await expect(p.getByRole('alert')).toContainText('场景已变更')
  await expect(p.locator('.count')).toHaveText('76')
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
})
test('local bridge rejects cross-origin data and remote image URLs', async ({ request, baseURL }) => {
  const config = { baseURL: endpoint, apiKey: key, protocol: 'chat', model: 'test' }
  for (const url of ['/api/openai', '/api/openai/models']) {
    for (const origin of ['https://example.org', '']) {
      const r = await request.post(url, {
        headers: { Origin: origin, 'X-Studio': '1' },
        data: { config },
      })
      expect(r.status()).toBe(403)
    }
  }
  const r = await request.post('/api/openai', {
    headers: { Origin: baseURL!, 'X-Studio': '1' },
    data: {
      config,
      selected: '',
      source: 'x = box(1,1,1)',
      request: 'ok',
      images: ['https://example.org/i.png'],
    },
  })
  expect(r.status()).toBe(400)
  expect(calls).toHaveLength(0)
})
test('invalid images and excess files never leave the page. Mobile can preview and remove pictures', async ({
  page: p,
}) => {
  await start(p)
  await p.setViewportSize({ width: 390, height: 844 })
  await p
    .getByLabel('选择参考图')
    .setInputFiles({ name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('not a picture') })
  await expect(p.getByRole('alert')).toContainText('格式不符')
  await expect(p.locator('.reference')).toHaveCount(0)
  await synthetic(p, 'file')
  await expect(p.locator('.reference')).toHaveCount(1)
  await expect(p.locator('.suggestions')).not.toBeVisible()
  await p.getByTitle('预览参考图 1').click()
  await p.keyboard.press('Escape')
  await expect(p.locator('.reference-zoom')).not.toBeAttached()
  for (let n = 2; n <= 4; n++) {
    await synthetic(p, 'drop')
    await expect(p.locator('.reference')).toHaveCount(n)
  }
  await expect(p.getByTitle('添加参考图')).toBeDisabled()
  await synthetic(p, 'paste')
  await expect(p.getByRole('alert')).toContainText('最多添加 4 张')
  await p.getByTitle('移除参考图 1').click()
  await expect(p.locator('.reference')).toHaveCount(3)
  await p.getByTitle('选择模型', { exact: true }).click()
  await expect(p.getByRole('dialog', { name: '模型设置' })).toBeVisible()
  await expect(p.locator('#studio-base')).toBeVisible()
  expect(await p.locator('.model-dialog').evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(
    true,
  )
  await p.keyboard.press('Escape')
  expect(calls).toHaveLength(0)
})
test('Codex mode passes image bytes through the same confirmation and never sends an OpenAI key', async ({
  page: p,
}) => {
  let body: Record<string, unknown> | undefined
  await p.route('**/api/codex', async (route) => {
    if (route.request().method() === 'GET') return route.fulfill({ json: { state: 'ready' } })
    body = route.request().postDataJSON()
    await route.fulfill({ json: { source: body!.source, summary: '已查看图片' } })
  })
  await p.goto('/')
  await p.locator('.engine').getByText('就绪', { exact: true }).waitFor({ state: 'attached' })
  await expect(p.locator('.saved')).toHaveText('已保存到本机')
  await setup(p)
  await p.getByText('保存并使用').click()
  await p.locator('.cli').click()
  await p.getByRole('button', { name: 'Codex CLI', exact: true }).click()
  await p.getByText('保存并使用').click()
  await synthetic(p, 'file')
  await expect(p.locator('.reference')).toHaveCount(1)
  p.on('dialog', (d) => d.accept())
  await send(p, '描述颜色')
  await expect(p.locator('.reply')).toHaveText('已查看图片')
  expect((body?.images as string[])[0].startsWith('data:image/jpeg;base64,')).toBe(true)
  expect(body).not.toHaveProperty('config')
  expect(JSON.stringify(body)).not.toContain(key)
  await expect(p.getByTitle('撤销 (Ctrl+Z)')).toBeDisabled()
})
