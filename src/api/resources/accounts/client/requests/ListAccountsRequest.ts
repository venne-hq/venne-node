import { AccountListStatus, accountListStatus } from '../../../../types/AccountListStatus';

export interface ListAccountsRequest {
  /** Which accounts to return. Defaults to `OPEN`. */
  status?: AccountListStatus;
  /** Only return accounts with this `reference_id`. */
  reference_id?: string;
  /** A limit on the number of accounts to return, between 1 and 100. Defaults to 10. */
  limit?: number;
  /** The `next_cursor` from the page before. Leave it out for the first page. */
  cursor?: string;
}
