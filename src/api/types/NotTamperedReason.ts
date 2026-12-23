import * as core from '../../core';

export const NotTamperedReason = {
  Screenshot: 'SCREENSHOT',
  EditedText: 'EDITED_TEXT',
  PrintedCopy: 'PRINTED_COPY',
} as const;

export type NotTamperedReason = (typeof NotTamperedReason)[keyof typeof NotTamperedReason];

export const notTamperedReason = core.cast.identity<NotTamperedReason>();
