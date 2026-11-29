import type { Operator } from '@/content/types'

const ssaoTOP: Operator<'ssaoTOP'> = {
  tdType: 'ssaoTOP',
  family: 'top',
  label: 'SSAO TOP',
  docsUrl: 'https://docs.derivative.ca/SSAO_TOP',
  oneLiner: 'Adds soft shadows in the creases and corners of a rendered 3D scene (screen space ambient occlusion).',
  whenToUse: 'Use it straight after a Render TOP to give displaced surfaces depth and weight without a complex light setup.',
  insteadOf: {
    alternative: 'relying on light shadows alone',
    consequence: 'leaves the creases evenly lit, so a displaced surface looks flatter than it is.',
  },
}

export default ssaoTOP
