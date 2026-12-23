export interface ShareSessionRequest {
  /** The ID of the verification session, prefixed with `vs_`. */
  id: string;
  /** How long the link works, in seconds, from 1 to 600. */
  expires_in?: number;
}
