import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { NetworkEdge } from '@/lib/networkLayout'
import '@/components/shared/NetworkCanvas/NetworkCanvas.css'

type NetworkCanvasProps = {
  width: number
  height: number
  label: string
  edges: NetworkEdge[]
  children: ReactNode
}

export default function NetworkCanvas({ width, height, label, edges, children }: NetworkCanvasProps) {
  return (
    <div className="NetworkCanvas">
      <svg
        className="NetworkCanvas-svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="group"
        aria-label={label}
      >
        {edges.map((edge) => (
          <path key={edge.id} className={clsx('NetworkCanvas-edge', `NetworkCanvas-edge--${edge.kind}`)} d={edge.path} />
        ))}
        {children}
      </svg>
    </div>
  )
}
