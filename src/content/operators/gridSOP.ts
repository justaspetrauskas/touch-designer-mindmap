import type { Operator } from '@/content/types'

const gridSOP: Operator<'gridSOP'> = {
  tdType: 'gridSOP',
  family: 'sop',
  label: 'Grid SOP',
  docsUrl: 'https://docs.derivative.ca/Grid_SOP',
  oneLiner: 'Creates a flat rectangular surface made of rows and columns of points.',
  whenToUse: 'Use it as a canvas to bend and displace: terrain, a sheet of fabric, a water surface.',
  insteadOf: {
    alternative: 'a Rectangle SOP',
    consequence: 'has only four corners, so there are no points in the middle to bend. Displacement needs many points.',
  },
  parameters: [
    {
      tdName: 'orient',
      label: 'Orientation',
      visualEffect: 'Lays the grid flat as a floor, or upright facing the camera.',
      oneLiner: 'Which plane the grid is built on (XY, YZ or ZX).',
      whenToUse: 'Use ZX for a floor or water surface, XY for a wall or screen facing the default camera.',
      insteadOf: {
        alternative: 'rotating the Geometry COMP instead',
        consequence: 'gets the same look, but the grid\'s own data stays in the old plane, which matters when other operators read its positions.',
      },
    },
    {
      tdName: 'size',
      label: 'Size',
      visualEffect: 'Makes the grid wider or taller in 3D space.',
      oneLiner: 'The width and height of the grid.',
      whenToUse: 'Set it to the size of the surface you\'re building. The 3D build uses 1 × 1 and moves the camera close.',
      insteadOf: {
        alternative: 'scaling the Geometry COMP',
        consequence: 'looks the same, but stretches the material\'s texture with it.',
      },
    },
    {
      tdName: 't',
      label: 'Center',
      visualEffect: 'Moves the grid\'s centre point.',
      oneLiner: 'Where the centre of the grid sits, in X, Y and Z.',
      whenToUse: 'Leave it at 0 and move the Geometry COMP instead, unless several grids share one Geometry COMP.',
      insteadOf: {
        alternative: 'the Geometry COMP\'s Translate',
        consequence: 'moves the whole object, which is usually what you want.',
      },
    },
    {
      tdName: 'rows',
      label: 'Rows',
      visualEffect: 'More rows add more points across the grid, so displacement can bend it more finely.',
      oneLiner: 'How many rows of points the grid has.',
      whenToUse: 'Raise it for smooth displacement, like soft fabric folds. The 3D build uses 50. Very high values slow the CPU down.',
      insteadOf: {
        alternative: 'a few rows',
        consequence: 'gives too few points to bend, so displacement looks blocky.',
      },
    },
    {
      tdName: 'cols',
      label: 'Columns',
      visualEffect: 'More columns add more points in the other direction.',
      oneLiner: 'How many columns of points the grid has.',
      whenToUse: 'Keep it close to Rows so the detail is even in both directions.',
      insteadOf: {
        alternative: 'very different Rows and Columns',
        consequence: 'makes displacement detailed one way and coarse the other.',
      },
    },
    {
      tdName: 'texture',
      label: 'Texture Coordinates',
      visualEffect: 'Without them, image maps can\'t be placed on the grid, so textures and height maps don\'t show.',
      oneLiner: 'Whether the grid gets texture coordinates (UVs), which tell a material where each part of an image goes.',
      whenToUse: 'Leave it on whenever a material uses image maps, as the PBR MAT in the 3D build does.',
      insteadOf: {
        alternative: 'turning it off',
        consequence: 'leaves the material\'s colour and height maps with nowhere to land.',
      },
    },
  ],
}

export default gridSOP
