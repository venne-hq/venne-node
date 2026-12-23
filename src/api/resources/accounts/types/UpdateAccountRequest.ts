import * as core from '../../../../core';
import {
  AddressParams,
  addressParams,
  addressParamsRequest,
  addressParamsResponse,
} from '../../../types/AddressParams';
import { UpdateAccountRequest } from '../client/requests/UpdateAccountRequest';

/**
 * The details to change on an account. Leave a field out to keep it.
 */
export type { UpdateAccountRequest };

/**
 * Cast schema for the UpdateAccountRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updateAccountRequest = core.cast.identity<UpdateAccountRequest>();

/**
 * Cast schema for mapping API responses to the UpdateAccountRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updateAccountRequestResponse = core.cast.object((raw: any): any => {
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
  };
}, []);

/**
 * Cast schema for mapping the UpdateAccountRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updateAccountRequestRequest = core.cast.object((raw: any): any => {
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
  };
}, []);
