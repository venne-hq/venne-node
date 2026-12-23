import * as core from '../../../../core';

export interface UploadArtefactsRequest {
  /** What the file is for.

| Value | Meaning |
|---|---|
| `FACE_SCAN` | A photo of the person's face, as a JPEG or PNG. It must show a face. |
| `LOGO` | Your logo for hosted verification sessions, as a JPEG or PNG. It's resized to fit 512 × 512 pixels. | */
  purpose: string;
  /** The file to upload, up to 4 MB. */
  file: core.file.Uploadable;
}

/**
 * Cast schema for the UploadArtefactsRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const uploadArtefactsRequest = core.cast.identity<UploadArtefactsRequest>();

/**
 * Cast schema for mapping API responses to the UploadArtefactsRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const uploadArtefactsRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['purpose', 'file']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, purpose: raw['purpose'], file: raw['file'] };
  },
  ['purpose', 'file'],
);

/**
 * Cast schema for mapping the UploadArtefactsRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const uploadArtefactsRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { purpose: raw['purpose'], file: raw['file'] };
  },
  ['purpose', 'file'],
);
