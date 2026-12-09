# Barrett's Tools launcher (Cloudflare Worker at barrettsapps.tech)

Home Screen launchers and a tools list for Barrett's internal web apps. The apps themselves live in Google Apps Script.

Hosting: Cloudflare Worker "tools" (Barrett's Cloudflare account), deployed automatically from `main`, served at https://barrettsapps.tech behind Cloudflare Access (Google login, @barrettshometheater.com only). `wrangler.jsonc` + `src/worker.js`; `.assetsignore` lists files that are never served. The old GitHub Pages copy (barretts-tech.github.io/tools) still runs until it's turned off; it is public. Ask John before turning it off, since people's Home Screen icons may point to it.

Moving an app off Apps Script hosting: its page moves into this repo and calls `/api/<key>`; the Worker forwards to the app's Apps Script `/exec` (listed in `APPS_SCRIPT_URLS` in `wrangler.jsonc`) with the user's email and the secret key (Worker secret `APPS_SCRIPT_KEY`, Script Property `PROXY_KEY`). Changing an app's Apps Script deployment breaks its old links: check with John first.

## Adding an app
1. Add one entry to `apps.js`: key, `group`, `name`, `short` (Home Screen label, about 12 characters), `url` (the deployment's `/exec` link plus any `?app=` parameter, never a googleusercontent link), `blurb`.
2. Copy an existing launcher folder (e.g. `time/`) to a folder named with the new key, and change the key and title in its `index.html`.
3. Groups so far: Projects, Service, Office, HR. Reuse one before adding a new group. Groups show as categories on the tools page (filter buttons, in the order in `GROUP_ORDER` in index.html; unlisted groups go last).
4. Push to `main`. Cloudflare (and GitHub Pages, while it's on) publishes in about a minute.

## Rules
- Keep the green B icon (`apple-touch-icon.png`, 180x180) for every app unless asked otherwise.
- If an Apps Script app gets a brand-new deployment, its `/exec` link changes: update `url` here.
- Never put API keys, passwords or client data in this repo.
