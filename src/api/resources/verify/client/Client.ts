import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { VenneApiError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { SessionsClient } from '../resources/sessions/client/Client';
import { OAuthTokenManager } from '../../../../http/oauth/token-manager';

export declare namespace VerifyClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Verify operations.
 * Provides methods to interact with Verify-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class VerifyClient extends BaseService {
  public readonly sessions: SessionsClient;

  constructor(config: BaseClientOptions, tokenManager: OAuthTokenManager) {
    super(config, tokenManager);
    this.sessions = new SessionsClient(config, tokenManager);
  }
}
