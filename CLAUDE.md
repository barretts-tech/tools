# Barrett's Tools launcher (GitHub Pages)

Home Screen launchers and a tools list for Barrett's internal web apps. The apps themselves live in Google Apps Script; this repo only holds links and icons, so it is public.

## Adding an app
1. Add one entry to `apps.js`: key, `group`, `name`, `short` (Home Screen label, about 12 characters), `url` (the deployment's `/exec` link plus any `?app=` parameter, never a googleusercontent link), `blurb`.
2. Copy an existing launcher folder (e.g. `time/`) to a folder named with the new key, and change the key and title in its `index.html`.
3. Groups so far: Projects, Service, Office, HR. Reuse one before adding a new group. Groups show as categories on the tools page (filter buttons, in the order in `GROUP_ORDER` in index.html; unlisted groups go last).
4. Push to `main`. Pages publishes in about a minute.

## Rules
- Keep the green B icon (`apple-touch-icon.png`, 180x180) for every app unless asked otherwise.
- If an Apps Script app gets a brand-new deployment, its `/exec` link changes: update `url` here.
- Never put API keys, passwords or client data in this repo.
