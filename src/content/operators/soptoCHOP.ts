import type { Operator } from '@/content/types'

const soptoCHOP: Operator<'soptoCHOP'> = {
  tdType: 'soptoCHOP',
  family: 'chop',
  label: 'SOP to CHOP',
  docsUrl: 'https://docs.derivative.ca/SOP_to_CHOP',
  oneLiner: 'Turns the positions of geometry points into channels (tx, ty, tz).',
  whenToUse: 'Use it to change a shape\'s points with CHOP tools, then turn the result back into geometry with CHOP to SOP.',
  insteadOf: { none: 'It is the bridge from geometry to channels; there is no more direct route.' },
}

export default soptoCHOP
