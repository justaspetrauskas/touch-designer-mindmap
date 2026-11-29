import { uiText } from '@/constants/uiText'
import type { Link, LinkTarget } from '@/content/types'
import '@/components/LessonView/LessonSection.css'
import '@/components/LessonView/LessonFurther.css'

type LessonFurtherProps = {
  links: Link[]
  onFollow: (target: LinkTarget) => void
}

export default function LessonFurther({ links, onFollow }: LessonFurtherProps) {
  return (
    <section className="LessonSection">
      <h3 className="LessonSection-heading">{uiText.lessonFurther}</h3>
      <ul className="LessonFurther-list">
        {links.map((link) => (
          <li key={link.label}>
            <button type="button" className="LessonFurther-link" onClick={() => onFollow(link.target)}>
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
