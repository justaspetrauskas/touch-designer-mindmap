import { useEffect, useRef, type KeyboardEvent } from 'react'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from 'd3-zoom'
import { mapKeys, mapZoom } from '@/constants/map'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { isBoxInView, type Box } from '@/lib/mapReveal'

const panByKey: Record<string, [number, number]> = {
  ArrowLeft: [1, 0],
  ArrowRight: [-1, 0],
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
}

function homeTransform(svg: SVGSVGElement): ZoomTransform {
  return zoomIdentity.translate(mapZoom.homeX, svg.clientHeight / 2)
}

export function useMapZoom() {
  const svgRef = useRef<SVGSVGElement>(null)
  const viewportRef = useRef<SVGGElement>(null)
  const behaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null)
  const timerRef = useRef<number>(undefined)
  const hasMovedRef = useRef(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const svg = svgRef.current
    const viewport = viewportRef.current
    if (svg === null || viewport === null) return
    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent(mapZoom.scaleExtent)
      .on('zoom', ({ transform }: { transform: ZoomTransform }) => {
        viewport.style.transform = `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})`
      })
    const selection = select(svg)
    selection.call(behavior).on('dblclick.zoom', null)
    selection.call(behavior.transform, homeTransform(svg))
    behaviorRef.current = behavior
    hasMovedRef.current = false
    return () => {
      selection.on('.zoom', null)
      window.clearTimeout(timerRef.current)
    }
  }, [])

  function apply(transform: ZoomTransform) {
    const svg = svgRef.current
    const viewport = viewportRef.current
    const behavior = behaviorRef.current
    if (svg === null || viewport === null || behavior === null) return
    window.clearTimeout(timerRef.current)
    const animate = hasMovedRef.current && !reducedMotion
    hasMovedRef.current = true
    viewport.classList.toggle(mapZoom.animatingClass, animate)
    select(svg).call(behavior.transform, transform)
    if (animate) {
      timerRef.current = window.setTimeout(
        () => viewport.classList.remove(mapZoom.animatingClass),
        mapZoom.animationMs,
      )
    }
  }

  function reset() {
    if (svgRef.current !== null) apply(homeTransform(svgRef.current))
  }

  function focus(x: number, y: number) {
    const svg = svgRef.current
    if (svg === null) return
    const { k } = zoomTransform(svg)
    const tx = svg.clientWidth * mapZoom.focusXRatio - x * k
    const ty = svg.clientHeight / 2 - y * k
    apply(zoomIdentity.translate(tx, ty).scale(k))
  }

  function reveal(box: Box) {
    const svg = svgRef.current
    if (svg === null) return
    if (isBoxInView(box, zoomTransform(svg), svg.clientWidth, svg.clientHeight, mapZoom.revealMargin)) return
    focus(box.minX, (box.minY + box.maxY) / 2)
  }

  function fit(bounds: { minX: number; maxX: number; minY: number; maxY: number }) {
    const svg = svgRef.current
    if (svg === null) return
    const width = bounds.maxX - bounds.minX + mapZoom.fitPadding * 2
    const height = bounds.maxY - bounds.minY + mapZoom.fitPadding * 2
    const [minScale] = mapZoom.scaleExtent
    const k = Math.max(minScale, Math.min(mapZoom.fitMaxScale, svg.clientWidth / width, svg.clientHeight / height))
    const centreX = (bounds.minX + bounds.maxX) / 2
    const centreY = (bounds.minY + bounds.maxY) / 2
    apply(zoomIdentity.translate(svg.clientWidth / 2 - centreX * k, svg.clientHeight / 2 - centreY * k).scale(k))
  }

  function handleKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    const svg = svgRef.current
    const behavior = behaviorRef.current
    if (svg === null || behavior === null) return
    const selection = select(svg)
    const pan = panByKey[event.key]
    if (pan !== undefined) {
      const { k } = zoomTransform(svg)
      behavior.translateBy(selection, (pan[0] * mapZoom.panStep) / k, (pan[1] * mapZoom.panStep) / k)
    } else if ((mapKeys.zoomIn as readonly string[]).includes(event.key)) {
      behavior.scaleBy(selection, mapZoom.zoomStep)
    } else if ((mapKeys.zoomOut as readonly string[]).includes(event.key)) {
      behavior.scaleBy(selection, 1 / mapZoom.zoomStep)
    } else if ((mapKeys.reset as readonly string[]).includes(event.key)) {
      reset()
    } else {
      return
    }
    event.preventDefault()
  }

  return { svgRef, viewportRef, reset, reveal, fit, handleKeyDown }
}
