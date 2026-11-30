import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const [tdType, outDir] = process.argv.slice(2)
if (!tdType || !outDir) {
  console.error('Usage: node scripts/docs/extract_params.mjs <tdType> <scratchpad-dir>')
  process.exit(1)
}

const source = readFileSync(new URL(`../../src/content/operators/${tdType}.ts`, import.meta.url), 'utf8')
const docsUrl = source.match(/docsUrl: '([^']+)'/)?.[1]
if (!docsUrl) throw new Error(`No docsUrl in ${tdType}.ts`)

const html = await (await fetch(docsUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } })).text()
const entities = { '&#160;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }
const text = html
  .replace(/<[^>]*>/g, '')
  .replace(/&#160;|&amp;|&lt;|&gt;|&quot;|&#39;/g, (entity) => entities[entity])

const entry = /^(.+?)\s{2,}([a-z][a-z0-9]*)\s*-\s*(?:⊞ - )?(.*)$/
const entries = text
  .split('\n')
  .map((line) => line.trim().match(entry))
  .filter((match) => match !== null)
  .map(([, label, name, description]) => `${name} | ${label} | ${description}`)

mkdirSync(outDir, { recursive: true })
const target = join(outDir, `${tdType}.txt`)
writeFileSync(target, `${docsUrl}\n\n${entries.join('\n')}\n`)
console.log(`${entries.length} entries -> ${target}`)
