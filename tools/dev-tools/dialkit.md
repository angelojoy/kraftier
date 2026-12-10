# DialKit

**In one line:** Adds live sliders to your app so you can tune animation and design values while it runs.
**Think of it like:** A sound mixing desk, but for your UI. Slide "bounce" up and down and watch it change instantly.

## Use it when
- You're not sure if a spring should be bouncier, or a corner rounder. Stop guessing and feel it.

## Rules
- **Building only.** Users must never see it.
- When you're happy, keep the final numbers in your code and remove the dial.

## Install (React)
```bash
npm install dialkit motion
```

## Tiny example
```tsx
import { DialRoot, useDialKit } from "dialkit";
import "dialkit/styles.css";

const v = useDialKit("Card", { radius: [24, 0, 64] }); // [start, min, max]
<div style={{ borderRadius: v.radius }} />
<DialRoot />
```
Optional: add its Vite or Next.js plugin and the panel can **save tuned values straight into your code**. That helper runs only in development.

Also works with Solid, Svelte, Vue, Lit and plain JavaScript.

**Made by:** Josh Puckett · **License:** MIT · **Link:** [github.com/joshpuckett/dialkit](https://github.com/joshpuckett/dialkit)
