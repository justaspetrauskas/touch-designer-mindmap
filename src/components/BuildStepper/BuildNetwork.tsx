import { useEffect, useRef } from 'react'
import NetworkBox from '@/components/shared/NetworkBox/NetworkBox'
import NetworkCanvas from '@/components/shared/NetworkCanvas/NetworkCanvas'
import { networkLayout as size } from '@/constants/network'
import { uiText } from '@/constants/uiText'
import type { Build, NodeId } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import { layoutNetwork } from '@/lib/networkLayout'

type BuildNetworkProps = {
  build: Build
  step: number
  onOpenOperator: (id: NodeId) => void
}

export default function BuildNetwork({ build, step, onOpenOperator }: BuildNetworkProps) {
  const layout = layoutNetwork(
    build.steps.map((buildStep) => ({
      id: buildStep.id,
      step: buildStep,
      inputs: buildStep.inputs.map((id) => ({ id, kind: 'wire' as const })),
      height: size.nodeHeight,
    })),
  )
  const currentRef = useRef<SVGGElement>(null)

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [build.id, step])

  return (
    <NetworkCanvas
      width={layout.width}
      height={layout.height}
      label={uiText.buildNetworkLabel(build.title)}
      edges={layout.edges.filter((edge) => edge.toIndex <= step)}
    >
      {layout.nodes
        .filter((node) => node.index <= step)
        .map(({ item: { step: buildStep }, index, x, y }) => {
          const operator = getOperator(buildStep.operator)
          return (
            <NetworkBox
              key={buildStep.id}
              ref={index === step ? currentRef : undefined}
              x={x}
              y={y}
              height={size.nodeHeight}
              family={operator.family}
              barFamily={buildStep.converts?.from ?? operator.family}
              name={buildStep.name}
              type={operator.label}
              label={`${buildStep.name}, ${operator.label}`}
              current={index === step}
              onOpen={() => onOpenOperator(buildStep.operator)}
            />
          )
        })}
    </NetworkCanvas>
  )
}
