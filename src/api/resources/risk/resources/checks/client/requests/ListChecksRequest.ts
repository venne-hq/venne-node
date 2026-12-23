import {
  RiskCheckRecommendation,
  riskCheckRecommendation,
} from '../../../../../../types/RiskCheckRecommendation';

export interface ListChecksRequest {
  /** Only return risk checks run on this account. The ID of the account, prefixed with `acc_`. */
  account_id?: string;
  /** Only return risk checks created by this batch. The ID of the batch, prefixed with `rcb_`. */
  batch_id?: string;
  /** Only return risk checks with this `reference_id`. */
  reference_id?: string;
  /** Only return risk checks with this `recommendation`. */
  recommendation?: RiskCheckRecommendation;
  /** Only return risk checks created at or after this time, in ISO 8601 with a time zone. */
  'created_at[gte]'?: string;
  /** Only return risk checks created before this time, in ISO 8601 with a time zone. */
  'created_at[lt]'?: string;
  /** A limit on the number of risk checks to return, between 1 and 100. Defaults to 10. */
  limit?: number;
  /** The `next_cursor` from the page before. Leave it out for the first page. */
  cursor?: string;
}
