import type { Operator } from '@/content/types'

const moviefileinTOP: Operator<'moviefileinTOP'> = {
  tdType: 'moviefileinTOP',
  family: 'top',
  label: 'Movie File In TOP',
  docsUrl: 'https://docs.derivative.ca/Movie_File_In_TOP',
  oneLiner: 'Loads an image or video file from disk.',
  whenToUse: 'Use it to bring in photos, videos or the HDRI environment images (360° photos that store real-world light) that an Environment Light uses for reflections.',
  insteadOf: {
    alternative: 'a Video Device In TOP',
    consequence: 'takes a live camera feed instead of a file.',
  },
  parameters: [
    {
      tdName: 'file',
      label: 'File',
      visualEffect: 'Shows the chosen image, video or HDRI.',
      oneLiner: 'The path to the image or movie file to load.',
      whenToUse: 'Point it at a photo, video or environment image. You can also drag a file from your computer onto the network.',
      insteadOf: {
        alternative: 'a Video Device In TOP',
        consequence: 'shows a live camera instead of a file.',
      },
    },
    {
      tdName: 'playmode',
      label: 'Play Mode',
      visualEffect: 'Decides whether the video plays by itself, follows the timeline, or sits on a frame you pick with Index.',
      oneLiner: 'How the movie\'s playback position is controlled.',
      whenToUse: 'Use Sequential for normal playback, Specify Index to scrub a video from a CHOP or slider. For still images it makes no difference.',
      insteadOf: {
        alternative: 'Locked to Timeline',
        consequence: 'ties the video to the project\'s timeline, so it stops whenever the timeline does.',
      },
    },
    {
      tdName: 'play',
      label: 'Play',
      visualEffect: 'On, the video moves. Off, it freezes on the current frame.',
      oneLiner: 'Starts and stops playback.',
      whenToUse: 'Use it to pause a video. It only applies while Play Mode is Sequential.',
      insteadOf: {
        alternative: 'setting Speed to 0',
        consequence: 'also freezes the picture, but Speed is easier to ease in and out of smoothly.',
      },
    },
    {
      tdName: 'speed',
      label: 'Speed',
      visualEffect: 'Speeds the video up, slows it down, or plays it backwards with negative values.',
      oneLiner: 'A playback speed multiplier: 1 is normal, 2 is double, 0.5 is half.',
      whenToUse: 'Use it for slow motion, or drive it from audio so a clip rushes on loud moments. Only works while Play Mode is Sequential.',
      insteadOf: {
        alternative: 'Specify Index driven by a CHOP',
        consequence: 'gives frame-exact control, which suits scrubbing better than changing speed.',
      },
    },
    {
      tdName: 'cue',
      label: 'Cue',
      visualEffect: 'Jumps the video back to its cue point while it\'s on.',
      oneLiner: 'Holds the movie at the Cue Point while switched on.',
      whenToUse: 'Use it to restart a clip from a button or trigger. Only works while Play Mode is Sequential.',
      insteadOf: {
        alternative: 'reloading the file',
        consequence: 'also restarts the clip, but with a visible hitch while it loads.',
      },
    },
    {
      tdName: 'index',
      label: 'Index',
      visualEffect: 'Moves the video to an exact frame, second or fraction of its length.',
      oneLiner: 'The playback position, used when Play Mode is Specify Index.',
      whenToUse: 'Use it to scrub a clip by hand or from data, such as a slider or a position from a sensor. Ignored in the other play modes.',
      insteadOf: {
        alternative: 'Sequential playback',
        consequence: 'plays forward on its own and ignores this value.',
      },
    },
  ],
}

export default moviefileinTOP
