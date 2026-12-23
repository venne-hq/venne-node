import * as core from '../../core';
import { RefereeStepType, refereeStepType } from './RefereeStepType';
import { StepState, stepState } from './StepState';
import { RefereeRelationship, refereeRelationship } from './RefereeRelationship';
import {
  RefereeChecks,
  refereeChecks,
  refereeChecksRequest,
  refereeChecksResponse,
} from './RefereeChecks';
import {
  RefereeSession,
  refereeSession,
  refereeSessionRequest,
  refereeSessionResponse,
} from './RefereeSession';

/**
 * A referee who vouched for the person.
 */
export interface RefereeStep {
  /** `PERSONAL_REFEREE` or `PROFESSIONAL_REFEREE`. */
  type: RefereeStepType;
  /** | Value | Meaning |
|---|---|
| `PASS` | The step passed. |
| `FAIL` | The step failed. |
| `IN_PROGRESS` | The person hasn't finished the step. | */
  state: StepState;
  /** Time at which the person submitted the step, in ISO 8601. */
  submitted_at: string;
  relationship: RefereeRelationship | null;
  /** A professional referee's organisation. `null` for a personal referee. */
  organisation: string | null;
  /** Checks on a referee. */
  checks: RefereeChecks;
  referee: RefereeSession | null;
}

export namespace RefereeStep {
  export type Type = RefereeStepType;
  export const Type = RefereeStepType;
}

/**
 * Cast schema for the RefereeStep model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const refereeStep = core.cast.identity<RefereeStep>();

/**
 * Cast schema for mapping API responses to the RefereeStep application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const refereeStepResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'type',
      'state',
      'submitted_at',
      'relationship',
      'organisation',
      'checks',
      'referee',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      relationship: raw['relationship'],
      organisation: raw['organisation'],
      checks: raw['checks'] == null ? raw['checks'] : refereeChecksResponse.parse(raw['checks']),
      referee:
        raw['referee'] == null ? raw['referee'] : refereeSessionResponse.parse(raw['referee']),
    };
  },
  ['type', 'state', 'submitted_at', 'relationship', 'organisation', 'checks', 'referee'],
);

/**
 * Cast schema for mapping the RefereeStep application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const refereeStepRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      state: raw['state'],
      submitted_at: raw['submitted_at'],
      relationship: raw['relationship'],
      organisation: raw['organisation'],
      checks: raw['checks'] == null ? raw['checks'] : refereeChecksRequest.parse(raw['checks']),
      referee:
        raw['referee'] == null ? raw['referee'] : refereeSessionRequest.parse(raw['referee']),
    };
  },
  ['type', 'state', 'submitted_at', 'relationship', 'organisation', 'checks', 'referee'],
);
