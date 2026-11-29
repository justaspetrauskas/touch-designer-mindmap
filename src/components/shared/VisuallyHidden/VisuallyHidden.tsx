import type { ReactNode } from 'react'
import '@/components/shared/VisuallyHidden/VisuallyHidden.css'

export default function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="VisuallyHidden">{children}</span>
}
