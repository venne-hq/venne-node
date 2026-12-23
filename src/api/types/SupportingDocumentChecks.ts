import * as core from '../../core';
import {
  DocumentFieldsCheck,
  documentFieldsCheck,
  documentFieldsCheckRequest,
  documentFieldsCheckResponse,
} from './DocumentFieldsCheck';
import {
  SessionCheck,
  sessionCheck,
  sessionCheckRequest,
  sessionCheckResponse,
} from './SessionCheck';
import {
  NameMatchCheck,
  nameMatchCheck,
  nameMatchCheckRequest,
  nameMatchCheckResponse,
} from './NameMatchCheck';

/**
 * Checks on a supporting document. Each is left out when it doesn't apply.
 */
export interface SupportingDocumentChecks {
  /** A check that a document's fields were read. */
  fields_complete?: DocumentFieldsCheck;
  /** One check's result. */
  document_type_accepted?: SessionCheck;
  /** One check's result. */
  issued_recently?: SessionCheck;
  /** One check's result. */
  not_duplicate?: SessionCheck;
  /** One check's result. */
  not_a_copy?: SessionCheck;
  /** A name check. `reason` is left out when the state says it all. */
  name_match?: NameMatchCheck;
  /** One check's result. */
  address_match?: SessionCheck;
}

/**
 * Cast schema for the SupportingDocumentChecks model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const supportingDocumentChecks = core.cast.identity<SupportingDocumentChecks>();

/**
 * Cast schema for mapping API responses to the SupportingDocumentChecks application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const supportingDocumentChecksResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'fields_complete',
    'document_type_accepted',
    'issued_recently',
    'not_duplicate',
    'not_a_copy',
    'name_match',
    'address_match',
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
        : documentFieldsCheckResponse.parse(raw['fields_complete']),
    document_type_accepted:
      raw['document_type_accepted'] == null
        ? raw['document_type_accepted']
        : sessionCheckResponse.parse(raw['document_type_accepted']),
    issued_recently:
      raw['issued_recently'] == null
        ? raw['issued_recently']
        : sessionCheckResponse.parse(raw['issued_recently']),
    not_duplicate:
      raw['not_duplicate'] == null
        ? raw['not_duplicate']
        : sessionCheckResponse.parse(raw['not_duplicate']),
    not_a_copy:
      raw['not_a_copy'] == null ? raw['not_a_copy'] : sessionCheckResponse.parse(raw['not_a_copy']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckResponse.parse(raw['name_match']),
    address_match:
      raw['address_match'] == null
        ? raw['address_match']
        : sessionCheckResponse.parse(raw['address_match']),
  };
}, []);

/**
 * Cast schema for mapping the SupportingDocumentChecks application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const supportingDocumentChecksRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    fields_complete:
      raw['fields_complete'] == null
        ? raw['fields_complete']
        : documentFieldsCheckRequest.parse(raw['fields_complete']),
    document_type_accepted:
      raw['document_type_accepted'] == null
        ? raw['document_type_accepted']
        : sessionCheckRequest.parse(raw['document_type_accepted']),
    issued_recently:
      raw['issued_recently'] == null
        ? raw['issued_recently']
        : sessionCheckRequest.parse(raw['issued_recently']),
    not_duplicate:
      raw['not_duplicate'] == null
        ? raw['not_duplicate']
        : sessionCheckRequest.parse(raw['not_duplicate']),
    not_a_copy:
      raw['not_a_copy'] == null ? raw['not_a_copy'] : sessionCheckRequest.parse(raw['not_a_copy']),
    name_match:
      raw['name_match'] == null
        ? raw['name_match']
        : nameMatchCheckRequest.parse(raw['name_match']),
    address_match:
      raw['address_match'] == null
        ? raw['address_match']
        : sessionCheckRequest.parse(raw['address_match']),
  };
}, []);
