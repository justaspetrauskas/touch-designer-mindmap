import { ExternalLink, SlidersHorizontal } from 'lucide-react'
import VisuallyHidden from '@/components/shared/VisuallyHidden/VisuallyHidden'
import { uiText } from '@/constants/uiText'
import type { Explainer } from '@/content/types'
import '@/components/DetailPanel/DetailPanelExplainer.css'

type DetailPanelExplainerProps = {
  explainer: Explainer
  visualEffect?: string
  docsUrl?: string
  onTryInPlayground?: () => void
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export default function DetailPanelExplainer({
  explainer,
  visualEffect,
  docsUrl,
  onTryInPlayground,
}: DetailPanelExplainerProps) {
  const { oneLiner, whenToUse, insteadOf, deeper } = explainer
  return (
    <div className="DetailPanelExplainer">
      <p className="DetailPanelExplainer-oneLiner">{oneLiner}</p>

      {onTryInPlayground !== undefined && (
        <button type="button" className="DetailPanelExplainer-try" onClick={onTryInPlayground}>
          <SlidersHorizontal aria-hidden="true" />
          {uiText.playgroundOpen}
        </button>
      )}

      {visualEffect !== undefined && (
        <section className="DetailPanelExplainer-section">
          <h3 className="DetailPanelExplainer-heading">{uiText.visualEffect}</h3>
          <p>{visualEffect}</p>
        </section>
      )}

      <section className="DetailPanelExplainer-section">
        <h3 className="DetailPanelExplainer-heading">{uiText.whenToUse}</h3>
        <p>{whenToUse}</p>
      </section>

      <section className="DetailPanelExplainer-section DetailPanelExplainer-insteadOf">
        {'none' in insteadOf ? (
          <p>{insteadOf.none}</p>
        ) : (
          <dl className="DetailPanelExplainer-swap">
            <dt className="DetailPanelExplainer-heading">{uiText.alternative}</dt>
            <dd>{capitalise(insteadOf.alternative)}</dd>
            <dt className="DetailPanelExplainer-heading">{uiText.whatHappens}</dt>
            <dd>{capitalise(insteadOf.consequence)}</dd>
          </dl>
        )}
      </section>

      {deeper !== undefined && (
        <details className="DetailPanelExplainer-deeper">
          <summary className="DetailPanelExplainer-summary">{uiText.goDeeper}</summary>
          <p>{deeper}</p>
        </details>
      )}

      {docsUrl !== undefined && (
        <a className="DetailPanelExplainer-docs" href={docsUrl} target="_blank" rel="noreferrer">
          {uiText.docsLink}
          <ExternalLink aria-hidden="true" />
          <VisuallyHidden>{uiText.opensInNewTab}</VisuallyHidden>
        </a>
      )}
    </div>
  )
}
