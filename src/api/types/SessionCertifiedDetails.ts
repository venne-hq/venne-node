import * as core from '../../core';

/**
 * Certified identity details, for Right to Work, Right to Rent and DBS flows.
 */
export interface SessionCertifiedDetails {
  /** The scheme, such as `"RIGHT_TO_WORK"`. */
  check_type: string;
  identity_verified: boolean;
  /** In `YYYY-MM-DD` format. `null` unless `identity_verified` is `true`. */
  date_of_identity_check: string | null;
  /** `null` except on DBS flows. */
  address_verified: boolean | null;
  /** In `YYYY-MM-DD` format. `null` unless `address_verified` is `true`. */
  date_of_address_check: string | null;
  evidence_checked_by: string;
  trust_framework_version: string;
  supplementary_code_compliant: boolean;
  registration_entry: string;
}

/**
 * Cast schema for the SessionCertifiedDetails model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionCertifiedDetails = core.cast.identity<SessionCertifiedDetails>();

/**
 * Cast schema for mapping API responses to the SessionCertifiedDetails application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionCertifiedDetailsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'check_type',
      'identity_verified',
      'date_of_identity_check',
      'address_verified',
      'date_of_address_check',
      'evidence_checked_by',
      'trust_framework_version',
      'supplementary_code_compliant',
      'registration_entry',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      check_type: raw['check_type'],
      identity_verified: raw['identity_verified'],
      date_of_identity_check: raw['date_of_identity_check'],
      address_verified: raw['address_verified'],
      date_of_address_check: raw['date_of_address_check'],
      evidence_checked_by: raw['evidence_checked_by'],
      trust_framework_version: raw['trust_framework_version'],
      supplementary_code_compliant: raw['supplementary_code_compliant'],
      registration_entry: raw['registration_entry'],
    };
  },
  [
    'check_type',
    'identity_verified',
    'date_of_identity_check',
    'address_verified',
    'date_of_address_check',
    'evidence_checked_by',
    'trust_framework_version',
    'supplementary_code_compliant',
    'registration_entry',
  ],
);

/**
 * Cast schema for mapping the SessionCertifiedDetails application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionCertifiedDetailsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      check_type: raw['check_type'],
      identity_verified: raw['identity_verified'],
      date_of_identity_check: raw['date_of_identity_check'],
      address_verified: raw['address_verified'],
      date_of_address_check: raw['date_of_address_check'],
      evidence_checked_by: raw['evidence_checked_by'],
      trust_framework_version: raw['trust_framework_version'],
      supplementary_code_compliant: raw['supplementary_code_compliant'],
      registration_entry: raw['registration_entry'],
    };
  },
  [
    'check_type',
    'identity_verified',
    'date_of_identity_check',
    'address_verified',
    'date_of_address_check',
    'evidence_checked_by',
    'trust_framework_version',
    'supplementary_code_compliant',
    'registration_entry',
  ],
);
