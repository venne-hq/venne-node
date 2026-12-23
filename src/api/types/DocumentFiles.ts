import * as core from '../../core';

/**
 * Artefact IDs, prefixed with `art_`. Download them with [Retrieve an artefact](/api/v2/get-artefact).
 */
export interface DocumentFiles {
  front: string | null;
  back: string | null;
}

/**
 * Cast schema for the DocumentFiles model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const documentFiles = core.cast.identity<DocumentFiles>();

/**
 * Cast schema for mapping API responses to the DocumentFiles application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const documentFilesResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['front', 'back']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, front: raw['front'], back: raw['back'] };
  },
  ['front', 'back'],
);

/**
 * Cast schema for mapping the DocumentFiles application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const documentFilesRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { front: raw['front'], back: raw['back'] };
  },
  ['front', 'back'],
);
