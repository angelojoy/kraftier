# InterfaceKit

**In one line:** Click anything on your page and change its look (colour, spacing, font) with simple controls.
**Think of it like:** Figma's side panel, but on your real website.

## Use it when
- You want to tweak spacing, type or colours by eye, then hand the changes to Claude.

## How it works
1. Click the paintbrush button in the corner.
2. Click any element and change it.
3. Press **Copy as prompt** and paste it to Claude, who makes the change in your code.

## Rules
- **Building only.** It switches itself off in production, but still wrap it in a development check.

## Install
```bash
npm install interface-kit
```
Needs React 19+.

## Tiny example
```tsx
import { InterfaceKit } from "interface-kit/react";

{process.env.NODE_ENV === "development" && <InterfaceKit />}
```

**Made by:** Josh Puckett · **License:** MIT · **Link:** [github.com/joshpuckett/interfacekit](https://github.com/joshpuckett/interfacekit)
