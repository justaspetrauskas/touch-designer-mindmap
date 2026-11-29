import { uiText } from '@/constants/uiText'
import type { NodeId } from '@/content/types'
import { getPath } from '@/lib/contentIndex'
import '@/components/Breadcrumb/Breadcrumb.css'

type BreadcrumbProps = {
  selectedId: NodeId
  onSelect: (id: NodeId) => void
}

export default function Breadcrumb({ selectedId, onSelect }: BreadcrumbProps) {
  const path = getPath(selectedId)
  return (
    <nav className="Breadcrumb" aria-label={uiText.breadcrumbLabel}>
      <ol className="Breadcrumb-list">
        {path.map((node, index) => (
          <li key={node.id} className="Breadcrumb-item">
            {index === path.length - 1 ? (
              <span className="Breadcrumb-current" aria-current="page">
                {node.label}
              </span>
            ) : (
              <button type="button" className="Breadcrumb-link" onClick={() => onSelect(node.id)}>
                {node.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
