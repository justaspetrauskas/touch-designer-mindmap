import { useEffect, useEffectEvent, useMemo } from 'react'
import { Maximize } from 'lucide-react'
import MindMapLink from '@/components/MindMap/MindMapLink'
import MindMapNode from '@/components/MindMap/MindMapNode'
import IconButton from '@/components/shared/IconButton/IconButton'
import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { useExpandedNodes } from '@/hooks/useExpandedNodes'
import { useMapZoom } from '@/hooks/useMapZoom'
import { layoutMap, relatedIds } from '@/lib/mapLayout'
import { measureLabel } from '@/lib/measureLabel'
import '@/components/MindMap/MindMap.css'

type MindMapProps = {
  selectedId: NodeId
  onSelect: (id: NodeId) => void
}

export default function MindMap({ selectedId, onSelect }: MindMapProps) {
  const { expanded, toggle } = useExpandedNodes(selectedId)
  const layout = useMemo(() => layoutMap(expanded, measureLabel), [expanded])
  const related = useMemo(() => relatedIds(selectedId), [selectedId])
  const { svgRef, viewportRef, reset, focus, handleKeyDown } = useMapZoom()

  const focusSelected = useEffectEvent(() => {
    const item = layout.byId.get(selectedId)
    if (selectedId === 'root' || item === undefined) reset()
    else focus(item.x, item.y)
  })

  useEffect(() => {
    focusSelected()
  }, [selectedId])

  const isDimmed = (id: NodeId) => selectedId !== 'root' && !related.has(id)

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
