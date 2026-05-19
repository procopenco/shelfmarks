# @shelfmarks/web

Vite React SPA deployed to GitHub Pages. Uses `HashRouter` for static hosting compatibility.

## Critical Rules

- **Always `HashRouter`** — never `BrowserRouter`. GitHub Pages serves one index.html; deep links via `#/path` avoid 404s on reload.
- **`base: '/shelfmarks/'`** in `vite.config.ts` must match the GitHub Pages repository path.
- **GIS script** — `<script src="https://accounts.google.com/gsi/client">` must remain in `index.html` before the module bundle. The `useAuth` hook expects `window.google.accounts.oauth2` to exist.
- **Env vars** — `VITE_GOOGLE_CLIENT_ID` and `VITE_MSAL_CLIENT_ID` come from `.env.local` (gitignored). See `.env.example`.

## Local Development

```sh
cp apps/web/.env.example apps/web/.env.local
# Fill in your OAuth credentials
npm run dev -w @shelfmarks/web
# Open http://localhost:5555/shelfmarks/
```

Add `http://localhost:5555` to:
- Google Cloud Console → OAuth 2.0 Client → Authorized JavaScript origins
- Azure Portal → App Registration → Redirect URIs (SPA platform)

## Deployment

GitHub Actions deploys `apps/web/dist` to the `gh-pages` branch on push to `main`.
The workflow injects `VITE_GOOGLE_CLIENT_ID` and `VITE_MSAL_CLIENT_ID` from repository secrets.
