/* Site settings. */
window.CC_CONFIG = {
  // Your GitHub "username/repo". Used for the download and "view on GitHub" links.
  repo: "angelojoy/claudecraft",
  branch: "main",

  /* Usage stats. Set provider to null to turn tracking off.
       "posthog"     → { key: "phc_…", host: "https://eu.i.posthog.com" }   (no cookies)
       "goatcounter" → { code: "yourname" }
     Counted: page visits, categories opened, items copied/saved/opened, downloads.
     Never counted: search text, names, emails. Opening the site from your own folder never counts.
     The PostHog project key is meant to be public (it can only send events, not read them). */
  analytics: {
    provider: "posthog",
    key: "phc_rjRqo82M9UxBYLKjdoqBC3Lxmzb9BizHeJYexPJmZhTw",
    host: "https://eu.i.posthog.com",
    site: "claudecraft", // every event is tagged with this, so you can filter it in PostHog
  },
};
