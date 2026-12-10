# bloom-menu

**In one line:** A button that smoothly *turns into* its menu.
**Think of it like:** A bud opening into a flower. The button stretches and reshapes into the menu instead of a menu just popping up.

## Use it when
- You have a "more" (•••) button or action menu and want it to feel special.

## Skip it when
- It's a plain dropdown in a dense tool. Fancy menus slow down power users.

## Install
```bash
npm install bloom-menu framer-motion
```
Needs React 18+.

## Tiny example
```tsx
import { Menu } from "bloom-menu";

<Menu.Root>
  <Menu.Container buttonSize={48} menuWidth={200} menuRadius={12}>
    <Menu.Trigger>•••</Menu.Trigger>
    <Menu.Content>
      <Menu.Item onSelect={() => {}}>Edit</Menu.Item>
      <Menu.Item onSelect={() => {}}>Delete</Menu.Item>
    </Menu.Content>
  </Menu.Container>
</Menu.Root>
```
Presets: `animation="snappy" | "gentle" | "relaxed"`.

**Made by:** Josh Puckett · **License:** MIT · **Link:** [github.com/joshpuckett/bloom](https://github.com/joshpuckett/bloom)
