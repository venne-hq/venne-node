import * as core from '../../core';
import { RefereeSessionStatus, refereeSessionStatus } from './RefereeSessionStatus';
import {
  SessionPersonDetails,
  sessionPersonDetails,
  sessionPersonDetailsRequest,
  sessionPersonDetailsResponse,
} from './SessionPersonDetails';
import {
  RefereeSessionChecks,
  refereeSessionChecks,
  refereeSessionChecksRequest,
  refereeSessionChecksResponse,
} from './RefereeSessionChecks';
import { SessionRisk, sessionRisk, sessionRiskRequest, sessionRiskResponse } from './SessionRisk';

/**
 * The referee's own session.
 */
export interface RefereeSession {
  /** The session's status, or `VOUCH_COMPLETED` once the referee has answered. */
  status: RefereeSessionStatus;
  /** A person's details. Each is `null` when it wasn't collected. */
  requested_details: SessionPersonDetails;
  /** A person's details. Each is `null` when it wasn't collected. */
  verified_outputs: SessionPersonDetails;
  /** What the referee did in their own session. */
  checks: RefereeSessionChecks;
  /** The fraud, sanctions and online footprint signals found for the person. */
  risk: SessionRisk;
}

export namespace RefereeSession {
  export type Status = RefereeSessionStatus;
  export const Status = RefereeSessionStatus;
}

/**
 * Cast schema for the RefereeSession model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const refereeSession = core.cast.identity<RefereeSession>();

/**
 * Cast schema for mapping API responses to the RefereeSession application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const refereeSessionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'status',
      'requested_details',
      'verified_outputs',
      'checks',
      'risk',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      status: raw['status'],
      requested_details:
        raw['requested_details'] == null
          ? raw['requested_details']
          : sessionPersonDetailsResponse.parse(raw['requested_details']),
      verified_outputs:
        raw['verified_outputs'] == null
          ? raw['verified_outputs']
          : sessionPersonDetailsResponse.parse(raw['verified_outputs']),
      checks:
        raw['checks'] == null ? raw['checks'] : refereeSessionChecksResponse.parse(raw['checks']),
      risk: raw['risk'] == null ? raw['risk'] : sessionRiskResponse.parse(raw['risk']),
    };
  },
  ['status', 'requested_details', 'verified_outputs', 'checks', 'risk'],
);

/**
 * Cast schema for mapping the RefereeSession application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const refereeSessionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      status: raw['status'],
      requested_details:
        raw['requested_details'] == null
          ? raw['requested_details']
          : sessionPersonDetailsRequest.parse(raw['requested_details']),
      verified_outputs:
        raw['verified_outputs'] == null
          ? raw['verified_outputs']
          : sessionPersonDetailsRequest.parse(raw['verified_outputs']),
      checks:
        raw['checks'] == null ? raw['checks'] : refereeSessionChecksRequest.parse(raw['checks']),
      risk: raw['risk'] == null ? raw['risk'] : sessionRiskRequest.parse(raw['risk']),
    };
  },
  ['status', 'requested_details', 'verified_outputs', 'checks', 'risk'],
);
