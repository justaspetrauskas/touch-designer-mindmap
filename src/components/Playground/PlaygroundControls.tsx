import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import {
  playgroundControls,
  type PlaygroundControlId,
  type PlaygroundValues,
} from '@/constants/playground'
import '@/components/Playground/PlaygroundControls.css'

type PlaygroundControlsProps = {
  values: PlaygroundValues
  highlighted: PlaygroundControlId | undefined
  onChange: (id: PlaygroundControlId, value: number | boolean) => void
}

export default function PlaygroundControls({ values, highlighted, onChange }: PlaygroundControlsProps) {
  const highlightedRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    highlightedRef.current?.focus()
  }, [highlighted])

  return (
    <div className="PlaygroundControls">
      {playgroundControls.map((control) => {
        const inputId = `playground-${control.id}`
        const isHighlighted = control.id === highlighted
        return (
          <div
            key={control.id}
            className={clsx(
              'PlaygroundControls-row',
              control.kind === 'toggle' && 'PlaygroundControls-row--toggle',
              isHighlighted && 'PlaygroundControls-row--highlighted',
            )}
          >
            {control.kind === 'slider' ? (
              <>
                <label className="PlaygroundControls-label" htmlFor={inputId}>
                  {control.label}
                </label>
                <input
                  ref={isHighlighted ? highlightedRef : undefined}
                  id={inputId}
                  className="PlaygroundControls-slider"
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={values[control.id]}
                  onChange={(event) => onChange(control.id, Number(event.target.value))}
                />
                <output className="PlaygroundControls-value" htmlFor={inputId}>
                  {values[control.id]}
                </output>
              </>
            ) : (
              <>
                <input
                  ref={isHighlighted ? highlightedRef : undefined}
                  id={inputId}
                  type="checkbox"
                  checked={values[control.id]}
                  onChange={(event) => onChange(control.id, event.target.checked)}
                />
                <label className="PlaygroundControls-label" htmlFor={inputId}>
                  {control.label}
                </label>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}
