import type { Operator } from '@/content/types'

const edgeTOP: Operator<'edgeTOP'> = {
  tdType: 'edgeTOP',
  family: 'top',
  label: 'Edge TOP',
  docsUrl: 'https://docs.derivative.ca/Edge_TOP',
  oneLiner: 'Finds the edges in an image and draws them as bright outlines.',
  whenToUse: 'Use it to turn video or noise into line drawings, or to make only outlines leave trails in a feedback loop.',
  insteadOf: {
    alternative: 'a Level TOP with high contrast',
    consequence: 'makes bright areas pop, but solid shapes stay filled instead of becoming outlines.',
  },
  parameters: [
    {
      tdName: 'select',
      label: 'Select',
      visualEffect: 'Changes which part of the image edges are found in: brightness, one colour channel, or alpha.',
      oneLiner: 'Which channel the edges are detected from.',
      whenToUse: 'Leave it on luminance (brightness) for video. Pick a colour channel to outline only, say, red things.',
      insteadOf: {
        alternative: 'alpha',
        consequence: 'outlines only where transparency changes, which suits cut-out shapes but not video.',
      },
    },
    {
      tdName: 'blacklevel',
      label: 'Black Level',
      visualEffect: 'Raising it ignores faint detail, so only stronger edges remain.',
      oneLiner: 'A black level applied before edges are found.',
      whenToUse: 'Raise it to clean up noisy video so only clear outlines trail.',
      insteadOf: {
        alternative: 'blurring the image first',
        consequence: 'also removes fine detail, but softens the outlines too.',
      },
    },
    {
      tdName: 'strength',
      label: 'Strength',
      visualEffect: 'Higher values make edges brighter and bring out more of them.',
      oneLiner: 'How strongly edges are amplified.',
      whenToUse: 'Raise it until the outlines are clearly visible, like 3 in the webcam trails project.',
      insteadOf: {
        alternative: 'a Level TOP afterwards',
        consequence: 'brightens the edges too, along with any noise.',
      },
    },
    {
      tdName: 'offset',
      label: 'Sample Step',
      visualEffect: 'Larger steps give thicker, bolder outlines; small steps give fine lines.',
      oneLiner: 'How far apart the compared pixels are when looking for edges.',
      whenToUse: 'Raise it for chunky, graphic outlines.',
      insteadOf: {
        alternative: 'a larger output resolution',
        consequence: 'makes the same outlines look thinner relative to the frame.',
      },
    },
    {
      tdName: 'edgecolor',
      label: 'Edge Color',
      visualEffect: 'Colours the outlines.',
      oneLiner: 'The colour (and alpha) of the edges.',
      whenToUse: 'Tint the outlines here instead of adding a Level TOP.',
      insteadOf: {
        alternative: 'white edges tinted later',
        consequence: 'gives you one place to change the colour of the whole trail.',
      },
    },
    {
      tdName: 'combineinput',
      label: 'Combine with Input',
      visualEffect: 'Shows the edges alone, or the edges laid over the original image.',
      oneLiner: 'Whether to output only the edges or combine them with the input.',
      whenToUse: 'Keep edges only for feedback trails, so the full video doesn\'t pile up in the loop.',
      insteadOf: {
        alternative: 'combining with the input in a feedback loop',
        consequence: 'feeds the whole video back every frame, so the image smears and brightens quickly.',
      },
    },
  ],
}

export default edgeTOP
