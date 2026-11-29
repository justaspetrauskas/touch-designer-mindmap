import type { Operator } from '@/content/types'

const pbrMAT: Operator<'pbrMAT'> = {
  tdType: 'pbrMAT',
  family: 'mat',
  label: 'PBR MAT',
  docsUrl: 'https://docs.derivative.ca/PBR_MAT',
  oneLiner: 'A physically based material: colour, roughness, metalness and texture maps that react to light realistically.',
  whenToUse: 'Use it for realistic 3D surfaces, and when a height map should displace the geometry.',
  insteadOf: {
    alternative: 'a Phong MAT',
    consequence: 'is simpler and lighter, but it has no height map displacement and its reflections look less realistic.',
  },
}

export default pbrMAT
