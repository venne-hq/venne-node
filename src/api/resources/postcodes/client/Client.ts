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
import { PostcodeResponse, postcodeResponseResponse } from '../../../types/PostcodeResponse';
import { HttpErrorBody } from '../../../types/HttpErrorBody';
import { GetPostcodesRequest } from './requests';

export declare namespace PostcodesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Postcodes operations.
 * Provides methods to interact with Postcodes-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PostcodesClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
 * Retrieves a UK postcode and every address at it.
Send any of them straight to `address` in [Create an account](/api/v2/create-account) or [Create a risk check](/api/v2/create-risk-check).

Returns the postcode.

### Sandbox

Only `SW1A 2AA`, `NW1 6XE` and `AB11 6BH` have addresses. No other postcode is found.
 * @param {VenneApi.GetPostcodesRequest} request
 * @param {PostcodesClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.PostcodeResponse>} - The postcode
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.postcodes.get({
 *         postcode: "postcode"
 *     })
 */
  get(
    request: VenneApi.GetPostcodesRequest,
    requestOptions?: PostcodesClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.PostcodeResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.GetPostcodesRequest,
    requestOptions?: PostcodesClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.PostcodeResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/postcodes/{postcode}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: postcodeResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'postcode',
        value: request.postcode,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.PostcodeResponse>(_request);
  }
}
