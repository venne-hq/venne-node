import * as core from '../../../../../../core';
import {
  RetrieveSessionResponse,
  retrieveSessionResponse,
  retrieveSessionResponseRequest,
  retrieveSessionResponseResponse,
} from '../../../../../types/RetrieveSessionResponse';
import {
  DeletedResponse,
  deletedResponse,
  deletedResponseRequest,
  deletedResponseResponse,
} from '../../../../../types/DeletedResponse';

/**
 * Cast schema for the GetSessionsResponse model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const getSessionsResponse = core.cast.identity<GetSessionsResponse>();

export type GetSessionsResponse = RetrieveSessionResponse | DeletedResponse;

export const getSessionsResponseResponse = core.cast.identity<GetSessionsResponse>();

export const getSessionsResponseRequest = core.cast.identity<GetSessionsResponse>();
