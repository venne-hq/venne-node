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
import {
  UploadArtefactsRequest,
  uploadArtefactsRequestRequest,
} from '../types/UploadArtefactsRequest';
import { ArtefactResponse, artefactResponseResponse } from '../../../types/ArtefactResponse';
import { HttpErrorBody } from '../../../types/HttpErrorBody';
import { GetArtefactsRequest } from './requests';

export declare namespace ArtefactsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Artefacts operations.
 * Provides methods to interact with Artefacts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ArtefactsClient extends BaseService {
  protected uploadConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for upload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUploadConfig(config: Partial<BaseClientOptions>): this {
    this.uploadConfig = config;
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
 * Uploads a file, so you can send its ID in other requests.
Send the `file` and its `purpose` as `multipart/form-data`. The file is checked as it's uploaded. A file that can't be used fails here, not in a later request.

Returns the artefact.

### Expiry

An artefact is deleted 24 hours after it's created, unless an account keeps it.
 * @param {VenneApi.UploadArtefactsRequest} request
 * @param {ArtefactsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.ArtefactResponse>} - The artefact
 *
 * @throws {@link VenneApi.UnauthorizedError}
 * @throws {@link VenneApi.ForbiddenError}
 * @throws {@link VenneApi.MethodNotAllowedError}
 * @throws {@link VenneApi.UnprocessableEntityError}
 * @throws {@link VenneApi.TooManyRequestsError}
 * @throws {@link VenneApi.ServiceUnavailableError}
 * @throws {@link errors.VenneApiError}
 * @throws {@link errors.VenneApiTimeoutError}
 *
 * @example
 *     await client.artefacts.upload({
 *         purpose: "purpose",
 *         file: fs.createReadStream("/path/to/your/file")
 *     })
 */
  upload(
    request: VenneApi.UploadArtefactsRequest,
    requestOptions?: ArtefactsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.ArtefactResponse> {
    return HttpResponsePromise.fromPromise(this.__upload(request, requestOptions));
  }
  private async __upload(
    request: VenneApi.UploadArtefactsRequest,
    requestOptions?: ArtefactsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.ArtefactResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.uploadConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ??
        ((await Supplier.get(resolvedConfig.environment)) ?? VenneApiEnvironment.Production).v2,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/artefacts')
      .setRequestSchema(uploadArtefactsRequestRequest)
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.MultipartFormData)
      .addResponse({
        schema: artefactResponseResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([401, 403, 405, 422, 429, 503])
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<VenneApi.ArtefactResponse>(_request);
  }

  /**
 * Retrieves an artefact.
A file a verification returned has a `download_url`, which works for 30 minutes. Retrieve the artefact again for a new one. A file you uploaded can't be downloaded.

Returns the artefact.

### Expiry

An artefact is deleted 24 hours after it's created, unless an account keeps it. `expires_at` says when, and is `null` while an account keeps it.
 * @param {VenneApi.GetArtefactsRequest} request
 * @param {ArtefactsClient.RequestOptions} [requestOptions] - Request-specific configuration.
 * @returns {HttpResponsePromise<VenneApi.ArtefactResponse>} - The artefact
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
 *     await client.artefacts.get({
 *         id: "id"
 *     })
 */
  get(
    request: VenneApi.GetArtefactsRequest,
    requestOptions?: ArtefactsClient.RequestOptions,
  ): HttpResponsePromise<VenneApi.ArtefactResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: VenneApi.GetArtefactsRequest,
    requestOptions?: ArtefactsClient.RequestOptions,
  ): Promise<WithRawResponse<VenneApi.ArtefactResponse>> {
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
      .setPath('/artefacts/{id}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setScopes([])
      .setTokenManager(this.tokenManager)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: artefactResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 404, 429, 503])
      .addPathParam({
        key: 'id',
        value: request.id,
      })
      .build();
    return this.client.callWithRawResponse<VenneApi.ArtefactResponse>(_request);
  }
}
