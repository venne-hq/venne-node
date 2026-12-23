import * as core from '../../core';
import {
  PublicAddress,
  publicAddress,
  publicAddressRequest,
  publicAddressResponse,
} from './PublicAddress';
import { RiskEnrichment, riskEnrichment } from './RiskEnrichment';
import {
  RiskCheckThresholds,
  riskCheckThresholds,
  riskCheckThresholdsRequest,
  riskCheckThresholdsResponse,
} from './RiskCheckThresholds';
import { RiskCheckRecommendation, riskCheckRecommendation } from './RiskCheckRecommendation';
import {
  RiskCheckEnrichmentReports,
  riskCheckEnrichmentReports,
  riskCheckEnrichmentReportsRequest,
  riskCheckEnrichmentReportsResponse,
} from './RiskCheckEnrichmentReports';

/**
 * A risk check on one person: its score, recommendation and each enrichment's result.
 */
export interface RiskCheckResponse {
  /** The ID of the risk check, prefixed with `rc_`. */
  id: string;
  /** The ID of the account the risk check ran on, prefixed with `acc_`. To see whether it's monitored, [Retrieve an account](/api/v2/get-account). */
  account_id: string;
  /** Your own reference for this risk check. `null` when you didn't send one. */
  reference_id: string | null;
  /** The person's first name, or given names. */
  first_name: string;
  /** The person's last name. */
  last_name: string;
  /** The person's date of birth, in `YYYY-MM-DD` format. */
  date_of_birth: string;
  /** The email address the risk check ran with. `null` when it had none. */
  email: string | null;
  /** The phone number the risk check ran with, in E.164 format. `null` when it had none. */
  phone: string | null;
  address: PublicAddress | null;
  /** The enrichments the risk check ran. */
  enrichments: RiskEnrichment[];
  /** The thresholds a risk check ran with. */
  thresholds: RiskCheckThresholds;
  /** A score from 0 to 100. A higher score means lower risk. */
  risk_score: number;
  /** | Value | Meaning |
|---|---|
| `CLEAR` | Low risk. |
| `REVIEW` | Raised risk. Check further before you go ahead. |
| `REJECT` | High risk. The identity is likely fraudulent. | */
  recommendation: RiskCheckRecommendation;
  /** The signals that raised `risk_score`. New signals may be added. */
  trust_signals: string[];
  /** The signals that lowered `risk_score`. New signals may be added. */
  fraud_signals: string[];
  enrichment_reports: RiskCheckEnrichmentReports | null;
  /** Time at which the risk check was created, in ISO 8601. */
  created_at: string;
}

/**
 * Cast schema for the RiskCheckResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckResponse = core.cast.identity<RiskCheckResponse>();

/**
 * Cast schema for mapping API responses to the RiskCheckResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'account_id',
      'reference_id',
      'first_name',
      'last_name',
      'date_of_birth',
      'email',
      'phone',
      'address',
      'enrichments',
      'thresholds',
      'risk_score',
      'recommendation',
      'trust_signals',
      'fraud_signals',
      'enrichment_reports',
      'created_at',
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
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address:
        raw['address'] == null ? raw['address'] : publicAddressResponse.parse(raw['address']),
      enrichments: raw['enrichments'],
      thresholds:
        raw['thresholds'] == null
          ? raw['thresholds']
          : riskCheckThresholdsResponse.parse(raw['thresholds']),
      risk_score: raw['risk_score'],
      recommendation: raw['recommendation'],
      trust_signals: raw['trust_signals'],
      fraud_signals: raw['fraud_signals'],
      enrichment_reports:
        raw['enrichment_reports'] == null
          ? raw['enrichment_reports']
          : riskCheckEnrichmentReportsResponse.parse(raw['enrichment_reports']),
      created_at: raw['created_at'],
    };
  },
  [
    'id',
    'account_id',
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'enrichments',
    'thresholds',
    'risk_score',
    'recommendation',
    'trust_signals',
    'fraud_signals',
    'enrichment_reports',
    'created_at',
  ],
);

/**
 * Cast schema for mapping the RiskCheckResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      first_name: raw['first_name'],
      last_name: raw['last_name'],
      date_of_birth: raw['date_of_birth'],
      email: raw['email'],
      phone: raw['phone'],
      address: raw['address'] == null ? raw['address'] : publicAddressRequest.parse(raw['address']),
      enrichments: raw['enrichments'],
      thresholds:
        raw['thresholds'] == null
          ? raw['thresholds']
          : riskCheckThresholdsRequest.parse(raw['thresholds']),
      risk_score: raw['risk_score'],
      recommendation: raw['recommendation'],
      trust_signals: raw['trust_signals'],
      fraud_signals: raw['fraud_signals'],
      enrichment_reports:
        raw['enrichment_reports'] == null
          ? raw['enrichment_reports']
          : riskCheckEnrichmentReportsRequest.parse(raw['enrichment_reports']),
      created_at: raw['created_at'],
    };
  },
  [
    'id',
    'account_id',
    'reference_id',
    'first_name',
    'last_name',
    'date_of_birth',
    'email',
    'phone',
    'address',
    'enrichments',
    'thresholds',
    'risk_score',
    'recommendation',
    'trust_signals',
    'fraud_signals',
    'enrichment_reports',
    'created_at',
  ],
);
