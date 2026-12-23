export interface ShareRiskCheckRequest {
  /** The ID of the risk check, prefixed with `rc_`. */
  id: string;
  /** How long the link works, in seconds, from 1 to 600. */
  expires_in?: number;
}
