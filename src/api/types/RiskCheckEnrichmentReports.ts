import * as core from '../../core';
import {
  RiskCheckOfficialRecordsReport,
  riskCheckOfficialRecordsReport,
  riskCheckOfficialRecordsReportRequest,
  riskCheckOfficialRecordsReportResponse,
} from './RiskCheckOfficialRecordsReport';
import {
  RiskCheckAmlReport,
  riskCheckAmlReport,
  riskCheckAmlReportRequest,
  riskCheckAmlReportResponse,
} from './RiskCheckAmlReport';
import {
  RiskCheckAdverseMediaReport,
  riskCheckAdverseMediaReport,
  riskCheckAdverseMediaReportRequest,
  riskCheckAdverseMediaReportResponse,
} from './RiskCheckAdverseMediaReport';

/**
 * The enrichments' results. Each key is left out when its enrichment didn't run.
 */
export interface RiskCheckEnrichmentReports {
  /** The `OFFICIAL_RECORDS` result. */
  official_records?: RiskCheckOfficialRecordsReport;
  /** The `AML` result. */
  aml?: RiskCheckAmlReport;
  /** The `ADVERSE_MEDIA` result. */
  adverse_media?: RiskCheckAdverseMediaReport;
}

/**
 * Cast schema for the RiskCheckEnrichmentReports model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckEnrichmentReports = core.cast.identity<RiskCheckEnrichmentReports>();

/**
 * Cast schema for mapping API responses to the RiskCheckEnrichmentReports application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckEnrichmentReportsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['official_records', 'aml', 'adverse_media']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    official_records:
      raw['official_records'] == null
        ? raw['official_records']
        : riskCheckOfficialRecordsReportResponse.parse(raw['official_records']),
    aml: raw['aml'] == null ? raw['aml'] : riskCheckAmlReportResponse.parse(raw['aml']),
    adverse_media:
      raw['adverse_media'] == null
        ? raw['adverse_media']
        : riskCheckAdverseMediaReportResponse.parse(raw['adverse_media']),
  };
}, []);

/**
 * Cast schema for mapping the RiskCheckEnrichmentReports application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckEnrichmentReportsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    official_records:
      raw['official_records'] == null
        ? raw['official_records']
        : riskCheckOfficialRecordsReportRequest.parse(raw['official_records']),
    aml: raw['aml'] == null ? raw['aml'] : riskCheckAmlReportRequest.parse(raw['aml']),
    adverse_media:
      raw['adverse_media'] == null
        ? raw['adverse_media']
        : riskCheckAdverseMediaReportRequest.parse(raw['adverse_media']),
  };
}, []);
