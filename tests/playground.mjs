import { chromium, expect } from '@playwright/test'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import assert from 'node:assert/strict'

// Emulate a Pages project URL. No root fallback and no Vite middleware.
const base = '/sculta-studio/'
const types = {
  '.js': 'text/javascript',
  '.wasm': 'application/wasm',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.html': 'text/html',
  '.txt': 'text/plain',
}
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  try {
    const rel = path.slice(base.length) || 'index.html'
    if (!path.startsWith(base) || !/^(assets\/)?[\w.-]+$/.test(rel)) throw new Error('outside build')
    const bytes = await readFile(join('site', rel))
    res.writeHead(200, { 'Content-Type': types[extname(rel)] || 'application/octet-stream' })
    res.end(bytes)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const url = process.env.PLAYGROUND_URL || 'http://127.0.0.1:' + server.address().port + base
const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL || undefined,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = [],
    requests = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    if (r.url().startsWith('http')) requests.push(r.url())
  })
  page.on('response', (r) => {
    if (!r.ok() && r.status() !== 304) errors.push(r.status() + ' ' + r.url())
  })
  page.on('dialog', (d) => d.accept())
  await page.goto(url)
  await page.locator('.engine').getByText('就绪').waitFor()
  await page.getByText('本地指令', { exact: true }).first().waitFor()
  const prompt = page.getByLabel('对话', { exact: true })
  async function command(input) {
    await prompt.fill(input)
    await prompt.press('Enter')
  }
  await command('向上移动 20 厘米')
  await expect(page.getByLabel('位置Z')).toHaveValue('6.99')
  await command('撤销')
  await expect(page.getByLabel('位置Z')).toHaveValue('6.79')
  await command('把屋顶换成樱花粉，院子里加一棵樱花树')
  await page.locator('.count').filter({ hasText: '81' }).waitFor()
  await page.getByTitle('tiles', { exact: true }).click()
  await expect(page.getByLabel('色值')).toHaveValue('#F59EB9')
  await command('撤销')
  await page.locator('.count').filter({ hasText: '76' }).waitFor()
  await expect(page.getByLabel('色值')).toHaveValue('#D25C3A')
  await command('把屋顶换成樱花粉')
  await command('院子里种一棵樱花树')
  await page.locator('.count').filter({ hasText: '81' }).waitFor()
  await page.getByTitle('tiles', { exact: true }).click()
  await expect(page.getByLabel('色值')).toHaveValue('#F59EB9')
  await page.getByTitle('版本记录 (Ctrl+Shift+S)').click()
  await page.getByLabel('版本名称').fill('Playground test')
  await page.getByText('保存版本', { exact: true }).click()
  await page.getByTitle('Playground test', { exact: true }).waitFor()
  await page.getByTitle('关闭项目库').click()
  await page.locator('.export').click()
  const download = page.waitForEvent('download')
  await page.getByText('glTF 二进制').click()
  const raw = await readFile(await (await download).path())
  assert.equal(raw.subarray(0, 4).toString(), 'glTF')
  const header = JSON.parse(raw.toString('utf8', 20, 20 + raw.readUInt32LE(12)))
  assert.equal(header.nodes.filter((n) => n.mesh !== undefined).length, 81)
  await page.locator('.project').click()
  await page.getByText('小屋内饰', { exact: true }).click()
  await page.locator('.count').filter({ hasText: '917' }).waitFor()
  await page.reload()
  await page.locator('.count').filter({ hasText: '917' }).waitFor()
  await page.locator('.saved').click()
  await page.getByTitle('山麓小屋', { exact: true }).click()
  await page.locator('.count').filter({ hasText: '81' }).waitFor()
  await page.getByTitle('版本记录 (Ctrl+Shift+S)').click()
  await page.getByTitle('Playground test', { exact: true }).waitFor()
  assert.deepEqual(errors, [])
  assert.deepEqual(
    requests.filter((u) => !u.startsWith(url) || u.includes('/api/')),
    [],
  )
  console.log(
    'Playground OK: ' +
      url +
      ' • ' +
      requests.length +
      ' requests under the expected base • CLI never contacted • 81 meshes exported • 917 parts restored • 2 saved projects • named version retained',
  )
} finally {
  await browser.close()
  server.close()
}
