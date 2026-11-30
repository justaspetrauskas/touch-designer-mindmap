import DetailPanelExplainer from '@/components/DetailPanel/DetailPanelExplainer'
import { uiText } from '@/constants/uiText'
import type { PlaygroundControlId } from '@/constants/playground'
import type { MapNode } from '@/lib/contentIndex'
import { controlForPar } from '@/lib/playground'
import '@/components/DetailPanel/DetailPanelBody.css'

type DetailPanelBodyProps = {
  node: MapNode
  onOpenPlayground: (par: PlaygroundControlId) => void
}

export default function DetailPanelBody({ node, onOpenPlayground }: DetailPanelBodyProps) {
  switch (node.kind) {
    case 'root':
      return <p>{uiText.welcomeBody}</p>
    case 'family':
      return <p>{node.family.oneLiner}</p>
    case 'operator':
      return <DetailPanelExplainer explainer={node.operator} docsUrl={node.operator.docsUrl} />
    case 'parameter': {
      const control = node.operator.tdType === 'noiseTOP' ? controlForPar(node.parameter.tdName) : undefined
      return (
        <DetailPanelExplainer
          explainer={node.parameter}
          visualEffect={node.parameter.visualEffect}
          onTryInPlayground={control === undefined ? undefined : () => onOpenPlayground(control)}
        />
      )
    }
    case 'concept':
      return <DetailPanelExplainer explainer={node.concept} />
    case 'soon':
      return (
        <section className="DetailPanelBody-soon">
          <h3 className="DetailPanelBody-soonHeading">{uiText.willCover}</h3>
          <ul>
            {node.topic.willCover.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )
  }
}
