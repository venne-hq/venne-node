import * as core from '../../../../../../core';
import {
  SessionReviewOutcome,
  sessionReviewOutcome,
} from '../../../../../types/SessionReviewOutcome';
import { ReviewSessionRequest } from '../client/requests/ReviewSessionRequest';

export type { ReviewSessionRequest };

/**
 * Cast schema for the ReviewSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const reviewSessionRequest = core.cast.identity<ReviewSessionRequest>();

/**
 * Cast schema for mapping API responses to the ReviewSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const reviewSessionRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['outcome']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, outcome: raw['outcome'] };
  },
  ['outcome'],
);

/**
 * Cast schema for mapping the ReviewSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const reviewSessionRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { outcome: raw['outcome'] };
  },
  ['outcome'],
);
