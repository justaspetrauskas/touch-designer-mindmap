import type { LucideIcon } from 'lucide-react'
import VisuallyHidden from '@/components/shared/VisuallyHidden/VisuallyHidden'
import '@/components/shared/IconButton/IconButton.css'

type IconButtonProps = {
  icon: LucideIcon
  label: string
  onClick: () => void
}

export default function IconButton({ icon: Icon, label, onClick }: IconButtonProps) {
  return (
    <button type="button" className="IconButton" onClick={onClick}>
      <Icon aria-hidden="true" />
      <VisuallyHidden>{label}</VisuallyHidden>
    </button>
  )
}
