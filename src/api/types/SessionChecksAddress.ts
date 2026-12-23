import * as core from '../../core';
import {
  OfficialRecordsStep as _OfficialRecordsStep,
  officialRecordsStep,
  officialRecordsStepRequest,
  officialRecordsStepResponse,
} from './OfficialRecordsStep';
import {
  SupportingDocumentsStep as _SupportingDocumentsStep,
  supportingDocumentsStep,
  supportingDocumentsStepRequest,
  supportingDocumentsStepResponse,
} from './SupportingDocumentsStep';
import {
  DigitalIdAddressStep as _DigitalIdAddressStep,
  digitalIdAddressStep,
  digitalIdAddressStepRequest,
  digitalIdAddressStepResponse,
} from './DigitalIdAddressStep';

/**
 * Cast schema for the SessionChecksAddress model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const sessionChecksAddress = core.cast.identity<SessionChecksAddress>();

export type SessionChecksAddress =
  | SessionChecksAddress.OfficialRecords
  | SessionChecksAddress.SupportingDocument
  | SessionChecksAddress.DigitalId;

export namespace SessionChecksAddress {
  export interface OfficialRecords extends _OfficialRecordsStep {
    type: 'OFFICIAL_RECORDS';
  }
  export interface SupportingDocument extends _SupportingDocumentsStep {
    type: 'SUPPORTING_DOCUMENT';
  }
  export interface DigitalId extends _DigitalIdAddressStep {
    type: 'DIGITAL_ID';
  }
}

export const sessionChecksAddressResponse = core.cast.identity<SessionChecksAddress>();

export const sessionChecksAddressRequest = core.cast.identity<SessionChecksAddress>();
