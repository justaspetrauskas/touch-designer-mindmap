import GoalsList from '@/components/shared/GoalsList/GoalsList'
import { uiText } from '@/constants/uiText'
import type { OperatorNodeId } from '@/content/types'
import { getOperatorUsage } from '@/lib/operatorUsage'
import '@/components/DetailPanel/DetailPanelUsedIn.css'

type DetailPanelUsedInProps = {
  operator: OperatorNodeId
  onOpenGoal: (goalId: string) => void
  onOpenBuild: (lessonId: string, buildId: string) => void
}

export default function DetailPanelUsedIn({ operator, onOpenGoal, onOpenBuild }: DetailPanelUsedInProps) {
  const { goals, builds } = getOperatorUsage(operator)
  return (
    <section className="DetailPanelUsedIn">
      <h3 className="DetailPanelUsedIn-heading">{uiText.usedInHeading}</h3>
      {goals.length === 0 && builds.length === 0 && <p className="DetailPanelUsedIn-empty">{uiText.usedInEmpty}</p>}
      {goals.length > 0 && (
        <div className="DetailPanelUsedIn-group">
          <h4 className="DetailPanelUsedIn-subheading">{uiText.usedInGoals}</h4>
          <GoalsList goals={goals} onOpenGoal={onOpenGoal} />
        </div>
      )}
      {builds.length > 0 && (
        <div className="DetailPanelUsedIn-group">
          <h4 className="DetailPanelUsedIn-subheading">{uiText.usedInLessons}</h4>
          <ul className="DetailPanelUsedIn-list">
            {builds.map(({ lesson, build }) => (
              <li key={`${lesson.id}/${build.id}`}>
                <button type="button" className="DetailPanelUsedIn-item" onClick={() => onOpenBuild(lesson.id, build.id)}>
                  {uiText.usedInBuild(lesson.title, build.title)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
