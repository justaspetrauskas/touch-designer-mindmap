import type { Operator } from '@/content/types'

const gridSOP: Operator<'gridSOP'> = {
  tdType: 'gridSOP',
  family: 'sop',
  label: 'Grid SOP',
  docsUrl: 'https://docs.derivative.ca/Grid_SOP',
  oneLiner: 'Creates a flat rectangular surface made of rows and columns of points.',
  whenToUse: 'Use it as a canvas to bend and displace: terrain, a sheet of fabric, a water surface.',
  insteadOf: {
    alternative: 'a Rectangle SOP',
    consequence: 'has only four corners, so there are no points in the middle to bend. Displacement needs many points.',
  },
}

export default gridSOP
