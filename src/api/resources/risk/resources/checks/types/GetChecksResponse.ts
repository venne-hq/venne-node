import * as core from '../../../../../../core';
import {
  RiskCheckResponse,
  riskCheckResponse,
  riskCheckResponseRequest,
  riskCheckResponseResponse,
} from '../../../../../types/RiskCheckResponse';
import {
  DeletedResponse,
  deletedResponse,
  deletedResponseRequest,
  deletedResponseResponse,
} from '../../../../../types/DeletedResponse';

/**
 * Cast schema for the GetChecksResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const getChecksResponse = core.cast.identity<GetChecksResponse>();

export type GetChecksResponse = RiskCheckResponse | DeletedResponse;

export const getChecksResponseResponse = core.cast.identity<GetChecksResponse>();

export const getChecksResponseRequest = core.cast.identity<GetChecksResponse>();
