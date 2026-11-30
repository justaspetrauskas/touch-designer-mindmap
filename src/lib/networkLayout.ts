import { networkLayout as size } from '@/constants/network'
import { linkPath } from '@/lib/linkPath'

export type EdgeKind = 'wire' | 'reference'

export type NetworkInput = { id: string; kind: EdgeKind; toRow?: number }

export type NetworkItem = { id: string; inputs: NetworkInput[]; height: number }

export type NetworkNode<T extends NetworkItem> = {
  item: T
  index: number
  x: number
  y: number
}

export type NetworkEdge = {
  id: string
  kind: EdgeKind
  fromIndex: number
  toIndex: number
  path: string
}

export type NetworkLayout<T extends NetworkItem> = {
  nodes: NetworkNode<T>[]
  edges: NetworkEdge[]
  width: number
  height: number
}

export function layoutNetwork<T extends NetworkItem>(items: T[]): NetworkLayout<T> {
  const indexById = new Map(items.map((item, index) => [item.id, index]))
  const columns: number[] = []
  items.forEach((item, index) => {
    columns[index] =
      Math.max(-1, ...item.inputs.map((input) => columns[indexById.get(input.id) ?? index] ?? -1)) + 1
  })

  items.forEach((item, index) => {
    const uses = items.flatMap((consumer, consumerIndex) =>
      consumer.inputs.filter((input) => input.id === item.id).map((input) => ({ ...input, consumerIndex })),
    )
    if (item.inputs.length > 0 || uses.length === 0 || uses.some((use) => use.kind === 'wire')) return
    columns[index] = Math.max(0, Math.min(...uses.map((use) => columns[use.consumerIndex])) - 1)
  })

  const columnBottoms: number[] = []
  const nodes: NetworkNode<T>[] = items.map((item, index) => {
    const y = columnBottoms[columns[index]] ?? size.padding
    columnBottoms[columns[index]] = y + item.height + size.rowGap
    return { item, index, x: size.padding + columns[index] * size.columnWidth, y }
  })

  const edges: NetworkEdge[] = nodes.flatMap((node) =>
    node.item.inputs.map((input) => {
      const from = nodes[indexById.get(input.id) ?? 0]
      const toY =
        input.toRow === undefined
          ? node.y + size.nodeHeight / 2
          : node.y + size.nodeHeight + (input.toRow + 0.5) * size.paramRowHeight
      return {
        id: `${input.id}->${node.item.id}:${input.toRow ?? ''}`,
        kind: input.kind,
        fromIndex: from.index,
        toIndex: node.index,
        path: linkPath(from.x + size.nodeWidth, from.y + size.nodeHeight / 2, node.x, toY),
      }
    }),
  )

  const width = Math.max(...nodes.map((n) => n.x)) + size.nodeWidth + size.padding
  const height = Math.max(...nodes.map((n) => n.y + n.item.height)) + size.padding
  return { nodes, edges, width, height }
}
