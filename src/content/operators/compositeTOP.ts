import type { Operator } from '@/content/types'

const compositeTOP: Operator<'compositeTOP'> = {
  tdType: 'compositeTOP',
  family: 'top',
  label: 'Composite TOP',
  docsUrl: 'https://docs.derivative.ca/Composite_TOP',
  oneLiner: 'Layers two or more images together with a blend mode such as Over, Add or Multiply.',
  whenToUse: 'Use it whenever you combine pictures: tinting, masking, adding glow, or placing one image over another.',
  insteadOf: {
    alternative: 'single-mode TOPs like Add TOP or Multiply TOP',
    consequence: 'do the same blend with fewer settings. Composite lets you switch the mode and stack more inputs without rewiring.',
  },
  parameters: [
    {
      tdName: 'operand',
      label: 'Operation',
      visualEffect: 'Changes how the inputs mix: Over stacks one on top, Add makes things brighter, Multiply makes things darker and masks.',
      oneLiner: 'The blend mode used to combine the inputs.',
      whenToUse: 'Use Multiply to mask or tint, Add to glow or layer light, Over to place a picture on top of a background.',
      insteadOf: {
        alternative: 'the wrong mode, such as Add instead of Multiply for a mask',
        consequence: 'brightens the whole image instead of hiding the parts outside the mask.',
      },
    },
    {
      tdName: 'swaporder',
      label: 'Swap Operation Order',
      visualEffect: 'For modes like Over, swaps which input ends up on top. For Add or Multiply nothing changes.',
      oneLiner: 'Reverses the order the inputs are combined in.',
      whenToUse: 'Use it when Over puts the wrong image on top, instead of rewiring the inputs.',
      insteadOf: {
        alternative: 'rewiring the inputs',
        consequence: 'does the same thing, but takes longer and can break references to the input order.',
      },
    },
    {
      tdName: 'size',
      label: 'Fixed Layer',
      visualEffect: 'Decides which input keeps its size and position, and which one is moved and scaled by the Translate and Scale controls.',
      oneLiner: 'Which input is the fixed background and which is the adjustable overlay.',
      whenToUse: 'Change it when you want to move or scale the other image. It doesn\'t change the blend order.',
      insteadOf: { none: 'Swap Operation Order changes which image is on top. This only changes which one can be moved.' },
    },
    {
      tdName: 'prefit',
      label: 'Pre-Fit Overlay',
      visualEffect: 'Decides how an overlay of a different size fills the frame: stretched to fill, fitted inside, or left at its own size.',
      oneLiner: 'How the overlay is sized to the fixed layer before it is moved or scaled.',
      whenToUse: 'Use it when combining images of different sizes, to avoid unwanted stretching.',
      insteadOf: {
        alternative: 'giving both inputs the same resolution',
        consequence: 'makes this setting irrelevant, which is often the cleaner fix.',
      },
    },
    {
      tdName: 't',
      label: 'Translate',
      visualEffect: 'Slides the overlay image sideways and up or down.',
      oneLiner: 'Moves the overlay layer in X and Y.',
      whenToUse: 'Use it to position a logo, title or second image without adding a Transform TOP.',
      insteadOf: {
        alternative: 'a Transform TOP before the Composite',
        consequence: 'does the same move but leaves empty space around the image, which then takes part in the blend.',
      },
    },
    {
      tdName: 's',
      label: 'Scale',
      visualEffect: 'Grows or shrinks the overlay image.',
      oneLiner: 'Scales the overlay layer in X and Y.',
      whenToUse: 'Use it to size an overlay without changing the image itself.',
      insteadOf: {
        alternative: 'a Transform TOP before the Composite',
        consequence: 'works too, and is clearer when other operators also need the scaled image.',
      },
    },
  ],
}

export default compositeTOP
