import type { ComponentProps } from 'react'
import { uiText } from '@/constants/uiText'
import '@/components/PanelResizer/PanelResizer.css'

type PanelResizerProps = Pick<
  ComponentProps<'div'>,
  'onPointerDown' | 'onPointerMove' | 'onPointerUp' | 'onPointerCancel' | 'onKeyDown' | 'onDoubleClick'
> & {
  controls: string
  value: number
  min: number
  max: number
}

export default function PanelResizer({ controls, value, min, max, ...handlers }: PanelResizerProps) {
  return (
    <div
      className="PanelResizer"
      role="separator"
      aria-orientation="vertical"
      aria-label={uiText.resizePanel}
      aria-controls={controls}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={uiText.panelWidthValue(value)}
      tabIndex={0}
      {...handlers}
    />
  )
}
