import { tdLabels } from '@/content/generated/tdLabels'
import type { TdOperatorType } from '@/content/generated/tdOperators'
import type { OperatorNodeId, ParameterNodeId } from '@/content/types'
import { isNodeId } from '@/lib/contentIndex'

export type SettingInfo = { label: string; shortName: string; nodeId?: ParameterNodeId }

function parameterNode(type: TdOperatorType, name: string): ParameterNodeId | undefined {
  const id = `par:${type}.${name}`
  return isNodeId(id) ? (id as ParameterNodeId) : undefined
}

export function settingInfo(operatorId: OperatorNodeId, par: string): SettingInfo {
  const type = operatorId.slice('op:'.length) as TdOperatorType
  const { labels, tuplets } = tdLabels[type]
  const tuplet = Object.entries(tuplets).find(([, members]) => members.includes(par))?.[0]
  const firstMember = tuplets[par]?.[0]
  const label = labels[par] ?? (firstMember === undefined ? undefined : labels[firstMember]) ?? par
  const nodeId = parameterNode(type, par) ?? (tuplet === undefined ? undefined : parameterNode(type, tuplet))
  return { label, shortName: par, nodeId }
}
