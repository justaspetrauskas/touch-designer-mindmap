import clsx from 'clsx'
import type { KeyboardEvent } from 'react'
import { mapKeys, mapLayout } from '@/constants/map'
import type { NodeId } from '@/content/types'
import { familyOf, type PositionedNode } from '@/lib/mapLayout'
import '@/components/MindMap/MindMapNode.css'

type MindMapNodeProps = {
  item: PositionedNode
  selected: boolean
  highlighted: boolean
  dimmed: boolean
  onActivate: (id: NodeId) => void
}

export default function MindMapNode({ item, selected, highlighted, dimmed, onActivate }: MindMapNodeProps) {
  const { node, x, y, lineLength, hasChildren, isExpanded } = item
  const family = familyOf(node)
  const isRoot = node.kind === 'root'

  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (!(mapKeys.activate as readonly string[]).includes(event.key)) return
    event.preventDefault()
    onActivate(node.id)
  }

  return (
    <g
      className={clsx(
        'MindMapNode',
        isRoot && 'MindMapNode--root',
        node.kind === 'soon' && 'MindMapNode--soon',
        family !== undefined && `MindMapNode--${family}`,
        selected && 'MindMapNode--selected',
        highlighted && 'MindMapNode--highlighted',
        dimmed && 'MindMapNode--dimmed',
      )}
      transform={`translate(${x}, ${y})`}
      role="button"
      tabIndex={0}
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-current={selected ? 'true' : undefined}
      onClick={() => onActivate(node.id)}
      onKeyDown={handleKeyDown}
    >
      <rect
        className="MindMapNode-hit"
        x={0}
        y={-mapLayout.hitHeight}
        width={lineLength + mapLayout.dotRadius * 2}
        height={mapLayout.hitHeight + mapLayout.dotRadius * 2}
      />
      <text className="MindMapNode-label" x={0} y={-mapLayout.labelOffset}>
        {node.label}
      </text>
      <line className="MindMapNode-line" x1={0} y1={0} x2={lineLength} y2={0} />
      <circle
        className="MindMapNode-dot"
        cx={lineLength}
        cy={0}
        r={isRoot ? mapLayout.rootDotRadius : mapLayout.dotRadius}
      />
    </g>
  )
}
