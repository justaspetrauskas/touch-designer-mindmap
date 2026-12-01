import type { Operator } from '@/content/types'

const pointspriteMAT: Operator<'pointspriteMAT'> = {
  tdType: 'pointspriteMAT',
  family: 'mat',
  label: 'Point Sprite MAT',
  docsUrl: 'https://docs.derivative.ca/Point_Sprite_MAT',
  oneLiner: 'Draws each point as a small flat dot (a sprite) that always faces the camera.',
  whenToUse: 'Use it to render point clouds and particles as visible dots, instead of invisible single points.',
  insteadOf: {
    alternative: 'a PBR MAT',
    consequence: 'shades surfaces, but a cloud of bare points has no surface, so nothing useful shows.',
  },
  parameters: [
    {
      tdName: 'color',
      label: 'Color',
      visualEffect: 'Tints every dot.',
      oneLiner: 'The colour of the sprites.',
      whenToUse: 'Set the cloud\'s colour here. A Color Map multiplies with it.',
      insteadOf: {
        alternative: 'point colours stored on the geometry',
        consequence: 'can colour each point differently, while this colours them all the same.',
      },
    },
    {
      tdName: 'alpha',
      label: 'Alpha',
      visualEffect: 'Makes the dots see-through, so dense areas look brighter where they overlap.',
      oneLiner: 'How opaque the sprites are.',
      whenToUse: 'Lower it for a softer, glowing cloud.',
      insteadOf: {
        alternative: 'fewer points',
        consequence: 'thins the cloud out instead of softening it.',
      },
    },
    {
      tdName: 'colormap',
      label: 'Color Map',
      visualEffect: 'Puts an image on every dot, like a soft circle or a sparkle.',
      oneLiner: 'A TOP image drawn on each sprite.',
      whenToUse: 'Use a soft round image (such as a Ramp TOP set to Radial) for glowing particles.',
      insteadOf: {
        alternative: 'no map',
        consequence: 'draws plain square dots.',
      },
    },
    {
      tdName: 'pointsize',
      label: 'Constant Point Size',
      visualEffect: 'Makes every dot bigger or smaller.',
      oneLiner: 'The size of the sprites, in units set by Sizing Model.',
      whenToUse: 'Start around 3 for a fine cloud, as the particles project does.',
      insteadOf: {
        alternative: 'very large sprites',
        consequence: 'overlap into a solid blob and cost more to draw.',
      },
    },
    {
      tdName: 'sizingmodel',
      label: 'Sizing Model',
      visualEffect: 'Decides whether dots shrink with distance from the camera or stay the same size on screen.',
      oneLiner: 'How sprite size is worked out.',
      whenToUse: 'Use perspective sizing for depth, so nearer points look bigger.',
      insteadOf: {
        alternative: 'constant size',
        consequence: 'keeps every dot the same size on screen, which looks flatter.',
      },
    },
  ],
}

export default pointspriteMAT
