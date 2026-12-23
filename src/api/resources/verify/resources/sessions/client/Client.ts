import * as core from '../../../../../../core';
import type * as VenneApi from '../../../../..';
import { BaseService } from '../../../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../../../http/types';
import { RequestBuilder } from '../../../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../../../http/serialization/base-serializer';
import { VenneApiError } from '../../../../../../http/errors/throwable-error';
import { Page } from '../../../../../../http/page';
import { HttpResponsePromise, WithRawResponse } from '../../../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../../../http/utils/supplier';
import { VenneApiEnvironment } from '../../../../../../http/environment';
import {
  ListSessionsResponse,
  listSessionsResponseResponse,
} from '../../../../../types/ListSessionsResponse';
import { HttpErrorBody } from '../../../../../types/HttpErrorBody';
import {
  RetrieveSessionResponse,
  retrieveSessionResponse,
  retrieveSessionResponseResponse,
} from '../../../../../types/RetrieveSessionResponse';
import {
  CancelSessionsRequest,
  GetSessionsRequest,
  ListSessionsRequest,
  RestartSessionsRequest,
  ReviewSessionRequest,
  ShareSessionRequest,
} from './requests';
import { CreateSessionRequest, createSessionRequestRequest } from '../types/CreateSessionRequest';
import {
  CreateSessionResponse,
  createSessionResponseResponse,
} from '../../../../../types/CreateSessionResponse';
import { GetSessionsResponse, getSessionsResponseResponse } from '../types/GetSessionsResponse';
import { reviewSessionRequestRequest } from '../types/ReviewSessionRequest';
import { shareSessionRequestRequest } from '../types/ShareSessionRequest';
import {
  ShareSessionResponse,
  shareSessionResponseResponse,
} from '../../../../../types/ShareSessionResponse';

export declare namespace SessionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Sessions operations.
 * Provides methods to interact with Sessions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class SessionsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected cancelConfig?: Partial<BaseClientOptions>;

  protected reviewConfig?: Partial<BaseClientOptions>;

  protected restartConfig?: Partial<BaseClientOptions>;

  protected shareConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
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
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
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
   * Sets method-level configuration for restart.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRestartConfig(config: Partial<BaseClientOptions>): this {
    this.restartConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for share.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareConfig(config: Partial<BaseClientOptions>): this {
    this.shareConfig = config;
    return this;
  }

  /**
 * Lists your verification sessions, newest first, leaving out erased ones.
Filters can be combined.

Returns a dictionary with a `data` property that contains up to `limit` verification sessions. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).
 * @param {VenneApi.verify.ListSessionsRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<VenneApi.RetrieveSessionResponse, VenneApi.ListSessionsResponse>} - A page of verification sessions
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
 *     await client.verify.sessions.list()
 */
  public async list(
    request: VenneApi.verify.ListSessionsRequest = {},
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<Page<VenneApi.RetrieveSessionResponse, VenneApi.ListSessionsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<RetrieveSessionResponse[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/verify/sessions')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(retrieveSessionResponse),
        pagePath: ['data'],
        cursorPath: ['next_cursor'],
        cursorSchema: core.cast.identity<string>().nullable().optional(),
      })
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listSessionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 409, 422, 429, 503])
      .addQueryParam({
        key: 'account_id',
        value: request.account_id,
      })
      .addQueryParam({
        key: 'flow_id',
        value: request.flow_id,
      })
      .addQueryParam({
        key: 'reference_id',
        value: request.reference_id,
      })
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'created_at[gte]',
        value: request['created_at[gte]'],
      })
      .addQueryParam({
        key: 'created_at[lt]',
        value: request['created_at[lt]'],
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
    return this.client.loadCursorPaginated<
      VenneApi.ListSessionsResponse,
      VenneApi.RetrieveSessionResponse
    >(_request);
  }

  /**
 * Creates a verification session, a hosted page where a person completes one of your flows.
| Send | For |
|---|---|
| `account_id` | Someone you've checked before. The session uses the account's details. To change them, use [Update an account](/api/v2/update-account). |
| `email` | Someone new. Add `first_name`, `last_name` and `date_of_birth` if you have them, and the person's evidence is checked against them. |

Returns the verification session. Send the person to its `url`. A closed account can't start a session. [Reopen it](/api/v2/reopen-account) first.

A person can have one session at a time per flow. A session stops counting once it has a result or expires. To start again sooner, [cancel it](/api/v2/cancel-verification-session) first.

### Accounts

Every session belongs to an account. A session you create with `account_id` belongs to that account.

For someone new, Venne creates an account from the details you send, which you use to check their risk, monitor them and verify them again. When they finish, any detail the account is missing is filled in from their verified evidence, including their face. Details already on the account don't change.

Use the session's `account_id` for the person's later sessions. A session without it creates another account.

### Branding

A session shows the flow's team name and logo. To change them for this session, send `team_name` or `logo_id`. Both need custom branding on your plan.

### Sandbox

A sandbox secret key needs a sandbox flow. Create one in your sandbox dashboard and send its ID. A tag on `email` decides how the session ends. See [Sandbox mode](/sandbox#verification-sessions).
 * @param {VenneApi.verify.CreateSessionRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.CreateSessionResponse>} - The verification session
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.ContentTooLargeError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.verify.sessions.create({
 *         flow_id: "clx8f2k3a0000l708m3n4o5p6"
 *     })
 */
  create(
    request: VenneApi.verify.CreateSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.CreateSessionResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: VenneApi.verify.CreateSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.CreateSessionResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/verify/sessions')
      .setRequestSchema(createSessionRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createSessionResponseResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([401, 403, 405, 409, 413, 422, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<VenneApi.CreateSessionResponse>(_request);
  }

  /**
 * Retrieves the details of a verification session you created.
Returns the verification session. An erased session returns its `id` with `deleted` set to `true`.
 * @param {VenneApi.verify.GetSessionsRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.verify.GetSessionsResponse>} - The verification session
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
 *     await client.verify.sessions.get({
 *         id: "id"
 *     })
 */
  get(
    request: VenneApi.verify.GetSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.verify.GetSessionsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.verify.GetSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.verify.GetSessionsResponse>> {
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
      .setPath('/verify/sessions/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getSessionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.verify.GetSessionsResponse>(_request);
  }

  /**
 * Cancels a verification session, so the person can no longer complete it.
Returns the cancelled verification session. Only a session that's `IN_PROGRESS` or `EXPIRED` can be cancelled.
 * @param {VenneApi.verify.CancelSessionsRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.RetrieveSessionResponse>} - The cancelled verification session
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.verify.sessions.cancel({
 *         id: "id"
 *     })
 */
  cancel(
    request: VenneApi.verify.CancelSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.RetrieveSessionResponse> {
    return HttpResponsePromise.fromPromise(this.__cancel(request, requestOptions));
  }
  private async __cancel(
    request: VenneApi.verify.CancelSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.RetrieveSessionResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/verify/sessions/{id}/cancel')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: retrieveSessionResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.RetrieveSessionResponse>(_request);
  }

  /**
 * Records your team's decision on a verification session in `REVIEW`.
Returns the verification session, with your decision in `review_outcome`. Only a session in `REVIEW` can be reviewed, and a decision can't be changed.
 * @param {VenneApi.verify.ReviewSessionRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.RetrieveSessionResponse>} - The reviewed verification session
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.verify.sessions.review({
 *         id: "id",
 *         outcome: "APPROVED"
 *     })
 */
  review(
    request: VenneApi.verify.ReviewSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.RetrieveSessionResponse> {
    return HttpResponsePromise.fromPromise(this.__review(request, requestOptions));
  }
  private async __review(
    request: VenneApi.verify.ReviewSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.RetrieveSessionResponse>> {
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
      .setPath('/verify/sessions/{id}/review')
      .setRequestSchema(reviewSessionRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: retrieveSessionResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ outcome: request.outcome })
      .build();
    return this.client.callWithRawResponse<VenneApi.RetrieveSessionResponse>(_request);
  }

  /**
 * Restarts a verification session from the beginning, so the person can go through the flow again.
Returns the restarted verification session. Venne emails the person a link to start again. A session that's verified, cancelled, blocked or reviewed can't be restarted.
 * @param {VenneApi.verify.RestartSessionsRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.RetrieveSessionResponse>} - The restarted verification session
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.verify.sessions.restart({
 *         id: "id"
 *     })
 */
  restart(
    request: VenneApi.verify.RestartSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.RetrieveSessionResponse> {
    return HttpResponsePromise.fromPromise(this.__restart(request, requestOptions));
  }
  private async __restart(
    request: VenneApi.verify.RestartSessionsRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.RetrieveSessionResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.restartConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/verify/sessions/{id}/restart')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: retrieveSessionResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.RetrieveSessionResponse>(_request);
  }

  /**
 * Creates a link to a verification session's results page.
Anyone with the link can open it without signing in, until `expires_at` or until the session is erased.

Returns the share link.
 * @param {VenneApi.verify.ShareSessionRequest} request
 * @param {SessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.ShareSessionResponse>} - The share link
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ContentTooLargeError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.verify.sessions.share({
 *         id: "id"
 *     })
 */
  share(
    request: VenneApi.verify.ShareSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.ShareSessionResponse> {
    return HttpResponsePromise.fromPromise(this.__share(request, requestOptions));
  }
  private async __share(
    request: VenneApi.verify.ShareSessionRequest,
    requestOptions?: SessionsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.ShareSessionResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.shareConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/verify/sessions/{id}/share')
      .setRequestSchema(shareSessionRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: shareSessionResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 413, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ expires_in: request.expires_in })
      .build();
    return this.client.callWithRawResponse<VenneApi.ShareSessionResponse>(_request);
  }
}
