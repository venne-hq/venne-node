import * as core from '../../core';
import { DigitalIdStepType, digitalIdStepType } from './DigitalIdStepType';
import { StepState, stepState } from './StepState';
import { DigitalIdStepReason, digitalIdStepReason } from './DigitalIdStepReason';
import {
  DigitalIdFiles,
  digitalIdFiles,
  digitalIdFilesRequest,
  digitalIdFilesResponse,
} from './DigitalIdFiles';
import {
  DigitalIdDocument,
  digitalIdDocument,
  digitalIdDocumentRequest,
  digitalIdDocumentResponse,
} from './DigitalIdDocument';
import {
  DigitalIdStepChecks,
  digitalIdStepChecks,
  digitalIdStepChecksRequest,
  digitalIdStepChecksResponse,
} from './DigitalIdStepChecks';

/**
 * A digital ID.
 */
export interface DigitalIdStep {
  /** Always `"DIGITAL_ID"`. */
  type: 'DIGITAL_ID';
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the step, in ISO 8601. */
  submitted_at: string;
  /** Why an eVisa couldn't be checked. Left out otherwise.

| Value | Meaning |
|---|---|
| `SHARE_CODE_LOCKED` | The share code is locked after too many tries. |
| `SERVICE_UNAVAILABLE` | The Home Office service couldn't be reached. | */
  reason?: DigitalIdStepReason;
  /** A digital ID's files, as artefact IDs. An eVisa has its document and the holder's photo. */
  files: DigitalIdFiles;
  /** What was read from a digital ID. Fields a provider doesn't return are `null`. */
  document: DigitalIdDocument;
  /** Checks on a digital ID. Each is left out when it doesn't apply. */
  checks: DigitalIdStepChecks;
}

export namespace DigitalIdStep {
  export type Type = DigitalIdStepType;
  export const Type = DigitalIdStepType;
  export type Reason = DigitalIdStepReason;
  export const Reason = DigitalIdStepReason;
}

/**
 * Cast schema for the DigitalIdStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const digitalIdStep = core.cast.identity<DigitalIdStep>();

/**
 * Cast schema for mapping API responses to the DigitalIdStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const digitalIdStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'state',
      'submitted_at',
      'reason',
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
      reason: raw['reason'],
      files: raw['files'] == null ? raw['files'] : digitalIdFilesResponse.parse(raw['files']),
      document:
        raw['document'] == null
          ? raw['document']
          : digitalIdDocumentResponse.parse(raw['document']),
      checks:
        raw['checks'] == null ? raw['checks'] : digitalIdStepChecksResponse.parse(raw['checks']),
    };
  },
  ['type', 'state', 'submitted_at', 'files', 'document', 'checks'],
);

/**
 * Cast schema for mapping the DigitalIdStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const digitalIdStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      reason: raw['reason'],
      files: raw['files'] == null ? raw['files'] : digitalIdFilesRequest.parse(raw['files']),
      document:
        raw['document'] == null ? raw['document'] : digitalIdDocumentRequest.parse(raw['document']),
      checks:
        raw['checks'] == null ? raw['checks'] : digitalIdStepChecksRequest.parse(raw['checks']),
    };
  },
  ['type', 'state', 'submitted_at', 'files', 'document', 'checks'],
);
