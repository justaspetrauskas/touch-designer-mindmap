import type { Operator } from '@/content/types'

const audiodeviceinCHOP: Operator<'audiodeviceinCHOP'> = {
  tdType: 'audiodeviceinCHOP',
  family: 'chop',
  label: 'Audio Device In CHOP',
  docsUrl: 'https://docs.derivative.ca/Audio_Device_In_CHOP',
  oneLiner: 'Listens to a live audio input, such as a microphone or a mixer, as channels.',
  whenToUse: 'Use it when the visuals should react to sound in the room or from a live performance.',
  insteadOf: {
    alternative: 'an Audio File In CHOP',
    consequence: 'plays a fixed file instead. It\'s easier to rehearse with, but it won\'t react to what is happening live.',
  },
}

export default audiodeviceinCHOP
