import { uiText } from '@/constants/uiText'
import type { AnyBuildStep } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import '@/components/BuildStepper/BuildStepCard.css'

export default function BuildStepCard({ step }: { step: AnyBuildStep }) {
  const operator = getOperator(step.operator)
  return (
    <div className="BuildStepCard">
      <div className="BuildStepCard-header">
        <code className="BuildStepCard-name">{step.name}</code>
        <span className="BuildStepCard-type">{operator.label}</span>
        {step.converts !== undefined && (
          <span className="BuildStepCard-converts">
            {uiText.converts(step.converts.from.toUpperCase(), step.converts.to.toUpperCase())}
          </span>
        )}
      </div>
      <p>{step.why}</p>
      <h4 className="BuildStepCard-heading">{uiText.keySettings}</h4>
      {step.settings.length === 0 ? (
        <p className="BuildStepCard-defaults">{uiText.defaultSettings}</p>
      ) : (
        <dl className="BuildStepCard-settings">
          {step.settings.map(({ par, value }) => (
            <div key={par} className="BuildStepCard-setting">
              <dt>
                <code>{par}</code>
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
