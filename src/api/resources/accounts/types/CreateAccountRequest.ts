import * as core from '../../../../core';
import {
  AddressParams,
  addressParams,
  addressParamsRequest,
  addressParamsResponse,
} from '../../../types/AddressParams';
import {
  MonitoringParams,
  monitoringParams,
  monitoringParamsRequest,
  monitoringParamsResponse,
} from '../../../types/MonitoringParams';

/**
 * A person to create an account for.
 */
export interface CreateAccountRequest {
  /** Your own reference for this account, such as a user ID, to match it with your records. Up to 255 characters. */
  reference_id?: string;
  /** The person's first name, or given names. Up to 100 characters. Monitoring needs it. */
  first_name?: string;
  /** The person's last name. Up to 100 characters. Monitoring needs it. */
  last_name?: string;
  /** The person's date of birth, in `YYYY-MM-DD` format. Can't be in the future. Monitoring needs it. */
  date_of_birth?: string;
  /** The person's email address. Up to 254 characters. Required unless you send `first_name`, `last_name` and `date_of_birth`. */
  email?: string;
  /** The person's phone number, in E.164 format. A number without a country code is read as a UK number. Up to 32 characters. */
  phone?: string;
  /** An address, as separate fields. Each is up to 200 characters. See [Addresses](/addresses). */
  address?: AddressParams;
  /** The ID of an artefact [uploaded](/api/v2/upload-artefact) with `purpose` `FACE_SCAN`, prefixed with `art_`. Saved as the person's face scan. */
  face_scan_id?: string;
  /** Whether to monitor an account. */
  monitoring?: MonitoringParams;
}

/**
 * Cast schema for the CreateAccountRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createAccountRequest = core.cast.identity<CreateAccountRequest>();

/**
 * Cast schema for mapping API responses to the CreateAccountRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createAccountRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'face_scan_id',
    'monitoring',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    reference_id: raw['reference_id'],
    first_name: raw['first_name'],
    last_name: raw['last_name'],
    date_of_birth: raw['date_of_birth'],
    email: raw['email'],
    phone: raw['phone'],
    address: raw['address'] == null ? raw['address'] : addressParamsResponse.parse(raw['address']),
    face_scan_id: raw['face_scan_id'],
    monitoring:
      raw['monitoring'] == null
        ? raw['monitoring']
        : monitoringParamsResponse.parse(raw['monitoring']),
  };
}, []);

/**
 * Cast schema for mapping the CreateAccountRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createAccountRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    reference_id: raw['reference_id'],
    first_name: raw['first_name'],
    last_name: raw['last_name'],
    date_of_birth: raw['date_of_birth'],
    email: raw['email'],
    phone: raw['phone'],
    address: raw['address'] == null ? raw['address'] : addressParamsRequest.parse(raw['address']),
    face_scan_id: raw['face_scan_id'],
    monitoring:
      raw['monitoring'] == null
        ? raw['monitoring']
        : monitoringParamsRequest.parse(raw['monitoring']),
  };
}, []);
