import type { Operator } from '@/content/types'

const geometryCOMP: Operator<'geometryCOMP'> = {
  tdType: 'geometryCOMP',
  family: 'comp',
  label: 'Geometry COMP',
  docsUrl: 'https://docs.derivative.ca/Geometry_COMP',
  oneLiner: 'Holds geometry and places it in a 3D scene. It can also draw many copies of it (instancing).',
  whenToUse: 'Every 3D object needs one. It\'s where you set position, rotation, material and instances.',
  insteadOf: { none: 'Every 3D object lives in a Geometry COMP; there is no alternative.' },
  parameters: [
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Moves the object in 3D space.',
      oneLiner: 'The object\'s position in X, Y and Z.',
      whenToUse: 'Use it to place the object in the scene, or animate it to move.',
      insteadOf: {
        alternative: 'moving the camera',
        consequence: 'changes the view of every object, not just this one.',
      },
    },
    {
      tdName: 'r',
      label: 'Rotate',
      visualEffect: 'Turns the object, in degrees, around each axis.',
      oneLiner: 'The object\'s rotation in X, Y and Z.',
      whenToUse: 'Use it to tilt a surface towards the camera, like -60 and 45 in the 3D build.',
      insteadOf: {
        alternative: 'rotating the camera',
        consequence: 'changes the angle of every object at once.',
      },
    },
    {
      tdName: 's',
      label: 'Scale',
      visualEffect: 'Makes the object bigger or smaller along each axis.',
      oneLiner: 'The object\'s size in X, Y and Z.',
      whenToUse: 'Use it to size the object in the scene without changing the geometry inside.',
      insteadOf: {
        alternative: 'the SOP\'s own Size',
        consequence: 'changes the geometry data itself, which matters when other operators read its positions.',
      },
    },
    {
      tdName: 'instancing',
      label: 'Instancing',
      visualEffect: 'Draws the geometry many times, once per row or sample of the instance data.',
      oneLiner: 'Turns on drawing many copies of the geometry from data.',
      whenToUse: 'Turn it on to draw hundreds or thousands of copies, like the 50 lines in the line build.',
      insteadOf: {
        alternative: 'a Copy SOP',
        consequence: 'builds real copies on the CPU, which gets slow quickly. Instancing is drawn by the graphics card.',
      },
    },
    {
      tdName: 'instanceop',
      label: 'Default Instance OP',
      visualEffect: 'Chooses the data that decides how many copies there are and where they go.',
      oneLiner: 'The CHOP (or DAT) whose samples (or rows) become the copies.',
      whenToUse: 'Point it at a CHOP like clones in the line build: 50 samples, 50 copies. Only used while Instancing is on.',
      insteadOf: {
        alternative: 'a separate operator for each instance setting',
        consequence: 'is possible, but one default source is simpler.',
      },
    },
    {
      tdName: 'instancetx',
      label: 'Translate X',
      visualEffect: 'Spreads the copies sideways using a channel\'s values.',
      oneLiner: 'Which channel moves each copy along X.',
      whenToUse: 'Pick a channel from the Default Instance OP, such as tx.',
      insteadOf: { none: 'Instance positions always come from data; that\'s the point of instancing.' },
    },
    {
      tdName: 'instancetz',
      label: 'Translate Z',
      visualEffect: 'Spreads the copies in depth using a channel\'s values.',
      oneLiner: 'Which channel moves each copy along Z.',
      whenToUse: 'Use it to stack copies away from the camera, as the line build does with its clones channel.',
      insteadOf: { none: 'Instance positions always come from data; that\'s the point of instancing.' },
    },
    {
      tdName: 'material',
      label: 'Material',
      visualEffect: 'Changes how the surface looks: colour, shine and texture maps.',
      oneLiner: 'The MAT applied to the geometry inside.',
      whenToUse: 'Point it at your material, like pbr1 in the 3D build.',
      insteadOf: {
        alternative: 'no material',
        consequence: 'renders with a plain default look and ignores your texture and height maps.',
      },
    },
  ],
}

export default geometryCOMP
