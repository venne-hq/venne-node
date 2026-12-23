import * as core from '../../core';

export const DigitalIdDocumentType = {
  UkRightToWork: 'UK_RIGHT_TO_WORK',
  UkRightToRent: 'UK_RIGHT_TO_RENT',
  UkImmigrationStatus: 'UK_IMMIGRATION_STATUS',
  SwedenBankId: 'SWEDEN_BANK_ID',
  OneId: 'ONE_ID',
  Yoti: 'YOTI',
  SmartId: 'SMART_ID',
  NigeriaNinLookup: 'NIGERIA_NIN_LOOKUP',
  MexicoCurpLookup: 'MEXICO_CURP_LOOKUP',
} as const;

export type DigitalIdDocumentType =
  (typeof DigitalIdDocumentType)[keyof typeof DigitalIdDocumentType];

export const digitalIdDocumentType = core.cast.identity<DigitalIdDocumentType>();
