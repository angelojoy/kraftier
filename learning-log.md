# Learning log

Newest first. Add notes by hand, or with `/kraftier learn …`.

## 2026-12-12
- **Look before you build.** Every feature has been tried by someone. Study how they did it, name what's good and what's broken, and decide how yours beats it. Copying is a floor, not a goal.

## 2026-12-10
- **Install design tools "Global", not "Project".** Tools you want in every project (Motion AI Kit, Context7, Pencil) belong at the global level. "Project" only installs into the one folder the terminal happens to be in.
- **Motion that feels good is mostly restraint.** Keyboard actions (⌘K, search) never animate. Things you do now and then (switching tabs, saving, the details sheet) get short, purposeful motion. Exits are faster than entrances.
- **Test copy buttons with real clicks.** Browsers only allow copying after a real tap or click, so a script-triggered test fails even when the button works.
- **A static site on GitHub Pages is enough to start.** No server or accounts needed. The same files work from the folder and online. Content lives in `assets/data.js`, so updating it doesn't mean touching the design.
- **Measure what matters:** which prompts get copied, not just page views. GitHub Insights only keeps 14 days.
- **Skills don't always switch on by themselves.** Claude uses one when it thinks it fits. Typing `/skill-name` is the only sure way.
- **Libraries are per project; skills and MCP servers can be for every project.** Add MCP servers with `--scope user`.
- **Tuning tools (DialKit, InterfaceKit, Agentation) are for building only.** Show them only in development and never ship them.
- **Check the real source.** The "12 principles of animation" skill now lives inside Raphael Salaja's `userinterface-wiki` skill. The library list I started from also credited some tools to the wrong person, so always check the npm page.
- Set up Kraftier: shared rules, the `/kraftier` command, tool pages and this log.
