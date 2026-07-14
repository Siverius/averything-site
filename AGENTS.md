# Repository instructions

## Google tag

Every HTML page must contain exactly one Google tag for measurement ID `G-RL3QZ7V197`, placed immediately after the opening `<head>` element. When creating or generating a new page, copy the complete Google tag block from an existing HTML page without changing it. Never add a second Google tag to a page.

Run `node scripts/validate.mjs` after adding or changing HTML pages; validation fails when the tag is missing, duplicated, configured with the wrong ID, or not immediately after `<head>`.

Every HTML page must also load the shared deferred analytics module at `assets/analytics.js` using the correct relative path. Do not add inline analytics handlers; link tracking belongs in the shared module.
