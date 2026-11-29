import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import DetailPanelChildren from '@/components/DetailPanel/DetailPanelChildren'
import DetailPanelBody from '@/components/DetailPanel/DetailPanelBody'
import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { getChildren, getNode, type MapNode } from '@/lib/contentIndex'
import '@/components/DetailPanel/DetailPanel.css'

type DetailPanelProps = {
  selectedId: NodeId
  onSelect: (id: NodeId) => void
}

function subtitle(node: MapNode): string | undefined {
  switch (node.kind) {
    case 'family':
      return uiText.familySubtitle(node.family.fullName)
    case 'operator':
      return uiText.operatorSubtitle(node.operator.family.toUpperCase())
    case 'parameter':
      return uiText.parameterSubtitle(node.operator.label)
    case 'concept':
      return uiText.conceptSubtitle
    case 'soon':
      return uiText.comingSoon
    default:
      return undefined
  }
}

export default function DetailPanel({ selectedId, onSelect }: DetailPanelProps) {
  const node = getNode(selectedId)
  const children = getChildren(selectedId)
  const sub = subtitle(node)

  return (
    <article className="DetailPanel">
      <Breadcrumb selectedId={selectedId} onSelect={onSelect} />
      <header className="DetailPanel-header">
        <h2 className="DetailPanel-title">{node.label}</h2>
        {sub !== undefined && <p className="DetailPanel-subtitle">{sub}</p>}
      </header>
      <DetailPanelBody node={node} />
      {children.length > 0 ? (
        <DetailPanelChildren nodes={children} onSelect={onSelect} />
      ) : (
        node.kind === 'family' && <p className="DetailPanel-empty">{uiText.noChildrenYet}</p>
      )}
    </article>
  )
}
