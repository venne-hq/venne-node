import * as core from '../../core';
import { SessionStatus, sessionStatus } from './SessionStatus';
import { SessionIdentityProfile, sessionIdentityProfile } from './SessionIdentityProfile';
import {
  SessionPersonDetails,
  sessionPersonDetails,
  sessionPersonDetailsRequest,
  sessionPersonDetailsResponse,
} from './SessionPersonDetails';
import {
  RetrieveSessionRedirectUrls,
  retrieveSessionRedirectUrls,
  retrieveSessionRedirectUrlsRequest,
  retrieveSessionRedirectUrlsResponse,
} from './RetrieveSessionRedirectUrls';
import { SessionReviewOutcome, sessionReviewOutcome } from './SessionReviewOutcome';
import {
  SessionCertifiedDetails,
  sessionCertifiedDetails,
  sessionCertifiedDetailsRequest,
  sessionCertifiedDetailsResponse,
} from './SessionCertifiedDetails';
import {
  SessionChecks,
  sessionChecks,
  sessionChecksRequest,
  sessionChecksResponse,
} from './SessionChecks';
import { SessionRisk, sessionRisk, sessionRiskRequest, sessionRiskResponse } from './SessionRisk';
import {
  SessionAuditEntry,
  sessionAuditEntry,
  sessionAuditEntryRequest,
  sessionAuditEntryResponse,
} from './SessionAuditEntry';

/**
 * A verification session.
 */
export interface RetrieveSessionResponse {
  /** The ID of the verification session, prefixed with `vs_`. */
  id: string;
  /** See [How verification sessions work](/verification-sessions).

| Value | Meaning |
|---|---|
| `IN_PROGRESS` | The person hasn't finished the flow. |
| `PROCESSING` | The person has finished, and the result isn't ready yet. |
| `VERIFIED` | The person was verified. |
| `REVIEW` | The person couldn't be verified automatically, and the session needs your team's decision. It stays `REVIEW` after you [review it](/api/v2/review-verification-session), with your decision in `review_outcome`. |
| `CANCELLED` | The session was cancelled before the person finished. |
| `LOCKED_OUT` | The person failed a step too many times. |
| `BLOCKED` | The person was blocked by your team or by Venne. |
| `EXPIRED` | The session expired before the person finished. | */
  status: SessionStatus;
  /** The ID of the flow the person follows. */
  flow_id: string;
  identity_profile: SessionIdentityProfile | null;
  /** The ID of the session's account, prefixed with `acc_`. See [Create a verification session](/api/v2/create-verification-session). */
  account_id: string;
  /** Your own reference for the session. */
  reference_id: string | null;
  /** A person's details. Each is `null` when it wasn't collected. */
  requested_details: SessionPersonDetails;
  /** A person's details. Each is `null` when it wasn't collected. */
  verified_outputs: SessionPersonDetails;
  /** Where the person is sent when they finish, by outcome. `null` uses the flow's URL. */
  redirect_urls: RetrieveSessionRedirectUrls;
  review_outcome: SessionReviewOutcome | null;
  certified_details: SessionCertifiedDetails | null;
  /** Each step the person has started, in the order they went through them. Each shows the attempt that passed, or the latest attempt if none has. */
  checks: SessionChecks;
  /** The fraud, sanctions and online footprint signals found for the person. */
  risk: SessionRisk;
  /** The ID of the session's PDF report, prefixed with `art_`. Download it with [Retrieve an artefact](/api/v2/get-artefact). `null` until the session has a result. */
  report: string | null;
  audit_trail: SessionAuditEntry[];
  /** Time at which the session was created, in ISO 8601. */
  created_at: string;
  /** Time at which the session last changed, in ISO 8601. */
  updated_at: string;
  /** Time at which the person finished their steps, in ISO 8601. `null` until they do. */
  submitted_at: string | null;
  /** Time at which the session got its result, in ISO 8601. `null` until it has one. */
  decided_at: string | null;
  /** Time at which the session expires, in ISO 8601. */
  expires_at: string;
}

/**
 * Cast schema for the RetrieveSessionResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const retrieveSessionResponse = core.cast.identity<RetrieveSessionResponse>();

/**
 * Cast schema for mapping API responses to the RetrieveSessionResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const retrieveSessionResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'flow_id',
      'identity_profile',
      'account_id',
      'reference_id',
      'requested_details',
      'verified_outputs',
      'redirect_urls',
      'review_outcome',
      'certified_details',
      'checks',
      'risk',
      'report',
      'audit_trail',
      'created_at',
      'updated_at',
      'submitted_at',
      'decided_at',
      'expires_at',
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
      status: raw['status'],
      flow_id: raw['flow_id'],
      identity_profile: raw['identity_profile'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      requested_details:
        raw['requested_details'] == null
          ? raw['requested_details']
          : sessionPersonDetailsResponse.parse(raw['requested_details']),
      verified_outputs:
        raw['verified_outputs'] == null
          ? raw['verified_outputs']
          : sessionPersonDetailsResponse.parse(raw['verified_outputs']),
      redirect_urls:
        raw['redirect_urls'] == null
          ? raw['redirect_urls']
          : retrieveSessionRedirectUrlsResponse.parse(raw['redirect_urls']),
      review_outcome: raw['review_outcome'],
      certified_details:
        raw['certified_details'] == null
          ? raw['certified_details']
          : sessionCertifiedDetailsResponse.parse(raw['certified_details']),
      checks: raw['checks'] == null ? raw['checks'] : sessionChecksResponse.parse(raw['checks']),
      risk: raw['risk'] == null ? raw['risk'] : sessionRiskResponse.parse(raw['risk']),
      report: raw['report'],
      audit_trail: Array.isArray(raw['audit_trail'])
        ? (raw['audit_trail'] as any[]).map((v: any) =>
            v == null ? v : sessionAuditEntryResponse.parse(v),
          )
        : (raw['audit_trail'] as any),
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      submitted_at: raw['submitted_at'],
      decided_at: raw['decided_at'],
      expires_at: raw['expires_at'],
    };
  },
  [
    'id',
    'status',
    'flow_id',
    'identity_profile',
    'account_id',
    'reference_id',
    'requested_details',
    'verified_outputs',
    'redirect_urls',
    'review_outcome',
    'certified_details',
    'checks',
    'risk',
    'report',
    'audit_trail',
    'created_at',
    'updated_at',
    'submitted_at',
    'decided_at',
    'expires_at',
  ],
);

/**
 * Cast schema for mapping the RetrieveSessionResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const retrieveSessionResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      flow_id: raw['flow_id'],
      identity_profile: raw['identity_profile'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      requested_details:
        raw['requested_details'] == null
          ? raw['requested_details']
          : sessionPersonDetailsRequest.parse(raw['requested_details']),
      verified_outputs:
        raw['verified_outputs'] == null
          ? raw['verified_outputs']
          : sessionPersonDetailsRequest.parse(raw['verified_outputs']),
      redirect_urls:
        raw['redirect_urls'] == null
          ? raw['redirect_urls']
          : retrieveSessionRedirectUrlsRequest.parse(raw['redirect_urls']),
      review_outcome: raw['review_outcome'],
      certified_details:
        raw['certified_details'] == null
          ? raw['certified_details']
          : sessionCertifiedDetailsRequest.parse(raw['certified_details']),
      checks: raw['checks'] == null ? raw['checks'] : sessionChecksRequest.parse(raw['checks']),
      risk: raw['risk'] == null ? raw['risk'] : sessionRiskRequest.parse(raw['risk']),
      report: raw['report'],
      audit_trail: Array.isArray(raw['audit_trail'])
        ? (raw['audit_trail'] as any[]).map((v: any) =>
            v == null ? v : sessionAuditEntryRequest.parse(v),
          )
        : (raw['audit_trail'] as any),
      created_at: raw['created_at'],
      updated_at: raw['updated_at'],
      submitted_at: raw['submitted_at'],
      decided_at: raw['decided_at'],
      expires_at: raw['expires_at'],
    };
  },
  [
    'id',
    'status',
    'flow_id',
    'identity_profile',
    'account_id',
    'reference_id',
    'requested_details',
    'verified_outputs',
    'redirect_urls',
    'review_outcome',
    'certified_details',
    'checks',
    'risk',
    'report',
    'audit_trail',
    'created_at',
    'updated_at',
    'submitted_at',
    'decided_at',
    'expires_at',
  ],
);
