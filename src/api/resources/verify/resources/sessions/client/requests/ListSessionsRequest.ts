import { SessionStatus, sessionStatus } from '../../../../../../types/SessionStatus';

export interface ListSessionsRequest {
  /** Only return sessions for this account. The ID of the account, prefixed with `acc_`. */
  account_id?: string;
  /** Only return sessions for this flow. The ID of the flow. */
  flow_id?: string;
  /** Only return sessions with this `reference_id`. */
  reference_id?: string;
  /** Only return sessions with this `status`. */
  status?: SessionStatus;
  /** Only return sessions created at or after this time, in ISO 8601 with a time zone. */
  'created_at[gte]'?: string;
  /** Only return sessions created before this time, in ISO 8601 with a time zone. */
  'created_at[lt]'?: string;
  /** A limit on the number of sessions to return, between 1 and 100. Defaults to 10. */
  limit?: number;
  /** The `next_cursor` from the page before. Leave it out for the first page. */
  cursor?: string;
}
