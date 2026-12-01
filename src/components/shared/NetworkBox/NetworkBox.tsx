import clsx from 'clsx'
import type { KeyboardEvent, Ref } from 'react'
import { mapKeys } from '@/constants/map'
import { networkLayout as size } from '@/constants/network'
import { uiText } from '@/constants/uiText'
import type { FamilyId, ParameterNodeId } from '@/content/types'
import '@/components/shared/NetworkBox/NetworkBox.css'

type NetworkBoxProps = {
  x: number
  y: number
  height: number
  family: FamilyId
  barFamily: FamilyId
  name: string
  type?: string
  nameStyle?: 'code' | 'text'
  label: string
  params?: { label: string; nodeId: ParameterNodeId }[]
  current?: boolean
  ref?: Ref<SVGGElement>
  onOpen: () => void
  onOpenParam?: (id: ParameterNodeId) => void
}

function buttonProps(label: string, onActivate: () => void) {
  return {
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onClick: onActivate,
    onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
      if (!(mapKeys.activate as readonly string[]).includes(event.key)) return
      event.preventDefault()
      onActivate()
    },
  }
}

export default function NetworkBox({
  x,
  y,
  height,
  family,
  barFamily,
  name,
  type,
  nameStyle = 'code',
  label,
  params = [],
  current = false,
  ref,
  onOpen,
  onOpenParam,
}: NetworkBoxProps) {
  const hasParams = params.length > 0
  const hitWidth = size.nodeWidth - size.familyBarWidth
  return (
    <g
      ref={ref}
      className={clsx('NetworkBox', `NetworkBox--${family}`, current && 'NetworkBox--current')}
      transform={`translate(${x}, ${y})`}
      {...(hasParams ? { role: 'group', 'aria-label': label } : buttonProps(label, onOpen))}
    >
      <rect className="NetworkBox-box" width={size.nodeWidth} height={height} />
      <rect className={clsx('NetworkBox-bar', `NetworkBox-bar--${barFamily}`)} width={size.familyBarWidth} height={height} />
      <g className="NetworkBox-header" {...(hasParams ? buttonProps(label, onOpen) : {})}>
        <rect className="NetworkBox-hit" x={size.familyBarWidth} width={hitWidth} height={size.nodeHeight} />
        <text x={size.labelInsetX}>
          <tspan className={clsx('NetworkBox-name', `NetworkBox-name--${nameStyle}`)} x={size.labelInsetX} y={size.nameBaseline}>
            {type === undefined ? name : `${name} `}
          </tspan>
          {type !== undefined && (
            <tspan className="NetworkBox-type" x={size.labelInsetX} y={size.typeBaseline}>
              {type}
            </tspan>
          )}
        </text>
      </g>
      {params.map((param, row) => (
        <g
          key={param.nodeId}
          className="NetworkBox-row"
          transform={`translate(0, ${size.nodeHeight + row * size.paramRowHeight})`}
          {...buttonProps(uiText.openParameter(param.label), () => onOpenParam?.(param.nodeId))}
        >
          <rect className="NetworkBox-hit" x={size.familyBarWidth} width={hitWidth} height={size.paramRowHeight} />
          <text className="NetworkBox-param" x={size.labelInsetX} y={size.paramBaselineOffset}>
            {param.label}
          </text>
        </g>
      ))}
    </g>
  )
}
