import NetworkBox from '@/components/shared/NetworkBox/NetworkBox'
import NetworkCanvas from '@/components/shared/NetworkCanvas/NetworkCanvas'
import { uiText } from '@/constants/uiText'
import type { NodeId, OperatorNodeId } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import { splitOperatorLabel } from '@/lib/goalNetwork'
import { layoutNetwork } from '@/lib/networkLayout'
import { neighbourNetworkItems } from '@/lib/operatorUsage'
import '@/components/DetailPanel/DetailPanelNeighbours.css'

type DetailPanelNeighboursProps = {
  operator: OperatorNodeId
  onSelect: (id: NodeId) => void
}

export default function DetailPanelNeighbours({ operator, onSelect }: DetailPanelNeighboursProps) {
  const items = neighbourNetworkItems(operator)
  if (items.length === 0) return null
  const layout = layoutNetwork(items)
  const label = getOperator(operator).label
  return (
    <section className="DetailPanelNeighbours">
      <h3 className="DetailPanelNeighbours-heading">{uiText.connectionsHeading}</h3>
      <NetworkCanvas width={layout.width} height={layout.height} label={uiText.connectionsLabel(label)} edges={layout.edges}>
        {layout.nodes.map(({ item, x, y }) => {
          const neighbour = getOperator(item.id)
          const { name, family } = splitOperatorLabel(neighbour.label)
          return (
            <NetworkBox
              key={item.id}
              x={x}
              y={y}
              height={item.height}
              family={neighbour.family}
              barFamily={neighbour.family}
              name={name}
              type={family}
              nameStyle="text"
              label={neighbour.label}
              current={item.id === operator}
              onOpen={() => onSelect(item.id)}
            />
          )
        })}
      </NetworkCanvas>
    </section>
  )
}
