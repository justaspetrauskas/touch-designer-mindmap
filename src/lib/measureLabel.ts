import { mapLabelCharWidth, mapLabelFont, mapRootLabelFont } from '@/constants/map'

const context = document.createElement('canvas').getContext('2d')

export function measureLabel(label: string, isRoot = false): number {
  if (context === null) return label.length * mapLabelCharWidth
  context.font = isRoot ? mapRootLabelFont : mapLabelFont
  return context.measureText(isRoot ? label.toUpperCase() : label).width
}
