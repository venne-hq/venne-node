import * as core from '../../core';
import { SessionAuditEvent, sessionAuditEvent } from './SessionAuditEvent';

/**
 * Something that happened to the session.
 */
export interface SessionAuditEntry {
  /** | Value | Meaning |
|---|---|
| `SESSION_CREATED` | The session was created. |
| `SESSION_SUBMITTED` | The person finished their steps. |
| `SESSION_DECIDED` | The session got its result. |
| `SESSION_REVIEWED` | Your team reviewed the session. | */
  event: SessionAuditEvent;
  /** Time at which it happened, in ISO 8601. */
  timestamp: string;
}

/**
 * Cast schema for the SessionAuditEntry model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAuditEntry = core.cast.identity<SessionAuditEntry>();

/**
 * Cast schema for mapping API responses to the SessionAuditEntry application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAuditEntryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['event', 'timestamp']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, event: raw['event'], timestamp: raw['timestamp'] };
  },
  ['event', 'timestamp'],
);

/**
 * Cast schema for mapping the SessionAuditEntry application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAuditEntryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { event: raw['event'], timestamp: raw['timestamp'] };
  },
  ['event', 'timestamp'],
);
