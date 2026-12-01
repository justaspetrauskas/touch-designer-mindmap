import { useRef, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { panelWidth as limits } from '@/constants/panel'
import { clampPanelWidth, panelWidthStore } from '@/lib/panelWidth'

function subscribeViewport(callback: () => void) {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

function mainWidthOf(element: HTMLElement): number {
  return (element.parentElement ?? element).getBoundingClientRect().width - limits.resizer
}

export function usePanelWidth(wide: boolean) {
  const stored = useSyncExternalStore(panelWidthStore.subscribe, panelWidthStore.getSnapshot)
  const viewport = useSyncExternalStore(subscribeViewport, () => window.innerWidth)
  const dragging = useRef(false)
  const fallback = wide ? limits.defaultPanelWide : limits.defaultPanel
  const max = Math.max(limits.minPanel, viewport - limits.resizer - limits.minMap)
  const value = Math.min(max, stored ?? fallback)

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.focus()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragging.current = true
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return
    const main = event.currentTarget.parentElement ?? event.currentTarget
    const right = main.getBoundingClientRect().right
    panelWidthStore.set(clampPanelWidth(right - event.clientX, mainWidthOf(event.currentTarget)))
  }

  function handlePointerEnd() {
    if (!dragging.current) return
    dragging.current = false
    panelWidthStore.commit()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const main = mainWidthOf(event.currentTarget)
    const targets: Record<string, number> = {
      [limits.keys.wider]: value + limits.keyStep,
      [limits.keys.narrower]: value - limits.keyStep,
      [limits.keys.min]: limits.minPanel,
      [limits.keys.max]: main,
    }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    panelWidthStore.set(clampPanelWidth(target, main))
    panelWidthStore.commit()
  }

  function handleDoubleClick() {
    panelWidthStore.set(null)
    panelWidthStore.commit()
  }

  const style = stored === null ? undefined : ({ '--panel-width': `${stored}px` } as CSSProperties)

  return {
    style,
    value,
    min: limits.minPanel,
    max,
    handlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerEnd,
      onPointerCancel: handlePointerEnd,
      onKeyDown: handleKeyDown,
      onDoubleClick: handleDoubleClick,
    },
  }
}
