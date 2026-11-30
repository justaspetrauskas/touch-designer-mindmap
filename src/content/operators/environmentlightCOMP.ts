import type { Operator } from '@/content/types'

const environmentlightCOMP: Operator<'environmentlightCOMP'> = {
  tdType: 'environmentlightCOMP',
  family: 'comp',
  label: 'Environment Light COMP',
  docsUrl: 'https://docs.derivative.ca/Environment_Light_COMP',
  oneLiner: 'Lights the scene from an image wrapped all around it, usually an HDRI (a 360° photo that stores real-world light), for realistic reflections.',
  whenToUse: 'Use it with PBR materials, which look dark and flat without an environment to reflect.',
  insteadOf: {
    alternative: 'a Light COMP only',
    consequence: 'gives direct light and shadows, but PBR surfaces lose their reflections and look plastic.',
  },
}

export default environmentlightCOMP
