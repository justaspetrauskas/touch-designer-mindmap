import type { Operator } from '@/content/types'

const mathCHOP: Operator<'mathCHOP'> = {
  tdType: 'mathCHOP',
  family: 'chop',
  label: 'Math CHOP',
  docsUrl: 'https://docs.derivative.ca/Math_CHOP',
  oneLiner: 'Does arithmetic on channels, including remapping one range of values to another.',
  whenToUse: 'Use it to turn raw values into the range a parameter expects, for example an audio level from 0–0.3 into an amplitude from 0–2.',
  insteadOf: {
    alternative: 'an expression typed into the parameter',
    consequence: 'works for one parameter, but the remap is hidden in that field and has to be repeated everywhere you use it.',
  },
  parameters: [
    {
      tdName: 'preop',
      label: 'Channel Pre OP',
      visualEffect: 'Changes each channel before anything else happens: makes it positive, negates it, rounds it and so on.',
      oneLiner: 'A one-step operation applied to every channel as it comes in (absolute value, negate, square root and more).',
      whenToUse: 'Use Absolute to turn a signal that swings below zero into an all-positive level.',
      insteadOf: {
        alternative: 'Channel Post OP',
        consequence: 'applies the same kind of operation, but at the end, after combining and scaling.',
      },
    },
    {
      tdName: 'chanop',
      label: 'Combine Channels',
      visualEffect: 'Merges all channels of one input into a single channel, for example by adding or averaging them.',
      oneLiner: 'How the channels of each input are combined into one.',
      whenToUse: 'Use Average to turn many frequency bands into one level, or Add to sum several signals.',
      insteadOf: {
        alternative: 'Combine CHOPs',
        consequence: 'combines matching channels of different inputs instead of the channels within one input.',
      },
    },
    {
      tdName: 'chopop',
      label: 'Combine CHOPs',
      visualEffect: 'Merges several wired CHOPs into one, channel by channel.',
      oneLiner: 'How multiple input CHOPs are combined: add, multiply, maximum and so on.',
      whenToUse: 'Use it with two or more inputs, for example to multiply a signal by an envelope. With one input it does nothing.',
      insteadOf: {
        alternative: 'a Merge CHOP',
        consequence: 'keeps the channels side by side instead of combining their values.',
      },
    },
    {
      tdName: 'postop',
      label: 'Channel Post OP',
      visualEffect: 'Changes each channel at the very end, after combining and scaling.',
      oneLiner: 'The same kind of one-step operation as Channel Pre OP, applied last.',
      whenToUse: 'Use it when the operation must come after the range conversion, such as taking the absolute value of a remapped signal.',
      insteadOf: {
        alternative: 'Channel Pre OP',
        consequence: 'runs first, which gives a different result whenever the order of operations matters.',
      },
    },
    {
      tdName: 'gain',
      label: 'Multiply',
      visualEffect: 'Scales every value. 2 doubles it, 0.5 halves it, -1 flips it.',
      oneLiner: 'Multiplies the channels by this value.',
      whenToUse: 'Use it for a quick boost or cut, like making a weak audio level strong enough to see.',
      insteadOf: {
        alternative: 'From Range and To Range',
        consequence: 'do the multiply and add in one step, which is easier when you know the input range.',
      },
    },
    {
      tdName: 'postoff',
      label: 'Post-Add',
      visualEffect: 'Shifts every value up or down after multiplying.',
      oneLiner: 'Adds this value to the channels after Multiply.',
      whenToUse: 'Use it to give a signal a minimum, so a parameter never drops to 0 in quiet moments.',
      insteadOf: {
        alternative: 'From Range and To Range',
        consequence: 'set the output\'s low end directly, which is easier to reason about.',
      },
    },
    {
      tdName: 'fromrange',
      label: 'From Range',
      visualEffect: 'Defines the input values that become To Range\'s low and high ends.',
      oneLiner: 'The low and high values you expect coming in.',
      whenToUse: 'Set it to the real range of your data, like 0 to 0.3 for an audio level, or to Analyze CHOP results as in the line build.',
      insteadOf: {
        alternative: 'guessing a wider range than the data uses',
        consequence: 'squashes the output so it never reaches the top of To Range.',
      },
    },
    {
      tdName: 'torange',
      label: 'To Range',
      visualEffect: 'Defines the output values the input range is stretched to.',
      oneLiner: 'The low and high values you want going out.',
      whenToUse: 'Set it to what the driven parameter expects, like 0.1 to 0.6 for a Noise TOP\'s Amplitude.',
      insteadOf: {
        alternative: 'Multiply and Post-Add',
        consequence: 'reach the same result, but you have to work out the numbers yourself.',
      },
    },
  ],
}

export default mathCHOP
