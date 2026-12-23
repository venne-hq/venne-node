import * as core from '../../../../core';
import {
  AccountResponse,
  accountResponse,
  accountResponseRequest,
  accountResponseResponse,
} from '../../../types/AccountResponse';
import {
  DeletedResponse,
  deletedResponse,
  deletedResponseRequest,
  deletedResponseResponse,
} from '../../../types/DeletedResponse';

/**
 * Cast schema for the GetAccountsResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const getAccountsResponse = core.cast.identity<GetAccountsResponse>();

export type GetAccountsResponse = AccountResponse | DeletedResponse;

export const getAccountsResponseResponse = core.cast.identity<GetAccountsResponse>();

export const getAccountsResponseRequest = core.cast.identity<GetAccountsResponse>();
