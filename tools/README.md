# Tools

Every tool in the kit, grouped by type. Click a name for its page: what it does, when to use it, how to install it, and a tiny example.

## How the types differ
| Type | Lives where | Install once or per project? |
|---|---|---|
| **Libraries** | Inside a project (`package.json`) | Per project |
| **Dev tools** | Inside a project, only while building | Per project |
| **MCP servers** | In Claude Code's settings | Once, for every project |
| **Skills** | `~/.claude/skills/` | Once, for every project |

## Libraries: code that ships with your app
| Tool | One line |
|---|---|
| [Motion](libraries/motion.md) | Main animation library for React |
| [GSAP](libraries/gsap.md) | Timelines and scroll animation |
| [Three.js](libraries/three.md) | 3D on the web |
| [torph](libraries/torph.md) | Text that morphs into new text |
| [bloom-menu](libraries/bloom-menu.md) | A button that turns into its menu |
| [web-haptics](libraries/web-haptics.md) | Phone vibration feedback on the web |

## Dev tools: only while building, never for users
| Tool | One line |
|---|---|
| [DialKit](dev-tools/dialkit.md) | Live sliders to tune animation values |
| [InterfaceKit](dev-tools/interface-kit.md) | Click an element and restyle it, then hand the change to Claude |
| [Agentation](dev-tools/agentation.md) | Leave notes on your page for Claude |

## MCP servers: plugs that connect Claude to other things
| Tool | One line |
|---|---|
| [Context7](mcp-servers/context7.md) | Up-to-date docs for any library |
| [Motion AI Kit](mcp-servers/motion-ai-kit.md) | Motion's own docs and examples for Claude |
| [Agentation MCP](mcp-servers/agentation-mcp.md) | Claude reads your Agentation notes |
| [Figma](mcp-servers/figma.md) | Figma ↔ code |
| [Pencil](mcp-servers/pencil.md) | A design canvas Claude can draw in |
| [Dessn](mcp-servers/dessn.md) | Your real app as live frames on a canvas (optional) |

## Skills: recipe cards for Claude
See [skills/README.md](skills/README.md).
