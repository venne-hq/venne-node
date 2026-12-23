import * as core from '../../core';
import { ContactDetailState, contactDetailState } from './ContactDetailState';

/**
 * One contact detail.
 */
export interface ContactDetail {
  state: ContactDetailState;
  /** When the person entered the code we sent, in ISO 8601. `null` until they do. */
  verified_at: string | null;
}

export namespace ContactDetail {
  export type State = ContactDetailState;
  export const State = ContactDetailState;
}

/**
 * Cast schema for the ContactDetail model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const contactDetail = core.cast.identity<ContactDetail>();

/**
 * Cast schema for mapping API responses to the ContactDetail application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const contactDetailResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'verified_at']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, state: raw['state'], verified_at: raw['verified_at'] };
  },
  ['state', 'verified_at'],
);

/**
 * Cast schema for mapping the ContactDetail application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const contactDetailRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'], verified_at: raw['verified_at'] };
  },
  ['state', 'verified_at'],
);
