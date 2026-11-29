import type { Operator } from '@/content/types'

const choptoSOP: Operator<'choptoSOP'> = {
  tdType: 'choptoSOP',
  family: 'sop',
  label: 'CHOP to SOP',
  docsUrl: 'https://docs.derivative.ca/CHOP_to_SOP',
  oneLiner: 'Turns channels (tx, ty, tz) back into geometry points.',
  whenToUse: 'Use it after shaping positions with CHOPs, to get a visible line or surface again.',
  insteadOf: { none: 'It is the bridge from channels back to geometry; there is no more direct route.' },
}

export default choptoSOP
