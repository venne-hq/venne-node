import * as core from '../../core';
import {
  SessionAmlDataset,
  sessionAmlDataset,
  sessionAmlDatasetRequest,
  sessionAmlDatasetResponse,
} from './SessionAmlDataset';

/**
 * A sanctions, watchlist or PEP entry that matched.
 */
export interface SessionAmlMatch {
  id: string;
  caption: string;
  score: number;
  /** The lists the entry is on. */
  datasets: SessionAmlDataset[];
}

/**
 * Cast schema for the SessionAmlMatch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAmlMatch = core.cast.identity<SessionAmlMatch>();

/**
 * Cast schema for mapping API responses to the SessionAmlMatch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAmlMatchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'caption', 'score', 'datasets']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      caption: raw['caption'],
      score: raw['score'],
      datasets: Array.isArray(raw['datasets'])
        ? (raw['datasets'] as any[]).map((v: any) =>
            v == null ? v : sessionAmlDatasetResponse.parse(v),
          )
        : (raw['datasets'] as any),
    };
  },
  ['id', 'caption', 'score', 'datasets'],
);

/**
 * Cast schema for mapping the SessionAmlMatch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAmlMatchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      caption: raw['caption'],
      score: raw['score'],
      datasets: Array.isArray(raw['datasets'])
        ? (raw['datasets'] as any[]).map((v: any) =>
            v == null ? v : sessionAmlDatasetRequest.parse(v),
          )
        : (raw['datasets'] as any),
    };
  },
  ['id', 'caption', 'score', 'datasets'],
);
