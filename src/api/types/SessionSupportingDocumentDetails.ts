import * as core from '../../core';
import {
  SessionSupportingDocumentDetailsType,
  sessionSupportingDocumentDetailsType,
} from './SessionSupportingDocumentDetailsType';
import {
  SessionAddress,
  sessionAddress,
  sessionAddressRequest,
  sessionAddressResponse,
} from './SessionAddress';

/**
 * What was read from a supporting document.
 */
export interface SessionSupportingDocumentDetails {
  /** | Value | Meaning |
|---|---|
| `PAYSLIP` | A payslip. |
| `PENSION_ANNUAL_STATEMENT` | An annual pension statement. |
| `BENEFITS_LETTER` | A benefits letter. |
| `HMPPS_LETTER` | A letter from HM Prison and Probation Service. |
| `PAYE_TAX_SUMMARY` | A PAYE tax summary. |
| `NHS_LETTER` | A letter from the NHS. |
| `BANK_STATEMENT` | A bank statement. |
| `CREDIT_CARD_STATEMENT` | A credit card statement. |
| `MORTGAGE_STATEMENT` | A mortgage statement. |
| `UTILITY_BILL` | A utility bill. |
| `MOBILE_PHONE_BILL` | A mobile phone bill. | */
  type: SessionSupportingDocumentDetailsType;
  first_name: string | null;
  last_name: string | null;
  address: SessionAddress | null;
  /** In `YYYY-MM-DD` format. */
  issue_date: string | null;
}

export namespace SessionSupportingDocumentDetails {
  export type Type = SessionSupportingDocumentDetailsType;
  export const Type = SessionSupportingDocumentDetailsType;
}

/**
 * Cast schema for the SessionSupportingDocumentDetails model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionSupportingDocumentDetails =
  core.cast.identity<SessionSupportingDocumentDetails>();

/**
 * Cast schema for mapping API responses to the SessionSupportingDocumentDetails application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionSupportingDocumentDetailsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'first_name',
      'last_name',
      'address',
      'issue_date',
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
      address:
        raw['address'] == null ? raw['address'] : sessionAddressResponse.parse(raw['address']),
      issue_date: raw['issue_date'],
    };
  },
  ['type', 'first_name', 'last_name', 'address', 'issue_date'],
);

/**
 * Cast schema for mapping the SessionSupportingDocumentDetails application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionSupportingDocumentDetailsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      address:
        raw['address'] == null ? raw['address'] : sessionAddressRequest.parse(raw['address']),
      issue_date: raw['issue_date'],
    };
  },
  ['type', 'first_name', 'last_name', 'address', 'issue_date'],
);
