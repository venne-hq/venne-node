import * as core from '../../core';

/**
 * A list that a matched entity appears on.
 */
export interface AlertDataset {
  /** Identifier for the list. */
  id: string;
  /** The list's name. */
  title: string;
}

/**
 * Cast schema for the AlertDataset model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const alertDataset = core.cast.identity<AlertDataset>();

/**
 * Cast schema for mapping API responses to the AlertDataset application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const alertDatasetResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'title']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], title: raw['title'] };
  },
  ['id', 'title'],
);

/**
 * Cast schema for mapping the AlertDataset application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const alertDatasetRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], title: raw['title'] };
  },
  ['id', 'title'],
);
