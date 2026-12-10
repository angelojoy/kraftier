# Agentation MCP

**In one line:** Lets Claude read the notes you leave on your page with the [Agentation toolbar](../dev-tools/agentation.md).
**Think of it like:** The mailbox where your sticky notes arrive for Claude.

## Install (once, for all projects)
```bash
claude mcp add --scope user agentation -- npx -y agentation-mcp server
```
Restart Claude Code afterwards. Check it with `npx agentation-mcp doctor`.

## Then, in your app
```tsx
<Agentation endpoint="http://localhost:4747" />
```
Leave a test note and ask Claude to "read my pending Agentation notes" to check it works.

**Made by:** Benji Taylor · **License:** PolyForm Shield 1.0 · **Link:** [agentation.com/mcp](https://agentation.com/mcp)
