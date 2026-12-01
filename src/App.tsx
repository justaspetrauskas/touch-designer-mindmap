import { useMemo } from 'react'
import { X } from 'lucide-react'
import clsx from 'clsx'
import DetailPanel from '@/components/DetailPanel/DetailPanel'
import GoalsMenu from '@/components/GoalsMenu/GoalsMenu'
import GoalView from '@/components/GoalView/GoalView'
import Playground from '@/components/Playground/Playground'
import LessonView from '@/components/LessonView/LessonView'
import MindMap from '@/components/MindMap/MindMap'
import PanelResizer from '@/components/PanelResizer/PanelResizer'
import IconButton from '@/components/shared/IconButton/IconButton'
import Notice from '@/components/shared/Notice/Notice'
import type { PlaygroundControlId } from '@/constants/playground'
import { uiText } from '@/constants/uiText'
import type { LinkTarget, NodeId } from '@/content/types'
import { useDismissible } from '@/hooks/useDismissible'
import { usePanelWidth } from '@/hooks/usePanelWidth'
import { useUrlState } from '@/hooks/useUrlState'
import { getGoal, getLesson, getTopicLesson } from '@/lib/contentIndex'
import { selectedNodeFor } from '@/lib/selection'
import '@/App.css'

const noHighlights: NodeId[] = []

export default function App() {
  const { search, state, params, push, replace } = useUrlState()
  const notice = useDismissible(search)
  const panel = useDismissible(search)
  const panelOpen = (state.view.kind !== 'root' || state.play !== null) && !panel.dismissed
  const { view } = state
  const lesson = view.kind === 'lesson' ? getLesson(view.lesson) : view.kind === 'node' ? getTopicLesson(view.node) : undefined
  const goal = view.kind === 'goal' ? getGoal(view.goal) : undefined
  const highlightedIds = useMemo(() => goal?.path.map((step) => step.node) ?? noHighlights, [goal])
  const selectedId = selectedNodeFor(view)
  const panelWidth = usePanelWidth(lesson !== undefined)

  function handleSelect(id: NodeId) {
    push(id === 'root' ? {} : { node: id })
  }

  function handleOpenLesson(lessonId: string) {
    push({ lesson: lessonId })
  }

  function handleOpenGoal(goalId: string) {
    push({ goal: goalId })
  }

  function handleOpenBuild(lessonId: string, build: string) {
    push({ lesson: lessonId, build, step: 0 })
  }

  function handleOpenPlayground(par?: PlaygroundControlId) {
    push({ ...params, play: 1, par })
  }

  function handleClosePlayground() {
    push({ ...params, play: undefined, par: undefined })
  }

  function handleFollow(target: LinkTarget) {
    if ('node' in target) handleSelect(target.node)
    else if ('goal' in target) handleOpenGoal(target.goal)
    else if (target.build !== undefined) handleOpenBuild(target.lesson, target.build)
    else handleOpenLesson(target.lesson)
  }

  return (
    <div className="App">
      <a className="App-skip" href="#details">
        {uiText.skipToDetails}
      </a>
      <header className="App-header">
        <h1 className="App-title">{uiText.appTitle}</h1>
        <GoalsMenu onOpenGoal={handleOpenGoal} />
      </header>
      <main className="App-main" style={panelWidth.style}>
        <section className="App-map" aria-label={uiText.mapLabel}>
          <MindMap selectedId={selectedId} highlightedIds={highlightedIds} onSelect={handleSelect} />
        </section>
        <PanelResizer controls="details" value={panelWidth.value} min={panelWidth.min} max={panelWidth.max} {...panelWidth.handlers} />
        <aside
          className={clsx('App-panel', panelOpen && 'App-panel--open', lesson !== undefined && 'App-panel--wide')}
          id="details"
          tabIndex={-1}
          aria-label={uiText.panelLabel}
        >
          <div className="App-panelClose">
            <IconButton icon={X} label={uiText.closePanel} onClick={panel.dismiss} />
          </div>
          {state.play !== null && (
            <Playground
              key={state.play.par ?? 'none'}
              highlighted={state.play.par}
              onClose={handleClosePlayground}
            />
          )}
          {goal !== undefined ? (
            <GoalView goal={goal} onOpenNode={handleSelect} onOpenBuild={handleOpenBuild} />
          ) : lesson !== undefined ? (
            <LessonView
              lesson={lesson}
              buildId={view.kind === 'lesson' ? view.build : undefined}
              step={view.kind === 'lesson' ? view.step : 0}
              onSelectBuild={(build) => push({ lesson: lesson.id, build, step: 0 })}
              onStep={(build, step) => replace({ lesson: lesson.id, build, step })}
              onOpenNode={handleSelect}
              onFollow={handleFollow}
              onOpenPlayground={() => handleOpenPlayground()}
            />
          ) : (
            <DetailPanel
              selectedId={selectedId}
              onSelect={handleSelect}
              onOpenLesson={handleOpenLesson}
              onOpenGoal={handleOpenGoal}
              onOpenBuild={handleOpenBuild}
              onOpenPlayground={handleOpenPlayground}
            />
          )}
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
