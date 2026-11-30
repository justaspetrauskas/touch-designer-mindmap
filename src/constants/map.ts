export const mapLayout = {
  rowHeight: 44,
  columnGap: 56,
  linePadding: 20,
  labelOffset: 8,
  hitHeight: 32,
  dotRadius: 6,
  rootDotRadius: 7,
} as const

export const mapLabelFont = '16px system-ui, -apple-system, sans-serif'

export const mapRootLabelFont = '600 16px system-ui, -apple-system, sans-serif'

export const mapLabelCharWidth = 9

export const mapZoom = {
  scaleExtent: [0.25, 2.5] as [number, number],
  homeX: 48,
  focusXRatio: 0.3,
  zoomStep: 1.25,
  panStep: 80,
  animationMs: 200,
  animatingClass: 'MindMap-viewport--animating',
  fitPadding: 96,
  fitMaxScale: 1,
  revealMargin: 24,
} as const

export const mapKeys = {
  zoomIn: ['+', '='],
  zoomOut: ['-', '_'],
  reset: ['0'],
  activate: ['Enter', ' '],
} as const
