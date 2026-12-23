import * as core from '../../core';
import { AccountBlockReason, accountBlockReason } from './AccountBlockReason';

/**
 * Why an account is blocked.
 */
export interface AccountBlockDetails {
  /** | Value | Meaning |
|---|---|
| `ID_FRAUD` | The person used someone else's identity documents. |
| `ACCOUNT_TAKEOVER` | The person took over someone else's account or facility. |
| `FALSE_APPLICATION` | The person gave false details to get a product or service. |
| `MISUSE_OF_FACILITY` | The person misused a product or service they were given. |
| `SYNTHETIC_IDENTITY` | The identity is made up, or mixes real and made-up details. |
| `STOLEN_IDENTITY` | The person is impersonating someone else. |
| `OTHER` | Another reason. |
| `MATCHED_BLOCKED_PERSON` | The person matched someone who's already blocked. | */
  reason: AccountBlockReason;
}

/**
 * Cast schema for the AccountBlockDetails model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const accountBlockDetails = core.cast.identity<AccountBlockDetails>();

/**
 * Cast schema for mapping API responses to the AccountBlockDetails application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const accountBlockDetailsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, reason: raw['reason'] };
  },
  ['reason'],
);

/**
 * Cast schema for mapping the AccountBlockDetails application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const accountBlockDetailsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { reason: raw['reason'] };
  },
  ['reason'],
);
