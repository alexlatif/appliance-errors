/// <reference types="@cloudflare/workers-types" />
/**
 * Cloudflare Pages Function — /api/feedback
 * POST {id, vote: "yes"|"no"} → increments KV counter
 * GET  ?id=samsung-washer-4c  → {yes, no}
 * Requires KV binding FEEDBACK (set in wrangler.toml / Pages dashboard).
 */
interface Env {
  FEEDBACK?: KVNamespace;
}

const ID_RE = /^[a-z0-9-]{3,80}$/;
// One-tap "why didn't it work" reasons (sent separately after a `no` vote,
// so the vote counter is never double-incremented).
const REASONS = ['didnt-work', 'wrong-info', 'different-model', 'called-pro'] as const;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.FEEDBACK) return json({ error: 'feedback store not configured' }, 503);
  let body: { id?: string; vote?: string; reason?: string; actionId?: string };
  try { body = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const { id, vote, reason } = body;
  if (!id || !ID_RE.test(id)) return json({ error: 'invalid payload' }, 400);
  let key: string;
  if (vote === 'yes' || vote === 'no') {
    key = `${id}:${vote}`;
  } else if (reason && (REASONS as readonly string[]).includes(reason)) {
    key = `${id}:no:${reason}`; // reason follow-up, counted separately
  } else {
    return json({ error: 'invalid payload' }, 400);
  }
  // A new client retries the same action ID. Separate keys avoid lost updates
  // when readers vote concurrently. Existing clients and historical totals
  // continue to use the aggregate keys.
  if (body.actionId !== undefined) {
    if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(body.actionId)) return json({error:'invalid action'},400);
    const options = id === 'qa-feedback-check' ? {expirationTtl:300} : undefined;
    await env.FEEDBACK.put(key + ':event:' + body.actionId,'1',options);
    return json({ok:true});
  }
  const current = parseInt((await env.FEEDBACK.get(key)) ?? '0', 10);
  await env.FEEDBACK.put(key, String(current + 1));
  return json({ ok: true });
};

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.FEEDBACK) return json({ error: 'feedback store not configured' }, 503);
  const url = new URL(request.url);

  // Bulk export: GET /api/feedback?all=1 → { stats: { id: {yes,no} } }.
  // Consumed by scripts/fetch-feedback.mjs at build time so aggregated
  // success rates get baked into the static HTML (crawlable first-party data).
  if (url.searchParams.get('all') === '1') {
    const kv: KVNamespace = env.FEEDBACK;
    const stats: Record<string, { yes: number; no: number; reasons?: Record<string, number> }> = Object.create(null);
    let cursor: string | undefined;
    do {
      const list: KVNamespaceListResult<unknown, string> = await kv.list({ limit: 1000, cursor });
      const pairs = await Promise.all(
        list.keys.map(async (k): Promise<readonly [string, number]> => [
          k.name,
          k.name.includes(':event:') ? 1 : parseInt((await kv.get(k.name)) ?? '0', 10),
        ]),
      );
      for (const [key, count] of pairs) {
        if (key.startsWith('qa-feedback-check:')) continue;
        // Key shapes: `${id}:yes` | `${id}:no` | `${id}:no:${reason}`
        const counter = key.split(':event:')[0];
        const reasonMatch = counter.match(/^(.+):no:([a-z-]+)$/);
        if (reasonMatch) {
          const s = (stats[reasonMatch[1]] ??= { yes: 0, no: 0 });
          const reasons = s.reasons ??= {};
          reasons[reasonMatch[2]] = (reasons[reasonMatch[2]] ?? 0) + count;
          continue;
        }
        const sep = counter.lastIndexOf(':');
        if (sep < 0) continue;
        const id = counter.slice(0, sep);
        const vote = counter.slice(sep + 1);
        if (vote !== 'yes' && vote !== 'no') continue;
        (stats[id] ??= { yes: 0, no: 0 })[vote] += count;
      }
      cursor = list.list_complete ? undefined : list.cursor;
    } while (cursor);
    return json({ stats }, 200, 'public, max-age=600');
  }

  const id = url.searchParams.get('id') ?? '';
  if (!ID_RE.test(id)) return json({ error: 'invalid id' }, 400);
  const kv = env.FEEDBACK;
  async function total(vote: string) {
    const key = id + ':' + vote;
    let count = Number(await kv.get(key) ?? 0);
    let cursor: string | undefined;
    do {
      const page = await kv.list({prefix:key + ':event:',cursor});
      count += page.keys.length;
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    return count;
  }
  const [yes,no] = await Promise.all([total('yes'),total('no')]);
  return json({yes,no});
};

function json(data: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': cacheControl },
  });
}
