# Deploying to Cloudflare

The site runs as one Cloudflare Worker:

- **Static assets** – the site itself (`dist/site`, built by `npm run build:site`).
- **`/api/*`** – the progress sync API (`worker/api.js`), stored in a **D1** database named `deutsch-linie`.

Every push to `main` runs the tests and then deploys automatically (GitHub Actions, job *Deploy to Cloudflare*). The D1 database is created automatically on the first deploy; its table is created on the first request.

## One-time setup

### 1 · Create an API token (Cloudflare)

1. Cloudflare dashboard → **My Profile → API Tokens → Create Token**.
2. Choose the template **Edit Cloudflare Workers**.
3. Under **Permissions**, add one more row: **Account → D1 → Edit**.
4. **Account Resources:** your account. **Zone Resources:** All zones (or leave the default).
5. **Continue to summary → Create Token** and copy the token (it is shown only once).

### 2 · Find your Account ID (Cloudflare)

Dashboard → **Workers & Pages**. The **Account ID** is shown in the right-hand column (copy button).

If you have never opened *Workers & Pages* before, open it once so Cloudflare assigns your free `*.workers.dev` subdomain.

### 3 · Add both as GitHub secrets

GitHub → repository **deutsch-linie → Settings → Secrets and variables → Actions → New repository secret**:

| Name | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | the token from step 1 |
| `CLOUDFLARE_ACCOUNT_ID` | the Account ID from step 2 |

### 4 · Deploy

GitHub → **Actions → CI → Run workflow** (or push any commit). When the job finishes, the site is live at

```
https://deutsch-linie.<your-subdomain>.workers.dev
```

The exact address is printed at the end of the *Deploy site and sync API* step.

## Using sync

1. On your first device open **Fortschritt → Geräte synchronisieren → Neuen Sync-Schlüssel erstellen**. Progress already in that browser is uploaded.
2. On every other browser or device, open the same page and enter the key (dashes and capitals are optional).
3. The footer shows *auf allen Geräten synchronisiert* when a device is connected.

The key works like a password for your progress: anyone with it can read and change your progress. The server stores only a SHA-256 hash of it.

## Local development

```bash
npm start               # Node dev server with an in-memory sync API: http://localhost:8080
npm run dev:cloudflare  # the real Worker runtime (workerd) with a local D1: http://localhost:8787
```

## Costs

A single learner stays far inside the Workers free plan (100,000 requests per day; D1: 5 million rows read and 100,000 rows written per day).
