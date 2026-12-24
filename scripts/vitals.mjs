// LCP, layout shift and what moved, on a throttled phone. One page at a time so the numbers hold.
// Run: node scripts/vitals.mjs [base] [/path ...]
import { chromium } from 'playwright'
const [base = 'http://127.0.0.1:5198', ...paths] = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'chrome' })
for (const path of paths.length ? paths : ['/', '/menu/', '/bakery/', '/catering/', '/private-room/', '/our-story/', '/careers/', '/contact/', '/geneva/', '/privacy/']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await page.addInitScript(() => {
    window.v = { lcp: 0, el: '', cls: 0, moved: [] }
    new PerformanceObserver((l) => { for (const e of l.getEntries()) { v.lcp = Math.round(e.startTime); v.el = e.element?.tagName + '.' + (e.element?.className ?? '') } }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { v.cls += e.value; v.moved.push(`${e.value.toFixed(3)}@${Math.round(e.startTime)} ` + e.sources.map((s) => `${s.node?.nodeName}.${s.node?.className ?? ''}[${Math.round(s.previousRect.y)},${Math.round(s.previousRect.height)}>${Math.round(s.currentRect.y)},${Math.round(s.currentRect.height)}]`).join(' ')) } }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto(base + path, { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  const first = await page.evaluate(() => v.lcp)
  for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 600); await page.waitForTimeout(120) }
  const v = await page.evaluate(() => window.v)
  console.log(path.padEnd(16), 'LCP', String(first).padStart(5), v.el.padEnd(14), 'CLS', v.cls.toFixed(3), v.cls > 0.01 ? v.moved.slice(0, 4).join('\n    ') : '')
  await ctx.close()
}
await browser.close()
