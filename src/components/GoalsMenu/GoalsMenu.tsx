import { useState, type KeyboardEvent } from 'react'
import { Lightbulb } from 'lucide-react'
import GoalsList from '@/components/shared/GoalsList/GoalsList'
import { uiText } from '@/constants/uiText'
import '@/components/GoalsMenu/GoalsMenu.css'

export default function GoalsMenu({ onOpenGoal }: { onOpenGoal: (goalId: string) => void }) {
  const [open, setOpen] = useState(false)

  function handleOpenGoal(goalId: string) {
    setOpen(false)
    onOpenGoal(goalId)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') setOpen(false)
  }

  return (
    <div className="GoalsMenu" onKeyDown={handleKeyDown}>
      <button
        type="button"
        className="GoalsMenu-button"
        aria-expanded={open}
        aria-controls="goals-menu-list"
        onClick={() => setOpen((value) => !value)}
      >
        <Lightbulb aria-hidden="true" />
        {uiText.goalsButton}
      </button>
      {open && (
        <div id="goals-menu-list" className="GoalsMenu-popover">
          <GoalsList onOpenGoal={handleOpenGoal} />
        </div>
      )}
    </div>
  )
}
