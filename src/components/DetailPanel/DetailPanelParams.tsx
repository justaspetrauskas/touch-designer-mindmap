import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { oneLinerOf, type MapNode } from '@/lib/contentIndex'
import '@/components/DetailPanel/DetailPanelParams.css'

type DetailPanelParamsProps = {
  nodes: MapNode[]
  onSelect: (id: NodeId) => void
}

export default function DetailPanelParams({ nodes, onSelect }: DetailPanelParamsProps) {
  return (
    <section className="DetailPanelParams">
      <h3 className="DetailPanelParams-heading">{uiText.parametersHeading}</h3>
      <ul className="DetailPanelParams-grid">
        {nodes.map((node) => (
          <li key={node.id}>
            <button type="button" className="DetailPanelParams-card" onClick={() => onSelect(node.id)}>
              <span className="DetailPanelParams-name">{node.label}</span>
              <span className="DetailPanelParams-oneLiner">{oneLinerOf(node)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
