import { writeFileSync } from 'node:fs'

const source = new URL('../../src/content/generated/tdOperators.ts', import.meta.url)
const target = new URL('../../src/content/generated/tdLabels.ts', import.meta.url)
const td = await import(source.href)

const lines = Object.entries(td)
  .filter(([, value]) => typeof value === 'object')
  .map(([type, { pars, tuplets }]) => {
    const labels = Object.fromEntries(Object.entries(pars).map(([name, par]) => [name, par.label]))
    return `  ${type}: { labels: ${JSON.stringify(labels)}, tuplets: ${JSON.stringify(tuplets)} },`
  })

writeFileSync(
  target,
  [
    "import type { TdOperatorType } from '@/content/generated/tdOperators'",
    '',
    'export const tdLabels: Record<TdOperatorType, { labels: Record<string, string>; tuplets: Record<string, string[]> }> = {',
    ...lines,
    '}',
    '',
  ].join('\n'),
)
