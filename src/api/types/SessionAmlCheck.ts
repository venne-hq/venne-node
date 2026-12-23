import * as core from '../../core';
import { SessionAmlCheckState, sessionAmlCheckState } from './SessionAmlCheckState';

/**
 * One AML check.
 */
export interface SessionAmlCheck {
  state: SessionAmlCheckState;
}

export namespace SessionAmlCheck {
  export type State = SessionAmlCheckState;
  export const State = SessionAmlCheckState;
}

/**
 * Cast schema for the SessionAmlCheck model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAmlCheck = core.cast.identity<SessionAmlCheck>();

/**
 * Cast schema for mapping API responses to the SessionAmlCheck application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAmlCheckResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, state: raw['state'] };
  },
  ['state'],
);

/**
 * Cast schema for mapping the SessionAmlCheck application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAmlCheckRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { state: raw['state'] };
  },
  ['state'],
);
