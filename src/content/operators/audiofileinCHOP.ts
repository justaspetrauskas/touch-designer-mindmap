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
  parameters: [
    {
      tdName: 'file',
      label: 'File',
      visualEffect: 'Loads the chosen audio file; its waveform appears as channels.',
      oneLiner: 'The path to the audio file.',
      whenToUse: 'Point it at the track you\'re designing for, so tests sound the same every time.',
      insteadOf: {
        alternative: 'an Audio Device In CHOP',
        consequence: 'listens live instead, which is harder to test against.',
      },
    },
    {
      tdName: 'play',
      label: 'Play',
      visualEffect: 'On, the audio plays and the channels move. Off, playback stops.',
      oneLiner: 'Starts and stops playback.',
      whenToUse: 'Use it to pause the track while tuning. Only applies while Play Mode is Sequential.',
      insteadOf: {
        alternative: 'a negative Speed to rewind',
        consequence: 'doesn\'t work here: unlike the Movie File In TOP, this operator can\'t play audio backwards.',
      },
    },
    {
      tdName: 'playmode',
      label: 'Play Mode',
      visualEffect: 'Decides whether the audio plays by itself, follows the timeline, or sits at a chosen position.',
      oneLiner: 'How the playback position is controlled.',
      whenToUse: 'Use Sequential for normal playback, Locked to Timeline to keep audio in sync with timeline animation.',
      insteadOf: {
        alternative: 'Specify Index',
        consequence: 'scrubs to an exact position instead of playing.',
      },
    },
    {
      tdName: 'speed',
      label: 'Speed',
      visualEffect: 'Plays the audio faster or slower.',
      oneLiner: 'A playback speed multiplier.',
      whenToUse: 'Use it to audition the visuals at a different tempo. Only works while Play Mode is Sequential, and can\'t go backwards.',
      insteadOf: {
        alternative: 'Play Mode Specify Index',
        consequence: 'gives exact control over the position, which suits scrubbing.',
      },
    },
    {
      tdName: 'cue',
      label: 'Cue',
      visualEffect: 'Jumps the audio back to its cue point.',
      oneLiner: 'Sends playback to the Cue Point while switched on.',
      whenToUse: 'Use it to restart the track from a button while testing. Only in Sequential mode.',
      insteadOf: {
        alternative: 'reloading the file',
        consequence: 'also restarts it, with a short gap while it loads.',
      },
    },
    {
      tdName: 'repeat',
      label: 'Repeat',
      visualEffect: 'When the track ends, it starts again instead of falling silent.',
      oneLiner: 'Loops the audio when it reaches the end.',
      whenToUse: 'Turn it on for installations that run unattended.',
      insteadOf: {
        alternative: 'leaving it off',
        consequence: 'means the visuals stop reacting once the track ends.',
      },
    },
    {
      tdName: 'mono',
      label: 'Mono',
      visualEffect: 'Outputs one channel instead of left and right.',
      oneLiner: 'Mixes the audio down to a single channel.',
      whenToUse: 'Turn it on for audio analysis, which usually only needs one channel.',
      insteadOf: {
        alternative: 'a Math CHOP combining left and right',
        consequence: 'does the same mix, in an extra step.',
      },
    },
  ],
}

export default audiofileinCHOP
