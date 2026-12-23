import * as core from '../../core';
import { PhotoIdDocumentType, photoIdDocumentType } from './PhotoIdDocumentType';

/**
 * What was read from a photo ID.
 */
export interface PhotoIdDocument {
  /** | Value | Meaning |
|---|---|
| `PASSPORT` | A passport. |
| `DRIVING_LICENCE` | A driving licence. |
| `ID_CARD` | An ID card. |
| `NATIONAL_ID` | A national ID card, on a session from before these were read as `ID_CARD`. |
| `CITIZEN_CARD` | A CitizenCard, on a session from before these were read as `ID_CARD`. |
| `YOUNG_SCOT` | A Young Scot card, on a session from before these were read as `ID_CARD`. |
| `NATIONAL_ENTITLEMENT_CARD` | A National Entitlement Card, on a session from before these were read as `ID_CARD`. |
| `UNFAMILIAR_PHOTO_ID` | A photo ID that wasn't recognised. | */
  type: PhotoIdDocumentType;
  first_name: string | null;
  last_name: string | null;
  date_of_birth: string | null;
  number: string | null;
  expiration_date: string | null;
  issuing_country: string | null;
  mrz_code: string | null;
  icao_format: string | null;
  smart_card_number: string | null;
}

export namespace PhotoIdDocument {
  export type Type = PhotoIdDocumentType;
  export const Type = PhotoIdDocumentType;
}

/**
 * Cast schema for the PhotoIdDocument model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const photoIdDocument = core.cast.identity<PhotoIdDocument>();

/**
 * Cast schema for mapping API responses to the PhotoIdDocument application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const photoIdDocumentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'first_name',
      'last_name',
      'date_of_birth',
      'number',
      'expiration_date',
      'issuing_country',
      'mrz_code',
      'icao_format',
      'smart_card_number',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      number: raw['number'],
      expiration_date: raw['expiration_date'],
      issuing_country: raw['issuing_country'],
      mrz_code: raw['mrz_code'],
      icao_format: raw['icao_format'],
      smart_card_number: raw['smart_card_number'],
    };
  },
  [
    'type',
    'first_name',
    'last_name',
    'date_of_birth',
    'number',
    'expiration_date',
    'issuing_country',
    'mrz_code',
    'icao_format',
    'smart_card_number',
  ],
);

/**
 * Cast schema for mapping the PhotoIdDocument application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const photoIdDocumentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      number: raw['number'],
      expiration_date: raw['expiration_date'],
      issuing_country: raw['issuing_country'],
      mrz_code: raw['mrz_code'],
      icao_format: raw['icao_format'],
      smart_card_number: raw['smart_card_number'],
    };
  },
  [
    'type',
    'first_name',
    'last_name',
    'date_of_birth',
    'number',
    'expiration_date',
    'issuing_country',
    'mrz_code',
    'icao_format',
    'smart_card_number',
  ],
);
