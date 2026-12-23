import * as core from '../../../../core';
import { BaseService } from '../../../../services/base-service';
import { BaseClientOptions, BaseRequestOptions } from '../../../../http/types';
import { VenneApiError } from '../../../../http/errors/throwable-error';
import { Supplier } from '../../../../http/utils/supplier';
import { ChecksClient } from '../resources/checks/client/Client';
import { OAuthTokenManager } from '../../../../http/oauth/token-manager';

export declare namespace RiskClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Risk operations.
 * Provides methods to interact with Risk-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class RiskClient extends BaseService {
  public readonly checks: ChecksClient;

  constructor(config: BaseClientOptions, tokenManager: OAuthTokenManager) {
    super(config, tokenManager);
    this.checks = new ChecksClient(config, tokenManager);
  }
}
