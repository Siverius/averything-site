(function () {
  "use strict";

  /**
   * Sends `{ page, url, link_text, app? }` to GA4 through the existing gtag.
   * New applications need no code change: add `data-app="app-slug"` to a store link
   * when its app cannot be inferred from `/apps/<app-slug>/` in the current URL.
   */

  const EVENT_NAMES = new Set([
    "click_google_play",
    "click_app_store",
    "click_support_email",
    "click_github",
    "click_privacy_policy",
    "click_terms_of_use",
  ]);

  function normaliseText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function inferApp(anchor) {
    if (anchor.dataset.app) return anchor.dataset.app;
    const match = window.location.pathname.match(/\/apps\/([^/]+)(?:\/|$)/);
    return match ? match[1] : undefined;
  }

  function eventNameFor(anchor, url) {
    const override = anchor.dataset.analytics;
    if (override && EVENT_NAMES.has(override)) return override;

    const host = url.hostname.toLowerCase();
    const path = url.pathname.toLowerCase().replace(/\/$/, "");
    if (url.protocol === "mailto:" && url.pathname.toLowerCase() === "support@averything.family") {
      return "click_support_email";
    }
    if (host === "play.google.com" && path === "/store/apps/details") return "click_google_play";
    if (host === "apps.apple.com") return "click_app_store";
    if (host === "github.com" || host.endsWith(".github.com")) return "click_github";
    if (path.endsWith("/privacy-policy.html")) return "click_privacy_policy";
    if (path.endsWith("/terms-of-use.html")) return "click_terms_of_use";
    return undefined;
  }

  function sendEvent(name, parameters) {
    if (!EVENT_NAMES.has(name) || typeof window.gtag !== "function") return;
    window.gtag("event", name, parameters);
  }

  function parametersFor(anchor, url, app) {
    const text = normaliseText(anchor && anchor.textContent) || normaliseText(anchor && anchor.getAttribute("aria-label"));
    const parameters = {
      page: window.location.pathname,
      url: url.href,
      link_text: text,
    };
    if (app) parameters.app = app;
    return parameters;
  }

  function trackLink(name, anchor, app) {
    const url = new URL(anchor ? anchor.href : window.location.href, window.location.href);
    sendEvent(name, parametersFor(anchor, url, app));
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!anchor) return;

    const url = new URL(anchor.getAttribute("href"), window.location.href);
    const name = eventNameFor(anchor, url);
    if (!name) return;

    const app = name === "click_google_play" || name === "click_app_store" ? inferApp(anchor) : undefined;
    sendEvent(name, parametersFor(anchor, url, app));
  });

  // Programmatic API for future components; normal links are tracked automatically above.
  window.analytics = Object.freeze({
    trackGooglePlay: function (app, anchor) { trackLink("click_google_play", anchor, app); },
    trackAppStore: function (app, anchor) { trackLink("click_app_store", anchor, app); },
    trackSupportEmail: function (anchor) { trackLink("click_support_email", anchor); },
    trackGithub: function (anchor) { trackLink("click_github", anchor); },
    trackPrivacyPolicy: function (anchor) { trackLink("click_privacy_policy", anchor); },
    trackTermsOfUse: function (anchor) { trackLink("click_terms_of_use", anchor); },
  });
})();
