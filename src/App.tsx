import { X } from 'lucide-react'
import clsx from 'clsx'
import DetailPanel from '@/components/DetailPanel/DetailPanel'
import MindMap from '@/components/MindMap/MindMap'
import IconButton from '@/components/shared/IconButton/IconButton'
import Notice from '@/components/shared/Notice/Notice'
import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { useDismissible } from '@/hooks/useDismissible'
import { useUrlState } from '@/hooks/useUrlState'
import '@/App.css'

export default function App() {
  const { search, state, push } = useUrlState()
  const notice = useDismissible(search)
  const panel = useDismissible(search)
  const panelOpen = state.view.kind !== 'root' && !panel.dismissed
  const selectedId: NodeId = state.view.kind === 'node' ? state.view.node : 'root'

  function handleSelect(id: NodeId) {
    push(id === 'root' ? {} : { node: id })
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="App-title">{uiText.appTitle}</h1>
      </header>
      <main className="App-main">
        <section className="App-map" aria-label={uiText.mapLabel}>
          <MindMap selectedId={selectedId} onSelect={handleSelect} />
        </section>
        <aside className={clsx('App-panel', panelOpen && 'App-panel--open')} aria-label={uiText.panelLabel}>
          <div className="App-panelClose">
            <IconButton icon={X} label={uiText.closePanel} onClick={panel.dismiss} />
          </div>
          <DetailPanel selectedId={selectedId} onSelect={handleSelect} />
        </aside>
      </main>
      {state.unknown.length > 0 && !notice.dismissed && (
        <div className="App-notice">
          <Notice message={uiText.unknownLink(state.unknown)} onDismiss={notice.dismiss} />
        </div>
      )}
    </div>
  )
}
