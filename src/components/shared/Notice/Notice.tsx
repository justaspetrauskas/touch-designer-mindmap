import { X } from 'lucide-react'
import IconButton from '@/components/shared/IconButton/IconButton'
import { uiText } from '@/constants/uiText'
import '@/components/shared/Notice/Notice.css'

type NoticeProps = {
  message: string
  onDismiss: () => void
}

export default function Notice({ message, onDismiss }: NoticeProps) {
  return (
    <div className="Notice" role="status">
      <p className="Notice-message">{message}</p>
      <IconButton icon={X} label={uiText.dismissNotice} onClick={onDismiss} />
    </div>
  )
}
