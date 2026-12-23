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
import { Page } from '../../../../http/page';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { VenneApiEnvironment } from '../../../../http/environment';
import { ListAlertsResponse, listAlertsResponseResponse } from '../../../types/ListAlertsResponse';
import { HttpErrorBody } from '../../../types/HttpErrorBody';
import { AlertResponse, alertResponse, alertResponseResponse } from '../../../types/AlertResponse';
import { GetAlertsRequest, ListAlertsRequest, ReviewAlertsRequest } from './requests';

export declare namespace AlertsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Alerts operations.
 * Provides methods to interact with Alerts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AlertsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected reviewConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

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
   * Sets method-level configuration for review.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReviewConfig(config: Partial<BaseClientOptions>): this {
    this.reviewConfig = config;
    return this;
  }

  /**
 * Lists your alerts, newest first.
Only monitored accounts get `AML` alerts. Every account can get `FRAUD` alerts.

Each alert keeps the match as it was when the alert was raised. Only `status` and `reviewed_at` change, when you review it.

Leaves out reviewed alerts unless you set `status`. To check whether an account has an alert to review, send `account_id` and `limit=1`.

Returns a dictionary with a `data` property that contains up to `limit` alerts. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).

### Sandbox

Alerts aren't raised on their own in sandbox. [Trigger one from the dashboard](/sandbox#alerts).
 * @param {VenneApi.ListAlertsRequest} request
 * @param {AlertsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<VenneApi.AlertResponse, VenneApi.ListAlertsResponse>} - A page of alerts
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.alerts.list()
 */
  public async list(
    request: VenneApi.ListAlertsRequest = {},
    requestOptions?: AlertsClient.RequestOptions,
  ): Promise<Page<VenneApi.AlertResponse, VenneApi.ListAlertsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<AlertResponse[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/alerts')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(alertResponse),
        pagePath: ['data'],
        cursorPath: ['next_cursor'],
        cursorSchema: core.cast.identity<string>().nullable().optional(),
      })
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listAlertsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 409, 422, 429, 503])
      .addQueryParam({
        key: 'account_id',
        value: request.account_id,
      })
      .addQueryParam({
        key: 'source',
        value: request.source,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
        isCursor: true,
      })
      .build();
    return this.client.loadCursorPaginated<VenneApi.ListAlertsResponse, VenneApi.AlertResponse>(
      _request,
    );
  }

  /**
 * Retrieves an alert.
Returns the alert. An alert is deleted when its account is erased. A `FRAUD` alert is also deleted when the person it matched is unblocked.
 * @param {VenneApi.GetAlertsRequest} request
 * @param {AlertsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AlertResponse>} - The alert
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
 *     await client.alerts.get({
 *         id: "id"
 *     })
 */
  get(
    request: VenneApi.GetAlertsRequest,
    requestOptions?: AlertsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AlertResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.GetAlertsRequest,
    requestOptions?: AlertsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AlertResponse>> {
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
      .setPath('/alerts/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: alertResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.AlertResponse>(_request);
  }

  /**
 * Marks an alert as reviewed.
A review can't be undone, and doesn't change monitoring on the account. Reviewing it again returns it unchanged.

Returns the reviewed alert.
 * @param {VenneApi.ReviewAlertsRequest} request
 * @param {AlertsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AlertResponse>} - The reviewed alert
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.alerts.review({
 *         id: "id"
 *     })
 */
  review(
    request: VenneApi.ReviewAlertsRequest,
    requestOptions?: AlertsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AlertResponse> {
    return HttpResponsePromise.fromPromise(this.__review(request, requestOptions));
  }
  private async __review(
    request: VenneApi.ReviewAlertsRequest,
    requestOptions?: AlertsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AlertResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.reviewConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/alerts/{id}/review')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: alertResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.AlertResponse>(_request);
  }
}
