import * as core from '../../core';

/**
 * The thresholds a risk check ran with.
 */
export interface RiskCheckThresholds {
  /** The match confidence, from 0 to 100, at or above which an entry on a list failed `AML`. */
  aml: number;
}

/**
 * Cast schema for the RiskCheckThresholds model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckThresholds = core.cast.identity<RiskCheckThresholds>();

/**
 * Cast schema for mapping API responses to the RiskCheckThresholds application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckThresholdsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['aml']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, aml: raw['aml'] };
  },
  ['aml'],
);

/**
 * Cast schema for mapping the RiskCheckThresholds application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckThresholdsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { aml: raw['aml'] };
  },
  ['aml'],
);
