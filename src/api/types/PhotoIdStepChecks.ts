import * as core from '../../core';
import {
  SessionCheck,
  sessionCheck,
  sessionCheckRequest,
  sessionCheckResponse,
} from './SessionCheck';
import {
  IssuingCountryCheck,
  issuingCountryCheck,
  issuingCountryCheckRequest,
  issuingCountryCheckResponse,
} from './IssuingCountryCheck';
import {
  DocumentRecognisedCheck,
  documentRecognisedCheck,
  documentRecognisedCheckRequest,
  documentRecognisedCheckResponse,
} from './DocumentRecognisedCheck';
import {
  NotSampleCheck,
  notSampleCheck,
  notSampleCheckRequest,
  notSampleCheckResponse,
} from './NotSampleCheck';
import {
  NotTamperedCheck,
  notTamperedCheck,
  notTamperedCheckRequest,
  notTamperedCheckResponse,
} from './NotTamperedCheck';
import {
  NotExpiredCheck,
  notExpiredCheck,
  notExpiredCheckRequest,
  notExpiredCheckResponse,
} from './NotExpiredCheck';
import {
  NameMatchCheck,
  nameMatchCheck,
  nameMatchCheckRequest,
  nameMatchCheckResponse,
} from './NameMatchCheck';
import {
  SecurityFeaturesCheck,
  securityFeaturesCheck,
  securityFeaturesCheckRequest,
  securityFeaturesCheckResponse,
} from './SecurityFeaturesCheck';
import {
  IssuerRecordCheck,
  issuerRecordCheck,
  issuerRecordCheckRequest,
  issuerRecordCheckResponse,
} from './IssuerRecordCheck';

/**
 * Checks on a photo ID. Each is left out when it doesn't apply to the document.
 */
export interface PhotoIdStepChecks {
  /** One check's result. */
  fields_complete?: SessionCheck;
  /** One check's result. */
  document_type_accepted?: SessionCheck;
  /** An issuing country check. */
  issuing_country_accepted?: IssuingCountryCheck;
  /** One check's result. */
  face_present?: SessionCheck;
  /** A check that the document is the type it claims to be. */
  document_recognised?: DocumentRecognisedCheck;
  /** One check's result. */
  dates_valid?: SessionCheck;
  /** A check that the document isn't a specimen. */
  not_sample?: NotSampleCheck;
  /** A check that the document wasn't tampered with. */
  not_tampered?: NotTamperedCheck;
  /** An expiry check. */
  not_expired?: NotExpiredCheck;
  /** A name check. `reason` is left out when the state says it all. */
  name_match?: NameMatchCheck;
  /** One check's result. */
  date_of_birth_match?: SessionCheck;
  /** One check's result. */
  mrz_match?: SessionCheck;
  /** One check's result. */
  mrz_format_valid?: SessionCheck;
  /** One check's result. */
  photo_strip_visible?: SessionCheck;
  /** A check of the document's security features. */
  security_features_present?: SecurityFeaturesCheck;
  /** One check's result. */
  document_number_valid?: SessionCheck;
  /** A check against the issuer's record. */
  issuer_record_match?: IssuerRecordCheck;
  /** One check's result. */
  over_18?: SessionCheck;
  /** One check's result. */
  not_the_person?: SessionCheck;
}

/**
 * Cast schema for the PhotoIdStepChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const photoIdStepChecks = core.cast.identity<PhotoIdStepChecks>();

/**
 * Cast schema for mapping API responses to the PhotoIdStepChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const photoIdStepChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'fields_complete',
    'document_type_accepted',
    'issuing_country_accepted',
    'face_present',
    'document_recognised',
    'dates_valid',
    'not_sample',
    'not_tampered',
    'not_expired',
    'name_match',
    'date_of_birth_match',
    'mrz_match',
    'mrz_format_valid',
    'photo_strip_visible',
    'security_features_present',
    'document_number_valid',
    'issuer_record_match',
    'over_18',
    'not_the_person',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    fields_complete:
      raw['fields_complete'] == null
        ? raw['fields_complete']
        : sessionCheckResponse.parse(raw['fields_complete']),
    document_type_accepted:
      raw['document_type_accepted'] == null
        ? raw['document_type_accepted']
        : sessionCheckResponse.parse(raw['document_type_accepted']),
    issuing_country_accepted:
      raw['issuing_country_accepted'] == null
        ? raw['issuing_country_accepted']
        : issuingCountryCheckResponse.parse(raw['issuing_country_accepted']),
    face_present:
      raw['face_present'] == null
        ? raw['face_present']
        : sessionCheckResponse.parse(raw['face_present']),
    document_recognised:
      raw['document_recognised'] == null
        ? raw['document_recognised']
        : documentRecognisedCheckResponse.parse(raw['document_recognised']),
    dates_valid:
      raw['dates_valid'] == null
        ? raw['dates_valid']
        : sessionCheckResponse.parse(raw['dates_valid']),
    not_sample:
      raw['not_sample'] == null
        ? raw['not_sample']
        : notSampleCheckResponse.parse(raw['not_sample']),
    not_tampered:
      raw['not_tampered'] == null
        ? raw['not_tampered']
        : notTamperedCheckResponse.parse(raw['not_tampered']),
    not_expired:
      raw['not_expired'] == null
        ? raw['not_expired']
        : notExpiredCheckResponse.parse(raw['not_expired']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckResponse.parse(raw['name_match']),
    date_of_birth_match:
      raw['date_of_birth_match'] == null
        ? raw['date_of_birth_match']
        : sessionCheckResponse.parse(raw['date_of_birth_match']),
    mrz_match:
      raw['mrz_match'] == null ? raw['mrz_match'] : sessionCheckResponse.parse(raw['mrz_match']),
    mrz_format_valid:
      raw['mrz_format_valid'] == null
        ? raw['mrz_format_valid']
        : sessionCheckResponse.parse(raw['mrz_format_valid']),
    photo_strip_visible:
      raw['photo_strip_visible'] == null
        ? raw['photo_strip_visible']
        : sessionCheckResponse.parse(raw['photo_strip_visible']),
    security_features_present:
      raw['security_features_present'] == null
        ? raw['security_features_present']
        : securityFeaturesCheckResponse.parse(raw['security_features_present']),
    document_number_valid:
      raw['document_number_valid'] == null
        ? raw['document_number_valid']
        : sessionCheckResponse.parse(raw['document_number_valid']),
    issuer_record_match:
      raw['issuer_record_match'] == null
        ? raw['issuer_record_match']
        : issuerRecordCheckResponse.parse(raw['issuer_record_match']),
    over_18: raw['over_18'] == null ? raw['over_18'] : sessionCheckResponse.parse(raw['over_18']),
    not_the_person:
      raw['not_the_person'] == null
        ? raw['not_the_person']
        : sessionCheckResponse.parse(raw['not_the_person']),
  };
}, []);

/**
 * Cast schema for mapping the PhotoIdStepChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const photoIdStepChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    fields_complete:
      raw['fields_complete'] == null
        ? raw['fields_complete']
        : sessionCheckRequest.parse(raw['fields_complete']),
    document_type_accepted:
      raw['document_type_accepted'] == null
        ? raw['document_type_accepted']
        : sessionCheckRequest.parse(raw['document_type_accepted']),
    issuing_country_accepted:
      raw['issuing_country_accepted'] == null
        ? raw['issuing_country_accepted']
        : issuingCountryCheckRequest.parse(raw['issuing_country_accepted']),
    face_present:
      raw['face_present'] == null
        ? raw['face_present']
        : sessionCheckRequest.parse(raw['face_present']),
    document_recognised:
      raw['document_recognised'] == null
        ? raw['document_recognised']
        : documentRecognisedCheckRequest.parse(raw['document_recognised']),
    dates_valid:
      raw['dates_valid'] == null
        ? raw['dates_valid']
        : sessionCheckRequest.parse(raw['dates_valid']),
    not_sample:
      raw['not_sample'] == null
        ? raw['not_sample']
        : notSampleCheckRequest.parse(raw['not_sample']),
    not_tampered:
      raw['not_tampered'] == null
        ? raw['not_tampered']
        : notTamperedCheckRequest.parse(raw['not_tampered']),
    not_expired:
      raw['not_expired'] == null
        ? raw['not_expired']
        : notExpiredCheckRequest.parse(raw['not_expired']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckRequest.parse(raw['name_match']),
    date_of_birth_match:
      raw['date_of_birth_match'] == null
        ? raw['date_of_birth_match']
        : sessionCheckRequest.parse(raw['date_of_birth_match']),
    mrz_match:
      raw['mrz_match'] == null ? raw['mrz_match'] : sessionCheckRequest.parse(raw['mrz_match']),
    mrz_format_valid:
      raw['mrz_format_valid'] == null
        ? raw['mrz_format_valid']
        : sessionCheckRequest.parse(raw['mrz_format_valid']),
    photo_strip_visible:
      raw['photo_strip_visible'] == null
        ? raw['photo_strip_visible']
        : sessionCheckRequest.parse(raw['photo_strip_visible']),
    security_features_present:
      raw['security_features_present'] == null
        ? raw['security_features_present']
        : securityFeaturesCheckRequest.parse(raw['security_features_present']),
    document_number_valid:
      raw['document_number_valid'] == null
        ? raw['document_number_valid']
        : sessionCheckRequest.parse(raw['document_number_valid']),
    issuer_record_match:
      raw['issuer_record_match'] == null
        ? raw['issuer_record_match']
        : issuerRecordCheckRequest.parse(raw['issuer_record_match']),
    over_18: raw['over_18'] == null ? raw['over_18'] : sessionCheckRequest.parse(raw['over_18']),
    not_the_person:
      raw['not_the_person'] == null
        ? raw['not_the_person']
        : sessionCheckRequest.parse(raw['not_the_person']),
  };
}, []);
