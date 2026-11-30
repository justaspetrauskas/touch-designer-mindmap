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
  parameters: [
    {
      tdName: 'format',
      label: 'Pixel Format',
      visualEffect: 'Usually no visible change; higher precision avoids banding in smooth gradients.',
      oneLiner: 'How precisely each pixel is stored. The Null TOP has no settings of its own; this one is from the Common page every TOP shares.',
      whenToUse: 'A Null is a handy place to fix the format once for everything that references it.',
      insteadOf: {
        alternative: 'setting the format on every operator downstream',
        consequence: 'works, but it\'s easy to miss one and get banding.',
      },
    },
  ],
}

export default nullTOP
