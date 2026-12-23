import * as core from '../../../../../../core';
import {
  AddressParams,
  addressParams,
  addressParamsRequest,
  addressParamsResponse,
} from '../../../../../types/AddressParams';
import {
  MonitoringParams,
  monitoringParams,
  monitoringParamsRequest,
  monitoringParamsResponse,
} from '../../../../../types/MonitoringParams';
import { RiskEnrichment, riskEnrichment } from '../../../../../types/RiskEnrichment';
import {
  ThresholdParams,
  thresholdParams,
  thresholdParamsRequest,
  thresholdParamsResponse,
} from '../../../../../types/ThresholdParams';

/**
 * A person to check, by their account or their details, and the enrichments to run.
 */
export interface CheckRiskRequest {
  /** The ID of the account to check, prefixed with `acc_`. The risk check uses the account's saved details. Send either `account_id` or `first_name`, `last_name` and `date_of_birth`. */
  account_id?: string;
  /** Your own reference for this risk check, such as an order ID, to match it with your records. Up to 255 characters. */
  reference_id?: string;
  /** The person's first name, or given names. Up to 100 characters. Required unless you send `account_id`. */
  first_name?: string;
  /** The person's last name. Up to 100 characters. Required unless you send `account_id`. */
  last_name?: string;
  /** The person's date of birth, in `YYYY-MM-DD` format. Can't be in the future. Required unless you send `account_id`. */
  date_of_birth?: string;
  /** The person's email address. Up to 254 characters. Venne checks its history. Can't be sent with `account_id`. */
  email?: string;
  /** The person's phone number, in E.164 format. A number without a country code is read as a UK number. Up to 32 characters. Venne checks its history. */
  phone?: string;
  /** An address, as separate fields. Each is up to 200 characters. See [Addresses](/addresses). */
  address?: AddressParams;
  /** The ID of an artefact [uploaded](/api/v2/upload-artefact) with `purpose` `FACE_SCAN`, prefixed with `art_`. Used to compare the person's face with every face on the Venne network. */
  face_scan_id?: string;
  /** Whether to monitor an account. */
  monitoring?: MonitoringParams;
  /** The enrichments to run. Defaults to none. */
  enrichments?: RiskEnrichment[];
  /** The scores, from 0 to 100, at which enrichments pass or fail. Leave one out to use its default. */
  thresholds?: ThresholdParams;
}

/**
 * Cast schema for the CheckRiskRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const checkRiskRequest = core.cast.identity<CheckRiskRequest>();

/**
 * Cast schema for mapping API responses to the CheckRiskRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const checkRiskRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'account_id',
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'face_scan_id',
    'monitoring',
    'enrichments',
    'thresholds',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    account_id: raw['account_id'],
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
    enrichments: raw['enrichments'],
    thresholds:
      raw['thresholds'] == null
        ? raw['thresholds']
        : thresholdParamsResponse.parse(raw['thresholds']),
  };
}, []);

/**
 * Cast schema for mapping the CheckRiskRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const checkRiskRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    account_id: raw['account_id'],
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
    enrichments: raw['enrichments'],
    thresholds:
      raw['thresholds'] == null
        ? raw['thresholds']
        : thresholdParamsRequest.parse(raw['thresholds']),
  };
}, []);
