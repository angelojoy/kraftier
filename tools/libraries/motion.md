# Motion

**In one line:** The main library for animating things in React (and plain JavaScript).
**Think of it like:** A remote control for movement. You say "go here, this fast, with this bounce," and it handles the rest.

## Use it when
- You're building in React or Next.js and something should move, fade, slide or spring.
- You want things to animate in and out as they appear and disappear.
- You want drag, hover and tap animations.

## Skip it when
- The project already uses GSAP for everything. Stick with one.

## Install
```bash
npm install motion
```

## Tiny example
```tsx
import { motion } from "motion/react";

<motion.div animate={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 12 }} />
```

## Helpful extras
- Skills: `animate`, `choreograph`, `gestures`, `review-animations`
- MCP: [Motion AI Kit](../mcp-servers/motion-ai-kit.md)

**Made by:** Matt Perry · **License:** MIT · **Link:** [motion.dev](https://motion.dev)
