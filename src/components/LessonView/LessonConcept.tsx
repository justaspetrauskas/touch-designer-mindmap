import { uiText } from '@/constants/uiText'
import '@/components/LessonView/LessonSection.css'

export default function LessonConcept({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="LessonSection">
      <h3 className="LessonSection-heading">{uiText.lessonConcept}</h3>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  )
}
