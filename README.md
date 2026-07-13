# AVeryThing website

The publication website for AVeryThing, a family-made collection of focused mobile apps. The first product is DreamKeeper, an Android baby sleep tracker for parents and guardians.

The site uses plain HTML and CSS. It has no build step, runtime dependency, cookies, analytics, advertising, external fonts, external scripts, contact form, or backend. This keeps it fast and directly compatible with GitHub Pages.

## Publication blockers

The legal pages intentionally contain visible placeholders because the repository does not confirm the required publisher details. **Do not publish the legal pages or submit their URLs to Google Play until every placeholder is replaced and reviewed:**

- `[LEGAL NAME]`
- `[REGISTERED ADDRESS]`
- `[PRIVACY EMAIL]`
- `[GOVERNING LAW / JURISDICTION]`

Search for all remaining placeholders with:

```sh
rg -n '\[(LEGAL NAME|REGISTERED ADDRESS|PRIVACY EMAIL|GOVERNING LAW / JURISDICTION)\]'
```

The configured support address is `support@chlobystop.pl`. Confirm that this mailbox is monitored before release. The privacy address may be the same mailbox, but that must be an explicit publisher decision.

The public base URL is currently `https://siverius.github.io/averything-site/`. Confirm that this is the final production URL. If it changes, update every canonical URL, Open Graph and Twitter image URL, JSON-LD URL, `robots.txt`, and `sitemap.xml`.

## Project structure

```text
index.html                              Brand homepage and app catalogue
styles.css                              Shared responsive styles and themes
robots.txt                              Crawler rules and sitemap location
sitemap.xml                             Canonical public page list
assets/logo.svg                         Header logo
assets/favicon.svg                      Browser favicon source
assets/apple-touch-icon.png             iOS home-screen icon
assets/averything-og.svg                Editable brand social-card source
assets/averything-og.png                Published brand social card
assets/dreamkeeper-og.svg               Editable DreamKeeper social-card source
assets/dreamkeeper-og.png               Published DreamKeeper social card
apps/dreamkeeper/index.html             DreamKeeper product page
apps/dreamkeeper/privacy-policy.html    App and website Privacy Policy
apps/dreamkeeper/terms-of-use.html      App Terms of Use
apps/dreamkeeper/legal-notice.html      Publisher and contact disclosure
apps/dreamkeeper/open-source-notices.html
```

There is no web app manifest because this site is not offered as an installable PWA. App-store icons and screenshots should be added only when real, approved assets are available.

## Run locally

The pages work when opened directly because internal links and assets use relative paths. To reproduce the GitHub Pages repository subpath more closely, serve the parent directory:

```sh
cd ..
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/averything-site/`.

Check at 320, 360, 375, 390, 768, 1024, and 1440 CSS pixels. Also test keyboard-only navigation, light and dark system themes, reduced motion, 200% zoom, and print preview for both legal pages.

## Validate

The project has no package manager or production build. A dependency-free structural validator is included:

```sh
node scripts/validate.mjs

# HTML5 validation, if html5validator is installed
html5validator --root . --also-check-css

# XML syntax, if xmllint is installed
xmllint --noout sitemap.xml

# Validator JavaScript syntax
node --check scripts/validate.mjs

# Publication and link hygiene
rg -n 'TODO|FIXME|localhost|example\.com' .
rg -n "href=(\"#?\"|'#?')" .
```

Before release, run Lighthouse against the served production-equivalent URL in both mobile and desktop modes. Targets are Performance 90+, Accessibility 95+, Best Practices 95+, and SEO 95+; investigate real issues rather than tuning only for scores.

## Add an application

Keep product pages in `apps/<slug>/`. Copy the small semantic card pattern marked by the `App card structure` comment in `index.html`, then supply only confirmed information.

Each app card can include:

- app name and short description;
- icon with explicit `width`, `height`, and useful `alt` text, or an empty `alt` if the name is adjacent;
- status such as `Coming soon` or `Available on Android`;
- Google Play and App Store links only when their public listings exist;
- product Privacy Policy and Terms links;
- an accent through `style="--app-accent: #…"`;
- an optional screenshot group using real, optimised WebP/AVIF assets.

For a live store listing, replace the non-interactive availability text with a normal link whose accessible name identifies the store and app. Add `rel="external"` to external store links. Never use `href="#"`, an empty URL, or an image that imitates an official store badge.

Add the app page and public legal pages to `sitemap.xml`. Update structured data with confirmed platform, category, description, and store URL. Do not add offers, ratings, prices, screenshots, release dates, or platform availability unless they are current and verifiable.

The static, server-rendered card is intentionally preferred over a JavaScript configuration object: it remains visible to users and crawlers if JavaScript is unavailable, and one compact card does not justify a client-side renderer. If the catalogue grows enough to make duplication error-prone, introduce a small build-time template rather than runtime rendering or a heavy framework.

## Store links and release status

DreamKeeper is currently shown as `Coming soon on Android` because no public Google Play URL is present in the repository. When the listing is live:

1. replace the status text and explanatory sentence on `apps/dreamkeeper/index.html`;
2. add the real Google Play URL to the DreamKeeper card on `index.html`;
3. add the store URL to DreamKeeper JSON-LD as `installUrl`;
4. verify the listing description, Data safety answers, pricing, and product model against the website and legal pages.

Do not add an App Store button until an iOS version and public listing exist.

## Legal maintenance

The current policies document the behavior recorded for DreamKeeper `1.0.0+2`: local SQLite records, disabled Android system backup, user-initiated JSON/CSV transfer, Google AdMob and UMP, Google Play Billing, local notifications, no accounts, no developer backend, no cloud sync, and no developer analytics or crash-reporting service.

Before every app release, compare the production manifest, SDK dependency graph, consent configuration, billing product, data export/import behavior, store Data safety form, and user-facing purchase copy with:

- `privacy-policy.html`;
- `terms-of-use.html`;
- `legal-notice.html`;
- `open-source-notices.html`.

Obtain appropriate legal review for the publisher's business form, address disclosure duties, consumer terms, GDPR/UK GDPR bases, advertising consent, and governing law. The repository documentation is not a substitute for jurisdiction-specific legal advice.

## Publish with GitHub Pages

1. Replace all publication placeholders and complete the release checks above.
2. Commit the reviewed static files to the default branch.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, the `main` branch, and `/ (root)`.
5. Wait for the deployment, then verify the canonical production URL and every URL in `sitemap.xml`.
6. Confirm that `robots.txt`, `sitemap.xml`, social images, favicon, CSS, and nested app pages return successfully under the repository subpath.
7. Submit the final public Privacy Policy URL to Google Play Console and ensure it matches the app's Data safety answers.

For a future custom domain, follow GitHub Pages DNS instructions, commit the generated `CNAME` if needed, and replace all absolute production URLs. Relative navigation does not need to change.
