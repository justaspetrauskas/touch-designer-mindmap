import clsx from 'clsx'
import '@/components/MindMap/MindMapLink.css'

type MindMapLinkProps = {
  path: string
  dimmed: boolean
}

export default function MindMapLink({ path, dimmed }: MindMapLinkProps) {
  return <path className={clsx('MindMapLink', dimmed && 'MindMapLink--dimmed')} d={path} />
}
