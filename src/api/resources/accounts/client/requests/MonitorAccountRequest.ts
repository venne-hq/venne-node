export interface MonitorAccountRequest {
  /** The ID of the account, prefixed with `acc_`. */
  id: string;
  /** Whether to monitor the account. `true` needs Alerts. */
  enabled: boolean;
}
