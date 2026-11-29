import { networkLayout as size } from '@/constants/network'
import type { AnyBuildStep, Build } from '@/content/types'
import { linkPath } from '@/lib/linkPath'

export type NetworkNode = {
  step: AnyBuildStep
  index: number
  x: number
  y: number
}

export type NetworkEdge = {
  id: string
  fromIndex: number
  toIndex: number
  path: string
}

export type NetworkLayout = {
  nodes: NetworkNode[]
  edges: NetworkEdge[]
  width: number
  height: number
}

export function layoutNetwork(build: Build): NetworkLayout {
  const indexById = new Map(build.steps.map((step, index) => [step.id, index]))
  const columns: number[] = []
  const rowsUsed: number[] = []
  const rows: number[] = []

  build.steps.forEach((step, index) => {
    const column = Math.max(-1, ...step.inputs.map((input) => columns[indexById.get(input) ?? 0])) + 1
    columns[index] = column
    rows[index] = rowsUsed[column] ?? 0
    rowsUsed[column] = rows[index] + 1
  })

  const nodes: NetworkNode[] = build.steps.map((step, index) => ({
    step,
    index,
    x: size.padding + columns[index] * size.columnWidth,
    y: size.padding + rows[index] * size.rowHeight,
  }))

  const edges: NetworkEdge[] = nodes.flatMap((node) =>
    node.step.inputs.map((input) => {
      const from = nodes[indexById.get(input) ?? 0]
      const middle = size.nodeHeight / 2
      return {
        id: `${input}->${node.step.id}`,
        fromIndex: from.index,
        toIndex: node.index,
        path: linkPath(from.x + size.nodeWidth, from.y + middle, node.x, node.y + middle),
      }
    }),
  )

  const width = Math.max(...nodes.map((n) => n.x)) + size.nodeWidth + size.padding
  const height = Math.max(...nodes.map((n) => n.y)) + size.nodeHeight + size.padding
  return { nodes, edges, width, height }
}
