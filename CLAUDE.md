# Barrett's Tools launcher (Cloudflare Worker at barrettsapps.tech)

Home Screen launchers and a tools list for Barrett's internal web apps. The apps themselves live in Google Apps Script.

Hosting: Cloudflare Worker "tools" (Barrett's Cloudflare account), deployed automatically from `main`, served at https://barrettsapps.tech behind Cloudflare Access (Google login, @barrettshometheater.com only). `wrangler.jsonc` + `src/worker.js`; `.assetsignore` lists files that are never served. The old GitHub Pages copy (barretts-tech.github.io/tools) is frozen on branch `gh-pages-legacy` (the launcher as of Dec 8, 2026) so old Home Screen icons keep working; it is public. Ask John before turning it off, since people's Home Screen icons may point to it.

Moving an app off Apps Script hosting (done: intake, service, co, time, punch, finder, timeoff, lutron, labels, rooms, tapewire, tasks):
- A page with no `google.script.run` calls (lutron) needs no Worker entry or Apps Script deployment: it still loads `/gs.js` for the "‹ Tools" link, and its old Apps Script link shows the moved page.
- The page goes in `<key>/index.html` here (the app itself, not a launcher), loads `/gs.js` with `window.GS_APP = '<key>'`, and keeps its `google.script.run` calls unchanged; gs.js sends them to `/api/<key>` and adds the "‹ Tools" back link to the page's `.app-header` (give new apps that header). Template values (`<?= ?>`) become a startup call (e.g. `serviceInit`). Keep the Apps Script copy of the page in step: note the source file in a comment at the top.
- The Worker forwards to the script's "barrettsapps API" deployment (Execute as automations@, access Anyone) with the user's email and the shared key. The script's `Proxy.gs` checks the key (Script Property `PROXY_KEY`), allows only the functions in `PROXY_APPS`, and sets `PROXY_USER`, which the script's user lookup uses first.
- Worker secrets (dashboard, never in this repo): `APPS_SCRIPT_KEY`, and `APPS_SCRIPT_URLS` (JSON, app key -> /exec link). Add the new app to `APPS_SCRIPT_URLS`.
- `APPS_SCRIPT_URLS` is one object: a single `{` at the start, a single `}` at the end, entries `"key":"https://script.google.com/macros/s/.../exec"` separated by commas. One stray `}` breaks every app on the launcher at once. Cloudflare won't show a saved secret, so John keeps the current value in Keeper: have him paste it, check it, and give back the whole corrected value. Keep these secrets (not plain variables): the automatic deploy from `main` would drop plain dashboard variables.
- New apps get a "barrettsapps API" deployment (a second deployment, not a replacement). Its script needs `PROXY_KEY`, automations@ must authorize it once, and the people using it no longer need their own access to what it touches: automations@ does (shared drives, sheets).
- Once the page works here, move the app's original deployment to the same version as the barrettsapps API one so its old link shows the moved page. Use the Web app URL (`/exec`) to check, not the Library URL.
- If gs.js's "‹ Tools" link lands on its own line, the page's `.app-header` isn't a flex row: add a small style at the end of `<head>` (see labels/, rooms/, lutron/).
- In `apps.js`, `url` is `/<key>/`.
- Every time the script changes, update the "barrettsapps API" deployment to the new version as well as its other deployments.
- Changing an app's existing Apps Script deployment, or retiring its old link, breaks links: check with John first.
- Never commit `.dev.vars` (local test secrets).

## Feedback button
`feedback.js` adds a "Feedback" button to the end of every `.app-header` (the launcher loads it directly; gs.js loads it for each app). It posts to `/api/launcher` -> `feedbackSubmit` in D-Tools Automation (`Feedback.gs`), which emails everyone ticked in the Feedback column of the Email Recipients tab (D-Tools Automation Log sheet; reply-to = sender, pictures attached) and logs a row on the Tool Registry's Feedback tab. gs.js also keeps the page's recent errors and failed server calls (`window.BT_ERRORS`), which go with the feedback. New apps get the button for free as long as they have an `.app-header`. The Feedback tab has a Status dropdown (New / Reviewing / Done / Won't do); the restricted "Feedback Log" tile (`feedback/`, Access `jcook` on the Launcher tab) opens it.

## Adding an app
1. Add one entry to `apps.js`: key, `group`, `name`, `short` (Home Screen label, about 12 characters), `url` (`/<key>/` for apps hosted here; otherwise the deployment's `/exec` link plus any `?app=` parameter, never a googleusercontent link), `blurb`.
2. For an app still on Apps Script, copy an existing launcher folder (e.g. `time/`) to a folder named with the new key, and change the key and title in its `index.html`.
3. Groups so far: Projects, Service, Office, HR. Reuse one before adding a new group. John sets the layout (each app's group, order and Show Y/N, plus the order of the groups) in the Launcher tab of Barrett's Tool Registry. The page reads it from `/api/launcher` (`launcherConfig` in D-Tools Automation, cached 5 minutes) and keeps the last copy in the browser. The `group` in `apps.js` and `GROUP_ORDER` in index.html are only the fallback when the tab can't be read, and the group a new app uses until John gives it a row. Tell John to add a row for every new app.
4. Not for everyone? Add `restricted: true` in `apps.js` (the tile then only shows when the server's layout says this person may see it, never from the fallback) and have John fill the app's Access cell on the Launcher tab. The app must also check that cell itself; see the Task Tracker's `Access.gs`.
5. Push to `main`. Cloudflare (and GitHub Pages, while it's on) publishes in about a minute.

## Rules
- Keep the green B icon (`apple-touch-icon.png`, 180x180) for every app unless asked otherwise.
- If an Apps Script app gets a brand-new deployment, its `/exec` link changes: update `url` here.
- Never put API keys, passwords or client data in this repo.
