import * as core from '../../core';
import {
  PublicAddress,
  publicAddress,
  publicAddressRequest,
  publicAddressResponse,
} from './PublicAddress';
import {
  AccountMonitoring,
  accountMonitoring,
  accountMonitoringRequest,
  accountMonitoringResponse,
} from './AccountMonitoring';
import {
  AccountBlockDetails,
  accountBlockDetails,
  accountBlockDetailsRequest,
  accountBlockDetailsResponse,
} from './AccountBlockDetails';

/**
 * A person you check, with their details and face scan.
 */
export interface AccountResponse {
  /** The ID of the account, prefixed with `acc_`. */
  id: string;
  /** Your own reference for this account. `null` when it has none. */
  reference_id: string | null;
  /** The person's first name, or given names. `null` when the account has none. */
  first_name: string | null;
  /** The person's last name. `null` when the account has none. */
  last_name: string | null;
  /** The person's date of birth, in `YYYY-MM-DD` format. `null` when the account has none. */
  date_of_birth: string | null;
  /** The person's email address, in lower case. `null` when the account has none. */
  email: string | null;
  /** The person's phone number, in E.164 format. `null` when the account has none. */
  phone: string | null;
  address: PublicAddress | null;
  /** The ID of the artefact holding the person's face, prefixed with `art_`. Either a `FACE_SCAN` you uploaded or the `LIVENESS_SCAN` from their verification. `null` when the account has none. */
  face_scan_id: string | null;
  /** Whether an account is monitored, and since when. */
  monitoring: AccountMonitoring;
  /** Time at which the account was created, in ISO 8601. */
  created_at: string;
  /** Time at which the account was last updated, in ISO 8601. */
  updated_at: string;
  /** Time at which the account was blocked, in ISO 8601. `null` when it isn't blocked. */
  blocked_at: string | null;
  block_details: AccountBlockDetails | null;
  /** Time at which the account was closed, in ISO 8601. `null` when the account isn't closed. */
  closed_at: string | null;
}

/**
 * Cast schema for the AccountResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const accountResponse = core.cast.identity<AccountResponse>();

/**
 * Cast schema for mapping API responses to the AccountResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const accountResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'reference_id',
      'first_name',
      'last_name',
      'date_of_birth',
      'email',
      'phone',
      'address',
      'face_scan_id',
      'monitoring',
      'created_at',
      'updated_at',
      'blocked_at',
      'block_details',
      'closed_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address:
        raw['address'] == null ? raw['address'] : publicAddressResponse.parse(raw['address']),
      face_scan_id: raw['face_scan_id'],
      monitoring:
        raw['monitoring'] == null
          ? raw['monitoring']
          : accountMonitoringResponse.parse(raw['monitoring']),
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      blocked_at: raw['blocked_at'],
      block_details:
        raw['block_details'] == null
          ? raw['block_details']
          : accountBlockDetailsResponse.parse(raw['block_details']),
      closed_at: raw['closed_at'],
    };
  },
  [
    'id',
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'face_scan_id',
    'monitoring',
    'created_at',
    'updated_at',
    'blocked_at',
    'block_details',
    'closed_at',
  ],
);

/**
 * Cast schema for mapping the AccountResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const accountResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address: raw['address'] == null ? raw['address'] : publicAddressRequest.parse(raw['address']),
      face_scan_id: raw['face_scan_id'],
      monitoring:
        raw['monitoring'] == null
          ? raw['monitoring']
          : accountMonitoringRequest.parse(raw['monitoring']),
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      blocked_at: raw['blocked_at'],
      block_details:
        raw['block_details'] == null
          ? raw['block_details']
          : accountBlockDetailsRequest.parse(raw['block_details']),
      closed_at: raw['closed_at'],
    };
  },
  [
    'id',
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'face_scan_id',
    'monitoring',
    'created_at',
    'updated_at',
    'blocked_at',
    'block_details',
    'closed_at',
  ],
);
