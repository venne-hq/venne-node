import * as core from '../../core';

export const DocumentRecognisedReason = {
  EdgesNotVisible: 'EDGES_NOT_VISIBLE',
  LowConfidence: 'LOW_CONFIDENCE',
} as const;

export type DocumentRecognisedReason =
  (typeof DocumentRecognisedReason)[keyof typeof DocumentRecognisedReason];

export const documentRecognisedReason = core.cast.identity<DocumentRecognisedReason>();
