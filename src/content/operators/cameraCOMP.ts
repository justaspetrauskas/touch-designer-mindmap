import type { Operator } from '@/content/types'

const cameraCOMP: Operator<'cameraCOMP'> = {
  tdType: 'cameraCOMP',
  family: 'comp',
  label: 'Camera COMP',
  docsUrl: 'https://docs.derivative.ca/Camera_COMP',
  oneLiner: 'The viewpoint a Render TOP draws the scene from.',
  whenToUse: 'Every render needs one. Move and rotate it to frame your scene.',
  insteadOf: { none: 'A render always needs a camera; there is no alternative.' },
}

export default cameraCOMP
