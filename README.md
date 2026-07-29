# PataDoci
PataDoci – Healthcare Access Platform (MVP Prototype) 

## Deployment

Workflows included:

- `gh-pages` branch: frontend published to GitHub Pages (already created).
- GitHub Actions workflow to deploy backend to Heroku: `.github/workflows/deploy-heroku.yml` (runs on push to `main`).
- GitHub Actions workflow to publish to npm when a GitHub Release is published: `.github/workflows/publish-npm.yml`.

Secrets you must add to the repository for full automation:

- `HEROKU_API_KEY` — API key for your Heroku account.
- `HEROKU_APP_NAME` — the Heroku app name to deploy to.
- `HEROKU_EMAIL` — the email associated with your Heroku account.
- `NPM_TOKEN` — token for publishing to npm (only needed if you want to publish the package).

Notes:

- `package.json` `private` was set to `false` so the package can be published. Ensure the `name` field is unique on npm or change it to a scoped name (e.g., `@your-scope/pata-doci`).
- The backend server entrypoint `backend/server.js` was added to serve the frontend and expose `/api/state` for seeded data.

To trigger publishing to npm: create and publish a GitHub Release (we already created `v1.0.0`).

