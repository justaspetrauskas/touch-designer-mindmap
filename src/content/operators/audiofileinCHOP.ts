import type { Operator } from '@/content/types'

const audiofileinCHOP: Operator<'audiofileinCHOP'> = {
  tdType: 'audiofileinCHOP',
  family: 'chop',
  label: 'Audio File In CHOP',
  docsUrl: 'https://docs.derivative.ca/Audio_File_In_CHOP',
  oneLiner: 'Plays an audio file and turns the sound into channels you can analyse and use.',
  whenToUse: 'Use it while you build and test an audio-reactive piece, so the same track plays the same way every time.',
  insteadOf: {
    alternative: 'an Audio Device In CHOP',
    consequence: 'listens to a live microphone or line input instead. That suits a performance, but it\'s harder to test because the sound is never the same twice.',
  },
}

export default audiofileinCHOP
