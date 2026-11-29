import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import type { MapNode } from '@/lib/contentIndex'
import '@/components/DetailPanel/DetailPanelChildren.css'

type DetailPanelChildrenProps = {
  nodes: MapNode[]
  onSelect: (id: NodeId) => void
}

export default function DetailPanelChildren({ nodes, onSelect }: DetailPanelChildrenProps) {
  return (
    <section className="DetailPanelChildren">
      <h3 className="DetailPanelChildren-heading">{uiText.explore}</h3>
      <ul className="DetailPanelChildren-list">
        {nodes.map((node) => (
          <li key={node.id}>
            <button type="button" className="DetailPanelChildren-item" onClick={() => onSelect(node.id)}>
              {node.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
