# Reference

## Sessions

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;VenneApi.RetrieveSessionResponse, VenneApi.ListSessionsResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists your verification sessions, newest first, leaving out erased ones. Filters can be combined. Returns a dictionary with a `data` property that contains up to `limit` verification sessions. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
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
  page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.ListSessionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">create</a>({ ...params }) -> VenneApi.CreateSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a verification session, a hosted page where a person completes one of your flows. \| Send \| For \| \|---\|---\| \| `account_id` \| Someone you've checked before. The session uses the account's details. To change them, use [Update an account](/api/v2/update-account). \| \| `email` \| Someone new. Add `first_name`, `last_name` and `date_of_birth` if you have them, and the person's evidence is checked against them. \| Returns the verification session. Send the person to its `url`. A closed account can't start a session. [Reopen it](/api/v2/reopen-account) first. A person can have one session at a time per flow. A session stops counting once it has a result or expires. To start again sooner, [cancel it](/api/v2/cancel-verification-session) first. ### Accounts Every session belongs to an account. A session you create with `account_id` belongs to that account. For someone new, Venne creates an account from the details you send, which you use to check their risk, monitor them and verify them again. When they finish, any detail the account is missing is filled in from their verified evidence, including their face. Details already on the account don't change. Use the session's `account_id` for the person's later sessions. A session without it creates another account. ### Branding A session shows the flow's team name and logo. To change them for this session, send `team_name` or `logo_id`. Both need custom branding on your plan. ### Sandbox A sandbox secret key needs a sandbox flow. Create one in your sandbox dashboard and send its ID. A tag on `email` decides how the session ends. See [Sandbox mode](/sandbox#verification-sessions).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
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

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.CreateSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">get</a>({ ...params }) -> VenneApi.GetSessionsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves the details of a verification session you created. Returns the verification session. An erased session returns its `id` with `deleted` set to `true`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.verify.sessions.get({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.GetSessionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">cancel</a>({ ...params }) -> VenneApi.RetrieveSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels a verification session, so the person can no longer complete it. Returns the cancelled verification session. Only a session that's `IN_PROGRESS` or `EXPIRED` can be cancelled.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.verify.sessions.cancel({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.CancelSessionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">review</a>({ ...params }) -> VenneApi.RetrieveSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records your team's decision on a verification session in `REVIEW`. Returns the verification session, with your decision in `review_outcome`. Only a session in `REVIEW` can be reviewed, and a decision can't be changed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.verify.sessions.review({
  id: 'id',
  outcome: 'APPROVED',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.ReviewSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">restart</a>({ ...params }) -> VenneApi.RetrieveSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Restarts a verification session from the beginning, so the person can go through the flow again. Returns the restarted verification session. Venne emails the person a link to start again. A session that's verified, cancelled, blocked or reviewed can't be restarted.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.verify.sessions.restart({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.RestartSessionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.verify.sessions.<a href="/src/api/resources/verify/resources/sessions/client/Client.ts">share</a>({ ...params }) -> VenneApi.ShareSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a link to a verification session's results page. Anyone with the link can open it without signing in, until `expires_at` or until the session is erased. Returns the share link.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.verify.sessions.share({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.verify.ShareSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Checks

<details><summary><code>client.risk.checks.<a href="/src/api/resources/risk/resources/checks/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;VenneApi.RiskCheckResponse, VenneApi.ListRiskChecksResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the risk checks you made with [Create a risk check](/api/v2/create-risk-check), newest first, leaving out erased ones. Filters can be combined. Returns a dictionary with a `data` property that contains up to `limit` risk checks. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.risk.checks.list({
  account_id: 'account_id',
  batch_id: 'batch_id',
  reference_id: 'reference_id',
  recommendation: 'CLEAR',
  created_at_gte_: 'created_at[gte]',
  created_at_lt_: 'created_at[lt]',
  limit: 8.75,
  cursor: 'cursor',
});
for await (const item of pageableResponse) {
  console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.risk.checks.list({
  account_id: 'account_id',
  batch_id: 'batch_id',
  reference_id: 'reference_id',
  recommendation: 'CLEAR',
  created_at_gte_: 'created_at[gte]',
  created_at_lt_: 'created_at[lt]',
  limit: 8.75,
  cursor: 'cursor',
});
while (page.hasNextPage()) {
  page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.risk.ListChecksRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChecksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.risk.checks.<a href="/src/api/resources/risk/resources/checks/client/Client.ts">create</a>({ ...params }) -> VenneApi.RiskCheckResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Checks a person for signs of identity fraud. Venne searches its fraud intelligence network for signs that the identity is stolen, synthetic or shared with other people. It also checks how long the person's email address and phone number have been in use. Add `enrichments` to check more. The more you add, the more complete the details you send need to be. \| `enrichments` \| Checks \| Needs \| \|---\|---\|---\| \| `OFFICIAL_RECORDS` \| Official and semi-official records from around the world, for evidence of the person's identity and address. You can use it for FCA-compliant eKYC. \| An `address` \| \| `AML` \| Over [280 global databases](https://venne.tech/coverage/) of people and entities connected to financial or economic crime, including sanctions, watchlists and politically exposed people. \| \| \| `ADVERSE_MEDIA` \| News coverage of wrongdoing linked to fraud or financial crime. \| \| Returns the risk check. It always has a `risk_score` between 0 and 100 and a `recommendation` based on it, along with the trust and fraud signals behind them. A closed account can't be checked. [Reopen it](/api/v2/reopen-account) first. ### A new person For someone new, send their details. The risk check creates an account and returns its ID as `account_id`. Save it and send it from then on. A risk check without `account_id` always creates a new account. The account is monitored unless you send `monitoring: { enabled: false }`. ### A person you've checked before For someone you've checked before, send their `account_id`. The risk check uses the account's saved details, which must include a name and date of birth. To add them, use [Update an account](/api/v2/update-account). `phone`, `address` or `face_scan_id` sent with it are used for this risk check only. To change the account, use [Update an account](/api/v2/update-account). ### Face scan Venne compares the face with every face on the Venne network, to catch one person applying under several identities. [Upload an artefact](/api/v2/upload-artefact) as a `FACE_SCAN`, then send its ID as `face_scan_id`. ### Sandbox The first name picks what the checks find. The `risk_score` and `recommendation` follow from it as they would live. For a risk check by `account_id`, the account's first name is used. \| `first_name` \| What the checks find \| \|---\|---\| \| Ends in `+review`, such as `Emily+review` \| Possible matches \| \| Ends in `+reject` \| Strong matches \| \| Any other \| Nothing \|

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.risk.checks.create({
  account_id: 'acc_cmx8f2k3a0000l708a1b2c3d4',
  reference_id: 'order-1234',
  first_name: 'Emily',
  last_name: 'Roberts',
  date_of_birth: '1990-04-12',
  email: 'emily.roberts@example.com',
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
  monitoring: {
    enabled: true,
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.CheckRiskRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChecksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.risk.checks.<a href="/src/api/resources/risk/resources/checks/client/Client.ts">get</a>({ ...params }) -> VenneApi.GetChecksResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a risk check. Returns the risk check. An erased risk check returns its `id` with `deleted` set to `true`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.risk.checks.get({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.risk.GetChecksRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChecksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.risk.checks.<a href="/src/api/resources/risk/resources/checks/client/Client.ts">share</a>({ ...params }) -> VenneApi.ShareRiskCheckResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a link to a risk check's results page, which anyone with the link can open without signing in. The link works until `expires_at`, or until the risk check is erased. Returns the share link.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.risk.checks.share({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.risk.ShareRiskCheckRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChecksClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Postcodes

<details><summary><code>client.postcodes.<a href="/src/api/resources/postcodes/client/Client.ts">get</a>({ ...params }) -> VenneApi.PostcodeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a UK postcode and every address at it. Send any of them straight to `address` in [Create an account](/api/v2/create-account) or [Create a risk check](/api/v2/create-risk-check). Returns the postcode. ### Sandbox Only `SW1A 2AA`, `NW1 6XE` and `AB11 6BH` have addresses. No other postcode is found.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.postcodes.get({
  postcode: 'postcode',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.GetPostcodesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PostcodesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Artefacts

<details><summary><code>client.artefacts.<a href="/src/api/resources/artefacts/client/Client.ts">upload</a>({ ...params }) -> VenneApi.ArtefactResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Uploads a file, so you can send its ID in other requests. Send the `file` and its `purpose` as `multipart/form-data`. The file is checked as it's uploaded. A file that can't be used fails here, not in a later request. Returns the artefact. ### Expiry An artefact is deleted 24 hours after it's created, unless an account keeps it.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.artefacts.upload({
  purpose: 'purpose',
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.UploadArtefactsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ArtefactsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.artefacts.<a href="/src/api/resources/artefacts/client/Client.ts">get</a>({ ...params }) -> VenneApi.ArtefactResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves an artefact. A file a verification returned has a `download_url`, which works for 30 minutes. Retrieve the artefact again for a new one. A file you uploaded can't be downloaded. Returns the artefact. ### Expiry An artefact is deleted 24 hours after it's created, unless an account keeps it. `expires_at` says when, and is `null` while an account keeps it.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.artefacts.get({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.GetArtefactsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ArtefactsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Alerts

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;VenneApi.AlertResponse, VenneApi.ListAlertsResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists your alerts, newest first. Only monitored accounts get `AML` alerts. Every account can get `FRAUD` alerts. Each alert keeps the match as it was when the alert was raised. Only `status` and `reviewed_at` change, when you review it. Leaves out reviewed alerts unless you set `status`. To check whether an account has an alert to review, send `account_id` and `limit=1`. Returns a dictionary with a `data` property that contains up to `limit` alerts. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination). ### Sandbox Alerts aren't raised on their own in sandbox. [Trigger one from the dashboard](/sandbox#alerts).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.alerts.list({
  account_id: 'account_id',
  source: 'AML',
  status: 'NEW',
  limit: 9.79,
  cursor: 'cursor',
});
for await (const item of pageableResponse) {
  console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.alerts.list({
  account_id: 'account_id',
  source: 'AML',
  status: 'NEW',
  limit: 9.79,
  cursor: 'cursor',
});
while (page.hasNextPage()) {
  page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.ListAlertsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AlertsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">get</a>({ ...params }) -> VenneApi.AlertResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves an alert. Returns the alert. An alert is deleted when its account is erased. A `FRAUD` alert is also deleted when the person it matched is unblocked.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.get({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.GetAlertsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AlertsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">review</a>({ ...params }) -> VenneApi.AlertResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Marks an alert as reviewed. A review can't be undone, and doesn't change monitoring on the account. Reviewing it again returns it unchanged. Returns the reviewed alert.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.review({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.ReviewAlertsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AlertsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Accounts

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;VenneApi.AccountResponse, VenneApi.ListAccountsResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists your accounts, newest first. Leaves out closed accounts unless you set `status`. Erased accounts are never listed. Returns a dictionary with a `data` property that contains up to `limit` accounts. To get the next page, send `next_cursor` as `cursor`. See [Pagination](/pagination).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.accounts.list({
  status: 'OPEN',
  reference_id: 'reference_id',
  limit: 3.41,
  cursor: 'cursor',
});
for await (const item of pageableResponse) {
  console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.accounts.list({
  status: 'OPEN',
  reference_id: 'reference_id',
  limit: 3.41,
  cursor: 'cursor',
});
while (page.hasNextPage()) {
  page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.ListAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">create</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates an account for a person you check. An account needs an email, or a first name, last name and date of birth. A risk check sent with its `id` as `account_id` uses the account's details. See [Create a risk check](/api/v2/create-risk-check). Returns the account. ### Monitoring A new account is monitored unless you send `monitoring: { enabled: false }`. Monitoring needs a name and date of birth. Until the account has both, `monitoring.pending_details` lists what's missing, and monitoring starts once you add them with [Update an account](/api/v2/update-account).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.create({
  reference_id: 'user_12345',
  first_name: 'Emily',
  last_name: 'Roberts',
  date_of_birth: '1990-04-12',
  email: 'emily.roberts@example.com',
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
  monitoring: {
    enabled: true,
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.CreateAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">get</a>({ ...params }) -> VenneApi.GetAccountsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves an account. Returns the account. An erased account returns its `id` with `deleted` set to `true`. An account merged into another also returns `merged_into`. Use that ID from then on.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.get({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.GetAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">update</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates an account with the fields you send, leaving the rest unchanged. Setting `email`, `phone`, `address` or `face_scan_id` to `null` removes it. If the account is blocked, a new email address or face is blocked too. Erasing the account deletes them. Returns the updated account. A closed account can't be updated. [Reopen it](/api/v2/reopen-account) first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.update({
  id: 'id',
  reference_id: 'user_12345',
  first_name: 'Emily',
  last_name: 'Roberts',
  date_of_birth: '1990-04-12',
  email: 'emily.roberts@example.com',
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
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.UpdateAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">erase</a>({ ...params }) -> VenneApi.DeletedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Erases an account's personal data, and its verification sessions, risk checks and alerts. It can't be undone. Returns the account's `id` with `deleted` set to `true`, even if it was already erased.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.erase({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.EraseAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">close</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Closes an account, so it's left out of [List accounts](/api/v2/list-accounts). You can still retrieve a closed account and its risk checks. It can't be updated or used in a risk check until you [reopen it](/api/v2/reopen-account). Closing it again returns it unchanged. Returns the closed account. ### Monitoring A closed account isn't monitored, so its `monitoring.enabled` is `false`. Its alerts are kept.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.close({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.CloseAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">reopen</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reopens a closed account, so it's listed again and can be updated and used in risk checks. Reopening an account that isn't closed returns it unchanged. Returns the reopened account. ### Monitoring Monitoring resumes, with its original `monitoring.enabled_at`, if the account was monitored before it was closed and your plan includes Alerts.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.reopen({
  id: 'id',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.ReopenAccountsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">block</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Blocks the account for your team. Venne reviews every block. While it's blocked, the account's open verification sessions become `BLOCKED`, and new ones can't be created. Risk checks that use any of its email addresses or faces are flagged, including ones it gets later. Sessions and checks that already have a result don't change. See [Blocked sessions](/verification-sessions#blocked-sessions). Returns the account, with `blocked_at` and `block_details` set. Blocking an account that's already blocked returns it unchanged. ### Lifting a block Only Venne can lift a block. To ask, [contact us](mailto:hello@venne.tech). Closing or erasing the account doesn't lift it. ### Sandbox In sandbox, a block applies to your sandbox only, and Venne doesn't review it. To clear sandbox blocks, reset your sandbox from the dashboard.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.block({
  id: 'id',
  reason: 'ID_FRAUD',
  description: 'Used a stolen card on sign-up',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.BlockAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.accounts.<a href="/src/api/resources/accounts/client/Client.ts">monitor</a>({ ...params }) -> VenneApi.AccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Turns monitoring on or off for an account. Returns the updated account. Sending the same value again returns it unchanged. Monitoring can't be changed on a closed account. [Reopen it](/api/v2/reopen-account) first. Turning it on needs the account's name and date of birth. To add them, use [Update an account](/api/v2/update-account). ### Monitoring While an account is monitored, Venne screens the person regularly and raises an alert for each new match. See [List alerts](/api/v2/list-alerts). Turning it off keeps the alerts already raised. ### Sandbox Alerts aren't raised on their own in sandbox. [Trigger one from the dashboard](/sandbox#alerts).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.accounts.monitor({
  id: 'id',
  enabled: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.MonitorAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AccountsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## OAuth

<details><summary><code>client.oAuth.<a href="/src/api/resources/oAuth/client/Client.ts">getAccessToken</a>({ ...params }) -> VenneApi.OAuthTokenResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.oAuth.getAccessToken({
  grant_type: 'client_credentials',
  client_id: 'your_client_id',
  client_secret: 'your_client_secret',
  scope: 'read write',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `VenneApi.OAuthTokenRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `OAuthClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>
