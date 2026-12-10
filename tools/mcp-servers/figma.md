# Figma MCP

**In one line:** Lets Claude read your Figma designs and turn them into code, and push designs back into Figma.
**Think of it like:** A bridge between your Figma file and your code.

## Use it when
- You paste a Figma link and say "build this".
- You want your design tokens or components to match in both places.

## Install
In the Claude desktop app, turn on the Figma connector. In Claude Code:
```bash
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```
Then sign in when it asks.

**Made by:** Figma · **Link:** [help.figma.com, search "Figma MCP server"](https://help.figma.com)
