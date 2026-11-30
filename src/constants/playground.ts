import { noiseTOP } from '@/content/generated/tdOperators'

const pars = noiseTOP.pars

export type SliderControl = {
  id: 'seed' | 'period' | 'harmon' | 'rough' | 'exp' | 'amp' | 'offset' | 'tz'
  kind: 'slider'
  label: string
  min: number
  max: number
  step: number
  defaultValue: number
}

export type ToggleControl = {
  id: 'mono' | 'animateTz' | 'animateSeed'
  kind: 'toggle'
  label: string
  defaultValue: boolean
}

export type PlaygroundControl = SliderControl | ToggleControl

export type PlaygroundControlId = PlaygroundControl['id']

export type PlaygroundValues = Record<SliderControl['id'], number> & Record<ToggleControl['id'], boolean>

export const playgroundControls: PlaygroundControl[] = [
  { id: 'seed', kind: 'slider', label: pars.seed.label, min: pars.seed.normMin, max: 100, step: 1, defaultValue: pars.seed.default },
  { id: 'period', kind: 'slider', label: pars.period.label, min: 0.05, max: pars.period.normMax, step: 0.01, defaultValue: pars.period.default },
  { id: 'harmon', kind: 'slider', label: pars.harmon.label, min: pars.harmon.normMin, max: pars.harmon.normMax, step: 1, defaultValue: pars.harmon.default },
  { id: 'rough', kind: 'slider', label: pars.rough.label, min: pars.rough.normMin, max: pars.rough.normMax, step: 0.01, defaultValue: pars.rough.default },
  { id: 'exp', kind: 'slider', label: pars.exp.label, min: 0.1, max: pars.exp.normMax, step: 0.01, defaultValue: pars.exp.default },
  { id: 'amp', kind: 'slider', label: pars.amp.label, min: pars.amp.normMin, max: pars.amp.normMax, step: 0.01, defaultValue: pars.amp.default },
  { id: 'offset', kind: 'slider', label: pars.offset.label, min: pars.offset.normMin, max: pars.offset.normMax, step: 0.01, defaultValue: pars.offset.default },
  { id: 'tz', kind: 'slider', label: `${pars.tz.label} Z`, min: 0, max: 10, step: 0.01, defaultValue: pars.tz.default },
  { id: 'mono', kind: 'toggle', label: pars.mono.label, defaultValue: pars.mono.default },
  { id: 'animateTz', kind: 'toggle', label: 'Animate Translate Z', defaultValue: false },
  { id: 'animateSeed', kind: 'toggle', label: 'Animate Seed', defaultValue: false },
]

export const playgroundDefaults = Object.fromEntries(
  playgroundControls.map((control) => [control.id, control.defaultValue]),
) as PlaygroundValues

export const playgroundParAliases: Partial<Record<string, PlaygroundControlId>> = {
  t: 'tz',
  tz: 'tz',
}

export const playgroundCanvasSize = 512

export const playgroundMaxHarmonics = 10

export const playgroundTranslateSpeed = 1 / 15

export const playgroundSeedStepsPerSecond = 8

export const playgroundUnitsAcross = 4
