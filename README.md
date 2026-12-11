# Family cleaning website — Leeds

React + Vite front end, Cloudflare Pages Functions back end (KV for enquiries, optional R2 for photos).

## Edit content
- `src/content/site.js` — business name, phone/email/WhatsApp, services, areas, copy, image slots. `[Square brackets]` = placeholders.
- `functions/_travel.config.js` — PRIVATE travel zones (postcode outward codes) and default allowances.
- Photos: drop files into `public/images/` named hero.jpg, intro.jpg, regular.jpg, deep.jpg, oneoff.jpg, move.jpg, family.jpg, owner.jpg, areas.jpg. Until then, tasteful placeholders show.
- Replace `https://t-and-j-cleaning.pages.dev` in `site.js`, `public/sitemap.xml`, `public/robots.txt`.

## Run / deploy
    npm install && npm run dev          # front end only
    npm run deploy                      # build + wrangler pages deploy
In Cloudflare: create a KV namespace bound as `ENQUIRIES` (and optional R2 bucket `PHOTOS`), then set secrets:
`ADMIN_TOKEN`, `BASE_LAT`, `BASE_LNG` (private base point — not the home address), optional `OWNER_EMAIL`, `RESEND_API_KEY`, `MAIL_FROM`, `TURNSTILE_SECRET`; build var `VITE_TURNSTILE_SITE_KEY`.

## Owner admin
`/admin` (token-protected, noindex): list enquiries, tap to call / WhatsApp / email, set a per-enquiry travel allowance, status and private note. Distance shown is straight-line only — adjust for bus fares and journey time.
