import * as core from '../../core';
import { ArtefactPurposeName, artefactPurposeName } from './ArtefactPurposeName';

/**
 * A file. Either you uploaded it, and `purpose` is what you said it's for, or a verification returned it, and `purpose` says what it is.
 */
export interface ArtefactResponse {
  /** The ID of the artefact, prefixed with `art_`. */
  id: string;
  /** | Value | Meaning |
|---|---|
| `FACE_SCAN` | A photo of the person's face, as a JPEG or PNG. It must show a face. You upload it. |
| `LOGO` | Your logo, as a JPEG or PNG, for the hosted page of a verification session. It's resized to fit 512 × 512 pixels. You upload it. |
| `DIGITAL_ID_DOCUMENT` | The document behind a digital ID, as a PDF. A verification returns it. |
| `DIGITAL_ID_PHOTO` | The person's photo from a digital ID. A verification returns it. |
| `EVIDENCE_DOCUMENT` | A photo ID image or document the person sent during a verification session. A verification returns it. |
| `LIVENESS_SCAN` | A still of the person's face, taken by the liveness check during a verification session. Returned by a verification, and as an account's face. |
| `VERIFICATION_REPORT` | A verification session's PDF report. A verification returns it. | */
  purpose: ArtefactPurposeName;
  /** The file's media type, such as `image/jpeg` or `application/pdf`. */
  media_type: string;
  /** The file's size, in bytes. */
  size: number;
  /** A link to download the file, which works until `download_url_expires_at`. Only a file a verification returned has one. `null` for a file you uploaded. */
  download_url: string | null;
  /** Time at which the artefact was created, in ISO 8601. */
  created_at: string;
  /** Time at which `download_url` stops working, in ISO 8601. `null` when `download_url` is `null`. */
  download_url_expires_at: string | null;
  /** Time at which the artefact will be deleted, in ISO 8601. `null` when you've added it to an account, which keeps it for as long as the account has it. */
  expires_at: string | null;
}

/**
 * Cast schema for the ArtefactResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const artefactResponse = core.cast.identity<ArtefactResponse>();

/**
 * Cast schema for mapping API responses to the ArtefactResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const artefactResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'purpose',
      'media_type',
      'size',
      'download_url',
      'created_at',
      'download_url_expires_at',
      'expires_at',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      purpose: raw['purpose'],
      media_type: raw['media_type'],
      size: raw['size'],
      download_url: raw['download_url'],
      created_at: raw['created_at'],
      download_url_expires_at: raw['download_url_expires_at'],
      expires_at: raw['expires_at'],
    };
  },
  [
    'id',
    'purpose',
    'media_type',
    'size',
    'download_url',
    'created_at',
    'download_url_expires_at',
    'expires_at',
  ],
);

/**
 * Cast schema for mapping the ArtefactResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const artefactResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      purpose: raw['purpose'],
      media_type: raw['media_type'],
      size: raw['size'],
      download_url: raw['download_url'],
      created_at: raw['created_at'],
      download_url_expires_at: raw['download_url_expires_at'],
      expires_at: raw['expires_at'],
    };
  },
  [
    'id',
    'purpose',
    'media_type',
    'size',
    'download_url',
    'created_at',
    'download_url_expires_at',
    'expires_at',
  ],
);
