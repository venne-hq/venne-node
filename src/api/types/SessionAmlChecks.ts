import * as core from '../../core';
import {
  SessionAmlCheck,
  sessionAmlCheck,
  sessionAmlCheckRequest,
  sessionAmlCheckResponse,
} from './SessionAmlCheck';

/**
 * Each AML check.
 */
export interface SessionAmlChecks {
  /** One AML check. */
  aml_sanctions_check: SessionAmlCheck;
}

/**
 * Cast schema for the SessionAmlChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAmlChecks = core.cast.identity<SessionAmlChecks>();

/**
 * Cast schema for mapping API responses to the SessionAmlChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAmlChecksResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['aml_sanctions_check']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      aml_sanctions_check:
        raw['aml_sanctions_check'] == null
          ? raw['aml_sanctions_check']
          : sessionAmlCheckResponse.parse(raw['aml_sanctions_check']),
    };
  },
  ['aml_sanctions_check'],
);

/**
 * Cast schema for mapping the SessionAmlChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAmlChecksRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      aml_sanctions_check:
        raw['aml_sanctions_check'] == null
          ? raw['aml_sanctions_check']
          : sessionAmlCheckRequest.parse(raw['aml_sanctions_check']),
    };
  },
  ['aml_sanctions_check'],
);
