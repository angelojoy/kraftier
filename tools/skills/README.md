# Skills

**What a skill is:** A recipe card for Claude. It's a folder with a `SKILL.md` file that teaches Claude how to do one job well.
**Where they live:** `~/.claude/skills/`. Every project can use them.
**How to use one:** Type `/skill-name`, or just describe the job and Claude picks the matching skill.

> Typing the name (`/animate`) is the only *guaranteed* way to use a skill. Otherwise Claude decides whether it fits.

These are the skills ClaudeCraft's rules refer to. ClaudeCraft doesn't include them; get each one from its maker.

## Install most skills
Many skills install with the `skills` tool:
```bash
npx skills add <github-user>/<repo>
```
Or copy the skill's folder into `~/.claude/skills/`.

---

## Designing screens
| Skill | What it does |
|---|---|
| `impeccable` | Critiques and improves any screen: layout, type, colour, spacing, accessibility. |
| `emil-design-eng` | Small details that make UI feel great: press states, popovers, transitions. |
| `apple-design` | Apple-style motion, materials and typography for the web. |
| `design-taste-frontend` | Builds websites that don't look "AI-made". |

## Making things move
| Skill | What it does |
|---|---|
| `animate` | Builds an animation step by step: should it move, how, how fast, how it stops. |
| `choreograph` | Makes several things move together as one, like a staggered list. |
| `gestures` | Drag, swipe and sheets that follow your finger. |
| `interrupt-ui` | Makes sure animations can be stopped or reversed halfway. |
| `animate-expo` | Animation for React Native / Expo apps. |
| `animation-vocabulary` | Tells you the name of an effect you can only describe. |

## GSAP (official, by GreenSock)
| Skill | What it does |
|---|---|
| `gsap-core` | The basics: `to`, `from`, easing, stagger. |
| `gsap-react` | Using GSAP safely in React. |
| `gsap-scrolltrigger` | Scroll-linked animation and pinning. |
| `gsap-timeline` | Sequencing animations. |
| `gsap-plugins` | Flip, Draggable, SplitText and more. |
| `gsap-performance` | Keeping GSAP smooth. |
| `gsap-utils`, `gsap-frameworks` | Helpers; Vue and Svelte. |

## Checking and fixing
| Skill | What it does |
|---|---|
| `review-animations` | Reviews existing motion and says what to fix. |
| `userinterface-wiki` | 150+ UI rules, including the **12 principles of animation**. By Raphael Salaja, MIT. `npx skills add raphaelsalaja/userinterface-wiki` |
| `improve-animations` | Audits a whole project's motion and writes a plan. |
| `find-animation-opportunities` | Finds places that *should* move (and rejects the rest). |
| `remove-animations` | Removes motion that slows things down. |
| `animation-performance` | Fixes stuttering animations. |
| `fix-layout-shift` | Stops content jumping around while loading. |
| `break-ui` | Tests a screen with nasty data: long names, empty lists, emoji. |
| `mobile-native` | Makes a website feel like a real app on a phone. |

## Process
| Skill | What it does |
|---|---|
| `craft` | A full design process: brief → principles → two directions → build → case study. |
| `claudecraft` | This kit's own command. It sets up projects, checks your setup and saves what you learn. |
