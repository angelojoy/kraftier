# Kraftier rules

Claude reads these in every project. A project's own `CLAUDE.md` wins if the two disagree.
The `/kraftier` command sets up, checks and updates this kit.

## Before building anything you can see
0. **Check who has done it before.** Before building a feature or screen, look at the apps that already do it. Say what they get right, what they get wrong, and how ours will be better. Then build.
1. Look at what the project is already built with (`package.json`, or the iOS project files). **Use what's there.** Don't add a second animation library if one is already in use.
2. Read the project's `CLAUDE.md`, and its `design/` folder if it has one.
3. If the project has no `CLAUDE.md`, suggest `/kraftier start`.

## Which tool for which job
| Job | Use |
|---|---|
| New product or app, or "what's next?" | `/craft` if installed (design process), then the rows below |
| Landing page or company website | `design-taste-frontend`, `impeccable` |
| App screens, components, polish | `emil-design-eng`, `impeccable`, `apple-design` |
| Build a new animation | `animate`, then `choreograph` if several things move together |
| Scrolling effects, timelines, pinned sections | `gsap-scrolltrigger`, `gsap-timeline`, `gsap-react` |
| Drag, swipe, bottom sheets | `gestures`, `interrupt-ui` |
| Websites on a phone | `mobile-native`, plus `web-haptics` for vibration feedback |
| React Native / Expo apps | `animate-expo` |
| Native iOS (Swift) | `write-swift` |
| Check motion that already exists | `review-animations`, `userinterface-wiki` (includes the 12 principles of animation), `remove-animations` if it feels slow |
| Check a whole project's motion | `improve-animations`, `find-animation-opportunities` |
| Something stutters or jumps | `animation-performance`, `fix-layout-shift` |
| Try to break a screen with bad data | `break-ui` |
| Don't know what an effect is called | `animation-vocabulary` |
| A Figma link, or design ↔ code | Figma MCP |
| How does this library work? | Context7 MCP. Don't guess from memory. |
| Motion library questions | Motion AI Kit MCP |
| Feedback the user clicked on in the browser | Agentation MCP |

## Motion defaults
- React or Next.js: **Motion** (`motion`). Lots of scroll or timeline work, or GSAP already in the project: **GSAP**. 3D: **Three.js**. Text that morphs: **torph**. A button that turns into a menu: **bloom-menu**.
- Animate `transform` and `opacity`. Avoid animating width, height, top or left.
- Every animation must respect `prefers-reduced-motion` and must be interruptible (it can change direction halfway).
- Every animation needs a reason: to explain, guide or give feedback. If it has none, cut it.

## Tuning tools are for building, not for users
**DialKit**, **InterfaceKit** and **Agentation** help while you work. They must never show up for real users.
- Show them only in development: `process.env.NODE_ENV === 'development'`.
- Once DialKit values are tuned, write the final numbers into the code and remove the dial.
- Agentation uses the PolyForm Shield license. It's fine for your own projects, but you can't use it to build a product that competes with it.

## Installing packages
Check that a package exists on npm and read its README (or ask Context7) before installing it. Ask before adding a package the project doesn't already use.

## "Done" means
Before saying UI work is finished, check it at phone width and desktop width, with reduced motion turned on. Run `review-animations` on any new motion. Say what you didn't check.

## Learning
When I say "remember this" or "add to my rules", use `/kraftier learn`.
