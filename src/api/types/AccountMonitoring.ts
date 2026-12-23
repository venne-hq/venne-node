import * as core from '../../core';
import { AccountMonitoringDetail, accountMonitoringDetail } from './AccountMonitoringDetail';

/**
 * Whether an account is monitored, and since when.
 */
export interface AccountMonitoring {
  /** Whether the account is monitored. Always `false` when the account is closed, its monitoring is waiting for details, or your plan doesn't include Alerts. */
  enabled: boolean;
  /** Time at which monitoring was turned on, in ISO 8601. `null` when the account isn't monitored. */
  enabled_at: string | null;
  /** The details monitoring is waiting for. Monitoring turns on once you add them with [Update an account](/api/v2/update-account). `null` unless monitoring is waiting. */
  pending_details: AccountMonitoringDetail[] | null;
}

/**
 * Cast schema for the AccountMonitoring model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const accountMonitoring = core.cast.identity<AccountMonitoring>();

/**
 * Cast schema for mapping API responses to the AccountMonitoring application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const accountMonitoringResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['enabled', 'enabled_at', 'pending_details']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      enabled: raw['enabled'],
      enabled_at: raw['enabled_at'],
      pending_details: raw['pending_details'],
    };
  },
  ['enabled', 'enabled_at', 'pending_details'],
);

/**
 * Cast schema for mapping the AccountMonitoring application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const accountMonitoringRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      enabled: raw['enabled'],
      enabled_at: raw['enabled_at'],
      pending_details: raw['pending_details'],
    };
  },
  ['enabled', 'enabled_at', 'pending_details'],
);
