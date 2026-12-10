# QodeFlow on Cloudflare Workers

This branch adds an isolated Cloudflare Workers deployment path for the existing Next.js 16 app. It does not remove or replace Vercel configuration, production domains, or the current Next.js scripts.

## Deployment approach

Cloudflare currently recommends vinext for Next.js 16+ on Workers. The workflow runs the official compatibility check, initializes vinext in the app workspace, builds the Worker, performs a dry run, and deploys the Worker named `qodeflow`.

The workflow is intentionally manual (`workflow_dispatch`) so it cannot deploy until Cloudflare credentials are configured and you choose to run it.

## Required GitHub Actions secrets

Add these repository secrets in GitHub → Settings → Secrets and variables → Actions:

- `CLOUDFLARE_API_TOKEN`: Cloudflare API token with permission to deploy Workers for the target account.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID.

Do not commit either value to the repository.

## Run the deployment

1. Add both GitHub Actions secrets.
2. Open Actions → **Deploy QodeFlow to Cloudflare Workers**.
3. Select **Run workflow** on branch `feat/cloudflare-workers-vinext`.
4. Review the compatibility and build output before relying on the deployment.

The first successful deployment will publish a `qodeflow.<your-subdomain>.workers.dev` URL. Connect a custom domain only after the Worker preview has been checked.

## Local setup

From `apps/web`:

```bash
npx vinext check
npx vinext init --platform=cloudflare --name=qodeflow --cdn-cache=none --data-cache=none --image-optimization=none --no-prerender
npm install
npm run dev:vinext
npm run build:vinext
npx @vinext/cloudflare deploy --dry-run
npx @vinext/cloudflare deploy
```

## Notes

- The selected cache settings are for the current app pending a compatibility scan; if the scan identifies ISR, `revalidatePath`, `revalidateTag`, or `use cache`, choose a persistent Response Store configuration before deployment.
- Current project pages use ordinary image elements rather than `next/image`, so the initial setup does not enable Cloudflare Images optimization.
- vinext is still in beta. Review compatibility results and test all routes and interactive behavior before switching any production domain.
- The existing Vercel deployment and production site remain unchanged.
