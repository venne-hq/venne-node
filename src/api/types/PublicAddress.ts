import * as core from '../../core';

/**
 * An address.
 */
export interface PublicAddress {
  /** The house or building number, with any flat or unit number in front. */
  residence_number: string | null;
  /** The building's name. */
  building_name: string | null;
  /** The street name. */
  street: string | null;
  /** The town or city. */
  city: string | null;
  /** The postcode. */
  postcode: string | null;
  /** The county, state or province. */
  region: string | null;
  /** The two-letter country code (ISO 3166-1 alpha-2). */
  country_code: string | null;
  /** The country's name, set from `country_code`. `null` when `country_code` is. */
  country: string | null;
}

/**
 * Cast schema for the PublicAddress model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const publicAddress = core.cast.identity<PublicAddress>();

/**
 * Cast schema for mapping API responses to the PublicAddress application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const publicAddressResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'residence_number',
      'building_name',
      'street',
      'city',
      'postcode',
      'region',
      'country_code',
      'country',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      residence_number: raw['residence_number'],
      building_name: raw['building_name'],
      street: raw['street'],
      city: raw['city'],
      postcode: raw['postcode'],
      region: raw['region'],
      country_code: raw['country_code'],
      country: raw['country'],
    };
  },
  [
    'residence_number',
    'building_name',
    'street',
    'city',
    'postcode',
    'region',
    'country_code',
    'country',
  ],
);

/**
 * Cast schema for mapping the PublicAddress application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const publicAddressRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      residence_number: raw['residence_number'],
      building_name: raw['building_name'],
      street: raw['street'],
      city: raw['city'],
      postcode: raw['postcode'],
      region: raw['region'],
      country_code: raw['country_code'],
      country: raw['country'],
    };
  },
  [
    'residence_number',
    'building_name',
    'street',
    'city',
    'postcode',
    'region',
    'country_code',
    'country',
  ],
);
