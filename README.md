# bilibi-site

The website for [bilibi.app](https://bilibi.app): what Bilibi is, who builds it,
the Domains available today, and how to start. Astro builds it to static HTML.
Client JavaScript lives under `public/` (`copy.js` for the DIY copy button
and `invoices.js` for the local invoice example)
so Caddy's CSP `script-src 'self'` allows it.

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

Instrument Sans comes from the Bilibi repository. Newsreader comes from
`@fontsource-variable/newsreader`. Both are self-hosted under SIL OFL 1.1
(see `public/fonts/OFL.txt` and `public/fonts/Newsreader-OFL.txt`). The starfruit mark is Bilibi's own
favicon from the same source.

## Rerunning failed PR jobs

The author of an open pull request can comment `/rerun-failed RUN_ID`, replacing
`RUN_ID` with the number in the failed workflow run's URL. The run must be a
pull-request workflow for the PR's current head; GitHub limits reruns to 30 days.
The command reruns the failed jobs and their dependent jobs.
