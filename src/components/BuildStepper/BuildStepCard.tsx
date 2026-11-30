import { uiText } from '@/constants/uiText'
import type { AnyBuildStep, NodeId } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import { settingInfo } from '@/lib/settings'
import '@/components/BuildStepper/BuildStepCard.css'

type BuildStepCardProps = {
  step: AnyBuildStep
  onOpenNode: (id: NodeId) => void
}

export default function BuildStepCard({ step, onOpenNode }: BuildStepCardProps) {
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
          {step.settings.map(({ par, value }) => {
            const { label, shortName, nodeId } = settingInfo(step.operator, par)
            return (
              <div key={par} className="BuildStepCard-setting">
                <dt>
                  {nodeId === undefined ? (
                    label
                  ) : (
                    <button
                      type="button"
                      className="BuildStepCard-link"
                      aria-label={uiText.openParameter(label)}
                      onClick={() => onOpenNode(nodeId)}
                    >
                      {label}
                    </button>
                  )}{' '}
                  <code className="BuildStepCard-short">{shortName}</code>
                </dt>
                <dd>{value}</dd>
              </div>
            )
          })}
        </dl>
      )}
    </div>
  )
}
