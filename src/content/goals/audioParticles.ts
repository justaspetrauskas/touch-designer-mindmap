import type { Goal } from '@/content/types'

const audioParticles: Goal = {
  id: 'audio-particles',
  title: 'Audio-reactive particles: a cloud that bursts with the bass',
  summary:
    'Twenty thousand points on the surface of a sphere, pushed outwards by noise whose strength follows the bass. The audio chain is the audio lesson\'s; the points live on the graphics card as POPs, so the count stays smooth.',
  path: [
    {
      node: 'op:audiofileinCHOP',
      why: 'Plays the music.',
    },
    {
      node: 'op:audiospectrumCHOP',
      why: 'Splits the sound into frequency bands.',
      inputs: ['op:audiofileinCHOP'],
    },
    {
      node: 'op:trimCHOP',
      why: 'Keeps bands 16 to 31, where the bass is (the lowest bands are nearly silent).',
      inputs: ['op:audiospectrumCHOP'],
    },
    {
      node: 'op:analyzeCHOP',
      why: 'Averages the bass bands into one level.',
      inputs: ['op:trimCHOP'],
    },
    {
      node: 'op:lagCHOP',
      why: 'Fast rise, slow fall (0.02, 0.4), so the cloud bursts on a beat and settles smoothly.',
      inputs: ['op:analyzeCHOP'],
    },
    {
      node: 'op:mathCHOP',
      why: 'Remaps the bass (0–0.4) to a displacement strength (0.05–0.6).',
      inputs: ['op:lagCHOP'],
    },
    {
      node: 'op:pointgeneratorPOP',
      why: 'Scatters 20,000 points on the surface of a sphere. Inside the Geometry COMP, so they\'re drawn directly.',
    },
    {
      node: 'op:noisePOP',
      why: 'Pushes each point by noise. By default it adds to position (P), so the sphere roughens and spikes.',
      inputs: ['op:pointgeneratorPOP'],
    },
    {
      node: 'par:noisePOP.amp0',
      why: 'Amplitude reads the Math CHOP by expression, op(\'../drive\')[0], so bass equals bigger spikes.',
      references: ['op:mathCHOP'],
    },
    {
      node: 'par:noisePOP.t',
      why: 'Translate Z moving with time (absTime.seconds/4) keeps the surface flowing even in quiet passages.',
    },
    {
      node: 'op:pointspriteMAT',
      why: 'Draws each point as a small dot (Constant Point Size 3). Bare points would be invisible.',
    },
    {
      node: 'op:geometryCOMP',
      why: 'Holds the POPs (Point Generator into Noise, inside it), applies the Point Sprite MAT, and turns slowly with Rotate Y.',
      references: ['op:noisePOP', 'op:pointspriteMAT'],
    },
    {
      node: 'op:cameraCOMP',
      why: 'Pulled back (Translate Z 3.5) to frame the cloud.',
    },
    {
      node: 'op:renderTOP',
      why: 'Draws the cloud. No lights are needed: point sprites aren\'t lit.',
      references: ['op:geometryCOMP', 'op:cameraCOMP'],
    },
  ],
  builds: [{ lesson: 'audio-reactivity', build: 'bass-noise' }],
  result: 'A sphere of 20,000 points roughened by noise. The real thing bursts outwards on every kick drum and slowly turns; this is one frame.',
  resultImage: '/images/goals/audio-particles.webp',
}

export default audioParticles
