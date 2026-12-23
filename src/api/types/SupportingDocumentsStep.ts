import * as core from '../../core';
import { StepState, stepState } from './StepState';
import {
  SessionSupportingDocument,
  sessionSupportingDocument,
  sessionSupportingDocumentRequest,
  sessionSupportingDocumentResponse,
} from './SessionSupportingDocument';

/**
 * The address, proved with documents.
 */
export interface SupportingDocumentsStep {
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Every document the flow asks for. */
  documents: SessionSupportingDocument[];
}

/**
 * Cast schema for the SupportingDocumentsStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const supportingDocumentsStep = core.cast.identity<SupportingDocumentsStep>();

/**
 * Cast schema for mapping API responses to the SupportingDocumentsStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const supportingDocumentsStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'documents']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      documents: Array.isArray(raw['documents'])
        ? (raw['documents'] as any[]).map((v: any) =>
            v == null ? v : sessionSupportingDocumentResponse.parse(v),
          )
        : (raw['documents'] as any),
    };
  },
  ['state', 'documents'],
);

/**
 * Cast schema for mapping the SupportingDocumentsStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const supportingDocumentsStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      documents: Array.isArray(raw['documents'])
        ? (raw['documents'] as any[]).map((v: any) =>
            v == null ? v : sessionSupportingDocumentRequest.parse(v),
          )
        : (raw['documents'] as any),
    };
  },
  ['state', 'documents'],
);
