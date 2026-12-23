import { VenneApiClient } from '@venne-app/node';

(async () => {
  const client = new VenneApiClient({ clientId: 'CLIENT_ID', clientSecret: 'CLIENT_SECRET' });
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
})();
