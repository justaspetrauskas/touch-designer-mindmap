import { familyOrder } from '@/constants/families'
import { concepts } from '@/content/concepts'
import { families } from '@/content/families'
import { topics } from '@/content/topics'
import type {
  AnyOperator,
  AnyParameter,
  Build,
  Concept,
  ConceptNodeId,
  Family,
  FamilyId,
  Goal,
  GoalParameterStep,
  GoalStep,
  Lesson,
  Link,
  NodeId,
  OperatorNodeId,
  ParameterNodeId,
  Topic,
  TopicNodeId,
} from '@/content/types'
import { isPlaygroundControl } from '@/lib/playground'
import type { KnownContent } from '@/lib/urlState'

export type MapNode =
  | { kind: 'root'; id: 'root'; label: string; parent: null }
  | { kind: 'family'; id: `family:${FamilyId}`; label: string; parent: 'root'; family: Family }
  | { kind: 'operator'; id: OperatorNodeId; label: string; parent: `family:${FamilyId}`; operator: AnyOperator }
  | {
      kind: 'parameter'
      id: ParameterNodeId
      label: string
      parent: OperatorNodeId
      parameter: AnyParameter
      operator: AnyOperator
    }
  | { kind: 'concept'; id: ConceptNodeId; label: string; parent: NodeId; concept: Concept }
  | { kind: 'topic'; id: TopicNodeId; label: string; parent: 'root'; topic: Topic }

const operators = Object.values(
  import.meta.glob<AnyOperator>('@/content/operators/*.ts', { eager: true, import: 'default' }),
)
const lessons = Object.values(
  import.meta.glob<Lesson>('@/content/lessons/*.ts', { eager: true, import: 'default' }),
)
const goals = Object.values(import.meta.glob<Goal>('@/content/goals/*.ts', { eager: true, import: 'default' }))

const nodes = new Map<string, MapNode>()
const children = new Map<string, NodeId[]>()

function addNode(node: MapNode) {
  if (nodes.has(node.id)) throw new Error(`Duplicate map node id "${node.id}"`)
  nodes.set(node.id, node)
  if (node.parent !== null) children.set(node.parent, [...(children.get(node.parent) ?? []), node.id])
}

export function operatorNodeId(operator: AnyOperator): OperatorNodeId {
  return `op:${operator.tdType}`
}

export function parameterNodeId(operator: AnyOperator, parameter: AnyParameter): ParameterNodeId {
  return `par:${operator.tdType}.${parameter.tdName}` as ParameterNodeId
}

export function isParameterStep(step: GoalStep): step is GoalParameterStep {
  return step.node.startsWith('par:')
}

export function goalStepOperator(step: GoalStep): OperatorNodeId {
  return isParameterStep(step) ? (`op:${step.node.slice('par:'.length).split('.')[0]}` as OperatorNodeId) : step.node
}

addNode({ kind: 'root', id: 'root', label: 'TouchDesigner', parent: null })

const familyById = new Map(families.map((family) => [family.id, family]))
for (const id of familyOrder) {
  const family = familyById.get(id)
  if (family === undefined) throw new Error(`Missing family content for "${id}"`)
  addNode({ kind: 'family', id: `family:${id}`, label: family.label, parent: 'root', family })
}

for (const operator of operators) {
  const id = operatorNodeId(operator)
  addNode({ kind: 'operator', id, label: operator.label, parent: `family:${operator.family}`, operator })
  for (const parameter of operator.parameters ?? []) {
    addNode({
      kind: 'parameter',
      id: parameterNodeId(operator, parameter),
      label: parameter.label,
      parent: id,
      parameter,
      operator,
    })
  }
}

for (const concept of concepts) {
  addNode({ kind: 'concept', id: concept.id, label: concept.label, parent: concept.parent, concept })
}

for (const topic of topics) {
  addNode({ kind: 'topic', id: topic.id, label: topic.label, parent: 'root', topic })
}

const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]))
const goalById = new Map(goals.map((goal) => [goal.id, goal]))

function requireNode(id: string, where: string) {
  if (!nodes.has(id)) throw new Error(`${where} references unknown node "${id}"`)
}

function checkLink(link: Link, where: string) {
  const { target } = link
  if ('node' in target) return requireNode(target.node, where)
  if ('goal' in target) {
    if (!goalById.has(target.goal)) throw new Error(`${where} links to unknown goal "${target.goal}"`)
    return
  }
  if (!lessonById.has(target.lesson)) throw new Error(`${where} links to unknown lesson "${target.lesson}"`)
  if (target.build !== undefined && getBuildOrUndefined(target.lesson, target.build) === undefined) {
    throw new Error(`${where} links to unknown build "${target.lesson}/${target.build}"`)
  }
}

function checkBuild(lesson: Lesson, build: Build) {
  const where = `Build "${lesson.id}/${build.id}"`
  const seen = new Set<string>()
  for (const step of build.steps) {
    requireNode(step.operator, `${where} step "${step.id}"`)
    for (const input of step.inputs) {
      if (!seen.has(input)) throw new Error(`${where} step "${step.id}" uses input "${input}" before it exists`)
    }
    if (seen.has(step.id)) throw new Error(`${where} has duplicate step id "${step.id}"`)
    seen.add(step.id)
  }
}

for (const node of nodes.values()) {
  if (node.parent !== null) requireNode(node.parent, `Node "${node.id}"`)
}

for (const lesson of lessons) {
  requireNode(lesson.operator, `Lesson "${lesson.id}"`)
  lesson.builds.forEach((build) => checkBuild(lesson, build))
  lesson.swaps.forEach((swap) => swap.related.forEach((id) => requireNode(id, `Lesson "${lesson.id}" swap`)))
  lesson.further.forEach((link) => checkLink(link, `Lesson "${lesson.id}"`))
}

for (const goal of goals) {
  goal.path.forEach((step) => requireNode(step.node, `Goal "${goal.id}"`))
  const goalOperators = new Set(goal.path.map(goalStepOperator))
  for (const step of goal.path) {
    const links = [...('inputs' in step ? (step.inputs ?? []) : []), ...(step.references ?? [])]
    for (const id of links) {
      if (id === goalStepOperator(step)) throw new Error(`Goal "${goal.id}" step "${step.node}" links to itself`)
      if (!goalOperators.has(id)) {
        throw new Error(`Goal "${goal.id}" step "${step.node}" links to "${id}", which isn't part of the goal`)
      }
    }
  }
  for (const { lesson, build } of goal.builds) {
    if (getBuildOrUndefined(lesson, build) === undefined) {
      throw new Error(`Goal "${goal.id}" links to unknown build "${lesson}/${build}"`)
    }
  }
}

function getBuildOrUndefined(lessonId: string, buildId: string | undefined) {
  return lessonById.get(lessonId)?.builds.find((build) => build.id === buildId)
}

export function isNodeId(value: string): value is NodeId {
  return nodes.has(value)
}

export function getNode(id: NodeId): MapNode {
  const node = nodes.get(id)
  if (node === undefined) throw new Error(`Unknown map node "${id}"`)
  return node
}

export function getChildren(id: NodeId): MapNode[] {
  return (children.get(id) ?? []).map(getNode)
}

export function getPath(id: NodeId): MapNode[] {
  const path: MapNode[] = []
  for (let node: MapNode | undefined = getNode(id); node !== undefined; ) {
    path.unshift(node)
    node = node.parent === null ? undefined : getNode(node.parent)
  }
  return path
}

export function getLesson(id: string): Lesson | undefined {
  return lessonById.get(id)
}

export function getBuild(lessonId: string, buildId: string): Build | undefined {
  return getBuildOrUndefined(lessonId, buildId)
}

export function getGoal(id: string): Goal | undefined {
  return goalById.get(id)
}

export function listGoals(): Goal[] {
  return goals
}

export const knownContent: KnownContent = {
  isNode: isNodeId,
  isLesson: (lesson) => lessonById.has(lesson),
  buildStepCount: (lesson, build) => getBuildOrUndefined(lesson, build)?.steps.length,
  isGoal: (goal) => goalById.has(goal),
  isPlaygroundControl,
}

export function getLessonForNode(id: NodeId): Lesson | undefined {
  return lessons.find((lesson) => lesson.operator === id)
}

export function getOperator(id: OperatorNodeId): AnyOperator {
  const node = getNode(id)
  if (node.kind !== 'operator') throw new Error(`"${id}" is not an operator`)
  return node.operator
}

export function listOperators(): AnyOperator[] {
  return operators
}

export function listLessons(): Lesson[] {
  return lessons
}

export function listTopics(): Topic[] {
  return topics
}

export function getTopicLesson(id: NodeId): Lesson | undefined {
  const node = nodes.get(id)
  return node?.kind === 'topic' ? lessonById.get(node.topic.lesson) : undefined
}

export function oneLinerOf(node: MapNode): string | undefined {
  switch (node.kind) {
    case 'parameter':
      return node.parameter.oneLiner
    case 'concept':
      return node.concept.oneLiner
    case 'operator':
      return node.operator.oneLiner
    default:
      return undefined
  }
}
