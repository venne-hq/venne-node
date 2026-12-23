import { AlertSource, alertSource } from '../../../../types/AlertSource';
import { AlertListStatus, alertListStatus } from '../../../../types/AlertListStatus';

export interface ListAlertsRequest {
  /** The ID of an account, prefixed with `acc_`. Only its alerts are returned. */
  account_id?: string;
  /** Only return alerts from this `source`. */
  source?: AlertSource;
  /** Which alerts to return. Defaults to `NEW`. */
  status?: AlertListStatus;
  /** A limit on the number of alerts to return, between 1 and 100. Defaults to 10. */
  limit?: number;
  /** The `next_cursor` from the page before. Leave it out for the first page. */
  cursor?: string;
}
