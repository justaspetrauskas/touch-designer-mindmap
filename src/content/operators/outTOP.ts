import type { Operator } from '@/content/types'

const outTOP: Operator<'outTOP'> = {
  tdType: 'outTOP',
  family: 'top',
  label: 'Out TOP',
  docsUrl: 'https://docs.derivative.ca/Out_TOP',
  oneLiner: 'Marks an image as the output of the component it sits in.',
  whenToUse: 'Use it at the end of a network inside a component, so the result appears on that component\'s output and can be wired elsewhere.',
  insteadOf: {
    alternative: 'a Null TOP',
    consequence: 'is a good end point to reference inside the same network, but it doesn\'t create an output on the parent component.',
  },
}

export default outTOP
