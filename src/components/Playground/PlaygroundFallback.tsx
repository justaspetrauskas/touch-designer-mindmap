import { uiText } from '@/constants/uiText'
import '@/components/Playground/PlaygroundFallback.css'

export default function PlaygroundFallback() {
  return (
    <figure className="PlaygroundFallback">
      <img className="PlaygroundFallback-image" src="/images/playground-fallback.webp" alt={uiText.playgroundFallbackAlt} />
      <figcaption className="PlaygroundFallback-message">{uiText.playgroundFallback}</figcaption>
    </figure>
  )
}
