// This temporary verification URL was retired after the event receipts were captured.
export const onRequest = () => new Response('Verification complete. This page has been retired.', {
  status: 410,
  headers: {'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex'},
});
