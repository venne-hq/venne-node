import * as core from '../../core';
import {
  AmlAlertResponse as _AmlAlertResponse,
  amlAlertResponse,
  amlAlertResponseRequest,
  amlAlertResponseResponse,
} from './AmlAlertResponse';
import {
  FraudAlertResponse as _FraudAlertResponse,
  fraudAlertResponse,
  fraudAlertResponseRequest,
  fraudAlertResponseResponse,
} from './FraudAlertResponse';

/**
 * Cast schema for the AlertResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const alertResponse = core.cast.identity<AlertResponse>();

/**
 * An alert on an account, told apart by `source`.
 */
export type AlertResponse = AlertResponse.Aml | AlertResponse.Fraud;

export namespace AlertResponse {
  export interface Aml extends _AmlAlertResponse {
    source: 'AML';
  }
  export interface Fraud extends _FraudAlertResponse {
    source: 'FRAUD';
  }
}

export const alertResponseResponse = core.cast.identity<AlertResponse>();

export const alertResponseRequest = core.cast.identity<AlertResponse>();
