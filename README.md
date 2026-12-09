# Barrett's Tools launcher

Home Screen launchers for Barrett's internal web apps (Apps Script can't set an iPhone icon itself).
- `index.html`: list of all tools.
- `<app>/index.html`: one launcher per tool; forwards to the app. Add `?stay` to stop the forward (for Add to Home Screen).
- `apps.js`: the links. Add a tool here and copy one of the launcher folders.

## Cloudflare (in progress)
Moving from GitHub Pages to a Cloudflare Worker behind Cloudflare Access (Barrett's Google login), so the apps work in Safari and the launcher is employees-only.
- `wrangler.jsonc` + `src/worker.js`: serves these same files, plus `/api/<app>`, which forwards to that app's Apps Script with the signed-in user's email and a secret key.
- `.assetsignore`: files that are never served.
- GitHub Pages keeps working until the switch.
