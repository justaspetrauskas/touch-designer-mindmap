import DetailPanelExplainer from '@/components/DetailPanel/DetailPanelExplainer'
import { uiText } from '@/constants/uiText'
import type { MapNode } from '@/lib/contentIndex'
import '@/components/DetailPanel/DetailPanelBody.css'

export default function DetailPanelBody({ node }: { node: MapNode }) {
  switch (node.kind) {
    case 'root':
      return <p>{uiText.welcomeBody}</p>
    case 'family':
      return <p>{node.family.oneLiner}</p>
    case 'operator':
      return <DetailPanelExplainer explainer={node.operator} docsUrl={node.operator.docsUrl} />
    case 'parameter':
      return <DetailPanelExplainer explainer={node.parameter} visualEffect={node.parameter.visualEffect} />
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
