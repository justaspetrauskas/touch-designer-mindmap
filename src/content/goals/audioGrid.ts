import type { Goal } from '@/content/types'

const audioGrid: Goal = {
  id: 'audio-grid',
  title: 'Instanced audio grid: bars that dance',
  summary:
    'A row of 32 bars, one per frequency band, each as tall as its band is loud: a live spectrum display. It joins the audio lesson (sound into bands) with the instancing lesson (one box drawn many times, sized by data).',
  path: [
    {
      node: 'op:audiofileinCHOP',
      why: 'Plays the music. The audio lesson uses a track that ships with TouchDesigner; swap in your own.',
    },
    {
      node: 'op:audiospectrumCHOP',
      why: 'Splits the sound into 128 frequency bands, low on the left, high on the right.',
      inputs: ['op:audiofileinCHOP'],
    },
    {
      node: 'op:resampleCHOP',
      why: 'Squeezes 128 bands into exactly 32, one per bar: Method New Rate, New Interval, End 31 (samples).',
      inputs: ['op:audiospectrumCHOP'],
    },
    {
      node: 'op:mathCHOP',
      why: 'Scales the band levels up (Multiply 6) and adds a little (Post-Add 0.05), so quiet bands still show as short bars.',
      inputs: ['op:resampleCHOP'],
    },
    {
      node: 'op:lineSOP',
      why: 'A line with 32 points from -2 to 2. Not drawn itself: its points are where the bars stand.',
    },
    {
      node: 'op:boxSOP',
      why: 'One thin bar (0.1 × 1 × 0.1), with its centre raised to 0.5 so it grows upwards from the floor instead of in both directions.',
    },
    {
      node: 'op:geometryCOMP',
      why: 'Draws the bar once per point of the line, with instancing on and the line as the Default Instance OP (positions from P(0), P(1), P(2)).',
      references: ['op:boxSOP', 'op:lineSOP'],
    },
    {
      node: 'par:geometryCOMP.instancesop',
      why: 'Sizes come from a different operator than positions: the Math CHOP.',
      references: ['op:mathCHOP'],
    },
    {
      node: 'par:geometryCOMP.instancesy',
      why: 'Each bar\'s height is its band\'s value (the spectrum\'s channel, chan1). Band 1 sizes bar 1, and so on.',
    },
    {
      node: 'op:cameraCOMP',
      why: 'Slightly raised and pulled back so all 32 bars fit.',
    },
    {
      node: 'op:lightCOMP',
      why: 'Lights the bars from above and in front so their tops catch the light.',
    },
    {
      node: 'op:renderTOP',
      why: 'Draws the bars into an image.',
      references: ['op:geometryCOMP', 'op:cameraCOMP', 'op:lightCOMP'],
    },
  ],
  builds: [
    { lesson: 'instancing', build: 'box-field' },
    { lesson: 'audio-reactivity', build: 'bass-noise' },
  ],
  result: 'Thirty-two bars forming a live spectrum: bass on the left, treble on the right. The real thing dances with the music; this is one frame.',
  resultImage: '/images/goals/audio-grid.webp',
}

export default audioGrid
