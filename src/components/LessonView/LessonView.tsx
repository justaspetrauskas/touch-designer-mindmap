import clsx from 'clsx'
import { ArrowLeft } from 'lucide-react'
import BuildStepper from '@/components/BuildStepper/BuildStepper'
import LessonConcept from '@/components/LessonView/LessonConcept'
import LessonFurther from '@/components/LessonView/LessonFurther'
import LessonSwaps from '@/components/LessonView/LessonSwaps'
import { uiText } from '@/constants/uiText'
import type { Lesson, LinkTarget, NodeId } from '@/content/types'
import { getNode } from '@/lib/contentIndex'
import '@/components/LessonView/LessonSection.css'
import '@/components/LessonView/LessonView.css'

type LessonViewProps = {
  lesson: Lesson
  buildId: string | undefined
  step: number
  onSelectBuild: (buildId: string) => void
  onStep: (buildId: string, step: number) => void
  onOpenNode: (id: NodeId) => void
  onFollow: (target: LinkTarget) => void
  onOpenPlayground: () => void
}

export default function LessonView({
  lesson,
  buildId,
  step,
  onSelectBuild,
  onStep,
  onOpenNode,
  onFollow,
  onOpenPlayground,
}: LessonViewProps) {
  const build = lesson.builds.find((b) => b.id === buildId) ?? lesson.builds[0]
  const operatorLabel = getNode(lesson.operator).label

  return (
    <article className="LessonView">
      <button type="button" className="LessonView-back" onClick={() => onOpenNode(lesson.operator)}>
        <ArrowLeft aria-hidden="true" />
        {uiText.backTo(operatorLabel)}
      </button>
      <h2 className="LessonView-title">{lesson.title}</h2>

      <LessonConcept paragraphs={lesson.concept} />

      <section className="LessonSection">
        <h3 className="LessonSection-heading">{uiText.lessonAnatomy}</h3>
        <button type="button" className="LessonView-link" onClick={() => onOpenNode(lesson.operator)}>
          {uiText.lessonAnatomyLink(operatorLabel)}
        </button>
        <button type="button" className="LessonView-link" onClick={onOpenPlayground}>
          {uiText.playgroundOpen}
        </button>
      </section>

      <section className="LessonSection">
        <h3 className="LessonSection-heading">{uiText.lessonBuilds}</h3>
        <div className="LessonView-builds" role="group" aria-label={uiText.lessonBuildTabs}>
          {lesson.builds.map((b, index) => (
            <button
              key={b.id}
              type="button"
              className={clsx('LessonView-build', b.id === build.id && 'LessonView-build--active')}
              aria-pressed={b.id === build.id}
              onClick={() => onSelectBuild(b.id)}
            >
              {index + 1}. {b.title}
            </button>
          ))}
        </div>
        <BuildStepper
          build={build}
          step={build.id === buildId ? step : 0}
          onStep={(next) => onStep(build.id, next)}
          onOpenOperator={onOpenNode}
        />
      </section>

      <LessonSwaps swaps={lesson.swaps} onOpenNode={onOpenNode} />
      <LessonFurther links={lesson.further} onFollow={onFollow} />
    </article>
  )
}
