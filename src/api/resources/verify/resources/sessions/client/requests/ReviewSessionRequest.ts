import {
  SessionReviewOutcome,
  sessionReviewOutcome,
} from '../../../../../../types/SessionReviewOutcome';

export interface ReviewSessionRequest {
  /** The ID of the verification session, prefixed with `vs_`. */
  id: string;
  /**
   * | Value | Meaning |
   * |---|---|
   * | `APPROVED` | Your team approved the session. |
   * | `REJECTED` | Your team rejected the session. |
   */
  outcome: SessionReviewOutcome;
}
