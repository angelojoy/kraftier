# web-haptics

**In one line:** Makes a phone vibrate gently when you tap things on a website.
**Think of it like:** The little "tick" you feel in apps, now on the web too.

## Use it when
- Something on a phone should *feel* confirmed: a success, a toggle, an error.

## Skip it when
- Every tap. Too much buzzing is annoying. Use it for moments that matter.

## Install
```bash
npm install web-haptics
```

## Tiny example
```tsx
import { useWebHaptics } from "web-haptics/react";

const { trigger } = useWebHaptics();
<button onClick={() => trigger("success")}>Save</button>
```
Presets: `success`, `nudge`, `error`, `buzz`. On computers it does nothing, without errors.

## Helpful extras
- Skill: `mobile-native`

**Made by:** Lochie Axon · **License:** MIT · **Link:** [haptics.lochie.me](https://haptics.lochie.me)
