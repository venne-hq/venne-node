import * as core from '../../core';

/**
 * An eVisa's work conditions.
 */
export interface EvisaWorkConditions {
  max_weekly_hours: string | null;
  no_self_employment: string | null;
}

/**
 * Cast schema for the EvisaWorkConditions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const evisaWorkConditions = core.cast.identity<EvisaWorkConditions>();

/**
 * Cast schema for mapping API responses to the EvisaWorkConditions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const evisaWorkConditionsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['max_weekly_hours', 'no_self_employment']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      max_weekly_hours: raw['max_weekly_hours'],
      no_self_employment: raw['no_self_employment'],
    };
  },
  ['max_weekly_hours', 'no_self_employment'],
);

/**
 * Cast schema for mapping the EvisaWorkConditions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const evisaWorkConditionsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      max_weekly_hours: raw['max_weekly_hours'],
      no_self_employment: raw['no_self_employment'],
    };
  },
  ['max_weekly_hours', 'no_self_employment'],
);
