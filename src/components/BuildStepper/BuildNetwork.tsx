import clsx from 'clsx'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { mapKeys } from '@/constants/map'
import { networkLayout as size } from '@/constants/network'
import { uiText } from '@/constants/uiText'
import type { Build, NodeId } from '@/content/types'
import { getOperator } from '@/lib/contentIndex'
import { layoutNetwork } from '@/lib/networkLayout'
import '@/components/BuildStepper/BuildNetwork.css'

type BuildNetworkProps = {
  build: Build
  step: number
  onOpenOperator: (id: NodeId) => void
}

export default function BuildNetwork({ build, step, onOpenOperator }: BuildNetworkProps) {
  const layout = layoutNetwork(build)
  const visible = layout.nodes.filter((node) => node.index <= step)
  const currentRef = useRef<SVGGElement>(null)

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [build.id, step])

  function handleKeyDown(event: KeyboardEvent<SVGGElement>, id: NodeId) {
    if (!(mapKeys.activate as readonly string[]).includes(event.key)) return
    event.preventDefault()
    onOpenOperator(id)
  }

  return (
    <div className="BuildNetwork">
      <svg
        className="BuildNetwork-canvas"
        width={layout.width}
        height={layout.height}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        role="group"
        aria-label={uiText.buildNetworkLabel(build.title)}
      >
        {layout.edges
          .filter((edge) => edge.toIndex <= step)
          .map((edge) => (
            <path key={edge.id} className="BuildNetwork-edge" d={edge.path} />
          ))}
        {visible.map(({ step: buildStep, index, x, y }) => {
          const operator = getOperator(buildStep.operator)
          const from = buildStep.converts?.from ?? operator.family
          return (
            <g
              key={buildStep.id}
              ref={index === step ? currentRef : undefined}
              className={clsx(
                'BuildNetwork-node',
                `BuildNetwork-node--${operator.family}`,
                index === step && 'BuildNetwork-node--current',
              )}
              transform={`translate(${x}, ${y})`}
              role="button"
              tabIndex={0}
              aria-label={`${buildStep.name}, ${operator.label}`}
              onClick={() => onOpenOperator(buildStep.operator)}
              onKeyDown={(event) => handleKeyDown(event, buildStep.operator)}
            >
              <rect className="BuildNetwork-box" width={size.nodeWidth} height={size.nodeHeight} />
              <rect
                className={clsx('BuildNetwork-bar', `BuildNetwork-bar--${from}`)}
                width={size.familyBarWidth}
                height={size.nodeHeight}
              />
              <text className="BuildNetwork-name" x={size.labelInsetX} y={size.nameBaseline}>
                {buildStep.name}
              </text>
              <text className="BuildNetwork-type" x={size.labelInsetX} y={size.typeBaseline}>
                {operator.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
