# Deployment Notes

## Front end
GitHub Pages from the **main** branch, **/ (root)** folder (Settings → Pages → Deploy from a branch). Every push to main redeploys it within a minute or two.
URL: https://rishikasikhakolli.github.io/mgt3745-final-rishikasikhakolli/

After a deploy, hard-refresh (Cmd+Shift+R). On 2026-11-19 the browser kept the old app.js, and the new Worker rejected its saves until the cache cleared.

## Worker (if used)
`npx wrangler deploy` from `worker/`, using wrangler 4.159.0, pinned in package.json.
- Worker name: `mgt3745-hw4`. URL: https://mgt3745-hw4.travlr.workers.dev (reviews at `/entries`)
- Database: Cloudflare D1 `mgt3745-entries`, bound as `env.DB` in worker/wrangler.toml
- Secrets: **none.** Travlr uses no API keys or AI service, so there is no GEMINI_API_KEY and no AI Gateway id. The database_id in wrangler.toml is an address, not a secret.
- CORS: the Worker only accepts requests from `https://rishikasikhakolli.github.io` (worker/src/index.js).
- Signing in from Codespaces: use `npx wrangler login --device`. Plain `npx wrangler login` fails there because its sign-in redirect can't reach the Codespace.

Database changes are files in `worker/migrations/`, run once each against the live database:
```bash
cd worker
npx wrangler d1 execute mgt3745-entries --remote --file=migrations/0002_add_spot_and_photo.sql
```
(0002 added spot_name and photo on 2026-11-19. A fresh database doesn't need it, since schema.sql already has those columns.)

## From a clean checkout
1. Fork or clone this repository and open it in GitHub Codespaces.
2. Install and test:
   ```bash
   npm install
   npm test
   ```
   You should see 11 tests, 11 passing. The tests use a fake database and never touch the live one.
3. Sign in to Cloudflare:
   ```bash
   npx wrangler login --device
   ```
4. Create your own database, and paste the `database_id` it prints into `worker/wrangler.toml`:
   ```bash
   cd worker
   npx wrangler d1 create mgt3745-entries
   ```
5. Create the table:
   ```bash
   npx wrangler d1 execute mgt3745-entries --remote --file=schema.sql
   ```
6. Point the Worker at your own site: in `worker/src/index.js`, change the `access-control-allow-origin` value to your GitHub Pages address, like `https://<your-username>.github.io`.
7. Deploy the Worker, and note the URL it prints:
   ```bash
   npx wrangler deploy
   ```
8. Point the page at your Worker: in `app.js`, change the `API` value on the first line to that URL.
9. Commit and push, then turn on GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root) → Save.
10. Open your Pages URL, hard-refresh, and post a review with a photo. Then open the site on a phone and check that the same review shows with its photo and spot name.
