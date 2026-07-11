# AVeryThing website

A dependency-free static website for AVeryThing and DreamKeeper. It uses plain HTML, CSS, and one small progressive-enhancement script for the footer year. There are no cookies, analytics, trackers, external fonts, external scripts, or build steps.

## Before publishing

### 1. Replace the support email

Search the entire repository for `support@example.com` and replace every occurrence with a monitored support address. This includes visible text and `mailto:` links.

### 2. Replace the placeholder base URL

The single placeholder value is:

```text
https://example.github.io/averything-site/
```

Search the entire repository for that exact value and replace every occurrence with the final public base URL, including the trailing slash. It appears in canonical links, Open Graph metadata, JSON-LD, `robots.txt`, and `sitemap.xml`. Comments marked `SITE_BASE_URL` or `PLACEHOLDER` identify these locations.

If the GitHub username and repository are actually `example` and `averything-site`, no replacement is needed. Otherwise, for a project site use `https://USERNAME.github.io/REPOSITORY/`.

### 3. Review the legal pages

Read both `apps/dreamkeeper/privacy-policy.html` and `apps/dreamkeeper/terms-of-use.html` against the final production app, SDK settings, store listing, and the laws that apply to the developer. Search for `TODO` and resolve every marked item. In particular:

- confirm the support contact and any developer information required by applicable law;
- confirm AdMob, Google Play services, billing, notification, export, and data behavior;
- confirm Premium products, billing periods, trials, purchase restoration, and cancellation wording;
- choose and insert the governing law and venue after appropriate advice.

This template is practical publication content, not a substitute for legal advice.

## Publish with GitHub Pages

### 4. Create a repository

On GitHub, create a new repository (for example, `averything-site`). Do not initialize it with generated files if this folder is already under Git version control.

### 5. Commit and push

From this directory, run:

```sh
git init
git add index.html styles.css robots.txt sitemap.xml README.md assets apps
git commit -m "Create AVeryThing static website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

If a repository, remote, or `main` branch already exists, adapt those commands instead of recreating it.

### 6. Enable GitHub Pages

In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, then save. Wait for GitHub to report the published address.

### 7. Verify the published URLs

Open all four public pages and check navigation, styling, mobile layout, and legal content:

```text
https://example.github.io/averything-site/
https://example.github.io/averything-site/apps/dreamkeeper/
https://example.github.io/averything-site/apps/dreamkeeper/privacy-policy.html
https://example.github.io/averything-site/apps/dreamkeeper/terms-of-use.html
```

Also open `robots.txt` and `sitemap.xml` at the site root and confirm their URLs use the final domain and repository path.

### 8. Add the policy to Google Play Console

After the site is publicly available, enter the full Privacy Policy URL in the relevant Google Play Console app-content/privacy-policy field:

```text
https://example.github.io/averything-site/apps/dreamkeeper/privacy-policy.html
```

Use the real published base URL, not the placeholder. Ensure the page remains public, accessible without sign-in, and consistent with the app’s Data safety answers.

### 9. Add a custom domain later

Configure the custom domain in **Settings → Pages** and follow GitHub’s DNS instructions. Add the generated `CNAME` file to version control if GitHub does not commit it automatically. Then replace the placeholder/current base URL in metadata, `robots.txt`, and `sitemap.xml` with `https://your-domain.example/`. The relative page links and directory structure do not need to change.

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
```
