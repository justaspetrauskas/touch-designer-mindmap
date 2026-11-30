import { playOpenValue, urlParamOrder, urlParams, type UrlParamKey } from '@/constants/urlParams'
import type { PlaygroundControlId } from '@/constants/playground'
import type { NodeId } from '@/content/types'

export type UrlParams = Partial<Record<UrlParamKey, string | number>>

export type PanelView =
  | { kind: 'root' }
  | { kind: 'node'; node: NodeId }
  | { kind: 'lesson'; lesson: string; build?: string; step: number }
  | { kind: 'goal'; goal: string }

export type UrlState = {
  view: PanelView
  play: { par?: PlaygroundControlId } | null
  unknown: string[]
}

export type KnownContent = {
  isNode: (id: string) => id is NodeId
  buildStepCount: (lesson: string, build: string) => number | undefined
  isLesson: (lesson: string) => boolean
  isGoal: (goal: string) => boolean
  isPlaygroundControl: (par: string) => par is PlaygroundControlId
}

const legacyTopicPrefix = 'soon:'

function legacyNodeId(value: string | null): string | null {
  return value?.startsWith(legacyTopicPrefix) ? `topic:${value.slice(legacyTopicPrefix.length)}` : value
}

function clampStep(raw: string | null, count: number): number {
  const step = Number.parseInt(raw ?? '0', 10)
  if (Number.isNaN(step)) return 0
  return Math.min(Math.max(step, 0), count - 1)
}

const root: PanelView = { kind: 'root' }

function parseView(params: URLSearchParams, known: KnownContent, unknown: string[]): PanelView {
  const goal = params.get(urlParams.goal)
  if (goal !== null) {
    if (known.isGoal(goal)) return { kind: 'goal', goal }
    unknown.push(goal)
    return root
  }

  const lesson = params.get(urlParams.lesson)
  if (lesson !== null) {
    if (!known.isLesson(lesson)) {
      unknown.push(lesson)
      return root
    }
    const build = params.get(urlParams.build)
    if (build === null) return { kind: 'lesson', lesson, step: 0 }
    const count = known.buildStepCount(lesson, build)
    if (count === undefined) {
      unknown.push(build)
      return root
    }
    return { kind: 'lesson', lesson, build, step: clampStep(params.get(urlParams.step), count) }
  }

  const node = legacyNodeId(params.get(urlParams.node))
  if (node !== null) {
    if (known.isNode(node)) return { kind: 'node', node }
    unknown.push(node)
  }

  return root
}

function parsePlay(params: URLSearchParams, known: KnownContent, unknown: string[]): UrlState['play'] {
  if (params.get(urlParams.play) !== playOpenValue) return null
  const par = params.get(urlParams.par)
  if (par === null) return {}
  if (known.isPlaygroundControl(par)) return { par }
  unknown.push(par)
  return {}
}

export function parseUrlState(search: string, known: KnownContent): UrlState {
  const params = new URLSearchParams(search)
  const unknown: string[] = []
  const view = parseView(params, known, unknown)
  const play = parsePlay(params, known, unknown)
  return { view, play, unknown }
}

export function readUrlParams(search: string): UrlParams {
  const params = new URLSearchParams(search)
  const result: UrlParams = {}
  for (const key of urlParamOrder) {
    const value = params.get(urlParams[key])
    if (value !== null) result[key] = value
  }
  return result
}

export function toSearch(state: UrlParams): string {
  const params = new URLSearchParams()
  for (const key of urlParamOrder) {
    const value = state[key]
    if (value !== undefined && value !== '') params.set(urlParams[key], String(value))
  }
  const search = params.toString().replaceAll('%3A', ':')
  return search === '' ? '' : `?${search}`
}
