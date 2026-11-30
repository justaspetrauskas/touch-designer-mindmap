import type { Operator } from '@/content/types'

const boxSOP: Operator<'boxSOP'> = {
  tdType: 'boxSOP',
  family: 'sop',
  label: 'Box SOP',
  docsUrl: 'https://docs.derivative.ca/Box_SOP',
  oneLiner: 'Creates a box: a cube or a stretched rectangular block.',
  whenToUse: 'Use it as a first 3D object, or as the shape to copy thousands of times with instancing.',
  insteadOf: {
    alternative: 'a Sphere SOP',
    consequence: 'has many more points, which costs more when it\'s instanced thousands of times.',
  },
  parameters: [
    {
      tdName: 'size',
      label: 'Size',
      visualEffect: 'Makes the box wider, taller or deeper.',
      oneLiner: 'The box\'s size along X, Y and Z.',
      whenToUse: 'Use small sizes, like 0.12, when the box will be instanced into a field.',
      insteadOf: {
        alternative: 'the Geometry COMP\'s Scale',
        consequence: 'looks the same for one box, but instance scaling multiplies with it.',
      },
    },
    {
      tdName: 't',
      label: 'Center',
      visualEffect: 'Moves where the box sits.',
      oneLiner: 'The position of the box\'s centre.',
      whenToUse: 'Set the Y centre to half the height to make boxes grow upwards from the ground when scaled.',
      insteadOf: {
        alternative: 'the Geometry COMP\'s Translate',
        consequence: 'moves the whole object, which is usually what you want for a single box.',
      },
    },
    {
      tdName: 'r',
      label: 'Rotate',
      visualEffect: 'Turns the box itself.',
      oneLiner: 'Rotates the box in X, Y and Z.',
      whenToUse: 'Use it to tilt every instance the same way.',
      insteadOf: {
        alternative: 'the Geometry COMP\'s Rotate',
        consequence: 'turns the whole object, including the layout of all instances.',
      },
    },
    {
      tdName: 's',
      label: 'Scale',
      visualEffect: 'Grows or shrinks the box evenly in all directions.',
      oneLiner: 'A uniform scale on top of Size.',
      whenToUse: 'Use it to resize the box without changing its proportions.',
      insteadOf: {
        alternative: 'changing all three Size values',
        consequence: 'does the same with three numbers instead of one.',
      },
    },
    {
      tdName: 'texture',
      label: 'Texture Coordinates',
      visualEffect: 'Decides how an image map wraps around the box.',
      oneLiner: 'How texture coordinates (UVs) are laid out on the box.',
      whenToUse: 'Change it when a material\'s image looks stretched on some faces.',
      insteadOf: {
        alternative: 'no texture coordinates',
        consequence: 'leaves image maps with nowhere to land.',
      },
    },
  ],
}

export default boxSOP
