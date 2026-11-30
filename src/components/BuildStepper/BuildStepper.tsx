import { ChevronLeft, ChevronRight } from 'lucide-react'
import BuildNetwork from '@/components/BuildStepper/BuildNetwork'
import BuildStepCard from '@/components/BuildStepper/BuildStepCard'
import IconButton from '@/components/shared/IconButton/IconButton'
import { uiText } from '@/constants/uiText'
import type { Build, NodeId } from '@/content/types'
import '@/components/BuildStepper/BuildStepper.css'

type BuildStepperProps = {
  build: Build
  step: number
  onStep: (step: number) => void
  onOpenOperator: (id: NodeId) => void
}

export default function BuildStepper({ build, step, onStep, onOpenOperator }: BuildStepperProps) {
  const total = build.steps.length
  const isLast = step === total - 1
  return (
    <div className="BuildStepper">
      <div className="BuildStepper-controls">
        <IconButton icon={ChevronLeft} label={uiText.previousStep} onClick={() => onStep(Math.max(step - 1, 0))} />
        <p className="BuildStepper-counter" aria-live="polite">
          {uiText.stepCounter(step + 1, total)}
        </p>
        <IconButton
          icon={ChevronRight}
          label={uiText.nextStep}
          onClick={() => onStep(Math.min(step + 1, total - 1))}
        />
      </div>
      <BuildNetwork build={build} step={step} onOpenOperator={onOpenOperator} />
      <BuildStepCard step={build.steps[step]} onOpenNode={onOpenOperator} />
      {isLast && (
        <figure className="BuildStepper-result">
          <img className="BuildStepper-image" src={build.resultImage} alt={build.result} />
          <figcaption className="BuildStepper-caption">
            <strong>{uiText.buildResult}:</strong> {build.result}
          </figcaption>
        </figure>
      )}
    </div>
  )
}
