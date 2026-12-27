import { chromium } from 'playwright-core'

const url = process.argv[2] || 'http://localhost:8099/portfolio/'
const out = process.argv[3] || '/downloads/shots'
const w = Number(process.argv[4] || 1440)

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--font-render-hinting=none', '--force-color-profile=srgb'],
})
const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
const page = await ctx.newPage()
await page.goto(url, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)

const t0 = Date.now()
for (let i = 0; i < 9; i++) {
  const wait = i * 450 - (Date.now() - t0)
  if (wait > 0) await page.waitForTimeout(wait)
  const angle = await page.evaluate(() => {
    const arm = document.querySelector('.lanyard > div')
    const m = new DOMMatrixReadOnly(getComputedStyle(arm).transform)
    return (Math.atan2(m.b, m.a) * 180) / Math.PI
  })
  console.log(`t=${((Date.now() - t0) / 1000).toFixed(2)}s  strap=${angle.toFixed(1)}deg`)
  await page.screenshot({ path: `${out}/swing-${i}.png`, clip: { x: 0, y: 0, width: w, height: 720 } })
}

// drag test: grab the card and pull it left, then release
const card = await page.$('.lanyard-card')
const box = await card.boundingBox()
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
await page.mouse.down()
await page.mouse.move(box.x + box.width / 2 - 160, box.y + box.height / 2, { steps: 12 })
await page.screenshot({ path: `${out}/drag-mid.png`, clip: { x: 0, y: 0, width: w, height: 720 } })
const dragged = await page.evaluate(() => {
  const arm = document.querySelector('.lanyard > div')
  const m = new DOMMatrixReadOnly(getComputedStyle(arm).transform)
  return (Math.atan2(m.b, m.a) * 180) / Math.PI
})
console.log('while dragging:', dragged.toFixed(1), 'deg')
await page.mouse.up()
await page.waitForTimeout(300)
await page.screenshot({ path: `${out}/drag-after.png`, clip: { x: 0, y: 0, width: w, height: 720 } })

await browser.close()
console.log('done')
