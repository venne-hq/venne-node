import * as core from '../../core';

export const PhotoIdDocumentType = {
  Passport: 'PASSPORT',
  DrivingLicence: 'DRIVING_LICENCE',
  IdCard: 'ID_CARD',
  NationalId: 'NATIONAL_ID',
  CitizenCard: 'CITIZEN_CARD',
  YoungScot: 'YOUNG_SCOT',
  NationalEntitlementCard: 'NATIONAL_ENTITLEMENT_CARD',
  UnfamiliarPhotoId: 'UNFAMILIAR_PHOTO_ID',
} as const;

export type PhotoIdDocumentType = (typeof PhotoIdDocumentType)[keyof typeof PhotoIdDocumentType];

export const photoIdDocumentType = core.cast.identity<PhotoIdDocumentType>();
