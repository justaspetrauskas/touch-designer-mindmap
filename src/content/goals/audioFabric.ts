import type { Goal } from '@/content/types'

const audioFabric: Goal = {
  id: 'audio-fabric',
  title: 'Audio-reactive fabric with wrinkles',
  summary:
    'A sheet of fabric whose wrinkles swell with the music. The surface is the 3D displacement build from the Noise lesson. The new part is getting sound in, calming it down, and letting it drive the noise.',
  path: [
    {
      node: 'op:audiofileinCHOP',
      why: 'Bring the music in. Use Audio Device In instead for a live microphone or mixer.',
    },
    {
      node: 'op:audiospectrumCHOP',
      why: 'Split the sound into frequencies so the bass can drive big folds and the highs can drive fine detail.',
    },
    {
      node: 'op:analyzeCHOP',
      why: 'Reduce each frequency range to a single level, for example the RMS power (steady loudness) of the bass.',
    },
    {
      node: 'op:lagCHOP',
      why: 'Smooth the levels. Skip this and the fabric jitters and flickers on every beat.',
    },
    {
      node: 'op:mathCHOP',
      why: 'Remap the levels into useful ranges, for example bass 0–0.3 into Amplitude 0.1–0.6.',
    },
    {
      node: 'par:noiseTOP.amp',
      why: 'Bass drives Amplitude: loud moments make deeper wrinkles.',
    },
    {
      node: 'par:noiseTOP.period',
      why: 'Highs can nudge Period down, so busy music gives finer, tighter wrinkles.',
    },
    {
      node: 'par:noiseTOP.t',
      why: 'Keep Translate Z moving with time so the fabric always drifts, even in quiet parts.',
    },
    {
      node: 'op:gridSOP',
      why: 'The sheet itself. Use more rows and columns than the lesson for soft, cloth-like folds.',
    },
    {
      node: 'op:pbrMAT',
      why: 'Displaces the sheet with the noise as a height map, exactly as in the displacement build.',
    },
  ],
  builds: [{ lesson: 'noise', build: 'displacement-3d' }],
}

export default audioFabric
