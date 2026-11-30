import type { ZoomTransform } from 'd3-zoom'
import { mapLayout } from '@/constants/map'
import type { PositionedNode } from '@/lib/mapLayout'

export type Box = { minX: number; maxX: number; minY: number; maxY: number }

export function nodeBox(item: PositionedNode): Box {
  return {
    minX: item.x,
    maxX: item.x + item.lineLength + mapLayout.dotRadius * 2,
    minY: item.y - mapLayout.hitHeight,
    maxY: item.y + mapLayout.dotRadius * 2,
  }
}

export function isBoxInView(box: Box, transform: ZoomTransform, width: number, height: number, margin: number) {
  return [transform.apply([box.minX, box.minY]), transform.apply([box.maxX, box.maxY])].every(
    ([x, y]) => x >= margin && x <= width - margin && y >= margin && y <= height - margin,
  )
}
