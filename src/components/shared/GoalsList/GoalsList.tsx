import type { Goal } from '@/content/types'
import { listGoals } from '@/lib/contentIndex'
import '@/components/shared/GoalsList/GoalsList.css'

type GoalsListProps = {
  goals?: Goal[]
  onOpenGoal: (goalId: string) => void
}

export default function GoalsList({ goals = listGoals(), onOpenGoal }: GoalsListProps) {
  return (
    <ul className="GoalsList">
      {goals.map((goal) => (
        <li key={goal.id}>
          <button type="button" className="GoalsList-item" onClick={() => onOpenGoal(goal.id)}>
            {goal.title}
          </button>
        </li>
      ))}
    </ul>
  )
}
