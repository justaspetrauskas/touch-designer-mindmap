import { listGoals } from '@/lib/contentIndex'
import '@/components/shared/GoalsList/GoalsList.css'

export default function GoalsList({ onOpenGoal }: { onOpenGoal: (goalId: string) => void }) {
  return (
    <ul className="GoalsList">
      {listGoals().map((goal) => (
        <li key={goal.id}>
          <button type="button" className="GoalsList-item" onClick={() => onOpenGoal(goal.id)}>
            {goal.title}
          </button>
        </li>
      ))}
    </ul>
  )
}
