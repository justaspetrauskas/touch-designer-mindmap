import type { Operator } from '@/content/types'

const renderTOP: Operator<'renderTOP'> = {
  tdType: 'renderTOP',
  family: 'top',
  label: 'Render TOP',
  docsUrl: 'https://docs.derivative.ca/Render_TOP',
  oneLiner: 'Draws a 3D scene (geometry, a camera and lights) into a 2D image.',
  whenToUse: 'Every 3D build ends here. Once the scene is an image, you can process it with any other TOP.',
  insteadOf: { none: 'There is no simpler route from a 3D scene to an image: every 3D build ends in a Render TOP.' },
}

export default renderTOP
