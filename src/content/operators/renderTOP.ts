import type { Operator } from '@/content/types'

const renderTOP: Operator<'renderTOP'> = {
  tdType: 'renderTOP',
  family: 'top',
  label: 'Render TOP',
  docsUrl: 'https://docs.derivative.ca/Render_TOP',
  oneLiner: 'Draws a 3D scene (geometry, a camera and lights) into a 2D image.',
  whenToUse: 'Every 3D build ends here. Once the scene is an image, you can process it with any other TOP.',
  insteadOf: { none: 'There is no simpler route from a 3D scene to an image: every 3D build ends in a Render TOP.' },
  parameters: [
    {
      tdName: 'camera',
      label: 'Camera(s)',
      visualEffect: 'Changes the viewpoint of the rendered image to that camera\'s view.',
      oneLiner: 'Which Camera COMP to look through.',
      whenToUse: 'Point it at your camera, for example cam1. You can list several cameras and pick each view out later.',
      insteadOf: { none: 'A render always needs a camera; there is nothing to use instead.' },
    },
    {
      tdName: 'geometry',
      label: 'Geometry',
      visualEffect: 'Decides which objects appear in the image. Leaving one out makes it vanish.',
      oneLiner: 'Which Geometry COMPs are drawn.',
      whenToUse: 'Name the Geometry COMPs to include. Patterns like geo* include every one whose name starts with geo.',
      insteadOf: {
        alternative: 'turning off a Geometry COMP\'s Render flag',
        consequence: 'hides it from every render, not just this one.',
      },
    },
    {
      tdName: 'lights',
      label: 'Lights',
      visualEffect: 'Decides which lights shine on the scene. With none, lit materials render black.',
      oneLiner: 'Which Light and Environment Light COMPs light the scene.',
      whenToUse: 'List every light the scene needs, like light1 envlight1 in the 3D displacement build.',
      insteadOf: {
        alternative: 'an empty list',
        consequence: 'leaves PBR and Phong materials unlit and dark.',
      },
    },
    {
      tdName: 'antialias',
      label: 'Anti-Alias',
      visualEffect: 'Higher settings smooth jagged, stair-stepped edges on thin lines and silhouettes.',
      oneLiner: 'How much edge smoothing the render uses.',
      whenToUse: 'Raise it for thin lines, like the line animation build. Lower it if the frame rate drops.',
      insteadOf: {
        alternative: 'the lowest setting',
        consequence: 'renders faster, but thin lines shimmer and break up as they move.',
      },
    },
    {
      tdName: 'bgcolor',
      label: 'Background Color',
      visualEffect: 'The colour behind the objects. With alpha at 0, the background is transparent.',
      oneLiner: 'The colour (and transparency) behind the rendered objects.',
      whenToUse: 'Leave it transparent when you want to layer the render over other images later.',
      insteadOf: {
        alternative: 'removing the background with an RGB Key afterwards',
        consequence: 'can cut holes into dark parts of the objects, which a transparent background avoids.',
      },
    },
    {
      tdName: 'cullface',
      label: 'Cull Face',
      visualEffect: 'Hides polygons facing away from the camera, or towards it. A flat grid can vanish when seen from behind.',
      oneLiner: 'Which sides of polygons are skipped when drawing.',
      whenToUse: 'Set it to Neither when a flat surface disappears from some angles.',
      insteadOf: {
        alternative: 'culling back faces on closed shapes',
        consequence: 'speeds rendering with no visible difference, because back faces are hidden anyway.',
      },
    },
    {
      tdName: 'resolution',
      label: 'Resolution',
      visualEffect: 'Sets the size and shape of the rendered image, such as 720 × 1280 for a tall 9:16 frame.',
      oneLiner: 'The width and height of the render in pixels.',
      whenToUse: 'Choose the shape of your final output here. On the free Non-Commercial licence, keep both sides at 1280 or less.',
      insteadOf: {
        alternative: 'a size over 1280 on the Non-Commercial licence',
        consequence: 'renders a black image, which is what happened with 1080 × 1920 when the 3D build was tested.',
      },
    },
  ],
}

export default renderTOP
