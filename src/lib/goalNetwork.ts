import { networkLayout as size } from '@/constants/network'
import type { Goal, OperatorNodeId, ParameterNodeId } from '@/content/types'
import { getNode, goalStepOperator, isParameterStep } from '@/lib/contentIndex'
import type { NetworkInput, NetworkItem } from '@/lib/networkLayout'

export type GoalNetworkItem = NetworkItem & {
  id: OperatorNodeId
  params: { label: string; nodeId: ParameterNodeId }[]
}

export function splitOperatorLabel(label: string): { name: string; family: string } {
  const space = label.lastIndexOf(' ')
  return space === -1 ? { name: label, family: '' } : { name: label.slice(0, space), family: label.slice(space + 1) }
}

export function goalNetworkItems(goal: Goal): GoalNetworkItem[] {
  const items = new Map<OperatorNodeId, { inputs: NetworkInput[]; params: GoalNetworkItem['params'] }>()

  for (const step of goal.path) {
    const operator = goalStepOperator(step)
    const item = items.get(operator) ?? { inputs: [], params: [] }
    items.set(operator, item)
    if (isParameterStep(step)) {
      const toRow = item.params.length
      item.params.push({ label: getNode(step.node).label, nodeId: step.node })
      for (const id of step.references ?? []) item.inputs.push({ id, kind: 'reference', toRow })
    } else {
      for (const id of step.inputs ?? []) item.inputs.push({ id, kind: 'wire' })
      for (const id of step.references ?? []) item.inputs.push({ id, kind: 'reference' })
    }
  }

  return [...items].map(([id, { inputs, params }]) => ({
    id,
    inputs,
    params,
    height: size.nodeHeight + params.length * size.paramRowHeight,
  }))
}
