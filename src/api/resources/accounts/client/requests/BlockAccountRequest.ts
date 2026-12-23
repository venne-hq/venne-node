import { BlockReason, blockReason } from '../../../../types/BlockReason';

export interface BlockAccountRequest {
  /** The ID of the account, prefixed with `acc_`. */
  id: string;
  /**
   * | Value | Meaning |
   * |---|---|
   * | `ID_FRAUD` | The person used someone else's identity documents. |
   * | `ACCOUNT_TAKEOVER` | The person took over someone else's account or facility. |
   * | `FALSE_APPLICATION` | The person gave false details to get a product or service. |
   * | `MISUSE_OF_FACILITY` | The person misused a product or service they were given. |
   * | `SYNTHETIC_IDENTITY` | The identity is made up, or mixes real and made-up details. |
   * | `STOLEN_IDENTITY` | The person is impersonating someone else. |
   * | `OTHER` | Another reason, given in `description`. |
   */
  reason: BlockReason;
  /** What happened, in your own words. Required when `reason` is `OTHER`. Up to 500 characters. */
  description?: string;
}
