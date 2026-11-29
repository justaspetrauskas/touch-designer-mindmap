import type { Operator } from '@/content/types'

const mathCHOP: Operator<'mathCHOP'> = {
  tdType: 'mathCHOP',
  family: 'chop',
  label: 'Math CHOP',
  docsUrl: 'https://docs.derivative.ca/Math_CHOP',
  oneLiner: 'Does arithmetic on channels, including remapping one range of values to another.',
  whenToUse: 'Use it to turn raw values into the range a parameter expects, for example an audio level from 0–0.3 into an amplitude from 0–2.',
  insteadOf: {
    alternative: 'an expression typed into the parameter',
    consequence: 'works for one parameter, but the remap is hidden in that field and has to be repeated everywhere you use it.',
  },
}

export default mathCHOP
