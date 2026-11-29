# bilibi-site

The website for [bilibi.app](https://bilibi.app): what Bilibi is, who builds it,
the Domains available today, and how to start. Astro builds it to static HTML.
The only client JavaScript is `public/copy.js`, the copy button on the DIY prompt.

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
