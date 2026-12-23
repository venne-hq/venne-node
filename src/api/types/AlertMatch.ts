import * as core from '../../core';
import {
  AlertDataset,
  alertDataset,
  alertDatasetRequest,
  alertDatasetResponse,
} from './AlertDataset';

/**
 * An entity on a sanctions list, watchlist or list of politically exposed persons that matches the account's person.
 */
export interface AlertMatch {
  /** The entity's name, as the list gives it. */
  caption: string;
  /** The kind of entity, such as `PERSON`, `COMPANY` or `LEGAL_ENTITY`. New values may be added. */
  entity_type: string;
  /** The lists the entity appears on. */
  datasets: AlertDataset[];
  /** How closely the entity matches the person, from 0 to 100, to one decimal place. Higher is closer. */
  score: number;
}

/**
 * Cast schema for the AlertMatch model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const alertMatch = core.cast.identity<AlertMatch>();

/**
 * Cast schema for mapping API responses to the AlertMatch application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const alertMatchResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['caption', 'entity_type', 'datasets', 'score']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      caption: raw['caption'],
      entity_type: raw['entity_type'],
      datasets: Array.isArray(raw['datasets'])
        ? (raw['datasets'] as any[]).map((v: any) =>
            v == null ? v : alertDatasetResponse.parse(v),
          )
        : (raw['datasets'] as any),
      score: raw['score'],
    };
  },
  ['caption', 'entity_type', 'datasets', 'score'],
);

/**
 * Cast schema for mapping the AlertMatch application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const alertMatchRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      caption: raw['caption'],
      entity_type: raw['entity_type'],
      datasets: Array.isArray(raw['datasets'])
        ? (raw['datasets'] as any[]).map((v: any) => (v == null ? v : alertDatasetRequest.parse(v)))
        : (raw['datasets'] as any),
      score: raw['score'],
    };
  },
  ['caption', 'entity_type', 'datasets', 'score'],
);
