import { useMemo, useSyncExternalStore } from 'react'
import { knownContent } from '@/lib/contentIndex'
import { parseUrlState, readUrlParams, toSearch, type UrlParams } from '@/lib/urlState'

const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('popstate', onChange)
  }
}

function getSearch() {
  return window.location.search
}

function navigate(next: UrlParams, mode: 'push' | 'replace') {
  const search = toSearch(next)
  if (search === window.location.search) return
  const url = `${window.location.pathname}${search}`
  if (mode === 'push') window.history.pushState(null, '', url)
  else window.history.replaceState(null, '', url)
  listeners.forEach((listener) => listener())
}

export function pushUrl(next: UrlParams) {
  navigate(next, 'push')
}

export function replaceUrl(next: UrlParams) {
  navigate(next, 'replace')
}

export function useUrlState() {
  const search = useSyncExternalStore(subscribe, getSearch)
  const state = useMemo(() => parseUrlState(search, knownContent), [search])
  const params = useMemo(() => readUrlParams(search), [search])
  return { search, state, params, push: pushUrl, replace: replaceUrl }
}
