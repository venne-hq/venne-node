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
import {
  ListAccountsResponse,
  listAccountsResponseResponse,
} from '../../../types/ListAccountsResponse';
import { HttpErrorBody } from '../../../types/HttpErrorBody';
import {
  AccountResponse,
  accountResponse,
  accountResponseResponse,
} from '../../../types/AccountResponse';
import {
  BlockAccountRequest,
  CloseAccountsRequest,
  EraseAccountsRequest,
  GetAccountsRequest,
  ListAccountsRequest,
  MonitorAccountRequest,
  ReopenAccountsRequest,
  UpdateAccountRequest,
} from './requests';
import { CreateAccountRequest, createAccountRequestRequest } from '../types/CreateAccountRequest';
import { GetAccountsResponse, getAccountsResponseResponse } from '../types/GetAccountsResponse';
import { updateAccountRequestRequest } from '../types/UpdateAccountRequest';
import { DeletedResponse, deletedResponseResponse } from '../../../types/DeletedResponse';
import { blockAccountRequestRequest } from '../types/BlockAccountRequest';
import { monitorAccountRequestRequest } from '../types/MonitorAccountRequest';

export declare namespace AccountsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Accounts operations.
 * Provides methods to interact with Accounts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AccountsClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected eraseConfig?: Partial<BaseClientOptions>;

  protected closeConfig?: Partial<BaseClientOptions>;

  protected reopenConfig?: Partial<BaseClientOptions>;

  protected blockConfig?: Partial<BaseClientOptions>;

  protected monitorConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for erase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEraseConfig(config: Partial<BaseClientOptions>): this {
    this.eraseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for close.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCloseConfig(config: Partial<BaseClientOptions>): this {
    this.closeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for reopen.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReopenConfig(config: Partial<BaseClientOptions>): this {
    this.reopenConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for block.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setBlockConfig(config: Partial<BaseClientOptions>): this {
    this.blockConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for monitor.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMonitorConfig(config: Partial<BaseClientOptions>): this {
    this.monitorConfig = config;
    return this;
  }

  /**
 * Lists your accounts, newest first. Leaves out closed accounts unless you set `status`. Erased accounts are never listed.
Returns a dictionary with a `data` property that contains up to `limit` accounts. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).
 * @param {VenneApi.ListAccountsRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<VenneApi.AccountResponse, VenneApi.ListAccountsResponse>} - A page of accounts
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.accounts.list()
 */
  public async list(
    request: VenneApi.ListAccountsRequest = {},
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<Page<VenneApi.AccountResponse, VenneApi.ListAccountsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<AccountResponse[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/accounts')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(accountResponse),
        pagePath: ['data'],
        cursorPath: ['next_cursor'],
        cursorSchema: core.cast.identity<string>().nullable().optional(),
      })
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listAccountsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422, 429, 503])
      .addQueryParam({
        key: 'status',
        value: request.status,
      })
      .addQueryParam({
        key: 'reference_id',
        value: request.reference_id,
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
    return this.client.loadCursorPaginated<VenneApi.ListAccountsResponse, VenneApi.AccountResponse>(
      _request,
    );
  }

  /**
 * Creates an account for a person you check.
An account needs an email, or a first name, last name and date of birth.

A risk check sent with its `id` as `account_id` uses the account's details. See [Create a risk check](/api/v2/create-risk-check).

Returns the account.

### Monitoring

A new account is monitored unless you send `monitoring: { enabled: false }`. Monitoring needs a name and date of birth. Until the account has both, `monitoring.pending_details` lists what's missing, and monitoring starts once you add them with [Update an account](/api/v2/update-account).
 * @param {VenneApi.CreateAccountRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The account
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.ContentTooLargeError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.accounts.create({})
 */
  create(
    request: VenneApi.CreateAccountRequest = {},
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: VenneApi.CreateAccountRequest = {},
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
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
      .setPath('/accounts')
      .setRequestSchema(createAccountRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([401, 403, 405, 413, 422, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }

  /**
 * Retrieves an account.
Returns the account. An erased account returns its `id` with `deleted` set to `true`. An account merged into another also returns `merged_into`. Use that ID from then on.
 * @param {VenneApi.GetAccountsRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.GetAccountsResponse>} - The account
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
 *     await client.accounts.get({
 *         id: "id"
 *     })
 */
  get(
    request: VenneApi.GetAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.GetAccountsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.GetAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.GetAccountsResponse>> {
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
      .setPath('/accounts/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getAccountsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.GetAccountsResponse>(_request);
  }

  /**
 * Updates an account with the fields you send, leaving the rest unchanged.
Setting `email`, `phone`, `address` or `face_scan_id` to `null` removes it. If the account is blocked, a new email address or face is blocked too. Erasing the account deletes them.

Returns the updated account. A closed account can't be updated. [Reopen it](/api/v2/reopen-account) first.
 * @param {VenneApi.UpdateAccountRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The updated account
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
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
 *     await client.accounts.update({
 *         id: "id"
 *     })
 */
  update(
    request: VenneApi.UpdateAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: VenneApi.UpdateAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('PATCH')
      .setPath('/accounts/{id}')
      .setRequestSchema(updateAccountRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({
        reference_id: request.reference_id,
        first_name: request.first_name,
        last_name: request.last_name,
        date_of_birth: request.date_of_birth,
        email: request.email,
        phone: request.phone,
        address: request.address,
        face_scan_id: request.face_scan_id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }

  /**
 * Erases an account's personal data, and its verification sessions, risk checks and alerts. It can't be undone.
Returns the account's `id` with `deleted` set to `true`, even if it was already erased.
 * @param {VenneApi.EraseAccountsRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.DeletedResponse>} - The erased account's ID
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
 * @throws {@link VenneApi.ConflictError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.accounts.erase({
 *         id: "id"
 *     })
 */
  erase(
    request: VenneApi.EraseAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.DeletedResponse> {
    return HttpResponsePromise.fromPromise(this.__erase(request, requestOptions));
  }
  private async __erase(
    request: VenneApi.EraseAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.DeletedResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.eraseConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('DELETE')
      .setPath('/accounts/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: deletedResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.DeletedResponse>(_request);
  }

  /**
 * Closes an account, so it's left out of [List accounts](/api/v2/list-accounts).
You can still retrieve a closed account and its risk checks. It can't be updated or used in a risk check until you [reopen it](/api/v2/reopen-account). Closing it again returns it unchanged.

Returns the closed account.

### Monitoring

A closed account isn't monitored, so its `monitoring.enabled` is `false`. Its alerts are kept.
 * @param {VenneApi.CloseAccountsRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The closed account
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
 *     await client.accounts.close({
 *         id: "id"
 *     })
 */
  close(
    request: VenneApi.CloseAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__close(request, requestOptions));
  }
  private async __close(
    request: VenneApi.CloseAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.closeConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/accounts/{id}/close')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }

  /**
 * Reopens a closed account, so it's listed again and can be updated and used in risk checks.
Reopening an account that isn't closed returns it unchanged.

Returns the reopened account.

### Monitoring

Monitoring resumes, with its original `monitoring.enabled_at`, if the account was monitored before it was closed and your plan includes Alerts.
 * @param {VenneApi.ReopenAccountsRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The reopened account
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
 *     await client.accounts.reopen({
 *         id: "id"
 *     })
 */
  reopen(
    request: VenneApi.ReopenAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__reopen(request, requestOptions));
  }
  private async __reopen(
    request: VenneApi.ReopenAccountsRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.reopenConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/accounts/{id}/reopen')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 405, 409, 422, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }

  /**
 * Blocks the account for your team. Venne reviews every block.
While it's blocked, the account's open verification sessions become `BLOCKED`, and new ones can't be created. Risk checks that use any of its email addresses or faces are flagged, including ones it gets later. Sessions and checks that already have a result don't change. See [Blocked sessions](/verification-sessions#blocked-sessions).

Returns the account, with `blocked_at` and `block_details` set. Blocking an account that's already blocked returns it unchanged.

### Lifting a block

Only Venne can lift a block. To ask, [contact us](mailto:hello@venne.tech). Closing or erasing the account doesn't lift it.

### Sandbox

In sandbox, a block applies to your sandbox only, and Venne doesn't review it. To clear sandbox blocks, reset your sandbox from the dashboard.
 * @param {VenneApi.BlockAccountRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The blocked account
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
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
 *     await client.accounts.block({
 *         id: "id",
 *         reason: "ID_FRAUD"
 *     })
 */
  block(
    request: VenneApi.BlockAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__block(request, requestOptions));
  }
  private async __block(
    request: VenneApi.BlockAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.blockConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/accounts/{id}/block')
      .setRequestSchema(blockAccountRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ reason: request.reason, description: request.description })
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }

  /**
 * Turns monitoring on or off for an account.
Returns the updated account. Sending the same value again returns it unchanged. Monitoring can't be changed on a closed account. [Reopen it](/api/v2/reopen-account) first. Turning it on needs the account's name and date of birth. To add them, use [Update an account](/api/v2/update-account).

### Monitoring

While an account is monitored, Venne screens the person regularly and raises an alert for each new match. See [List alerts](/api/v2/list-alerts). Turning it off keeps the alerts already raised.

### Sandbox

Alerts aren't raised on their own in sandbox. [Trigger one from the dashboard](/sandbox#alerts).
 * @param {VenneApi.MonitorAccountRequest} request
 * @param {AccountsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.AccountResponse>} - The updated account
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.NotFoundError}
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
 *     await client.accounts.monitor({
 *         id: "id",
 *         enabled: true
 *     })
 */
  monitor(
    request: VenneApi.MonitorAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.AccountResponse> {
    return HttpResponsePromise.fromPromise(this.__monitor(request, requestOptions));
  }
  private async __monitor(
    request: VenneApi.MonitorAccountRequest,
    requestOptions?: AccountsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.AccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.monitorConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/accounts/{id}/monitor')
      .setRequestSchema(monitorAccountRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: accountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ enabled: request.enabled })
      .build();
    return this.client.callWithRawResponse<VenneApi.AccountResponse>(_request);
  }
}
