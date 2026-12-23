import * as core from '../../core';
import {
  PostcodeAddress,
  postcodeAddress,
  postcodeAddressRequest,
  postcodeAddressResponse,
} from './PostcodeAddress';

/**
 * A UK postcode and every address at it.
 */
export interface PostcodeResponse {
  /** The postcode, as Royal Mail writes it. */
  postcode: string;
  /** Every address at the postcode. Each can be sent unchanged as `address`. */
  addresses: PostcodeAddress[];
}

/**
 * Cast schema for the PostcodeResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const postcodeResponse = core.cast.identity<PostcodeResponse>();

/**
 * Cast schema for mapping API responses to the PostcodeResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const postcodeResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['postcode', 'addresses']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      postcode: raw['postcode'],
      addresses: Array.isArray(raw['addresses'])
        ? (raw['addresses'] as any[]).map((v: any) =>
            v == null ? v : postcodeAddressResponse.parse(v),
          )
        : (raw['addresses'] as any),
    };
  },
  ['postcode', 'addresses'],
);

/**
 * Cast schema for mapping the PostcodeResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const postcodeResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      postcode: raw['postcode'],
      addresses: Array.isArray(raw['addresses'])
        ? (raw['addresses'] as any[]).map((v: any) =>
            v == null ? v : postcodeAddressRequest.parse(v),
          )
        : (raw['addresses'] as any),
    };
  },
  ['postcode', 'addresses'],
);
