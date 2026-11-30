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
  parameters: [
    {
      tdName: 'active',
      label: 'Active',
      visualEffect: 'On, live sound comes in. Off, the channels go silent.',
      oneLiner: 'Turns the audio input on or off.',
      whenToUse: 'Switch it off when you\'re not using the microphone, to free the device.',
      insteadOf: {
        alternative: 'lowering the volume',
        consequence: 'keeps the device busy for nothing.',
      },
    },
    {
      tdName: 'driver',
      label: 'Driver',
      visualEffect: 'Changes which audio system is used to talk to the device.',
      oneLiner: 'The audio driver: the default system one, ASIO, or device-specific drivers.',
      whenToUse: 'Use the default to start. Professional audio interfaces may need their own driver for low latency.',
      insteadOf: {
        alternative: 'the default driver',
        consequence: 'works with almost any device, sometimes with a little more delay.',
      },
    },
    {
      tdName: 'device',
      label: 'Device',
      visualEffect: 'Chooses which microphone or interface you\'re listening to.',
      oneLiner: 'The audio input device.',
      whenToUse: 'Pick your microphone or mixer input. Default follows your computer\'s sound settings.',
      insteadOf: {
        alternative: 'the default device',
        consequence: 'can change when you plug in headphones or another device, so a show may suddenly go silent.',
      },
    },
    {
      tdName: 'rate',
      label: 'Rate',
      visualEffect: 'Changes how many samples per second come in. Visually, the analysis barely changes.',
      oneLiner: 'The audio sample rate, in samples per second.',
      whenToUse: 'Match it to your audio interface, typically 44,100 or 48,000.',
      insteadOf: {
        alternative: 'a rate your device doesn\'t support',
        consequence: 'can fail to open the device or sound distorted.',
      },
    },
    {
      tdName: 'bufferlength',
      label: 'Buffer Length',
      visualEffect: 'Longer buffers make the visuals react slightly later to the sound.',
      oneLiner: 'How much audio is collected before it\'s passed on, which sets the delay.',
      whenToUse: 'Keep it short for tight sync with a live performance, longer if the audio crackles.',
      insteadOf: {
        alternative: 'a very short buffer',
        consequence: 'can cause clicks and dropouts on a busy computer.',
      },
    },
    {
      tdName: 'numchan',
      label: 'Number of Channels',
      visualEffect: 'Sets how many input channels are read from the interface.',
      oneLiner: 'How many channels to take, used with Blackmagic or AJA drivers.',
      whenToUse: 'Only needed with those video-capture drivers; ignored otherwise.',
      insteadOf: { none: 'It only applies to specific capture-card drivers.' },
    },
  ],
}

export default audiodeviceinCHOP
