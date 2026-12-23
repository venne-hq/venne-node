import { VenneApiEnvironment, VenneApiEnvironmentUrls } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { OAuthTokenManager } from './http/oauth/token-manager';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { RUNTIME } from './http/utils/runtime';
import { VerifyClient } from './api/resources/verify/client/Client';
import { RiskClient } from './api/resources/risk/client/Client';
import { PostcodesClient } from './api/resources/postcodes/client/Client';
import { ArtefactsClient } from './api/resources/artefacts/client/Client';
import { AlertsClient } from './api/resources/alerts/client/Client';
import { AccountsClient } from './api/resources/accounts/client/Client';
import { OAuthClient } from './api/resources/oAuth/client/Client';

export declare namespace VenneApiClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class VenneApiClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _verify: VerifyClient | undefined;

  protected _risk: RiskClient | undefined;

  protected _postcodes: PostcodesClient | undefined;

  protected _artefacts: ArtefactsClient | undefined;

  protected _alerts: AlertsClient | undefined;

  protected _accounts: AccountsClient | undefined;

  protected _oAuth: OAuthClient | undefined;

  protected tokenManager: OAuthTokenManager = new OAuthTokenManager();

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);
  }

  public get verify(): VerifyClient {
    return (this._verify ??= new VerifyClient(this._options, this.tokenManager));
  }

  public get risk(): RiskClient {
    return (this._risk ??= new RiskClient(this._options, this.tokenManager));
  }

  public get postcodes(): PostcodesClient {
    return (this._postcodes ??= new PostcodesClient(this._options, this.tokenManager));
  }

  public get artefacts(): ArtefactsClient {
    return (this._artefacts ??= new ArtefactsClient(this._options, this.tokenManager));
  }

  public get alerts(): AlertsClient {
    return (this._alerts ??= new AlertsClient(this._options, this.tokenManager));
  }

  public get accounts(): AccountsClient {
    return (this._accounts ??= new AccountsClient(this._options, this.tokenManager));
  }

  public get oAuth(): OAuthClient {
    return (this._oAuth ??= new OAuthClient(this._options, this.tokenManager));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@venne-app/node',
      'X-Fern-SDK-Version': '0.1.1',
      'User-Agent': '@venne-app/node/0.1.1',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl:
          this._options.baseUrl ??
          ((await Supplier.get(this._options.environment)) ?? VenneApiEnvironment.Production).v2,
        headers: { ...identityHeaders, ...this._options.headers },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}
