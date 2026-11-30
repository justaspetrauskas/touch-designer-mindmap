import type { TdOperators, TdOperatorType, TdParName } from '@/content/generated/tdOperators'

export type FamilyId = 'top' | 'chop' | 'sop' | 'pop' | 'dat' | 'mat' | 'comp'

export type OperatorNodeId = `op:${TdOperatorType}`

export type ParameterNodeId = {
  [T in TdOperatorType]: `par:${T}.${TdParName<T>}`
}[TdOperatorType]

export type ConceptNodeId = `concept:${string}`

export type ComingSoonNodeId = `soon:${string}`

export type NodeId =
  | 'root'
  | `family:${FamilyId}`
  | OperatorNodeId
  | ParameterNodeId
  | ConceptNodeId
  | ComingSoonNodeId

export type InsteadOf = { alternative: string; consequence: string } | { none: string }

export type Explainer = {
  oneLiner: string
  whenToUse: string
  insteadOf: InsteadOf
  deeper?: string
}

export type Family = {
  id: FamilyId
  label: string
  fullName: string
  oneLiner: string
}

export type Parameter<T extends TdOperatorType> = Explainer & {
  tdName: TdParName<T>
  label: string
  visualEffect: string
}

export type Operator<T extends TdOperatorType> = Explainer & {
  tdType: T
  family: TdOperators[T]['family']
  label: string
  docsUrl: string
  parameters?: Parameter<T>[]
}

export type AnyOperator = { [T in TdOperatorType]: Operator<T> }[TdOperatorType]

export type AnyParameter = { [T in TdOperatorType]: Parameter<T> }[TdOperatorType]

export type Concept = Explainer & {
  id: ConceptNodeId
  label: string
  parent: NodeId
}

export type ComingSoonTopic = {
  id: ComingSoonNodeId
  label: string
  willCover: [string, string, ...string[]]
}

export type LinkTarget =
  | { node: NodeId }
  | { lesson: string; build?: string }
  | { goal: string }

export type Link = {
  label: string
  target: LinkTarget
}

export type BuildStep<T extends TdOperatorType> = {
  id: string
  operator: `op:${T}`
  name: string
  inputs: string[]
  why: string
  settings: { par: TdParName<T>; value: string }[]
  converts?: { from: FamilyId; to: FamilyId }
}

export type AnyBuildStep = { [T in TdOperatorType]: BuildStep<T> }[TdOperatorType]

export type Build = {
  id: string
  title: string
  result: string
  resultImage: string
  steps: [AnyBuildStep, ...AnyBuildStep[]]
}

export type SwapCard = {
  choice: string
  alternative: string
  consequence: string
  related: NodeId[]
}

export type Lesson = {
  id: string
  title: string
  operator: OperatorNodeId
  concept: [string] | [string, string] | [string, string, string] | [string, string, string, string]
  builds: [Build, Build, ...Build[]]
  swaps: [SwapCard, ...SwapCard[]]
  further: Link[]
}

export type GoalOperatorStep = {
  node: OperatorNodeId
  why: string
  inputs?: OperatorNodeId[]
  references?: OperatorNodeId[]
}

export type GoalParameterStep = {
  node: ParameterNodeId
  why: string
  references?: OperatorNodeId[]
}

export type GoalStep = GoalOperatorStep | GoalParameterStep

export type Goal = {
  id: string
  title: string
  summary: string
  path: [GoalStep, ...GoalStep[]]
  builds: { lesson: string; build: string }[]
}
