import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  SessionSupportingDocumentDetails,
  sessionSupportingDocumentDetails,
  sessionSupportingDocumentDetailsRequest,
  sessionSupportingDocumentDetailsResponse,
} from './SessionSupportingDocumentDetails';
import {
  SupportingDocumentChecks,
  supportingDocumentChecks,
  supportingDocumentChecksRequest,
  supportingDocumentChecksResponse,
} from './SupportingDocumentChecks';

/**
 * One supporting document.
 */
export interface SessionSupportingDocument {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the document, in ISO 8601. */
  submitted_at: string;
  /** The document's artefact ID, prefixed with `art_`. */
  file: string | null;
  /** What was read from a supporting document. */
  document: SessionSupportingDocumentDetails;
  /** Checks on a supporting document. Each is left out when it doesn't apply. */
  checks: SupportingDocumentChecks;
}

/**
 * Cast schema for the SessionSupportingDocument model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionSupportingDocument = core.cast.identity<SessionSupportingDocument>();

/**
 * Cast schema for mapping API responses to the SessionSupportingDocument application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionSupportingDocumentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'submitted_at', 'file', 'document', 'checks']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      file: raw['file'],
      document:
        raw['document'] == null
          ? raw['document']
          : sessionSupportingDocumentDetailsResponse.parse(raw['document']),
      checks:
        raw['checks'] == null
          ? raw['checks']
          : supportingDocumentChecksResponse.parse(raw['checks']),
    };
  },
  ['state', 'submitted_at', 'file', 'document', 'checks'],
);

/**
 * Cast schema for mapping the SessionSupportingDocument application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionSupportingDocumentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      file: raw['file'],
      document:
        raw['document'] == null
          ? raw['document']
          : sessionSupportingDocumentDetailsRequest.parse(raw['document']),
      checks:
        raw['checks'] == null
          ? raw['checks']
          : supportingDocumentChecksRequest.parse(raw['checks']),
    };
  },
  ['state', 'submitted_at', 'file', 'document', 'checks'],
);
