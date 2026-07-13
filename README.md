# AVeryThing website

A dependency-free static website for AVeryThing and DreamKeeper. It uses plain HTML, CSS, and one small progressive-enhancement script for the footer year. There are no cookies, analytics, trackers, external fonts, external scripts, or build steps.

## Before publishing

### 1. Support email

The configured support email is `support@chlobystop.pl`. If it changes, replace every occurrence, including visible text and `mailto:` links.

### 2. Public base URL

The configured GitHub Pages base URL is:

```text
https://siverius.github.io/averything-site/
```

The homepage canonical URL is `https://siverius.github.io/averything-site/`. If the public location changes, update canonical links, Open Graph metadata, JSON-LD, `robots.txt`, and `sitemap.xml`.

### 3. Review the legal pages

Read both `apps/dreamkeeper/privacy-policy.html` and `apps/dreamkeeper/terms-of-use.html` against the final production app, SDK settings, store listing, and the laws that apply to the developer. In particular:

- confirm the support contact and any developer information required by applicable law;
- confirm AdMob, Google Play services, billing, notification, export, and data behavior;
- confirm Plus product configuration, purchase restoration, and refund wording;
- choose and insert the governing law and venue after appropriate advice.

The legal pages are tied to DreamKeeper 1.0.0+2. Review them again whenever app behavior or service configuration changes.

## Publish with GitHub Pages

### 4. Repository

The configured origin is `git@github.com:siverius/averything-site.git` and GitHub Pages publishes from this repository.

### 5. Commit and push reviewed changes

From this directory, run:

```sh
git status --short
git add README.md index.html styles.css robots.txt sitemap.xml assets apps
git commit -m "Update AVeryThing publication website"
git push -u origin main
```

### 6. Enable GitHub Pages

In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, then save. Wait for GitHub to report the published address.

### 7. Verify the published URLs

Open all four public pages and check navigation, styling, mobile layout, and legal content:

```text
https://siverius.github.io/averything-site/
https://siverius.github.io/averything-site/apps/dreamkeeper/
https://siverius.github.io/averything-site/apps/dreamkeeper/privacy-policy.html
https://siverius.github.io/averything-site/apps/dreamkeeper/terms-of-use.html
```

Also open `robots.txt` and `sitemap.xml` at the site root and confirm their URLs use the final domain and repository path.

### 8. Add the policy to Google Play Console

After the site is publicly available, enter the full Privacy Policy URL in the relevant Google Play Console app-content/privacy-policy field:

```text
https://siverius.github.io/averything-site/apps/dreamkeeper/privacy-policy.html
```

Ensure the page remains public, accessible without sign-in, and consistent with the app’s Data safety answers.

### 9. Add a custom domain later

Configure the custom domain in **Settings → Pages** and follow GitHub’s DNS instructions. Add the generated `CNAME` file to version control if GitHub does not commit it automatically. Then replace the current GitHub Pages base URL in metadata, `robots.txt`, and `sitemap.xml` with the final custom-domain URL. The relative page links and directory structure do not need to change.

## Test locally

### 10. Direct-file test

Open `index.html` directly in a browser. All navigation and assets use relative paths, so the pages work without a server.

For a closer GitHub Pages test, serve the parent directory so the repository name remains in the URL:

```sh
cd ..
python3 -m http.server 8000
```

Then open `http://localhost:8000/averything-site/`. Test at a 320px viewport, with keyboard-only navigation, in light and dark modes, with reduced motion enabled, and using print preview on both legal pages.

## Site files

```text
index.html
styles.css
robots.txt
sitemap.xml
README.md
assets/favicon.svg
assets/logo.svg
apps/dreamkeeper/index.html
apps/dreamkeeper/privacy-policy.html
apps/dreamkeeper/terms-of-use.html
apps/dreamkeeper/legal-notice.html
apps/dreamkeeper/open-source-notices.html
```
