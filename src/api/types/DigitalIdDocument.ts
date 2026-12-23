import * as core from '../../core';
import { DigitalIdDocumentType, digitalIdDocumentType } from './DigitalIdDocumentType';
import {
  SessionAddress,
  sessionAddress,
  sessionAddressRequest,
  sessionAddressResponse,
} from './SessionAddress';
import {
  EvisaWorkConditions,
  evisaWorkConditions,
  evisaWorkConditionsRequest,
  evisaWorkConditionsResponse,
} from './EvisaWorkConditions';

/**
 * What was read from a digital ID. Fields a provider doesn't return are `null`.
 */
export interface DigitalIdDocument {
  /** | Value | Meaning |
|---|---|
| `UK_RIGHT_TO_WORK` | A UK eVisa, checked for the right to work. |
| `UK_RIGHT_TO_RENT` | A UK eVisa, checked for the right to rent. |
| `UK_IMMIGRATION_STATUS` | A UK eVisa, checked for immigration status. |
| `SWEDEN_BANK_ID` | A Swedish BankID. |
| `ONE_ID` | A OneID. |
| `YOTI` | A Yoti digital ID. |
| `SMART_ID` | A Smart-ID. |
| `NIGERIA_NIN_LOOKUP` | A Nigerian National Identification Number, looked up in the national register. |
| `MEXICO_CURP_LOOKUP` | A Mexican CURP, looked up in the national register. | */
  type: DigitalIdDocumentType;
  first_name: string | null;
  last_name: string | null;
  date_of_birth: string | null;
  address: SessionAddress | null;
  /** An ISO 3166-1 alpha-2 country code. */
  nationality: string | null;
  number: string | null;
  reference_number: string | null;
  immigration_status: string | null;
  valid_from: string | null;
  expiration_date: string | null;
  work_conditions: EvisaWorkConditions | null;
}

export namespace DigitalIdDocument {
  export type Type = DigitalIdDocumentType;
  export const Type = DigitalIdDocumentType;
}

/**
 * Cast schema for the DigitalIdDocument model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const digitalIdDocument = core.cast.identity<DigitalIdDocument>();

/**
 * Cast schema for mapping API responses to the DigitalIdDocument application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const digitalIdDocumentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'first_name',
      'last_name',
      'date_of_birth',
      'address',
      'nationality',
      'number',
      'reference_number',
      'immigration_status',
      'valid_from',
      'expiration_date',
      'work_conditions',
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
      address:
        raw['address'] == null ? raw['address'] : sessionAddressResponse.parse(raw['address']),
      nationality: raw['nationality'],
      number: raw['number'],
      reference_number: raw['reference_number'],
      immigration_status: raw['immigration_status'],
      valid_from: raw['valid_from'],
      expiration_date: raw['expiration_date'],
      work_conditions:
        raw['work_conditions'] == null
          ? raw['work_conditions']
          : evisaWorkConditionsResponse.parse(raw['work_conditions']),
    };
  },
  [
    'type',
    'first_name',
    'last_name',
    'date_of_birth',
    'address',
    'nationality',
    'number',
    'reference_number',
    'immigration_status',
    'valid_from',
    'expiration_date',
    'work_conditions',
  ],
);

/**
 * Cast schema for mapping the DigitalIdDocument application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const digitalIdDocumentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      address:
        raw['address'] == null ? raw['address'] : sessionAddressRequest.parse(raw['address']),
      nationality: raw['nationality'],
      number: raw['number'],
      reference_number: raw['reference_number'],
      immigration_status: raw['immigration_status'],
      valid_from: raw['valid_from'],
      expiration_date: raw['expiration_date'],
      work_conditions:
        raw['work_conditions'] == null
          ? raw['work_conditions']
          : evisaWorkConditionsRequest.parse(raw['work_conditions']),
    };
  },
  [
    'type',
    'first_name',
    'last_name',
    'date_of_birth',
    'address',
    'nationality',
    'number',
    'reference_number',
    'immigration_status',
    'valid_from',
    'expiration_date',
    'work_conditions',
  ],
);
