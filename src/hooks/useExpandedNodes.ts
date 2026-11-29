import { useState } from 'react'
import type { NodeId } from '@/content/types'
import { getPath } from '@/lib/contentIndex'

function pathIds(id: NodeId): NodeId[] {
  return getPath(id).map((node) => node.id)
}

export function useExpandedNodes(selectedId: NodeId) {
  const [expanded, setExpanded] = useState<ReadonlySet<NodeId>>(() => new Set(pathIds(selectedId)))
  const [syncedId, setSyncedId] = useState(selectedId)

  if (syncedId !== selectedId) {
    setSyncedId(selectedId)
    setExpanded((prev) => new Set([...prev, ...pathIds(selectedId)]))
  }

  function toggle(id: NodeId) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return { expanded, toggle }
}
