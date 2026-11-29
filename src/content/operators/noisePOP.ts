import type { Operator } from '@/content/types'

const noisePOP: Operator<'noisePOP'> = {
  tdType: 'noisePOP',
  family: 'pop',
  label: 'Noise POP',
  docsUrl: 'https://docs.derivative.ca/Noise_POP',
  oneLiner: 'Pushes geometry points around with noise, on the graphics card.',
  whenToUse: 'Use it to displace dense geometry, with hundreds of thousands of points, while keeping a smooth frame rate.',
  insteadOf: {
    alternative: 'a SOP-based approach on the CPU',
    consequence: 'is easier to follow, but dense grids slow down and drop frames.',
  },
}

export default noisePOP
