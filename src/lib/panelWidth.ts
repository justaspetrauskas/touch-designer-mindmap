import { panelWidth as limits } from '@/constants/panel'

export function clampPanelWidth(width: number, mainWidth: number): number {
  const max = Math.max(limits.minPanel, mainWidth - limits.minMap)
  return Math.round(Math.min(max, Math.max(limits.minPanel, width)))
}

export function parsePanelWidth(raw: string | null): number | null {
  if (raw === null) return null
  const width = Number.parseInt(raw, 10)
  return Number.isFinite(width) && width >= limits.minPanel ? width : null
}

function load(): number | null {
  try {
    return parsePanelWidth(localStorage.getItem(limits.storageKey))
  } catch {
    return null
  }
}

function save(width: number | null) {
  try {
    if (width === null) localStorage.removeItem(limits.storageKey)
    else localStorage.setItem(limits.storageKey, String(width))
  } catch {
    return
  }
}

let current = load()
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

export const panelWidthStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot: () => current,
  set(width: number | null) {
    current = width
    emit()
  },
  commit() {
    save(current)
  },
}
