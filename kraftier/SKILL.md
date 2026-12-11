---
name: kraftier
description: Set up, audit and keep up to date the user's AI design-engineering kit (Kraftier): shared rules, the right skills/MCPs/libraries per project, a toolbox, and a learning log. Use when the user types /kraftier, asks to set up rules for a project, start a project "the Kraftier way", check their Claude setup, retrofit an existing project with their tools, add a new tool or skill to their toolbox, sync the Kraftier dashboard, or says "remember this / add to my rules".
---

# Kraftier

## Where things are
This skill folder sits inside the Kraftier repo. Find the repo root first:
`REPO=$(dirname "$(readlink ~/.claude/skills/kraftier || echo ~/.claude/skills/kraftier)")`

| Path | What |
|---|---|
| `$REPO/rules/rules.md` | Shared rules. `~/.claude/CLAUDE.md` imports them with an `@` line. |
| `~/.claude/CLAUDE.md` | The user's private "About me" plus the import line. Not in the repo. |
| `$REPO/tools/` | One page per tool, plus `tools/README.md` (index) and `tools/skills/README.md`. |
| `$REPO/prompts.md` | Copy-paste prompts. |
| `$REPO/learning-log.md` | Dated notes. |
| `$REPO/guide.html` | The plain-words How it works page. Update it when commands, tools or setup steps change. |
| `$REPO/index.html` + `assets/` | The site. Content is in `assets/data.js` (categories, path, items); settings in `assets/config.js`. |
| `templates/project-CLAUDE.md` | Template for a project's rules file (next to this file). |

`/craft` (if installed) is the design *process*. Kraftier is the *tools and rules*. Suggest `/craft` for a new project with no `design/` folder.

Write for a 15-year-old: short sentences, plain words, an analogy where it helps. The repo may be public, so never put private details (emails, client names, secrets) into repo files. Personal things go in `~/.claude/CLAUDE.md`.

## Commands
The user types `/kraftier` and optionally a command. With no command: `start` if the current folder has no `CLAUDE.md`, otherwise `status`.

### `start`: set up the current project
1. Work out the stack from `package.json` (motion, framer-motion, gsap, three, next, vite, expo, react-native, tailwind) or Xcode/Swift files. Report it in 3–4 lines.
2. Read `~/.claude/CLAUDE.md`, `$REPO/rules/rules.md` and the project's `CLAUDE.md` if there is one.
3. Draft a project `CLAUDE.md` from `templates/project-CLAUDE.md`. If one exists, propose additions only. Never overwrite it.
4. Recommend tools from `$REPO/tools/`, matched to the stack. Group them as: already there / recommended / skip, with a reason for each.
5. Ask before installing anything. Dev tools are shown only in development.
6. Name the 3–5 most useful skills for this project and one good first prompt from `prompts.md`.

### `retrofit`: upgrade an existing project
Do `start`, then a read-only audit: `improve-animations` (motion), `impeccable` (UI), `find-animation-opportunities`, and layout-shift risks for web apps. Write the results to `design/kraftier-audit.md` in the project, biggest impact first, and ask which to do.

### `status`: check the setup
Report as a checklist:
- `~/.claude/CLAUDE.md` exists and contains the `@…/rules/rules.md` line, and that file exists
- `~/.claude/skills/kraftier` points to `$REPO/kraftier`
- every skill named in `tools/skills/README.md` is in `~/.claude/skills/`
- every MCP server in `tools/README.md` appears in `claude mcp list`
For each missing item, give the exact command from its tool page. Don't install without asking.

### `learn <note>`: save something learned
1. Add it to `$REPO/learning-log.md` under today's date (newest first).
2. If it's a rule (always / never / prefer), propose the exact line for `$REPO/rules/rules.md`. If the user agrees, add it there.
3. If it's a design lesson, suggest `~/.claude/craft/playbook.md` instead (if `/craft` is installed).
4. Run **sync**.

### `add-tool <name>`: add a tool, skill or MCP
Look it up (npm with `npm view <pkg>`, its README, or Context7). Check the author, license and install command. Then:
1. Create `$REPO/tools/<type>/<name>.md` using the same layout as the other tool pages (one line, think of it like, use it when, skip it when, install, tiny example, made by / license / link).
2. Add it to `tools/README.md`, and as an item in `assets/data.js` in the right categories.
3. Add a row to `rules/rules.md` if it changes which tool to use for a job.
4. Run **sync**. Ask before installing it.

### `sync`: update the site
Update `$REPO/assets/data.js` to match the `.md` files. Each tool page, prompt and command is one item (id, type, cats, title, desc, like, copy, doc, link, file, by, license). Categories: start, web, mobile, motion, polish, setup. Set `updated` to today and add a `changelog` line. Then bump the `?v=` tag on every asset link in `index.html`, `brand.html` and `guide.html` (use the short git hash) so browsers fetch the new files. Check the syntax: `node -e "global.window={};require('$REPO/assets/data.js');console.log(window.CC_DATA.items.length)"`.

### `open`
`open "$REPO/index.html"`, or the live site if the repo has GitHub Pages on.
