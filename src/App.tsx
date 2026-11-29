import { X } from 'lucide-react'
import clsx from 'clsx'
import IconButton from '@/components/shared/IconButton/IconButton'
import Notice from '@/components/shared/Notice/Notice'
import { uiText } from '@/constants/uiText'
import { useDismissible } from '@/hooks/useDismissible'
import { useUrlState } from '@/hooks/useUrlState'
import '@/App.css'

export default function App() {
  const { search, state } = useUrlState()
  const notice = useDismissible(search)
  const panel = useDismissible(search)
  const panelOpen = state.view.kind !== 'root' && !panel.dismissed

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="App-title">{uiText.appTitle}</h1>
      </header>
      <main className="App-main">
        <section className="App-map" aria-label={uiText.mapLabel} />
        <aside className={clsx('App-panel', panelOpen && 'App-panel--open')} aria-label={uiText.panelLabel}>
          <div className="App-panelClose">
            <IconButton icon={X} label={uiText.closePanel} onClick={panel.dismiss} />
          </div>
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
