import * as core from '../../core';

export const PhotoIdStepType = {
  PhotoId: 'PHOTO_ID',
} as const;

export type PhotoIdStepType = (typeof PhotoIdStepType)[keyof typeof PhotoIdStepType];

export const photoIdStepType = core.cast.identity<PhotoIdStepType>();
