# bilibi-site

The website for [bilibi.app](https://bilibi.app): what Bilibi is, why a business
would adopt it, and where to start. Astro builds it to static HTML with no
client JavaScript; the copy leads with malleability, productivity, joy and
control, and carries the project's honest v0.1 status.

## Build

```sh
npm ci
npm run build   # writes dist/
./deploy.sh     # the same, as the deploy step
```

## Serve

On the host PC, Caddy serves `dist/` on `127.0.0.1:8088` (see `Caddyfile`),
installed as the `bilibi-site` systemd service from `bilibi-site.service`.
The existing Cloudflare Tunnel (`bilibi-try`) routes `bilibi.app` and
`www.bilibi.app` (which redirects to the apex) to that port; DNS records for
both names point at the tunnel. The trial at try.bilibi.app is a separate
ingress rule to the trial VM and is untouched by this site.

Fonts are Instrument Sans (SIL OFL 1.1, licence in `public/fonts/OFL.txt`),
vendored from the Bilibi repository. The starfruit mark is Bilibi's own
favicon from the same source.
