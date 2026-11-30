import type { Operator } from '@/content/types'

const circleTOP: Operator<'circleTOP'> = {
  tdType: 'circleTOP',
  family: 'top',
  label: 'Circle TOP',
  docsUrl: 'https://docs.derivative.ca/Circle_TOP',
  oneLiner: 'Draws a circle, ellipse or ring on a background.',
  whenToUse: 'Use it for simple shapes to animate, masks, spotlights, or as a clear source for feedback trails.',
  insteadOf: {
    alternative: 'a Ramp TOP set to Radial',
    consequence: 'gives a soft gradient instead of a shape with a clean edge.',
  },
  parameters: [
    {
      tdName: 'radius',
      label: 'Radius',
      visualEffect: 'Makes the circle bigger or smaller; different X and Y values make an ellipse.',
      oneLiner: 'The size of the circle in X and Y.',
      whenToUse: 'Use a small radius for a dot that leaves fine trails, larger for bold shapes.',
      insteadOf: {
        alternative: 'scaling with a Transform TOP',
        consequence: 'also resizes it, but blurs the edge, while Radius redraws it crisply.',
      },
    },
    {
      tdName: 'rotate',
      label: 'Rotate',
      visualEffect: 'Turns the shape. Only visible on ellipses or polygons.',
      oneLiner: 'Rotates the shape, in degrees.',
      whenToUse: 'Use it on ellipses and polygons. A perfect circle looks the same at any angle.',
      insteadOf: { none: 'On a round circle it changes nothing visible.' },
    },
    {
      tdName: 'center',
      label: 'Center',
      visualEffect: 'Moves the circle around the frame. (0, 0) is the middle.',
      oneLiner: 'Where the centre of the shape is, in X and Y.',
      whenToUse: 'Animate it with expressions like math.sin(absTime.seconds) * 0.3 to send the circle wandering, as the trails build does.',
      insteadOf: {
        alternative: 'a Transform TOP after it',
        consequence: 'moves the whole image instead of redrawing the circle in a new place.',
      },
    },
    {
      tdName: 'fillcolor',
      label: 'Fill Color',
      visualEffect: 'The colour inside the shape.',
      oneLiner: 'The colour the shape is filled with.',
      whenToUse: 'White works well for feedback, since a Level TOP later can tint it.',
      insteadOf: {
        alternative: 'tinting afterwards with a Level TOP',
        consequence: 'lets you change the colour of the whole trail at once.',
      },
    },
    {
      tdName: 'fillalpha',
      label: 'Fill Alpha',
      visualEffect: 'Makes the fill see-through when it\'s layered over something.',
      oneLiner: 'How opaque the fill is.',
      whenToUse: 'Lower it for softer shapes over a background.',
      insteadOf: {
        alternative: 'Composite TOP blend modes',
        consequence: 'control how layers mix, which often matters more than the fill\'s own alpha.',
      },
    },
    {
      tdName: 'border',
      label: 'Border Color',
      visualEffect: 'The colour of the outline. Only visible when Border Width is above 0.',
      oneLiner: 'The colour of the shape\'s outline.',
      whenToUse: 'Set it with Border Width to draw rings instead of solid discs.',
      insteadOf: { none: 'It only applies when Border Width is above 0.' },
    },
    {
      tdName: 'bgcolor',
      label: 'Background Color',
      visualEffect: 'The colour around the shape. Black works best for feedback with Add.',
      oneLiner: 'The colour (and transparency) behind the shape.',
      whenToUse: 'Keep it black when adding the image to a feedback loop, so only the shape adds light.',
      insteadOf: {
        alternative: 'a grey or coloured background in a feedback loop with Add',
        consequence: 'adds that colour every frame, so the whole image brightens to white.',
      },
    },
    {
      tdName: 'borderwidth',
      label: 'Border Width',
      visualEffect: 'Draws an outline around the shape. Wider values make thicker rings.',
      oneLiner: 'How thick the outline is.',
      whenToUse: 'Use it with a transparent fill to make rings.',
      insteadOf: {
        alternative: 'subtracting a smaller circle',
        consequence: 'can make rings too, with more operators.',
      },
    },
    {
      tdName: 'outputresolution',
      label: 'Output Resolution',
      visualEffect: 'No change to the shape itself, only to the image size.',
      oneLiner: 'Chooses where the image size comes from.',
      whenToUse: 'Set it to Custom Resolution so a generator with no input has the size you need.',
      insteadOf: {
        alternative: 'the default size',
        consequence: 'gives a small image that later operators scale up, blurring the edge.',
      },
    },
    {
      tdName: 'resolution',
      label: 'Resolution',
      visualEffect: 'Sets the image size in pixels, used when Output Resolution is Custom Resolution.',
      oneLiner: 'The width and height of the image in pixels.',
      whenToUse: 'Match it to your output, like 1080 × 1080 in the trails build.',
      insteadOf: {
        alternative: 'mismatched sizes in a feedback loop',
        consequence: 'makes TouchDesigner rescale every frame, which softens the trails.',
      },
    },
  ],
}

export default circleTOP
