<img src="brand/fox-face.png" width="96" alt="Kraftier: a papercraft fox">

# Kraftier

**A starter kit that makes Claude Code a better design partner.** It gives Claude a set of rules, picks the right tool for each job, and remembers what you learn.

👉 **[Open the site](https://angelojoy.github.io/kraftier/)** · 📖 **[How it works](https://angelojoy.github.io/kraftier/guide.html)**: browse by Web, Mobile, Animation and more, then copy what you need.

- ⭐ **Save** what you use a lot. It waits in the *Saved* tab (in your browser).
- ⌘K **Quick copy**: type a few letters, press Enter, done.
- ✅ **Starting a project?** Follow the 6 steps; each one ticks off as you copy it.

Made for people who design and build websites and apps and care about how they *feel*: motion, polish, small details.

---

## The idea in 30 seconds

Think of Claude as a new teammate who is very smart but has never worked with you.

| Part | Think of it like | What it does |
|---|---|---|
| **Rules** | The note you give a new teammate on day one | Tells Claude how you like to work, in every project |
| **Skills** | Recipe cards | Step-by-step know-how for one job, like "build an animation" |
| **MCP servers** | Plugs | Connect Claude to other apps, like Figma or up-to-date docs |
| **Libraries** | Lego sets | Code your project uses, like Motion for animation |
| **`/kraftier`** | A setup button | Sets all of the above up in whatever project you're in |

---

## Set it up (5 minutes)

You need [Claude Code](https://claude.com/claude-code) installed.

**1. Get the kit**
```bash
git clone https://github.com/angelojoy/kraftier.git ~/kraftier
```
> Put it somewhere with no spaces in the folder path.

**2. Run the installer**
```bash
bash ~/kraftier/install.sh
```
This does two things:
- connects the `/kraftier` command to Claude
- adds the rules to your `~/.claude/CLAUDE.md` (your old file is backed up first)

**3. Tell Claude who you are**

Open `~/.claude/CLAUDE.md` and fill in the "About me" part at the top.

**4. Try it**

Open any project in Claude Code and type:
```
/kraftier status
```
It shows what's installed and what's missing, and how to fix each one.

---

## The commands

| Type this | What happens |
|---|---|
| `/kraftier start` | Sets up the project you're in. Works out what it's built with, writes a project rules file, suggests tools. |
| `/kraftier retrofit` | For a project you already have. Same as start, plus a check of the motion and design with a list of fixes. |
| `/kraftier status` | Checks your setup and tells you what's missing. |
| `/kraftier learn …` | Saves something you learned. If it's a rule, it offers to add it to your rules. |
| `/kraftier add-tool …` | Adds a new tool to the kit, the dashboard and the rules. |
| `/kraftier open` | Opens the site from your own folder. |

---

## What's in here

| File or folder | What it is |
|---|---|
| [`index.html`](index.html) | The site. It's online at GitHub Pages, or you can open it straight from the folder. |
| [`brand.html`](brand.html) | The logo: live version, colours, do's and don'ts, downloads. |
| [`assets/data.js`](assets/data.js) | Everything the site shows: categories, prompts, tools. Add things here. |
| [`assets/config.js`](assets/config.js) | Site settings, including usage stats (off until you switch them on). |
| [`docs/tracking.md`](docs/tracking.md) | How to see how many people use the kit. |
| [`rules/rules.md`](rules/rules.md) | The rules Claude follows in every project. |
| [`rules/about-me.example.md`](rules/about-me.example.md) | A fill-in-the-blanks "about me" for your own rules file. |
| [`kraftier/`](kraftier/) | The `/kraftier` command itself. |
| [`tools/`](tools/) | A page for every tool: what it does, when to use it, how to install it. |
| [`prompts.md`](prompts.md) | Ready-made prompts to copy and paste. |
| [`learning-log.md`](learning-log.md) | Notes on what I learned, by date. |
| [`install.sh`](install.sh) | The installer. |

---

## Keeping it up to date

The **`.md` files** are the full guides. The **site** reads its content from **`assets/data.js`**.

- **Change things with `/kraftier`** (`learn`, `add-tool`) and it updates both.
- **Edit a `.md` file by hand** and the site *won't* change by itself. Ask Claude to "sync the Kraftier site", or edit `assets/data.js` yourself.

## Publishing the site

1. Push this folder to a GitHub repo.
2. On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**.
3. A minute later it's live at `https://<username>.github.io/kraftier/`.

To see how many people use it, read [docs/tracking.md](docs/tracking.md).

## Credits

Kraftier only points to these tools. It doesn't include their code. All credit goes to their makers. Each tool's page in [`tools/`](tools/) links to its source and license.

## License

MIT. See [LICENSE](LICENSE).
