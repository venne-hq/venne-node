import * as core from '../../core';

/**
 * An address at a postcode, in the shape `address` takes.
 */
export interface PostcodeAddress {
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
}

/**
 * Cast schema for the PostcodeAddress model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const postcodeAddress = core.cast.identity<PostcodeAddress>();

/**
 * Cast schema for mapping API responses to the PostcodeAddress application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const postcodeAddressResponse = core.cast.object(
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
    };
  },
  ['residence_number', 'building_name', 'street', 'city', 'postcode', 'region', 'country_code'],
);

/**
 * Cast schema for mapping the PostcodeAddress application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const postcodeAddressRequest = core.cast.object(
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
    };
  },
  ['residence_number', 'building_name', 'street', 'city', 'postcode', 'region', 'country_code'],
);
