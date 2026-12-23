# Venne TypeScript Library

[![fern shield](https://img.shields.io/badge/%F0%9F%8C%BF-Built%20with%20Fern-brightgreen)](https://buildwithfern.com?utm_source=github&utm_medium=github&utm_campaign=readme&utm_source=Venne%2FTypeScript)

The Venne TypeScript library provides convenient access to the Venne APIs from TypeScript.

## Table of Contents

- [Installation](#installation)
- [Reference](#reference)
- [Usage](#usage)
- [Environments](#environments)
- [Request and Response Types](#request-and-response-types)
- [Exception Handling](#exception-handling)
- [Pagination](#pagination)
- [Advanced](#advanced)
  - [Subpackage Exports](#subpackage-exports)
  - [Additional Headers](#additional-headers)
  - [Additional Query String Parameters](#additional-query-string-parameters)
  - [Retries](#retries)
  - [Timeouts](#timeouts)
  - [Aborting Requests](#aborting-requests)
  - [Access Raw Response Data](#access-raw-response-data)
  - [Logging](#logging)
  - [Custom Fetch](#custom-fetch)
  - [Custom Fetcher](#custom-fetcher)
  - [Runtime Compatibility](#runtime-compatibility)
- [Contributing](#contributing)

## Installation

```sh
npm i -s @venne-app/node
```

## Reference

A full reference for this library is available [here](./reference.md).

## Usage

Instantiate and use the client with the following:

```typescript
import { VenneApiClient } from '@venne-app/node';

const client = new VenneApiClient({ clientId: 'CLIENT_ID', clientSecret: 'CLIENT_SECRET' });
await client.verify.sessions.create({
  flow_id: 'clx8f2k3a0000l708m3n4o5p6',
  account_id: 'acc_clx8f2k3b0001l708q7r8s9t0',
  reference_id: 'user_12345',
  first_name: 'Emily',
  last_name: 'Roberts',
  date_of_birth: '1990-04-12',
  email: 'emily@example.com',
  phone: '+447700900123',
  address: {
    residence_number: 'Flat 2, 10',
    building_name: 'Rose Court',
    street: 'Downing Street',
    city: 'London',
    postcode: 'SW1A 2AA',
    region: 'Greater London',
    country_code: 'GB',
  },
  face_scan_id: 'art_cmx8f2k3d0003l708m3n4o5p6',
  redirect_urls: {
    verified: 'https://example.com/verified',
    pending: 'https://example.com/pending',
    failed: 'https://example.com/failed',
  },
  team_name: 'Example Ltd',
  logo_id: 'art_cmx8f2k3e0004l708u1v2w3x4',
  expires_at: '2026-12-17T09:00:00.000Z',
});
```

## Environments

This SDK allows you to configure different environments for API requests.

```typescript
import { VenneApiClient, VenneApiEnvironment } from '@venne-app/node';

const client = new VenneApiClient({
  environment: VenneApiEnvironment.Production,
});
```

## Request and Response Types

The SDK exports all request and response types as TypeScript interfaces. Simply import them with the
following namespace:

```typescript
import { VenneApi } from "@venne-app/node";

const request: VenneApi.ListSessionsRequest = {
    ...
};
```

## Exception Handling

When the API returns a non-success status code (4xx or 5xx response), a subclass of the following error
will be thrown.

```typescript
import { VenneApiError } from "@venne-app/node";

try {
    await client.verify.sessions.create(...);
} catch (err) {
    if (err instanceof VenneApiError) {
        console.log(err.statusCode);
        console.log(err.message);
        console.log(err.body);
        console.log(err.rawResponse);
    }
}
```

## Pagination

List endpoints are paginated. The SDK provides an iterator so that you can simply loop over the items:

```typescript
import { VenneApiClient } from '@venne-app/node';

const client = new VenneApiClient({
  clientId: 'CLIENT_ID',
  clientSecret: 'CLIENT_SECRET',
});
const pageableResponse = await client.verify.sessions.list({
  account_id: 'account_id',
  flow_id: 'flow_id',
  reference_id: 'reference_id',
  status: 'IN_PROGRESS',
  created_at_gte_: 'created_at[gte]',
  created_at_lt_: 'created_at[lt]',
  limit: 8.08,
  cursor: 'cursor',
});
for await (const item of pageableResponse) {
  console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.verify.sessions.list({
  account_id: 'account_id',
  flow_id: 'flow_id',
  reference_id: 'reference_id',
  status: 'IN_PROGRESS',
  created_at_gte_: 'created_at[gte]',
  created_at_lt_: 'created_at[lt]',
  limit: 8.08,
  cursor: 'cursor',
});
while (page.hasNextPage()) {
  page = page.getNextPage();
}

// You can also access the underlying response
const response = page.response;
```

## Advanced

### Subpackage Exports

This SDK supports direct imports of subpackage clients, which allows JavaScript bundlers to tree-shake and include only the imported subpackage code. This results in much smaller bundle sizes.

```typescript
import { VerifyClient } from '@venne-app/node/verify';

const client = new VerifyClient({...});
```

### Additional Headers

If you would like to send additional headers as part of the request, use the `headers` request option.

```typescript
import { VenneApiClient } from "@venne-app/node";

const client = new VenneApiClient({
    ...
    headers: {
        'X-Custom-Header': 'custom value'
    }
});

const response = await client.verify.sessions.create(..., {
    headers: {
        'X-Custom-Header': 'custom value'
    }
});
```

### Additional Query String Parameters

If you would like to send additional query string parameters as part of the request, use the `queryParams` request option.

```typescript
const response = await client.verify.sessions.create(..., {
    queryParams: {
        'customQueryParamKey': 'custom query param value'
    }
});
```

### Retries

The SDK is instrumented with automatic retries with exponential backoff. A request will be retried as long
as the request is deemed retryable and the number of retry attempts has not grown larger than the configured
retry limit (default: 2).

Which status codes are retried depends on the `retryStatusCodes` generator configuration:

**`legacy`** (current default): retries on

- [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) (Timeout)
- [429](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429) (Too Many Requests)
- [5XX](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status#server_error_responses) (All server errors, including 500)

**`recommended`**: retries on

- [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) (Timeout)
- [429](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429) (Too Many Requests)
- [502](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/502) (Bad Gateway)
- [503](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503) (Service Unavailable)
- [504](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/504) (Gateway Timeout)

Use the `maxRetries` request option to configure this behavior.

```typescript
const response = await client.verify.sessions.create(..., {
    maxRetries: 0 // override maxRetries at the request level
});
```

### Timeouts

The SDK defaults to a 60 second timeout. Use the `timeoutInSeconds` option to configure this behavior.

```typescript
const response = await client.verify.sessions.create(..., {
    timeoutInSeconds: 30 // override timeout to 30s
});
```

### Aborting Requests

The SDK allows users to abort requests at any point by passing in an abort signal.

```typescript
const controller = new AbortController();
const response = await client.verify.sessions.create(..., {
    abortSignal: controller.signal
});
controller.abort(); // aborts the request
```

### Access Raw Response Data

The SDK provides access to raw response data, including headers, through the `.withRawResponse()` method.
The `.withRawResponse()` method returns a promise that results to an object with a `data` and a `rawResponse` property.

```typescript
const { data, rawResponse } = await client.verify.sessions.create(...).withRawResponse();

console.log(data);
console.log(rawResponse.headers.get('X-My-Header'));
```

### Logging

The SDK supports logging. You can configure the logger by passing in a `logging` object to the client options.

```typescript
import { VenneApiClient, logging } from "@venne-app/node";

const client = new VenneApiClient({
    ...
    logging: {
        level: logging.LogLevel.Debug, // defaults to logging.LogLevel.Info
        logger: new logging.ConsoleLogger(), // defaults to ConsoleLogger
        silent: false, // defaults to true, set to false to enable logging
    }
});
```

The `logging` object can have the following properties:

- `level`: The log level to use. Defaults to `logging.LogLevel.Info`.
- `logger`: The logger to use. Defaults to a `logging.ConsoleLogger`.
- `silent`: Whether to silence the logger. Defaults to `true`.

The `level` property can be one of the following values:

- `logging.LogLevel.Debug`
- `logging.LogLevel.Info`
- `logging.LogLevel.Warn`
- `logging.LogLevel.Error`

To provide a custom logger, you can pass in an object that implements the `logging.ILogger` interface.

<details>
<summary>Custom logger examples</summary>

Here's an example using the popular `winston` logging library.

```ts
import winston from 'winston';

const winstonLogger = winston.createLogger({...});

const logger: logging.ILogger = {
    debug: (msg, ...args) => winstonLogger.debug(msg, ...args),
    info: (msg, ...args) => winstonLogger.info(msg, ...args),
    warn: (msg, ...args) => winstonLogger.warn(msg, ...args),
    error: (msg, ...args) => winstonLogger.error(msg, ...args),
};
```

Here's an example using the popular `pino` logging library.

```ts
import pino from 'pino';

const pinoLogger = pino({...});

const logger: logging.ILogger = {
  debug: (msg, ...args) => pinoLogger.debug(args, msg),
  info: (msg, ...args) => pinoLogger.info(args, msg),
  warn: (msg, ...args) => pinoLogger.warn(args, msg),
  error: (msg, ...args) => pinoLogger.error(args, msg),
};
```

</details>

### Custom Fetch

The SDK provides a low-level `fetch` method for making custom HTTP requests while still
benefiting from SDK-level configuration like authentication, retries, timeouts, and logging.
This is useful for calling API endpoints not yet supported in the SDK.

```typescript
const response = await client.fetch(
  '/v1/custom/endpoint',
  {
    method: 'GET',
  },
  {
    timeoutInSeconds: 30,
    maxRetries: 3,
    headers: {
      'X-Custom-Header': 'custom-value',
    },
  },
);

const data = await response.json();
```

### Custom Fetcher

The SDK provides a way for you to customize the underlying HTTP client / Fetch function. If you're running in an
unsupported environment, this provides a way for you to break glass and ensure the SDK works.

```typescript
import { VenneApiClient } from "@venne-app/node";

const client = new VenneApiClient({
    ...
    fetcher: // provide your implementation here
});
```

### Runtime Compatibility

The SDK works in the following runtimes:

- Node.js 18+
- Vercel
- Cloudflare Workers
- Deno v1.25+
- Bun 1.0+
- React Native

## Contributing

While we value open-source contributions to this SDK, this library is generated programmatically.
Additions made directly to this library would have to be moved over to our generation code,
otherwise they would be overwritten upon the next generated release. Feel free to open a PR as
a proof of concept, but know that we will not be able to merge it as-is. We suggest opening
an issue first to discuss with us!

On the other hand, contributions to the README are always very welcome!
