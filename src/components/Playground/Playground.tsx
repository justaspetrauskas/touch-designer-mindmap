import { useState } from 'react'
import { RotateCcw, X } from 'lucide-react'
import PlaygroundControls from '@/components/Playground/PlaygroundControls'
import PlaygroundFallback from '@/components/Playground/PlaygroundFallback'
import IconButton from '@/components/shared/IconButton/IconButton'
import {
  playgroundCanvasSize,
  playgroundDefaults,
  type PlaygroundControlId,
  type PlaygroundValues,
} from '@/constants/playground'
import { uiText } from '@/constants/uiText'
import { useNoiseRenderer } from '@/hooks/useNoiseRenderer'
import '@/components/Playground/Playground.css'

type PlaygroundProps = {
  highlighted: PlaygroundControlId | undefined
  onClose: () => void
}

export default function Playground({ highlighted, onClose }: PlaygroundProps) {
  const [values, setValues] = useState<PlaygroundValues>(playgroundDefaults)
  const { canvasRef, supported } = useNoiseRenderer(values)

  function handleChange(id: PlaygroundControlId, value: number | boolean) {
    setValues((previous) => ({ ...previous, [id]: value }))
  }

  return (
    <section className="Playground" aria-label={uiText.playgroundTitle}>
      <header className="Playground-header">
        <h2 className="Playground-title">{uiText.playgroundTitle}</h2>
        <div className="Playground-actions">
          <IconButton icon={RotateCcw} label={uiText.playgroundReset} onClick={() => setValues(playgroundDefaults)} />
          <IconButton icon={X} label={uiText.playgroundClose} onClick={onClose} />
        </div>
      </header>
      <p className="Playground-note">{uiText.playgroundApproximation}</p>
      {supported ? (
        <>
          <canvas
            ref={canvasRef}
            className="Playground-canvas"
            width={playgroundCanvasSize}
            height={playgroundCanvasSize}
            role="img"
            aria-label={uiText.playgroundCanvasLabel}
          />
          <PlaygroundControls values={values} highlighted={highlighted} onChange={handleChange} />
        </>
      ) : (
        <PlaygroundFallback />
      )}
    </section>
  )
}
