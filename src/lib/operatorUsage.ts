import { networkLayout as size } from '@/constants/network'
import type { Build, Goal, Lesson, OperatorNodeId } from '@/content/types'
import { goalStepOperator, listGoals, listLessons } from '@/lib/contentIndex'
import type { NetworkItem } from '@/lib/networkLayout'

export type OperatorUsage = {
  goals: Goal[]
  builds: { lesson: Lesson; build: Build }[]
}

export type OperatorNeighbours = {
  inputs: OperatorNodeId[]
  outputs: OperatorNodeId[]
}

export type NeighbourNetworkItem = NetworkItem & { id: OperatorNodeId }

const usage = new Map<OperatorNodeId, OperatorUsage>()
const neighbours = new Map<OperatorNodeId, OperatorNeighbours>()

function usageOf(id: OperatorNodeId): OperatorUsage {
  const entry = usage.get(id) ?? { goals: [], builds: [] }
  usage.set(id, entry)
  return entry
}

function neighboursOf(id: OperatorNodeId): OperatorNeighbours {
  const entry = neighbours.get(id) ?? { inputs: [], outputs: [] }
  neighbours.set(id, entry)
  return entry
}

function addUnique<T>(list: T[], value: T) {
  if (!list.includes(value)) list.push(value)
}

function connect(from: OperatorNodeId, to: OperatorNodeId) {
  if (from === to) return
  addUnique(neighboursOf(to).inputs, from)
  addUnique(neighboursOf(from).outputs, to)
}

for (const goal of listGoals()) {
  for (const step of goal.path) {
    const operator = goalStepOperator(step)
    addUnique(usageOf(operator).goals, goal)
    const links = [...('inputs' in step ? (step.inputs ?? []) : []), ...(step.references ?? [])]
    for (const from of links) connect(from, operator)
  }
}

for (const lesson of listLessons()) {
  for (const build of lesson.builds) {
    const operatorByStep = new Map(build.steps.map((step) => [step.id, step.operator as OperatorNodeId]))
    for (const step of build.steps) {
      const list = usageOf(step.operator).builds
      if (!list.some((entry) => entry.build === build)) list.push({ lesson, build })
      for (const input of step.inputs) {
        const from = operatorByStep.get(input)
        if (from !== undefined) connect(from, step.operator)
      }
    }
  }
}

const noUsage: OperatorUsage = { goals: [], builds: [] }
const noNeighbours: OperatorNeighbours = { inputs: [], outputs: [] }

export function getOperatorUsage(id: OperatorNodeId): OperatorUsage {
  return usage.get(id) ?? noUsage
}

export function getOperatorNeighbours(id: OperatorNodeId): OperatorNeighbours {
  return neighbours.get(id) ?? noNeighbours
}

export function neighbourNetworkItems(id: OperatorNodeId): NeighbourNetworkItem[] {
  const { inputs, outputs } = getOperatorNeighbours(id)
  if (inputs.length === 0 && outputs.length === 0) return []
  const wire = (from: OperatorNodeId) => ({ id: from, kind: 'wire' as const })
  return [
    ...inputs.filter((input) => !outputs.includes(input)).map((input) => ({ id: input, inputs: [], height: size.nodeHeight })),
    { id, inputs: inputs.filter((input) => !outputs.includes(input)).map(wire), height: size.nodeHeight },
    ...outputs.map((output) => ({ id: output, inputs: [wire(id)], height: size.nodeHeight })),
  ]
}
