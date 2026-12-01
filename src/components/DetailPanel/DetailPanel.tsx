import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import DetailPanelChildren from '@/components/DetailPanel/DetailPanelChildren'
import DetailPanelBody from '@/components/DetailPanel/DetailPanelBody'
import DetailPanelNeighbours from '@/components/DetailPanel/DetailPanelNeighbours'
import DetailPanelParams from '@/components/DetailPanel/DetailPanelParams'
import DetailPanelUsedIn from '@/components/DetailPanel/DetailPanelUsedIn'
import GoalsList from '@/components/shared/GoalsList/GoalsList'
import type { PlaygroundControlId } from '@/constants/playground'
import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { getChildren, getLessonForNode, getNode, type MapNode } from '@/lib/contentIndex'
import '@/components/DetailPanel/DetailPanel.css'

type DetailPanelProps = {
  selectedId: NodeId
  onSelect: (id: NodeId) => void
  onOpenLesson: (lessonId: string) => void
  onOpenGoal: (goalId: string) => void
  onOpenBuild: (lessonId: string, buildId: string) => void
  onOpenPlayground: (par: PlaygroundControlId) => void
}

function subtitle(node: MapNode): string | undefined {
  switch (node.kind) {
    case 'family':
      return uiText.familySubtitle(node.family.fullName)
    case 'operator':
      return uiText.operatorSubtitle(node.operator.family.toUpperCase())
    case 'parameter':
      return uiText.parameterSubtitle(node.operator.label)
    case 'concept':
      return uiText.conceptSubtitle
    case 'topic':
      return uiText.topicSubtitle
    default:
      return undefined
  }
}

export default function DetailPanel({
  selectedId,
  onSelect,
  onOpenLesson,
  onOpenGoal,
  onOpenBuild,
  onOpenPlayground,
}: DetailPanelProps) {
  const node = getNode(selectedId)
  const lesson = getLessonForNode(selectedId)
  const children = getChildren(selectedId)
  const sub = subtitle(node)

  return (
    <article className="DetailPanel">
      <Breadcrumb selectedId={selectedId} onSelect={onSelect} />
      <header className="DetailPanel-header">
        <h2 className="DetailPanel-title">{node.label}</h2>
        {sub !== undefined && <p className="DetailPanel-subtitle">{sub}</p>}
      </header>
      {lesson !== undefined && (
        <button type="button" className="DetailPanel-lesson" onClick={() => onOpenLesson(lesson.id)}>
          {uiText.openLesson(node.label)}
        </button>
      )}
      <DetailPanelBody node={node} onOpenPlayground={onOpenPlayground} />
      {node.kind === 'root' && (
        <section className="DetailPanel-goals">
          <h3 className="DetailPanel-goalsHeading">{uiText.goalsHeading}</h3>
          <GoalsList onOpenGoal={onOpenGoal} />
        </section>
      )}
      {node.kind === 'operator' && children.length > 0 ? (
        <DetailPanelParams nodes={children} onSelect={onSelect} />
      ) : children.length > 0 ? (
        <DetailPanelChildren nodes={children} onSelect={onSelect} />
      ) : (
        node.kind === 'family' && <p className="DetailPanel-empty">{uiText.noChildrenYet}</p>
      )}
      {node.kind === 'operator' && (
        <>
          <DetailPanelUsedIn operator={node.id} onOpenGoal={onOpenGoal} onOpenBuild={onOpenBuild} />
          <DetailPanelNeighbours operator={node.id} onSelect={onSelect} />
        </>
      )}
    </article>
  )
}
