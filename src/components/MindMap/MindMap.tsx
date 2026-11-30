import { useEffect, useEffectEvent, useMemo } from 'react'
import { Maximize } from 'lucide-react'
import MindMapLink from '@/components/MindMap/MindMapLink'
import MindMapNode from '@/components/MindMap/MindMapNode'
import IconButton from '@/components/shared/IconButton/IconButton'
import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { useExpandedNodes } from '@/hooks/useExpandedNodes'
import { useMapZoom } from '@/hooks/useMapZoom'
import { layoutBounds, layoutMap, relatedIds, routeIds } from '@/lib/mapLayout'
import { nodeBox } from '@/lib/mapReveal'
import { measureLabel } from '@/lib/measureLabel'
import '@/components/MindMap/MindMap.css'

type MindMapProps = {
  selectedId: NodeId
  highlightedIds: NodeId[]
  onSelect: (id: NodeId) => void
}

export default function MindMap({ selectedId, highlightedIds, onSelect }: MindMapProps) {
  const isRoute = highlightedIds.length > 0
  const revealIds = isRoute ? highlightedIds : [selectedId]
  const revealKey = revealIds.join('|')
  const { expanded, toggle } = useExpandedNodes(revealIds)
  const layout = useMemo(() => layoutMap(expanded, measureLabel), [expanded])
  const related = useMemo(
    () => (isRoute ? routeIds(highlightedIds) : relatedIds(selectedId)),
    [isRoute, highlightedIds, selectedId],
  )
  const highlighted = useMemo(() => new Set(highlightedIds), [highlightedIds])
  const { svgRef, viewportRef, reset, reveal, fit, handleKeyDown } = useMapZoom()

  const revealNodes = useEffectEvent(() => {
    const bounds = isRoute ? layoutBounds(layout, highlightedIds) : undefined
    const item = layout.byId.get(selectedId)
    if (bounds !== undefined) fit(bounds)
    else if (selectedId === 'root' || item === undefined) reset()
    else reveal(nodeBox(item))
  })

  useEffect(() => {
    revealNodes()
  }, [revealKey])

  const isDimmed = (id: NodeId) => (isRoute || selectedId !== 'root') && !related.has(id)

  function handleActivate(id: NodeId) {
    if (id === selectedId) toggle(id)
    else onSelect(id)
  }

  return (
    <div className="MindMap">
      <svg
        ref={svgRef}
        className="MindMap-canvas"
        role="group"
        tabIndex={0}
        aria-label={uiText.mapInstructions}
        onKeyDown={handleKeyDown}
      >
        <g ref={viewportRef} className="MindMap-viewport">
          {layout.links.map((link) => (
            <MindMapLink key={link.id} path={link.path} dimmed={isDimmed(link.targetId)} />
          ))}
          {layout.nodes.map((item) => (
            <MindMapNode
              key={item.node.id}
              item={item}
              selected={item.node.id === selectedId}
              highlighted={highlighted.has(item.node.id)}
              dimmed={isDimmed(item.node.id)}
              onActivate={handleActivate}
            />
          ))}
        </g>
      </svg>
      <div className="MindMap-controls">
        <IconButton icon={Maximize} label={uiText.resetView} onClick={reset} />
      </div>
    </div>
  )
}
