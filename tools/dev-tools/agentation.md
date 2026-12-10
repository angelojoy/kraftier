# Agentation

**In one line:** Click on parts of your page, write notes on them, and send the notes to Claude.
**Think of it like:** Sticky notes on your website that Claude can read, including exactly which bit of code each one points at.

## Use it when
- Saying "the second card, the gap under the title" in words is slow. Just click it and write "too big".

## Two parts
1. **The toolbar** (this package) goes in your app.
2. **The MCP server** lets Claude read the notes directly. See [Agentation MCP](../mcp-servers/agentation-mcp.md). Without it you can still copy and paste the notes.

## Rules
- **Building only.** Install it as a dev dependency and show it only in development.
- **License: PolyForm Shield.** Free for your projects, but you can't build a product that competes with it.

## Install
```bash
npm install agentation -D
```

## Tiny example
```tsx
import { Agentation } from "agentation";

{process.env.NODE_ENV === "development" && (
  <Agentation endpoint="http://localhost:4747" />
)}
```

**Made by:** Benji Taylor · **License:** PolyForm Shield 1.0 · **Link:** [agentation.com](https://agentation.com)
