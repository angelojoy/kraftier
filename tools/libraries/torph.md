# torph

**In one line:** Smoothly morphs one piece of text into another.
**Think of it like:** Letters sliding into place when a word changes, like "Saving" turning into "Saved".

## Use it when
- A button or label changes its words and you want the change to feel smooth.

## Skip it when
- The text changes all the time, like a live counter. Constant motion gets tiring.

## Install
```bash
npm install torph
```

## Tiny example
```tsx
import { TextMorph } from "torph/react";

<TextMorph>{saved ? "Saved" : "Saving"}</TextMorph>
```
Works with React, Vue, Svelte and plain JavaScript.

**Made by:** Lochie Axon · **License:** MIT · **Link:** [torph.dev](https://torph.dev)
