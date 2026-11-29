import type { Operator } from '@/content/types'

const lightCOMP: Operator<'lightCOMP'> = {
  tdType: 'lightCOMP',
  family: 'comp',
  label: 'Light COMP',
  docsUrl: 'https://docs.derivative.ca/Light_COMP',
  oneLiner: 'A light for rendering: a point, cone or directional light, with optional shadows.',
  whenToUse: 'Use it for direct highlights and cast shadows that show the shape of displaced geometry.',
  insteadOf: {
    alternative: 'an Environment Light only',
    consequence: 'gives soft overall lighting and reflections, but no direct highlights or cast shadows.',
  },
}

export default lightCOMP
