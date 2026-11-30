import type { Lesson } from '@/content/types'

const audioReactivity: Lesson = {
  id: 'audio-reactivity',
  title: 'Audio reactivity: sound in, motion out',
  operator: 'op:audiospectrumCHOP',
  concept: [
    'Audio-reactive visuals follow the same five steps almost every time: get sound in, split it into frequency bands, measure the band you care about, smooth that measurement, and remap it to the range a parameter expects.',
    'Splitting matters because music is many things at once. The kick drum lives in the low frequencies, hi-hats in the high ones. Measure everything together and the visuals react to everything at once; pick the bass and they pulse with the beat.',
    'Smoothing matters because a level measured every frame jumps around constantly. Without it, whatever you drive flickers. With a short rise and a slower fall, visuals jump on a beat and settle gently.',
  ],
  builds: [
    {
      id: 'bass-noise',
      title: 'Bass drives the noise',
      result: 'A noise texture whose contrast swells with the bass. The real thing pulses with the music; this is one frame.',
      resultImage: '/images/builds/audio-bass-noise.webp',
      steps: [
        {
          id: 'audio1',
          operator: 'op:audiofileinCHOP',
          name: 'audio1',
          inputs: [],
          why: 'Plays a track that ships with TouchDesigner, so the build works without your own music. Swap the file for yours later.',
          settings: [
            { par: 'file', value: "app.samplesFolder + '/Audio/JeremyCaulfield_www.dumb-unit.com.mp3' (as an expression)" },
            { par: 'play', value: 'On' },
            { par: 'repeat', value: 'On' },
            { par: 'mono', value: 'On' },
          ],
        },
        {
          id: 'spectrum1',
          operator: 'op:audiospectrumCHOP',
          name: 'spectrum1',
          inputs: ['audio1'],
          why: 'Turns the sound into 128 frequency bands, spaced the way we hear, so the bass gets enough bands to pick out.',
          settings: [
            { par: 'frequencylog', value: '1 (logarithmic)' },
            { par: 'outputmenu', value: 'Set Length Manually' },
            { par: 'outlength', value: '128' },
          ],
        },
        {
          id: 'bass',
          operator: 'op:trimCHOP',
          name: 'bass',
          inputs: ['spectrum1'],
          why: 'Keeps only bands 16 to 31, where the kick drum and bass are. The first bands are below what you can hear and stay almost silent.',
          settings: [
            { par: 'relative', value: 'Absolute' },
            { par: 'start', value: '16 (samples)' },
            { par: 'end', value: '31 (samples)' },
          ],
        },
        {
          id: 'level',
          operator: 'op:analyzeCHOP',
          name: 'level',
          inputs: ['bass'],
          why: 'Averages the bass bands into one number: how much bass there is right now.',
          settings: [{ par: 'function', value: 'Average' }],
        },
        {
          id: 'smooth',
          operator: 'op:lagCHOP',
          name: 'smooth',
          inputs: ['level'],
          why: 'Rises fast and falls slowly, so the visuals jump on a beat and then settle instead of flickering.',
          settings: [{ par: 'lag', value: '0.02, 0.3' }],
        },
        {
          id: 'drive',
          operator: 'op:mathCHOP',
          name: 'drive',
          inputs: ['smooth'],
          why: 'The bass level sits around 0 to 0.4. This stretches it to 0.1–0.9, a range that makes a visible difference to Amplitude.',
          settings: [
            { par: 'fromrange', value: '0, 0.4' },
            { par: 'torange', value: '0.1, 0.9' },
          ],
        },
        {
          id: 'noise1',
          operator: 'op:noiseTOP',
          name: 'noise1',
          inputs: [],
          why: 'The visual. Its Amplitude reads the drive value with an expression, so loud bass means a punchier texture. No wire is needed.',
          settings: [
            { par: 'amp', value: "op('drive')[0]" },
            { par: 'period', value: '1.5' },
            { par: 'harmon', value: '3' },
            { par: 'tz', value: 'absTime.seconds/10' },
            { par: 'outputresolution', value: 'Custom Resolution' },
            { par: 'resolution', value: '1080, 1080' },
          ],
        },
        {
          id: 'out1',
          operator: 'op:outTOP',
          name: 'out1',
          inputs: ['noise1'],
          why: 'The finished output. Try driving Period or Translate Z from drive too.',
          settings: [],
        },
      ],
    },
  ],
  swaps: [
    {
      choice: 'Trim to bands 16–31',
      alternative: 'Trim from band 0',
      consequence: 'The lowest log-scaled bands are below hearing and almost silent, so the visuals barely react. Measured in TouchDesigner: about 0.01 there against 0.5 in bands 16–31 on a kick.',
      related: ['op:trimCHOP', 'par:audiospectrumCHOP.frequencylog'],
    },
    {
      choice: 'Lag after Analyze',
      alternative: 'Driving the parameter straight from Analyze',
      consequence: 'The value changes every frame, so the texture flickers and twitches instead of pulsing.',
      related: ['op:lagCHOP', 'par:lagCHOP.lag'],
    },
    {
      choice: 'Remap with Math',
      alternative: 'Using the raw level',
      consequence: 'A bass level of 0 to 0.4 barely moves Amplitude, so the effect is hard to see.',
      related: ['op:mathCHOP', 'par:mathCHOP.torange'],
    },
    {
      choice: 'Audio Spectrum, then pick a band',
      alternative: 'Analyze on the raw audio',
      consequence: 'You get one overall loudness, so the visuals react to vocals, hi-hats and bass all at once.',
      related: ['op:audiospectrumCHOP', 'op:analyzeCHOP'],
    },
    {
      choice: 'Audio File In while building',
      alternative: 'Audio Device In from the start',
      consequence: 'Live sound is never the same twice, which makes tuning ranges and lag much harder.',
      related: ['op:audiofileinCHOP', 'op:audiodeviceinCHOP'],
    },
  ],
  further: [
    { label: 'Goal: audio-reactive fabric with wrinkles', target: { goal: 'audio-fabric' } },
    { label: 'The Noise lesson', target: { lesson: 'noise' } },
    { label: 'Feedback loops', target: { node: 'topic:feedback' } },
  ],
}

export default audioReactivity
