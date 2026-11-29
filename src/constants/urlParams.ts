export const urlParams = {
  node: 'node',
  lesson: 'lesson',
  build: 'build',
  step: 'step',
  goal: 'goal',
  play: 'play',
  par: 'par',
} as const

export type UrlParamKey = keyof typeof urlParams

export const urlParamOrder: UrlParamKey[] = ['goal', 'lesson', 'build', 'step', 'node', 'play', 'par']

export const playOpenValue = '1'
