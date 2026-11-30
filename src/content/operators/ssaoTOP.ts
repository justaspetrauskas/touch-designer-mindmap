import type { Operator } from '@/content/types'

const ssaoTOP: Operator<'ssaoTOP'> = {
  tdType: 'ssaoTOP',
  family: 'top',
  label: 'SSAO TOP',
  docsUrl: 'https://docs.derivative.ca/SSAO_TOP',
  oneLiner: 'Adds soft shadows in the creases and corners of a rendered 3D scene (screen space ambient occlusion).',
  whenToUse: 'Use it straight after a Render TOP to give displaced surfaces depth and weight without a complex light setup.',
  insteadOf: {
    alternative: 'relying on light shadows alone',
    consequence: 'leaves the creases evenly lit, so a displaced surface looks flatter than it is.',
  },
  parameters: [
    {
      tdName: 'quality',
      label: 'Quality',
      visualEffect: 'Higher quality gives smoother, less blotchy shadows in creases.',
      oneLiner: 'How carefully the occlusion is calculated.',
      whenToUse: 'Raise it for final output, lower it if the frame rate drops.',
      insteadOf: {
        alternative: 'lower quality with more Blur Radius',
        consequence: 'hides the blotches more cheaply, but softens the shadows.',
      },
    },
    {
      tdName: 'ssaoradius',
      label: 'SSAO Radius',
      visualEffect: 'Larger radii darken wider areas around corners; small radii only darken tight creases.',
      oneLiner: 'How far around each point to look for nearby surfaces that block light.',
      whenToUse: 'Match it to the size of your details: small for fine wrinkles, larger for big terraces.',
      insteadOf: {
        alternative: 'a radius much larger than your shapes',
        consequence: 'darkens whole areas and looks dirty rather than adding depth.',
      },
    },
    {
      tdName: 'contrast',
      label: 'Contrast',
      visualEffect: 'Makes the crease shadows darker and more defined, or lighter and subtler.',
      oneLiner: 'How strong the ambient occlusion looks.',
      whenToUse: 'Raise it to make displaced terraces pop, lower it for a soft look.',
      insteadOf: {
        alternative: 'darkening the whole render with a Level TOP',
        consequence: 'darkens everything, not just the creases.',
      },
    },
    {
      tdName: 'attenuation',
      label: 'Attenuation',
      visualEffect: 'Controls how quickly the darkening fades with distance from a crease.',
      oneLiner: 'How fast the occlusion falls off.',
      whenToUse: 'Adjust it with SSAO Radius until creases look shadowed but open areas stay clean.',
      insteadOf: { none: 'It\'s a fine-tuning control that works together with SSAO Radius.' },
    },
    {
      tdName: 'blurradius',
      label: 'Blur Radius',
      visualEffect: 'Smooths the speckled look of the shadows.',
      oneLiner: 'How much the occlusion result is blurred, in pixels.',
      whenToUse: 'Raise it if the shadows look grainy.',
      insteadOf: {
        alternative: 'raising Quality',
        consequence: 'removes the grain more cleanly, at a higher cost.',
      },
    },
    {
      tdName: 'combinewithcolor',
      label: 'Combine with Color',
      visualEffect: 'On, the shadows are applied to the render. Off, you see only the grey occlusion pass.',
      oneLiner: 'Whether the occlusion is multiplied into the rendered image or output on its own.',
      whenToUse: 'Turn it off to look at the occlusion alone while tuning, or to composite it yourself.',
      insteadOf: {
        alternative: 'leaving it on',
        consequence: 'gives the finished, shaded render, which is what the 3D build uses.',
      },
    },
  ],
}

export default ssaoTOP
