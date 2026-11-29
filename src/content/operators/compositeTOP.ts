import type { Operator } from '@/content/types'

const compositeTOP: Operator<'compositeTOP'> = {
  tdType: 'compositeTOP',
  family: 'top',
  label: 'Composite TOP',
  docsUrl: 'https://docs.derivative.ca/Composite_TOP',
  oneLiner: 'Layers two or more images together with a blend mode such as Over, Add or Multiply.',
  whenToUse: 'Use it whenever you combine pictures: tinting, masking, adding glow, or placing one image over another.',
  insteadOf: {
    alternative: 'single-mode TOPs like Add TOP or Multiply TOP',
    consequence: 'do the same blend with fewer settings. Composite lets you switch the mode and stack more inputs without rewiring.',
  },
}

export default compositeTOP
