// Favicon set from the traced logo, and the 1200x630 share card. Run: node scripts/icons.mjs
import sharp from 'sharp'
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PUB = join(ROOT, 'public')
const d = readFileSync(join(PUB, 'logo-black.svg'), 'utf8').match(/ d="([^"]+)"/)[1]
// The big B on a purple home plate.
const icon = (full) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${full ? '<rect width="64" height="64" fill="#45269c"/>' : '<path d="M2 1h60v36L32 63 2 37Z" fill="#45269c"/>'}<svg x="13" y="${full ? 9 : 5}" width="38" height="${full ? 46 : 42}" viewBox="60 60 262 385"><path fill="#fff" fill-rule="evenodd" d="${d}"/></svg></svg>`
writeFileSync(join(PUB, 'favicon.svg'), icon(false))
await sharp(Buffer.from(icon(false)), { density: 600 }).resize(48).png().toFile(join(PUB, 'favicon-48.png'))
await sharp(Buffer.from(icon(true)), { density: 600 }).resize(180).png().toFile(join(PUB, 'apple-touch-icon.png'))

const b64 = (f, t) => `data:${t};base64,${readFileSync(f).toString('base64')}`
const html = `<style>@font-face{font-family:C;src:url(${b64(join(PUB, 'fonts/chicle.woff2'), 'font/woff2')})}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#2b1466;color:#fdfcff}
.d{position:absolute;left:-60px;top:-600px;width:1800px;height:1800px;background:url(${b64(join(PUB, 'img/dye-spiral.webp'), 'image/webp')}) center/cover}
.p{position:absolute;right:40px;top:40px;width:560px;height:570px;background:#0b0614;clip-path:polygon(0 0,100% 0,100% 54%,50% 100%,0 54%)}.p i{position:absolute;inset:0;background:#fdfcff;clip-path:polygon(3.2% 3.2%,96.8% 3.2%,96.8% 52.6%,50% 95.8%,3.2% 52.6%)}
.w{position:absolute;right:40px;top:40px;width:560px;height:570px;clip-path:polygon(3.2% -40%,96.8% -40%,96.8% 52.6%,50% 95.8%,3.2% 52.6%)}.f{position:absolute;width:132%;left:54%;bottom:2%;transform:translateX(-50%)}
h1{position:absolute;left:54px;top:270px;font:400 132px/.84 C;transform:rotate(-4deg)}.l{position:absolute;left:52px;top:44px;width:330px}</style>
<div class="d"></div><div class="p"><i></i></div><div class="w"><img class="f" src="${b64(join(ROOT, 'assets/cutouts/pancakes.png'), 'image/png')}"></div><img class="l" src="${b64(join(PUB, 'logo.svg'), 'image/svg+xml')}"><h1>Ashtabula’s<br>&nbsp;home plate</h1>`
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
await page.screenshot({ path: join(PUB, 'og.jpg'), type: 'jpeg', quality: 86 })
await browser.close()
console.log('favicon.svg, favicon-48.png, apple-touch-icon.png and og.jpg written')
