import * as core from '../../core';

/**
 * Whether to monitor an account.
 */
export interface MonitoringParams {
  /** Whether to monitor the account. `true` needs Alerts. */
  enabled: boolean;
}

/**
 * Cast schema for the MonitoringParams model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const monitoringParams = core.cast.identity<MonitoringParams>();

/**
 * Cast schema for mapping API responses to the MonitoringParams application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const monitoringParamsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['enabled']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, enabled: raw['enabled'] };
  },
  ['enabled'],
);

/**
 * Cast schema for mapping the MonitoringParams application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const monitoringParamsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { enabled: raw['enabled'] };
  },
  ['enabled'],
);
