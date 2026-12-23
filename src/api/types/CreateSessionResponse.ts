import * as core from '../../core';

/**
 * A verification session: a hosted page where a person completes one of your flows.
 */
export interface CreateSessionResponse {
  /** The ID of the verification session, prefixed with `vs_`. */
  id: string;
  /** The ID of the flow the person will follow. */
  flow_id: string;
  /** The ID of the session's account, prefixed with `acc_`. See [Create a verification session](/api/v2/create-verification-session). */
  account_id: string;
  /** Your own reference for this session, such as a user ID, to match it with your records. */
  reference_id: string | null;
  /** The hosted page where the person completes the flow. Send them to it. */
  url: string;
  /** Time at which the session was created, in ISO 8601. */
  created_at: string;
  /** Time at which the session expires, in ISO 8601. */
  expires_at: string;
}

/**
 * Cast schema for the CreateSessionResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createSessionResponse = core.cast.identity<CreateSessionResponse>();

/**
 * Cast schema for mapping API responses to the CreateSessionResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createSessionResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'flow_id',
      'account_id',
      'reference_id',
      'url',
      'created_at',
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
      flow_id: raw['flow_id'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      url: raw['url'],
      created_at: raw['created_at'],
      expires_at: raw['expires_at'],
    };
  },
  ['id', 'flow_id', 'account_id', 'reference_id', 'url', 'created_at', 'expires_at'],
);

/**
 * Cast schema for mapping the CreateSessionResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createSessionResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      flow_id: raw['flow_id'],
      account_id: raw['account_id'],
      reference_id: raw['reference_id'],
      url: raw['url'],
      created_at: raw['created_at'],
      expires_at: raw['expires_at'],
    };
  },
  ['id', 'flow_id', 'account_id', 'reference_id', 'url', 'created_at', 'expires_at'],
);
