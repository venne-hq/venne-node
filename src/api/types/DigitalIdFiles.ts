import * as core from '../../core';

/**
 * A digital ID's files, as artefact IDs. An eVisa has its document and the holder's photo.
 */
export interface DigitalIdFiles {
  document: string | null;
  photo: string | null;
}

/**
 * Cast schema for the DigitalIdFiles model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const digitalIdFiles = core.cast.identity<DigitalIdFiles>();

/**
 * Cast schema for mapping API responses to the DigitalIdFiles application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const digitalIdFilesResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['document', 'photo']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, document: raw['document'], photo: raw['photo'] };
  },
  ['document', 'photo'],
);

/**
 * Cast schema for mapping the DigitalIdFiles application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const digitalIdFilesRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { document: raw['document'], photo: raw['photo'] };
  },
  ['document', 'photo'],
);
