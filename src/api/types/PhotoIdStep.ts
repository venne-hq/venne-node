import * as core from '../../core';
import { PhotoIdStepType, photoIdStepType } from './PhotoIdStepType';
import { StepState, stepState } from './StepState';
import {
  DocumentFiles,
  documentFiles,
  documentFilesRequest,
  documentFilesResponse,
} from './DocumentFiles';
import {
  PhotoIdDocument,
  photoIdDocument,
  photoIdDocumentRequest,
  photoIdDocumentResponse,
} from './PhotoIdDocument';
import {
  PhotoIdStepChecks,
  photoIdStepChecks,
  photoIdStepChecksRequest,
  photoIdStepChecksResponse,
} from './PhotoIdStepChecks';

/**
 * A photo ID.
 */
export interface PhotoIdStep {
  /** Always `"PHOTO_ID"`. */
  type: 'PHOTO_ID';
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the step, in ISO 8601. */
  submitted_at: string;
  /** Artefact IDs, prefixed with `art_`. Download them with [Retrieve an artefact](/api/v2/get-artefact). */
  files: DocumentFiles;
  /** What was read from a photo ID. */
  document: PhotoIdDocument;
  /** Checks on a photo ID. Each is left out when it doesn't apply to the document. */
  checks: PhotoIdStepChecks;
}

export namespace PhotoIdStep {
  export type Type = PhotoIdStepType;
  export const Type = PhotoIdStepType;
}

/**
 * Cast schema for the PhotoIdStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const photoIdStep = core.cast.identity<PhotoIdStep>();

/**
 * Cast schema for mapping API responses to the PhotoIdStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const photoIdStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'state',
      'submitted_at',
      'files',
      'document',
      'checks',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      files: raw['files'] == null ? raw['files'] : documentFilesResponse.parse(raw['files']),
      document:
        raw['document'] == null ? raw['document'] : photoIdDocumentResponse.parse(raw['document']),
      checks:
        raw['checks'] == null ? raw['checks'] : photoIdStepChecksResponse.parse(raw['checks']),
    };
  },
  ['type', 'state', 'submitted_at', 'files', 'document', 'checks'],
);

/**
 * Cast schema for mapping the PhotoIdStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const photoIdStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      files: raw['files'] == null ? raw['files'] : documentFilesRequest.parse(raw['files']),
      document:
        raw['document'] == null ? raw['document'] : photoIdDocumentRequest.parse(raw['document']),
      checks: raw['checks'] == null ? raw['checks'] : photoIdStepChecksRequest.parse(raw['checks']),
    };
  },
  ['type', 'state', 'submitted_at', 'files', 'document', 'checks'],
);
