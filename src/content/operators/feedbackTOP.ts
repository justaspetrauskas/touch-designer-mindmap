import type { Operator } from '@/content/types'

const feedbackTOP: Operator<'feedbackTOP'> = {
  tdType: 'feedbackTOP',
  family: 'top',
  label: 'Feedback TOP',
  docsUrl: 'https://docs.derivative.ca/Feedback_TOP',
  oneLiner: 'Outputs the previous frame of another TOP, so an image can be fed back into its own network.',
  whenToUse: 'Use it for trails, echoes, smears and growth: anything where each frame builds on the last one.',
  insteadOf: {
    alternative: 'wiring a TOP back into its own chain',
    consequence: 'creates a loop TouchDesigner can\'t resolve. The Feedback TOP breaks it by always handing over last frame\'s image.',
  },
  deeper: 'The Feedback TOP\'s wired input is only the starting (reset) image. What it outputs each frame comes from its Target TOP, usually the last operator of the loop. Nudging, fading and recombining that image every frame is what makes trails.',
  parameters: [
    {
      tdName: 'top',
      label: 'Target TOP',
      visualEffect: 'Decides which image comes back around: the Feedback TOP outputs this TOP\'s previous frame.',
      oneLiner: 'The TOP whose last frame is fed back, usually the end of the loop.',
      whenToUse: 'Point it at the operator that combines the new image with the old, like comp1 in the trails build.',
      insteadOf: {
        alternative: 'pointing it at an operator before the fade',
        consequence: 'feeds back an image that never fades, so the loop fills up and blows out to white.',
      },
    },
    {
      tdName: 'reset',
      label: 'Reset',
      visualEffect: 'While on, the trails clear and the input image passes straight through. Off, feedback runs.',
      oneLiner: 'Turns feedback off (1) or on (0).',
      whenToUse: 'Pulse it to wipe the trails clean, for example on a new section of music.',
      insteadOf: {
        alternative: 'lowering the fade to 0',
        consequence: 'also clears the trails, but stops them building up again until you raise it.',
      },
    },
  ],
}

export default feedbackTOP
