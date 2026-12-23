import * as core from '../../core';
import {
  SessionAmlReport,
  sessionAmlReport,
  sessionAmlReportRequest,
  sessionAmlReportResponse,
} from './SessionAmlReport';
import {
  SessionOnlineFootprintReport,
  sessionOnlineFootprintReport,
  sessionOnlineFootprintReportRequest,
  sessionOnlineFootprintReportResponse,
} from './SessionOnlineFootprintReport';

/**
 * The fraud, sanctions and online footprint signals found for the person.
 */
export interface SessionRisk {
  /** What raised the person's risk. New signals may be added. */
  fraud_signals: string[];
  /** What lowered it. New signals may be added. */
  trust_signals: string[];
  aml: SessionAmlReport | null;
  online_footprint: SessionOnlineFootprintReport | null;
}

/**
 * Cast schema for the SessionRisk model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionRisk = core.cast.identity<SessionRisk>();

/**
 * Cast schema for mapping API responses to the SessionRisk application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionRiskResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'fraud_signals',
      'trust_signals',
      'aml',
      'online_footprint',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      fraud_signals: raw['fraud_signals'],
      trust_signals: raw['trust_signals'],
      aml: raw['aml'] == null ? raw['aml'] : sessionAmlReportResponse.parse(raw['aml']),
      online_footprint:
        raw['online_footprint'] == null
          ? raw['online_footprint']
          : sessionOnlineFootprintReportResponse.parse(raw['online_footprint']),
    };
  },
  ['fraud_signals', 'trust_signals', 'aml', 'online_footprint'],
);

/**
 * Cast schema for mapping the SessionRisk application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionRiskRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      fraud_signals: raw['fraud_signals'],
      trust_signals: raw['trust_signals'],
      aml: raw['aml'] == null ? raw['aml'] : sessionAmlReportRequest.parse(raw['aml']),
      online_footprint:
        raw['online_footprint'] == null
          ? raw['online_footprint']
          : sessionOnlineFootprintReportRequest.parse(raw['online_footprint']),
    };
  },
  ['fraud_signals', 'trust_signals', 'aml', 'online_footprint'],
);
