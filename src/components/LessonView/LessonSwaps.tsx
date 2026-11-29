import { uiText } from '@/constants/uiText'
import type { NodeId, SwapCard } from '@/content/types'
import { getNode } from '@/lib/contentIndex'
import '@/components/LessonView/LessonSection.css'
import '@/components/LessonView/LessonSwaps.css'

type LessonSwapsProps = {
  swaps: SwapCard[]
  onOpenNode: (id: NodeId) => void
}

export default function LessonSwaps({ swaps, onOpenNode }: LessonSwapsProps) {
  return (
    <section className="LessonSection">
      <h3 className="LessonSection-heading">{uiText.lessonSwaps}</h3>
      <ul className="LessonSwaps-list">
        {swaps.map((swap) => (
          <li key={swap.choice} className="LessonSwaps-card">
            <p className="LessonSwaps-choice">{swap.choice}</p>
            <p>
              <strong>{uiText.swapInstead}</strong> {swap.alternative}. {swap.consequence}
            </p>
            <p className="LessonSwaps-related">
              <span>{uiText.swapRelated}</span>
              {swap.related.map((id) => (
                <button key={id} type="button" className="LessonSwaps-link" onClick={() => onOpenNode(id)}>
                  {getNode(id).label}
                </button>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
