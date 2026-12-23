import * as core from '../../core';

export const NotSampleReason = {
  Watermark: 'WATERMARK',
  SampleName: 'SAMPLE_NAME',
  SampleNumber: 'SAMPLE_NUMBER',
  SampleMrz: 'SAMPLE_MRZ',
} as const;

export type NotSampleReason = (typeof NotSampleReason)[keyof typeof NotSampleReason];

export const notSampleReason = core.cast.identity<NotSampleReason>();
