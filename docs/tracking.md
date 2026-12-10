# Seeing who uses ClaudeCraft

There are two places people use the kit: **the website** (GitHub Pages) and **the GitHub repo** (downloading or cloning it). Each one is counted differently.

## 1. The repo: free and built in

On your repo, go to **Insights → Traffic**. You'll see:

| What | Meaning |
|---|---|
| **Views** / **Unique visitors** | People who looked at the repo on GitHub |
| **Clones** / **Unique cloners** | People who downloaded it with `git clone` |
| **Referring sites** | Where they came from (LinkedIn, X, Google…) |
| **Popular content** | Which files they read |

⚠ GitHub only keeps the last **14 days**. To keep a history, ask Claude: *"Save this week's ClaudeCraft traffic to docs/stats.md"*, or set up a weekly scheduled task to do it.

**Stars** and **forks** (top of the repo) show who bookmarked or copied the kit.

**Zip downloads** aren't counted by GitHub. If you want an exact download number, publish a **Release** and attach the zip. GitHub counts each release download. Then point the site's "Download kit" button at the release.

## 2. The website: already on (PostHog)

Stats go to the PostHog project in `assets/config.js`. Every event carries `site = claudecraft`, so filter by that if the project also holds other data. No cookies are used (`persistence: memory`), so each visit counts as a new visitor.

### What's counted

These events are sent:

| Event | When |
|---|---|
| page view | Someone opens the site |
| `open_category` | They open a category, like *Animation* |
| `copy` | They copy something, with the item's id (e.g. `prompt-build-animation`) |
| `open_item` | They open an item's details |
| `download_file` / `download_kit` | They download a file or the whole kit |
| `open_link` | They click through to a tool's website |
| `save` / `unsave` | They star or unstar an item |
| `palette_open` / `palette_use` | They use ⌘K quick copy |

It **never** records what people type in search, and never records names or emails.

### Switching service

You can swap to another service at any time:

| Service | Good because | Cost |
|---|---|---|
| **PostHog** (recommended) | Charts of exactly which prompts get copied. Claude can read it for you ("what got copied most this week?"). Runs without cookies here. | Free up to 1M events/month |
| **GoatCounter** | Very simple, open source, no cookies. | Free for personal use |

### How to set a service
1. Make an account and a project.
2. Open `assets/config.js` and fill in one line:
   ```js
   analytics: { provider: "posthog", key: "phc_your_project_key", host: "https://us.i.posthog.com" },
   ```
   or
   ```js
   analytics: { provider: "goatcounter", code: "your-site-name" },
   ```
3. Push to GitHub. Stats start immediately. Opening the site from your own folder never counts.

### Be upfront
The site footer tells visitors that usage is counted anonymously. It appears automatically whenever stats are on.
