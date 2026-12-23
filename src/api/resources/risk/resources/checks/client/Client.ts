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
  ListRiskChecksResponse,
  listRiskChecksResponseResponse,
} from '../../../../../types/ListRiskChecksResponse';
import { HttpErrorBody } from '../../../../../types/HttpErrorBody';
import {
  RiskCheckResponse,
  riskCheckResponse,
  riskCheckResponseResponse,
} from '../../../../../types/RiskCheckResponse';
import { GetChecksRequest, ListChecksRequest, ShareRiskCheckRequest } from './requests';
import { CheckRiskRequest, checkRiskRequestRequest } from '../types/CheckRiskRequest';
import { GetChecksResponse, getChecksResponseResponse } from '../types/GetChecksResponse';
import { shareRiskCheckRequestRequest } from '../types/ShareRiskCheckRequest';
import {
  ShareRiskCheckResponse,
  shareRiskCheckResponseResponse,
} from '../../../../../types/ShareRiskCheckResponse';

export declare namespace ChecksClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Checks operations.
 * Provides methods to interact with Checks-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ChecksClient extends BaseService {
  protected listConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for share.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setShareConfig(config: Partial<BaseClientOptions>): this {
    this.shareConfig = config;
    return this;
  }

  /**
 * Lists the risk checks you made with [Create a risk check](/api/v2/create-risk-check), newest first, leaving out erased ones.
Filters can be combined.

Returns a dictionary with a `data` property that contains up to `limit` risk checks. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).
 * @param {VenneApi.risk.ListChecksRequest} request
 * @param {ChecksClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {Page<VenneApi.RiskCheckResponse, VenneApi.ListRiskChecksResponse>} - A page of risk checks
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
 *     await client.risk.checks.list()
 */
  public async list(
    request: VenneApi.risk.ListChecksRequest = {},
    requestOptions?: ChecksClient.RequestOptions,
  ): Promise<Page<VenneApi.RiskCheckResponse, VenneApi.ListRiskChecksResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder<RiskCheckResponse[]>()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/risk/checks')
      .setRequestSchema(core.cast.identity<unknown>())
      .setCursorPagination({
        pageSchema: core.cast.list(riskCheckResponse),
        pagePath: ['data'],
        cursorPath: ['next_cursor'],
        cursorSchema: core.cast.identity<string>().nullable().optional(),
      })
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: listRiskChecksResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 409, 422, 429, 503])
      .addQueryParam({
        key: 'account_id',
        value: request.account_id,
      })
      .addQueryParam({
        key: 'batch_id',
        value: request.batch_id,
      })
      .addQueryParam({
        key: 'reference_id',
        value: request.reference_id,
      })
      .addQueryParam({
        key: 'recommendation',
        value: request.recommendation,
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
      VenneApi.ListRiskChecksResponse,
      VenneApi.RiskCheckResponse
    >(_request);
  }

  /**
 * Checks a person for signs of identity fraud.
Venne searches its fraud intelligence network for signs that the identity is stolen, synthetic or shared with other people. It also checks how long the person's email address and phone number have been in use.

Add `enrichments` to check more. The more you add, the more complete the details you send need to be.

| `enrichments` | Checks | Needs |
|---|---|---|
| `OFFICIAL_RECORDS` | Official and semi-official records from around the world, for evidence of the person's identity and address. You can use it for FCA-compliant eKYC. | An `address` |
| `AML` | Over [280 global databases](https://venne.tech/coverage/) of people and entities connected to financial or economic crime, including sanctions, watchlists and politically exposed people. | |
| `ADVERSE_MEDIA` | News coverage of wrongdoing linked to fraud or financial crime. | |

Returns the risk check. It always has a `risk_score` between 0 and 100 and a `recommendation` based on it, along with the trust and fraud signals behind them. A closed account can't be checked. [Reopen it](/api/v2/reopen-account) first.

### A new person

For someone new, send their details. The risk check creates an account and returns its ID as `account_id`. Save it and send it from then on. A risk check without `account_id` always creates a new account. The account is monitored unless you send `monitoring: { enabled: false }`.

### A person you've checked before

For someone you've checked before, send their `account_id`. The risk check uses the account's saved details, which must include a name and date of birth. To add them, use [Update an account](/api/v2/update-account). `phone`, `address` or `face_scan_id` sent with it are used for this risk check only. To change the account, use [Update an account](/api/v2/update-account).

### Face scan

Venne compares the face with every face on the Venne network, to catch one person applying under several identities. [Upload an artefact](/api/v2/upload-artefact) as a `FACE_SCAN`, then send its ID as `face_scan_id`.

### Sandbox

The first name picks what the checks find. The `risk_score` and `recommendation` follow from it as they would live. For a risk check by `account_id`, the account's first name is used.

| `first_name` | What the checks find |
|---|---|
| Ends in `+review`, such as `Emily+review` | Possible matches |
| Ends in `+reject` | Strong matches |
| Any other | Nothing |
 * @param {VenneApi.risk.CheckRiskRequest} request
 * @param {ChecksClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.RiskCheckResponse>} - The risk check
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
 *     await client.risk.checks.create({})
 */
  create(
    request: VenneApi.risk.CheckRiskRequest = {},
    requestOptions?: ChecksClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.RiskCheckResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: VenneApi.risk.CheckRiskRequest = {},
    requestOptions?: ChecksClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.RiskCheckResponse>> {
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
      .setPath('/risk/checks')
      .setRequestSchema(checkRiskRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: riskCheckResponseResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([401, 403, 405, 409, 413, 422, 429, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<VenneApi.RiskCheckResponse>(_request);
  }

  /**
 * Retrieves a risk check.
Returns the risk check. An erased risk check returns its `id` with `deleted` set to `true`.
 * @param {VenneApi.risk.GetChecksRequest} request
 * @param {ChecksClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.risk.GetChecksResponse>} - The risk check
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
 *     await client.risk.checks.get({
 *         id: "id"
 *     })
 */
  get(
    request: VenneApi.risk.GetChecksRequest,
    requestOptions?: ChecksClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.risk.GetChecksResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.risk.GetChecksRequest,
    requestOptions?: ChecksClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.risk.GetChecksResponse>> {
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
      .setPath('/risk/checks/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getChecksResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.risk.GetChecksResponse>(_request);
  }

  /**
 * Creates a link to a risk check's results page, which anyone with the link can open without signing in.
The link works until `expires_at`, or until the risk check is erased.

Returns the share link.
 * @param {VenneApi.risk.ShareRiskCheckRequest} request
 * @param {ChecksClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.ShareRiskCheckResponse>} - The share link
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
 *     await client.risk.checks.share({
 *         id: "id"
 *     })
 */
  share(
    request: VenneApi.risk.ShareRiskCheckRequest,
    requestOptions?: ChecksClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.ShareRiskCheckResponse> {
    return HttpResponsePromise.fromPromise(this.__share(request, requestOptions));
  }
  private async __share(
    request: VenneApi.risk.ShareRiskCheckRequest,
    requestOptions?: ChecksClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.ShareRiskCheckResponse>> {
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
      .setPath('/risk/checks/{id}/share')
      .setRequestSchema(shareRiskCheckRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: shareRiskCheckResponseResponse,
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
    return this.client.callWithRawResponse<VenneApi.ShareRiskCheckResponse>(_request);
  }
}
