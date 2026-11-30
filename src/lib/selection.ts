import type { NodeId } from '@/content/types'
import { getBuild, getLesson } from '@/lib/contentIndex'
import type { PanelView } from '@/lib/urlState'

export function selectedNodeFor(view: PanelView): NodeId {
  if (view.kind === 'node') return view.node
  if (view.kind !== 'lesson') return 'root'
  const stepOperator = view.build === undefined ? undefined : getBuild(view.lesson, view.build)?.steps[view.step]?.operator
  return stepOperator ?? getLesson(view.lesson)?.operator ?? 'root'
}
