import GoalNetwork from '@/components/GoalView/GoalNetwork'
import { uiText } from '@/constants/uiText'
import type { Goal, NodeId } from '@/content/types'
import { getBuild, getNode } from '@/lib/contentIndex'
import '@/components/GoalView/GoalView.css'

type GoalViewProps = {
  goal: Goal
  onOpenNode: (id: NodeId) => void
  onOpenBuild: (lesson: string, build: string) => void
}

export default function GoalView({ goal, onOpenNode, onOpenBuild }: GoalViewProps) {
  return (
    <article className="GoalView">
      <header className="GoalView-header">
        <p className="GoalView-label">{uiText.goalLabel}</p>
        <h2 className="GoalView-title">{goal.title}</h2>
      </header>
      <p>{goal.summary}</p>

      <section className="GoalView-section">
        <h3 className="GoalView-heading">{uiText.goalNetworkHeading}</h3>
        <GoalNetwork goal={goal} onOpenNode={onOpenNode} />
      </section>

      {goal.resultImage !== undefined && (
        <figure className="GoalView-result">
          <img className="GoalView-image" src={goal.resultImage} alt={goal.result ?? goal.title} />
          {goal.result !== undefined && (
            <figcaption className="GoalView-caption">
              <strong>{uiText.goalResult}:</strong> {goal.result}
            </figcaption>
          )}
        </figure>
      )}

      <section className="GoalView-section">
        <h3 className="GoalView-heading">{uiText.goalPath}</h3>
        <ol className="GoalView-path">
          {goal.path.map((step) => (
            <li key={step.node} className="GoalView-step">
              <button type="button" className="GoalView-node" onClick={() => onOpenNode(step.node)}>
                {getNode(step.node).label}
              </button>
              <p>{step.why}</p>
            </li>
          ))}
        </ol>
      </section>

      {goal.builds.length > 0 && (
        <section className="GoalView-section">
          <h3 className="GoalView-heading">{uiText.goalBuilds}</h3>
          {goal.builds.map(({ lesson, build }) => (
            <button
              key={`${lesson}/${build}`}
              type="button"
              className="GoalView-build"
              onClick={() => onOpenBuild(lesson, build)}
            >
              {uiText.followBuild(getBuild(lesson, build)?.title ?? build)}
            </button>
          ))}
        </section>
      )}
    </article>
  )
}
