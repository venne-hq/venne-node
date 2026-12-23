import * as core from '../../core';

export const DocumentFieldsReason = {
  Incomplete: 'INCOMPLETE',
  Unreadable: 'UNREADABLE',
  PasswordProtected: 'PASSWORD_PROTECTED',
  DamagedFile: 'DAMAGED_FILE',
} as const;

export type DocumentFieldsReason = (typeof DocumentFieldsReason)[keyof typeof DocumentFieldsReason];

export const documentFieldsReason = core.cast.identity<DocumentFieldsReason>();
