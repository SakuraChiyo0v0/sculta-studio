import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const start = async (page: Page) => {
  await page.goto('/')
  // The initial model compiles in a worker before the first save can start.
  await page.locator('.engine').getByText('就绪', { exact: true }).waitFor({ state: 'attached' })
  await expect(page.locator('.saved')).toHaveText('已保存到本机')
}
async function version(p: Page, name: string) {
  await p.keyboard.press('Control+Shift+s')
  await p.getByLabel('版本名称').fill(name)
  await p.getByText('保存版本', { exact: true }).click()
  await expect(p.getByTitle(name, { exact: true })).toBeVisible()
  await p.getByTitle('关闭项目库').click()
}
async function download(page: Page, name: string) {
  await page.locator('.export').click()
  const file = page.waitForEvent('download')
  await page.locator('.exportmenu button').filter({ hasText: name }).click()
  return file
}
test('migrates the old autosave without editing it, saves manual versions, restores and undoes', async ({
  page: p,
}) => {
  const legacy = JSON.stringify({
    title: '旧存档',
    source: 'units("m")\nblock = box(2,2,2) | move(0,0,1)\n',
    edits: {},
    hidden: [],
  })
  await p.addInitScript((v) => {
    if (!localStorage.getItem('sculta-studio:1')) localStorage.setItem('sculta-studio:1', v)
  }, legacy)
  p.on('dialog', (d) => d.accept())
  await start(p)
  await expect(p.locator('.project')).toHaveText('旧存档')
  await version(p, '第一版')
  await p.getByTitle('添加球体').click()
  await expect(p.locator('.count')).toHaveText('2')
  await p.locator('.project').click()
  await p.getByText('复古收音机', { exact: true }).click()
  await expect(p.locator('.count')).toHaveText('20')
  await p.locator('.saved').click()
  await expect(p.locator('.shelf-card img')).toHaveCount(2)
  await p.getByLabel('搜索项目').fill('旧')
  await expect(p.locator('.shelf-card')).toHaveCount(1)
  await p.getByTitle('旧存档', { exact: true }).click()
  await p.getByRole('dialog', { name: '本机项目库' }).waitFor({ state: 'hidden' })
  await expect(p.locator('.count')).toHaveText('2')
  await expect(p.getByTitle('撤销 (Ctrl+Z)')).toBeDisabled()
  await p.keyboard.press('Control+Shift+s')
  await p.getByTitle('第一版', { exact: true }).click()
  await expect(p.locator('.count')).toHaveText('1')
  await p.keyboard.press('Control+z')
  await expect(p.locator('.count')).toHaveText('2')
  await p.reload()
  await expect(p.locator('.count')).toHaveText('2')
  await p.keyboard.press('Control+Shift+s')
  await expect(p.getByTitle('恢复版本前', { exact: true })).toBeVisible()
  await expect(p.getByTitle('第一版', { exact: true })).toBeVisible()
  expect(await p.evaluate(() => localStorage.getItem('sculta-studio:1'))).toEqual(legacy)
})
test('a second tab editing stale content is moved to its own project', async ({ page: p, context }) => {
  await start(p)
  const other = await context.newPage()
  await start(other)
  await p.getByText('把屋顶换成樱花粉').click()
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
  await expect(p.locator('.saved')).toHaveText('已保存到本机')
  await other.getByTitle('#8BA878').click()
  await expect(other.getByRole('status').filter({ hasText: '独立项目' })).toBeVisible()
  await other.locator('.saved').click()
  await expect(other.locator('.shelf-card')).toHaveCount(2)
  await other.locator('.shelf-list article:not(.current) .shelf-card').click()
  await expect(other.getByLabel('色值')).toHaveValue('#F59EB9')
})
test('aborted database transaction during a version restore leaves the working view and database intact', async ({
  page: p,
}) => {
  p.on('dialog', (d) => d.accept())
  await start(p)
  await version(p, '基准')
  await p.getByText('把屋顶换成樱花粉').click()
  await expect(p.locator('.saved')).toHaveText('已保存到本机')
  await p.keyboard.press('Control+Shift+s')
  await expect(p.getByTitle('基准', { exact: true })).toBeVisible()
  await p.evaluate(() => {
    const put = IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put = function (value, key) {
      const req = put.call(this, value, key)
      if (this.name === 'documents') this.transaction.abort()
      return req
    }
  })
  await p.getByTitle('基准', { exact: true }).click()
  await expect(p.getByRole('alert')).toContainText('已保留当前场景')
  await p.getByTitle('关闭项目库').click()
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
  await p.reload()
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
})
test('blocked storage allows editing and portable project recovery without cloud access', async ({
  page: p,
}) => {
  await p.addInitScript(() =>
    Object.defineProperty(window, 'indexedDB', {
      get() {
        throw new DOMException('disabled', 'SecurityError')
      },
    }),
  )
  await p.goto('/')
  await expect(p.locator('.count')).toHaveText('76')
  await expect(p.locator('.saved')).toContainText('保存失败')
  await p.getByText('把屋顶换成樱花粉').click()
  await p.getByTitle('隐藏屋脊', { exact: true }).click()
  const file = await download(p, 'Studio 项目')
  expect(file.suggestedFilename()).toBe('山麓小屋.studio.json')
  const buffer = await readFile(await file.path())
  expect(JSON.parse(buffer.toString('utf8')).design.hidden).toEqual(['ridge'])
  p.once('dialog', (d) => d.accept())
  await p.reload()
  await expect(p.getByLabel('色值')).toHaveValue('#D25C3A')
  p.on('dialog', (d) => d.accept())
  await p
    .getByLabel('导入项目或脚本', { exact: true })
    .setInputFiles({ name: '作品.studio.json', mimeType: 'application/json', buffer })
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
  await expect(p.getByTitle('显示屋脊', { exact: true })).toBeAttached()
  await p.getByLabel('导入项目或脚本', { exact: true }).setInputFiles({
    name: '坏文件.studio.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{'),
  })
  await expect(p.getByRole('alert')).toContainText('JSON')
  await expect(p.getByLabel('色值')).toHaveValue('#F59EB9')
})
test('PNG frames all visible parts, exports transparent pixels, strips controls and restores the canvas', async ({
  page: p,
}) => {
  await start(p)
  await p.keyboard.press('g')
  await p.keyboard.press('f')
  const canvas = p.locator('canvas')
  const dimensions = () => canvas.evaluate((c: HTMLCanvasElement) => [c.width, c.height])
  const size = await dimensions()
  for (const transparent of [false, true]) {
    const file = await download(p, transparent ? '透明 PNG' : '场景图片')
    const data = await readFile(await file.path())
    expect(data.readUInt32BE(16)).toBe(2400)
    expect(data.readUInt32BE(20)).toBe(1800)
    const info = await p.evaluate(async (source) => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + source
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 2400
      canvas.height = 1800
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      const rgba = ctx.getImageData(0, 0, 2400, 1800).data
      let full = 0,
        empty = 0,
        edge = 0,
        gizmo = 0
      for (let i = 0; i < rgba.length; i += 4) {
        const x = (i / 4) % 2400,
          y = Math.floor(i / (4 * 2400))
        if (rgba[i + 3] === 0) empty++
        if (rgba[i + 3] === 255) full++
        if ((x < 8 || y < 8 || x >= 2392 || y >= 1792) && rgba[i + 3]) edge++
        if (rgba[i] === 84 && rgba[i + 1] === 80 && rgba[i + 2] === 237) gizmo++
      }
      return { full, empty, edge, gizmo }
    }, data.toString('base64'))
    expect(info.full).toBeGreaterThan(450000)
    expect(info.gizmo).toBe(0)
    if (transparent) {
      expect(info.empty).toBeGreaterThan(1400000)
      expect(info.edge).toBe(0)
    } else expect(info.full).toBe(2400 * 1800)
    expect(await dimensions()).toEqual(size)
    await expect(p.getByTitle('移动 (G)')).toHaveClass(/active/)
  }
  await p.keyboard.press('Home')
  await p.mouse.click(748, 505)
  await expect(p.locator('.obj strong')).toHaveText('入户门')
})
