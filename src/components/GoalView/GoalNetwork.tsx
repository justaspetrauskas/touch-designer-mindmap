import NetworkBox from '@/components/shared/NetworkBox/NetworkBox'
import NetworkCanvas from '@/components/shared/NetworkCanvas/NetworkCanvas'
import { uiText } from '@/constants/uiText'
import type { Goal, NodeId } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import { goalNetworkItems, splitOperatorLabel } from '@/lib/goalNetwork'
import { layoutNetwork } from '@/lib/networkLayout'

type GoalNetworkProps = {
  goal: Goal
  onOpenNode: (id: NodeId) => void
}

export default function GoalNetwork({ goal, onOpenNode }: GoalNetworkProps) {
  const layout = layoutNetwork(goalNetworkItems(goal))
  return (
    <NetworkCanvas
      width={layout.width}
      height={layout.height}
      label={uiText.goalNetworkLabel(goal.title)}
      edges={layout.edges}
    >
      {layout.nodes.map(({ item, x, y }) => {
        const operator = getOperator(item.id)
        const { name, family } = splitOperatorLabel(operator.label)
        return (
          <NetworkBox
            key={item.id}
            x={x}
            y={y}
            height={item.height}
            family={operator.family}
            barFamily={operator.family}
            name={name}
            type={family}
            nameStyle="text"
            label={operator.label}
            params={item.params}
            onOpen={() => onOpenNode(item.id)}
            onOpenParam={onOpenNode}
          />
        )
      })}
    </NetworkCanvas>
  )
}
