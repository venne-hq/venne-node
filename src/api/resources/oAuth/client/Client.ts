import * as core from '../../../../core';
import type * as VenneApi from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { VenneApiError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { VenneApiEnvironment } from '../../../../http/environment';
import { OAuthTokenRequest, oAuthTokenRequestRequest } from '../types/OAuthTokenRequest';
import { OAuthTokenResponse, oAuthTokenResponseResponse } from '../types/OAuthTokenResponse';

export declare namespace OAuthClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for OAuth operations.
 * Provides methods to interact with OAuth-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class OAuthClient extends BaseService {
  protected getAccessTokenConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getAccessToken.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetAccessTokenConfig(config: Partial<BaseClientOptions>): this {
    this.getAccessTokenConfig = config;
    return this;
  }

  /**
   *
   * @param {VenneApi.OAuthTokenRequest} request
   * @param {OAuthClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<VenneApi.OAuthTokenResponse>} - OAuth token
   *
   * @throws {@link errors.VenneApiError}
   * @throws {@link errors.VenneApiTimeoutError}
   *
   * @example
   *     await client.oAuth.getAccessToken({
   *         grant_type: "client_credentials",
   *         client_id: "client_id",
   *         client_secret: "client_secret",
   *         scope: "scope"
   *     })
   */
  getAccessToken(
    request: VenneApi.OAuthTokenRequest,
    requestOptions?: OAuthClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.OAuthTokenResponse> {
    return HttpResponsePromise.fromPromise(this.__getAccessToken(request, requestOptions));
  }
  private async __getAccessToken(
    request: VenneApi.OAuthTokenRequest,
    requestOptions?: OAuthClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.OAuthTokenResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getAccessTokenConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/authenticate')
      .setRequestSchema(oAuthTokenRequestRequest)
      .addBasicAuth(resolvedConfig?.clientId, resolvedConfig?.clientSecret)
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.FormUrlEncoded)
      .addResponse({
        schema: oAuthTokenResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([])
      .addHeaderParam({ key: 'Content-Type', value: 'application/x-www-form-urlencoded' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<VenneApi.OAuthTokenResponse>(_request);
  }
}
