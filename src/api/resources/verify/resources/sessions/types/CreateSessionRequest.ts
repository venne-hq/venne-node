import * as core from '../../../../../../core';
import {
  AddressParams,
  addressParams,
  addressParamsRequest,
  addressParamsResponse,
} from '../../../../../types/AddressParams';
import {
  SessionRedirectUrls,
  sessionRedirectUrls,
  sessionRedirectUrlsRequest,
  sessionRedirectUrlsResponse,
} from '../../../../../types/SessionRedirectUrls';

/**
 * A person to verify, by their account or their details, and the flow they'll follow.
 */
export interface CreateSessionRequest {
  /** The ID of the flow the person will follow. */
  flow_id: string;
  /** The ID of the account, prefixed with `acc_`. Send it instead of the person's details. A closed account can't start a session. */
  account_id?: string;
  /** Your own reference for this session, such as a user ID, to match it with your records. Up to 255 characters. */
  reference_id?: string;
  /** The person's first name, or given names. Up to 100 characters. */
  first_name?: string;
  /** The person's last name. Up to 100 characters. */
  last_name?: string;
  /** The person's date of birth, in `YYYY-MM-DD` format. */
  date_of_birth?: string;
  /** The person's email address. Required unless you send `account_id`. */
  email?: string;
  /** The person's phone number, in E.164 format. Up to 32 characters. Needs `account_id`. It's used for this session only, and the account isn't changed. */
  phone?: string;
  /** An address, as separate fields. Each is up to 200 characters. See [Addresses](/addresses). */
  address?: AddressParams;
  /** The ID of an artefact [uploaded](/api/v2/upload-artefact) with `purpose` `FACE_SCAN`, prefixed with `art_`. Compared with the photo on the person's document. Needs `account_id`. It's used for this session only, and the account isn't changed. */
  face_scan_id?: string;
  redirect_urls?: SessionRedirectUrls;
  /** Your team's display name on the verification. Needs custom branding on your plan. Up to 100 characters. */
  team_name?: string;
  /** The ID of an artefact [uploaded](/api/v2/upload-artefact) with `purpose` `LOGO`, prefixed with `art_`. Shown on the verification. Needs custom branding on your plan. */
  logo_id?: string;
  /** Time at which the session expires, in ISO 8601. Must be in the future. Defaults to the flow's expiry. */
  expires_at?: string;
}

/**
 * Cast schema for the CreateSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createSessionRequest = core.cast.identity<CreateSessionRequest>();

/**
 * Cast schema for mapping API responses to the CreateSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createSessionRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'flow_id',
      'account_id',
      'reference_id',
      'first_name',
      'last_name',
      'date_of_birth',
      'email',
      'phone',
      'address',
      'face_scan_id',
      'redirect_urls',
      'team_name',
      'logo_id',
      'expires_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      flow_id: raw['flow_id'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address:
        raw['address'] == null ? raw['address'] : addressParamsResponse.parse(raw['address']),
      face_scan_id: raw['face_scan_id'],
      redirect_urls:
        raw['redirect_urls'] == null
          ? raw['redirect_urls']
          : sessionRedirectUrlsResponse.parse(raw['redirect_urls']),
      team_name: raw['team_name'],
      logo_id: raw['logo_id'],
      expires_at: raw['expires_at'],
    };
  },
  ['flow_id'],
);

/**
 * Cast schema for mapping the CreateSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createSessionRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      flow_id: raw['flow_id'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address: raw['address'] == null ? raw['address'] : addressParamsRequest.parse(raw['address']),
      face_scan_id: raw['face_scan_id'],
      redirect_urls:
        raw['redirect_urls'] == null
          ? raw['redirect_urls']
          : sessionRedirectUrlsRequest.parse(raw['redirect_urls']),
      team_name: raw['team_name'],
      logo_id: raw['logo_id'],
      expires_at: raw['expires_at'],
    };
  },
  ['flow_id'],
);
