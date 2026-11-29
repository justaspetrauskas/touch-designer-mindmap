import type { Operator } from '@/content/types'

const nullTOP: Operator<'nullTOP'> = {
  tdType: 'nullTOP',
  family: 'top',
  label: 'Null TOP',
  docsUrl: 'https://docs.derivative.ca/Null_TOP',
  oneLiner: 'Passes an image through unchanged, giving you a stable, named point to reference.',
  whenToUse: 'Put one at the end of any chain you will reference from elsewhere. You can then add or change operators before it without breaking those references.',
  insteadOf: {
    alternative: 'referencing the last operator in the chain directly',
    consequence: 'works until you add a step after it. Then every reference has to be found and changed by hand.',
  },
}

export default nullTOP
