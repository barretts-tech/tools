// Barrett's Tools on Cloudflare Workers.
// - Everything except /api/* is served straight from the static files in this repo (launcher, app pages, icons).
// - /api/<app> forwards a request to that app's Apps Script back end, adding the signed-in user's email
//   (from Cloudflare Access) and the shared secret key, so the Apps Script deployment can be set to "Anyone"
//   and still refuse anything that didn't come through here.
//
// Settings (Workers & Pages > barretts-tools > Settings > Variables and Secrets):
//   APPS_SCRIPT_URLS  JSON text, e.g. {"co":"https://script.google.com/macros/s/.../exec"}  (plain variable)
//   APPS_SCRIPT_KEY   the shared secret, also saved in each script's Script Properties as PROXY_KEY  (secret)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) return api(request, env, url);
    return env.ASSETS.fetch(request);
  },
};

async function api(request, env, url) {
  if (request.method !== 'POST') return json({ ok: false, error: 'Use POST.' }, 405);

  // Cloudflare Access adds this header after a successful Google sign-in.
  const email = (request.headers.get('Cf-Access-Authenticated-User-Email') || '').toLowerCase();
  if (!email.endsWith('@barrettshometheater.com')) return json({ ok: false, error: 'Not signed in.' }, 401);

  const app = url.pathname.split('/')[2] || '';
  let urls = {};
  try { urls = JSON.parse(env.APPS_SCRIPT_URLS || '{}'); } catch (e) { /* bad setting: handled below */ }
  const target = urls[app];
  if (!target || !env.APPS_SCRIPT_KEY) return json({ ok: false, error: 'Unknown app: ' + app }, 404);

  let payload = {};
  try { payload = await request.json(); } catch (e) { return json({ ok: false, error: 'Bad request body.' }, 400); }

  // Apps Script answers a POST with a redirect to googleusercontent.com; fetch follows it.
  const res = await fetch(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: env.APPS_SCRIPT_KEY, user: email, app, payload }),
    redirect: 'follow',
  });
  const text = await res.text();
  // Pass JSON through; anything else (an Apps Script error page) becomes a plain error.
  try { JSON.parse(text); } catch (e) { return json({ ok: false, error: 'The app returned an error.' }, 502); }
  return new Response(text, { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
