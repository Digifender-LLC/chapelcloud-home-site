# ChapelCloud — home site

Marketing site for [chapel.cloud](https://chapel.cloud). Next.js on Cloudflare via OpenNext.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Framer Motion
- Deployed with `@opennextjs/cloudflare` + Wrangler

## Brand

See the [site styles](app/globals.css), [logo](public/logo.svg) and [lockup](public/lockup.svg) for the current website assets.

- **Display:** Newsreader · **Body:** Source Sans 3
- **Colors:** presence `#2a4054`, witness `#b8923f`, cloud/mist surfaces
- **Mark:** crest with witness star (`public/logo.svg`)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Use [GitHub pull requests](https://github.com/Digifender-LLC/chapelcloud-home-site/pulls) for every release. Merging to `main` is the production action. No second merge, manual copy or CLI deployment is needed.

1. Review the PR and wait for **Check** and **Secret scan**. PRs have no production access.
2. Merge. On GitHub `main`, the [CI workflow](.github/workflows/ci.yml) runs both checks again. **Publish chapel.cloud** verifies the current GitHub head and forwards that exact commit by fast-forward to `sites/chapelcloud-home-site` on Cloudflare Artifacts, branch `github-main`. Treat this branch as a read-only mirror.
3. Digifender LLC Workers Builds runs lint and the OpenNext build and deploy commands on that branch. The production Worker is `home-site` with the custom domain [chapel.cloud](https://chapel.cloud/). The previous Artifacts `main` branch and the similarly named Worker in another account are outside this path.
4. Check the **Publish chapel.cloud** job on the merged SHA in [Actions](https://github.com/Digifender-LLC/chapelcloud-home-site/actions/workflows/ci.yml). It verifies the live homepage's `chapel-release` meta tag, embedded by Next.js from `WORKERS_CI_COMMIT_SHA` or the checked-out Git revision so it also survives rendering in the Worker. Then smoke-test the affected public pages. A green PR or an upload alone is insufficient.

### Check the live release

From this checkout, compare the current GitHub head with the public site. This also works on a local feature branch. To verify a particular release, use its full merge SHA instead of looking up the latest head.

```sh
(
  set -eu
  sha=$(git ls-remote --exit-code https://github.com/Digifender-LLC/chapelcloud-home-site.git refs/heads/main | cut -f1)
  test "${#sha}" -eq 40
  page=$(curl -fsS --max-time 15 "https://chapel.cloud/?release=$sha")
  printf '%s\n' "$page" | grep -F "name=\"chapel-release\" content=\"$sha\"" >/dev/null
  echo "Verified $sha on chapel.cloud"
)
```

A nonzero exit means the release is unconfirmed. Check the [main branch runs](https://github.com/Digifender-LLC/chapelcloud-home-site/actions/workflows/ci.yml?query=branch%3Amain) before retrying. A different commit can become current while verification is running.

### Release recovery

- If a newer merge supersedes a release, follow the newest `main` run. Never force-push or rewind either repository. A rollback uses a reviewed GitHub revert PR.
- Before forwarding, resolve failed checks or production environment access. Rerun the current commit's failed job for a transient failure.
- After forwarding, compare GitHub `main`, the Artifacts `github-main` ref and the Digifender Workers Builds commit. Retry a transient build failure on that exact current commit in Workers Builds, then rerun the GitHub verification. An unchanged Git push alone cannot start another build.
- If live verification differs, inspect the Worker bound to `chapel.cloud` and allow for propagation. Fix code or configuration through GitHub. Keep the domain, self-reference and assets in [wrangler.jsonc](wrangler.jsonc). Never switch on the previous build trigger or deploy by hand.

### Release access

The GitHub `production` environment accepts only the `main` branch. It supplies the Digifender account identifier in `ARTIFACTS_ACCOUNT_ID`, the repository-only write credential in `ARTIFACTS_SITE_WRITE` and its UTC expiration in `ARTIFACTS_WRITE_EXPIRES`. Only the forwarding step receives the secret. The Worker deploy credential stays in Workers Builds.

The release job warns within 45 days of expiration. To rotate, a maintainer issues a new write token scoped to the single Artifacts repo in the Digifender account and saves it directly to the GitHub environment secret. Update the expiry variable, verify the next release and retire the previous token. Keep the value out of Git URLs, command arguments, console output and documentation.

## Structure

| Path | Purpose |
|------|---------|
| `app/` | Routes (home, product pages) |
| `components/` | Page sections and product layouts |
| `lib/` | Nav, product data, site constants |
| `public/` | Logos, OG image, static assets |
