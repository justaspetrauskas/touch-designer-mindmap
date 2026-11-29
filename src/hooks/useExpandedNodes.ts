import { useState } from 'react'
import type { NodeId } from '@/content/types'
import { getPath } from '@/lib/contentIndex'

function pathIds(ids: NodeId[]): NodeId[] {
  return ids.flatMap((id) => getPath(id).map((node) => node.id))
}

export function useExpandedNodes(revealIds: NodeId[]) {
  const revealKey = revealIds.join('|')
  const [expanded, setExpanded] = useState<ReadonlySet<NodeId>>(() => new Set(pathIds(revealIds)))
  const [syncedKey, setSyncedKey] = useState(revealKey)

  if (syncedKey !== revealKey) {
    setSyncedKey(revealKey)
    setExpanded((prev) => new Set([...prev, ...pathIds(revealIds)]))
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
