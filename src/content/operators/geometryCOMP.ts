import type { Operator } from '@/content/types'

const geometryCOMP: Operator<'geometryCOMP'> = {
  tdType: 'geometryCOMP',
  family: 'comp',
  label: 'Geometry COMP',
  docsUrl: 'https://docs.derivative.ca/Geometry_COMP',
  oneLiner: 'Holds geometry and places it in a 3D scene. It can also draw many copies of it (instancing).',
  whenToUse: 'Every 3D object needs one. It\'s where you set position, rotation, material and instances.',
  insteadOf: { none: 'Every 3D object lives in a Geometry COMP; there is no alternative.' },
}

export default geometryCOMP
