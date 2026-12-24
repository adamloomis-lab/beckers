import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const source = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
export async function AxeBuilder(page) {
  await page.evaluate(source)
  return page.evaluate(() => window.axe.run().then((r) => r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.map((n) => ({ target: n.target.join(' '), why: n.any?.[0]?.message })) }))))
}
