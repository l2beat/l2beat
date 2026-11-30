# @l2beat/crops-api

Static site generator for the CROPS API, published under
[api.ethbeat.org/v1/crops](https://api.ethbeat.org/docs). Every JSON file is
generated at build time from `@l2beat/config` and the attester's current
attestation, read from EAS on Ethereum, and served as-is from Cloudflare
Workers static assets, so there is no server code and no runtime dependency.

## One host with the public API

Outsiders see one API: `api.ethbeat.org`. That host's origin is
`packages/public-api`, a server with a database. A Cloudflare Workers route,
`api.ethbeat.org/v1/crops/*`, hands that one prefix to this Worker instead, so
the CROPS files are answered at the edge and stay up when the server is down.

- There is one set of docs. `public-api` lists these routes in its `/docs`
  and `/openapi`, built from `src/openapi.ts` here, which it imports as
  `@l2beat/crops-api/openapi`. This package publishes no Swagger page and no
  spec of its own; `crops.ethbeat.org/` and `/v1/openapi.json`, where it used
  to, redirect there (`static/_redirects`).
- If the route is missing, a request reaches `public-api`, which redirects it
  to the same file on `crops.ethbeat.org`, at its legacy path, which every
  version of the files has. The API keeps answering but now depends on that
  server. The backend's probe logs `redirected: true`, as a warning, when
  this happens.
- `crops.ethbeat.org` is the Worker's own host. It serves every file at its
  current path and at the path it had before the move (`/v1/crops.json`,
  `/v1/project/{id}.json`, `/v1/address/{chainId}/{address}.json`), so URLs
  integrators already have keep answering. See `toLegacyPath`.

What being on that host ties the API to, beyond what `crops.ethbeat.org`
already depends on:

- The DNS record of `api.ethbeat.org` must exist and stay proxied through
  Cloudflare. A Workers route only applies to proxied traffic.
- Rate limiting and firewall rules written for `api.ethbeat.org` run before
  the Worker, so they apply to `/v1/crops/` unless they exclude it.
- Moving the public API to another hostname, zone or provider has to bring
  the route along.
- With `/v1/crops/` out of the rate limit, a request that reaches
  `public-api` because the route is lost is not rate limited either. It only
  costs that server a redirect.

## Local development

```sh
pnpm build:dependencies  # builds @l2beat/config and its sqlite database
export CROPS_ATTESTATIONS_RPC_URL=...  # an Ethereum mainnet RPC
pnpm generate            # writes the site to ./out
pnpm dev                 # generate + serve ./out with wrangler on localhost
```

Generation reads the attestation from the chain, so it fails without
`CROPS_ATTESTATIONS_RPC_URL` rather than publish an API that claims nothing is
attested.

## Deployment

`.github/workflows/deploy-crops-api.yml` deploys production on every push to
`main` that changes this package or anything it depends on (decided by Turbo,
not a path filter). The backend also dispatches it, with `force`, until the
live API serves the current attestation, which changes without a commit. Run it
manually with the `environment` input to deploy `staging` or `production`, and
`force` to skip the change check.

| Environment | Worker                 | Hostname                   | Route                        | Wrangler command                   |
| ----------- | ---------------------- | -------------------------- | ---------------------------- | ---------------------------------- |
| production  | `crops-api-production` | `crops.ethbeat.org`        | `api.ethbeat.org/v1/crops/*` | `wrangler deploy --env production` |
| staging     | `crops-api-staging`    | `crops-staging.l2beat.com` | none                         | `wrangler deploy --env staging`    |

The production Worker is not called `crops-api`: wrangler names an
environment's Worker after the environment, so `--env production` deploys
`crops-api-production`. That is the name to pick in the dashboard.

The hostnames are custom domains and the route is a Workers route. Both are
attached to the Workers once by hand, not declared in `wrangler.jsonc`.
Declaring them would make wrangler list the zone's routes on every deploy, and
the deploy token deliberately has no zone rights. Both survive every later
deploy of the same Worker.

GitHub only offers manual dispatch for workflows that already exist on `main`.
Until then, deploy staging from a laptop with the two variables below and
`CROPS_ATTESTATIONS_RPC_URL` exported.

### One-time human setup

Wrangler cannot create credentials or attach domains with the token below, so
a person has to do this once:

1. Create a custom API token with the single permission
   **Account / Workers Scripts / Edit**, restricted to the account that owns
   the `l2beat.com` zone. That is enough to upload the site. It cannot touch
   DNS, certificates, routes or other Workers products.
2. Copy the account id from the Workers & Pages overview page.
3. Add the GitHub repository secrets `CLOUDFLARE_API_TOKEN`,
   `CLOUDFLARE_ACCOUNT_ID` and `CROPS_ATTESTATIONS_RPC_URL` (an Ethereum
   mainnet RPC).
4. Deploy staging once so the Worker exists:
   `CROPS_ATTESTATIONS_RPC_URL=... pnpm generate`, then
   `CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... pnpm wrangler deploy --env staging`.
5. In the dashboard open Workers & Pages → `crops-api-staging` → Settings →
   Domains & Routes → Add → Custom domain, enter `crops-staging.l2beat.com`.
   Cloudflare creates the proxied DNS record and issues the certificate
   itself; the first request may return 522 or 526 for a minute while the
   certificate is pending. The hostname must not already have a DNS record.
6. Run the verification below against staging.
7. After the first production deploy from `main`, repeat step 5 for the
   `crops-api-production` Worker with `crops.ethbeat.org`.
8. Put the API under the public API's host. Do it in this order: a 404 from
   these URLs means "not reviewed" to an integrator, and the docs promise no
   rate limit, so neither may be published before it is true.
   1. Before merging the change that publishes the URLs, take `/v1/crops/`
      out of the rate limit. The zone's rule `rate limit API` (Security → WAF
      → Rate limiting rules) matches every `/v1/` path of `api.ethbeat.org`
      at 60 requests a minute per IP, and it runs before the Worker. In its
      last clause, change `starts_with(http.request.uri.path, "/v1/")` to
      `starts_with(http.request.uri.path, "/v1/") and not starts_with(http.request.uri.path, "/v1/crops/")`.
   2. Also before merging, set the repository variable
      `DEPLOY_FRONTEND_PROD_ENABLED` to `false`. The integrate page shows the
      new URLs as soon as the frontend deploys, and that can be minutes
      before anything answers them.
   3. Merge, wait for the production deploys of `crops-api` and
      `public-api`, then check the Worker has the files:
      `curl -si https://crops.ethbeat.org/v1/crops/projects.json` answers 200.
   4. Add the route: `ethbeat.org` zone → Workers Routes → Add route, enter
      `api.ethbeat.org/v1/crops/*` and pick the `crops-api-production`
      Worker.
   5. Run "Verification of the production route" below.
   6. Set `DEPLOY_FRONTEND_PROD_ENABLED` back to `true` and run the
      `deploy-frontend` workflow.

### Verification after a deploy

```sh
HOST=https://crops-staging.l2beat.com
curl -si $HOST/v1/crops/projects.json | head -20
curl -si $HOST/v1/crops/project/uniswapv3.json | head -20
curl -si $HOST/ | head -5                      # 302 to api.ethbeat.org/docs
curl -si $HOST/v1/openapi.json | head -5       # 302 to api.ethbeat.org/openapi
# any reviewed contract address is a hit
curl -si $HOST/v1/crops/address/1/0x000000000022d473030f116ddee9f6b43ac78ba3.json | head -20
# a missing address is an empty 404
curl -si $HOST/v1/crops/address/1/0x0000000000000000000000000000000000000000.json
# the paths from before the move still answer
curl -si $HOST/v1/crops.json | head -20
```

Every JSON response and the 404 must carry `access-control-allow-origin: *`
and `cache-control: public, max-age=60` from `static/_headers`. The two
redirects do not: Cloudflare applies `_redirects` before `_headers`.

### Verification of the production route

Only `/v1/crops/` is routed to the Worker on this host, so these are the only
paths to check there:

```sh
HOST=https://api.ethbeat.org
curl -si $HOST/v1/crops/projects.json | head -20
curl -si $HOST/v1/crops/project/uniswapv3.json | head -20
curl -si $HOST/v1/crops/address/1/0x000000000022d473030f116ddee9f6b43ac78ba3.json | head -20
curl -si $HOST/v1/crops/address/1/0x0000000000000000000000000000000000000000.json
# 100 requests within a minute: every one must be a direct 200
for i in $(seq 100); do curl -s -o /dev/null -w '%{http_code}\n' $HOST/v1/crops/projects.json; done | sort | uniq -c
```

A `200` with `cache-control: public, max-age=60` came from the Worker. A
`307` came from `public-api`, which means the route is not matching. A `429`
means the rate limit still covers `/v1/crops/`. The missing address must
answer an empty 404 with the same headers.
