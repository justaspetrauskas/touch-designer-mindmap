import type { Operator } from '@/content/types'

const cameraCOMP: Operator<'cameraCOMP'> = {
  tdType: 'cameraCOMP',
  family: 'comp',
  label: 'Camera COMP',
  docsUrl: 'https://docs.derivative.ca/Camera_COMP',
  oneLiner: 'The viewpoint a Render TOP draws the scene from.',
  whenToUse: 'Every render needs one. Move and rotate it to frame your scene.',
  insteadOf: { none: 'A render always needs a camera; there is no alternative.' },
  parameters: [
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Moves the viewpoint. Closer makes objects bigger in the frame.',
      oneLiner: 'The camera\'s position in X, Y and Z.',
      whenToUse: 'Move it to frame the scene, like close in at 1.25 for the 3D build\'s small grid.',
      insteadOf: {
        alternative: 'scaling the objects up',
        consequence: 'can look similar but changes lighting distances and shadows.',
      },
    },
    {
      tdName: 'r',
      label: 'Rotate',
      visualEffect: 'Turns the camera to look in a different direction.',
      oneLiner: 'The camera\'s rotation in X, Y and Z.',
      whenToUse: 'Tilt it down to look across a surface, like -22 in the line build.',
      insteadOf: {
        alternative: 'Look At',
        consequence: 'aims the camera at an object automatically, so it keeps it centred when either moves.',
      },
    },
    {
      tdName: 'lookat',
      label: 'Look At',
      visualEffect: 'Keeps the camera pointed at an object, wherever either of them moves.',
      oneLiner: 'Another 3D component the camera always faces.',
      whenToUse: 'Use it when the camera or object moves and you want the object to stay centred.',
      insteadOf: {
        alternative: 'setting Rotate by hand',
        consequence: 'needs adjusting every time something moves.',
      },
    },
    {
      tdName: 'projection',
      label: 'Projection',
      visualEffect: 'Perspective makes distant things smaller. Orthographic keeps everything the same size, like a technical drawing.',
      oneLiner: 'Whether the camera uses perspective or orthographic projection.',
      whenToUse: 'Use Orthographic for flat, graphic looks or 2D layouts made in 3D.',
      insteadOf: {
        alternative: 'Perspective',
        consequence: 'gives natural depth, which is what most scenes want.',
      },
    },
    {
      tdName: 'fov',
      label: 'FOV Angle',
      visualEffect: 'Wider angles show more of the scene and exaggerate depth. Narrow angles zoom in and flatten it.',
      oneLiner: 'The camera\'s field of view, in degrees.',
      whenToUse: 'Narrow it for a telephoto look, widen it for dramatic close-ups.',
      insteadOf: {
        alternative: 'moving the camera closer',
        consequence: 'also fills the frame, but changes the perspective less.',
      },
    },
    {
      tdName: 'near',
      label: 'Near',
      visualEffect: 'Anything closer than this to the camera is cut away.',
      oneLiner: 'The closest distance the camera draws.',
      whenToUse: 'Lower it if a close object gets sliced. Keep it as high as you can for accurate depth.',
      insteadOf: {
        alternative: 'a very small Near',
        consequence: 'can cause flickering where surfaces overlap, because depth precision suffers.',
      },
    },
    {
      tdName: 'far',
      label: 'Far',
      visualEffect: 'Anything further away than this disappears.',
      oneLiner: 'The furthest distance the camera draws.',
      whenToUse: 'Raise it for large scenes. Keep it reasonable to avoid depth flicker.',
      insteadOf: {
        alternative: 'a huge Far',
        consequence: 'spreads depth precision thin, which can cause flickering surfaces.',
      },
    },
  ],
}

export default cameraCOMP
