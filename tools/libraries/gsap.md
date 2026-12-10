# GSAP

**In one line:** A powerful animation library, best at timelines and scroll effects.
**Think of it like:** A video editor timeline for your website. You line up animations one after another, or tie them to scrolling.

## Use it when
- Animations follow scrolling: parallax, pinned sections, "scrubbing" as you scroll.
- You need a long sequence: this, then that, then those three together.
- You're animating SVG drawings or text.
- The project already uses GSAP.

## Skip it when
- It's a simple React app and Motion already does the job.

## Install
```bash
npm install gsap
```

## Tiny example
```js
import gsap from "gsap";

gsap.to(".box", { x: 200, duration: 0.6, ease: "power2.out" });
```

## Helpful extras
- Skills: `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-plugins`, `gsap-performance`

**Made by:** GreenSock (now part of Webflow) · **License:** GSAP Standard "no charge" license · **Link:** [gsap.com](https://gsap.com)
