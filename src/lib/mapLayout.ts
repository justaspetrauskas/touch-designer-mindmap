import { hierarchy, tree } from 'd3-hierarchy'
import { mapLayout as size } from '@/constants/map'
import type { FamilyId, NodeId } from '@/content/types'
import { getChildren, getNode, getPath, type MapNode } from '@/lib/contentIndex'
import { linkPath } from '@/lib/linkPath'

export type PositionedNode = {
  node: MapNode
  x: number
  y: number
  lineLength: number
  hasChildren: boolean
  isExpanded: boolean
}

export type PositionedLink = {
  id: string
  sourceId: NodeId
  targetId: NodeId
  path: string
}

export type MapLayout = {
  nodes: PositionedNode[]
  links: PositionedLink[]
  byId: Map<NodeId, PositionedNode>
}

export function layoutMap(
  expanded: ReadonlySet<NodeId>,
  measure: (label: string, isRoot: boolean) => number,
): MapLayout {
  const root = hierarchy<MapNode>(getNode('root'), (node) =>
    expanded.has(node.id) ? getChildren(node.id) : undefined,
  )
  tree<MapNode>().nodeSize([size.rowHeight, 1])(root)

  const lineLengths = new Map<NodeId, number>()
  const widestByDepth: number[] = []
  root.each((d) => {
    const length = measure(d.data.label, d.data.kind === 'root') + size.linePadding
    lineLengths.set(d.data.id, length)
    widestByDepth[d.depth] = Math.max(widestByDepth[d.depth] ?? 0, length)
  })

  const columnX = widestByDepth.reduce<number[]>(
    (xs, _, depth) => [...xs, depth === 0 ? 0 : xs[depth - 1] + widestByDepth[depth - 1] + size.columnGap],
    [],
  )

  const nodes: PositionedNode[] = root.descendants().map((d) => ({
    node: d.data,
    x: columnX[d.depth],
    y: d.x ?? 0,
    lineLength: lineLengths.get(d.data.id) ?? 0,
    hasChildren: getChildren(d.data.id).length > 0,
    isExpanded: d.children !== undefined,
  }))
  const byId = new Map(nodes.map((n) => [n.node.id, n]))

  const links: PositionedLink[] = root.links().map(({ source, target }) => {
    const from = byId.get(source.data.id)!
    const to = byId.get(target.data.id)!
    return {
      id: `${from.node.id}->${to.node.id}`,
      sourceId: from.node.id,
      targetId: to.node.id,
      path: linkPath(from.x + from.lineLength, from.y, to.x, to.y),
    }
  })

  return { nodes, links, byId }
}

export function relatedIds(selectedId: NodeId): Set<NodeId> {
  return new Set<NodeId>([...getPath(selectedId).map((n) => n.id), ...getChildren(selectedId).map((n) => n.id)])
}

export function routeIds(ids: NodeId[]): Set<NodeId> {
  return new Set<NodeId>(ids.flatMap((id) => getPath(id).map((n) => n.id)))
}

export function layoutBounds(layout: MapLayout, ids: Iterable<NodeId>) {
  const items = [...ids].map((id) => layout.byId.get(id)).filter((item) => item !== undefined)
  if (items.length === 0) return undefined
  return {
    minX: Math.min(...items.map((item) => item.x)),
    maxX: Math.max(...items.map((item) => item.x + item.lineLength)),
    minY: Math.min(...items.map((item) => item.y)),
    maxY: Math.max(...items.map((item) => item.y)),
  }
}

export function familyOf(node: MapNode): FamilyId | undefined {
  switch (node.kind) {
    case 'family':
      return node.family.id
    case 'operator':
    case 'parameter':
      return node.operator.family
    default:
      return undefined
  }
}
