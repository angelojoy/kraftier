/* Kraftier content.
   Everything the site shows lives here. To add something, copy an item and change it.
   /kraftier sync keeps this in step with the .md files.

   Item fields:
     id      unique, lowercase-with-dashes (used in links and stats)
     type    Prompt | Command | Skill | Library | Dev tool | MCP | File
     cats    one or more of: start, web, mobile, motion, polish, setup
     title   short name
     desc    one plain sentence: what it does
     like    optional "think of it like…"
     copy    optional text the Copy button copies
     doc     optional link to the full page in this repo
     link    optional link to the maker's site
     file    optional file in this repo people can download
     by, license  optional credit
*/
window.CC_DATA = {
  updated: "2026-12-12",

  categories: [
    { id: "start",  label: "Start here", blurb: "What to type on day one of a new project." },
    { id: "web",    label: "Web design",      blurb: "Websites, landing pages and app screens." },
    { id: "mobile", label: "Mobile",          blurb: "Phones: touch, gestures, haptics, native apps." },
    { id: "motion", label: "Animation",       blurb: "Making things move, and move well." },
    { id: "polish", label: "Review & polish", blurb: "Checking, critiquing and fixing before you ship." },
    { id: "setup",  label: "Setup & tools",   blurb: "Install once, use in every project." },
  ],

  // The guided path on the home page.
  path: [
    { step: "Open your project in Claude Code", copy: "claude", note: "Run it inside your project folder." },
    { step: "Define the idea before the UI", copy: "/craft start", note: "Brief, principles, two directions." },
    { step: "Set up rules and tools", copy: "/kraftier start", note: "Works out your stack and suggests tools." },
    { step: "Add your animation library", copy: "npm install motion", note: "Or GSAP if you need scroll and timelines." },
    { step: "Build with a good prompt", copy: "Use /animate to build [the thing]. Use the motion library already in this project, respect reduced motion, and add a DialKit panel (development only) so I can tune it live.", note: "More prompts in each category." },
    { step: "Check it before you ship", copy: "Run /review-animations and /break-ui on [screen]. Check phone and desktop width with reduced motion on.", note: "Catch problems before users do." },
  ],

  items: [
    // ── Start a project ──────────────────────────────────────────
    { id: "cmd-kraftier-start", type: "Command", cats: ["start"], title: "/kraftier start", desc: "Sets up the project you're in: works out its stack, writes its rules, suggests tools.", copy: "/kraftier start", doc: "kraftier/SKILL.md" },
    { id: "cmd-kraftier-retrofit", type: "Command", cats: ["start", "polish"], title: "/kraftier retrofit", desc: "For a project you already have. Sets it up, then audits motion and UI and lists fixes.", copy: "/kraftier retrofit", doc: "kraftier/SKILL.md" },
    { id: "cmd-craft-start", type: "Command", cats: ["start"], title: "/craft start", desc: "A design process for new products: brief, principles, two directions, then build.", like: "Sketching before painting.", copy: "/craft start" },
    { id: "cmd-kraftier-status", type: "Command", cats: ["start", "setup"], title: "/kraftier status", desc: "Checks your setup and tells you what's missing and how to fix it.", copy: "/kraftier status" },
    { id: "cmd-kraftier-learn", type: "Command", cats: ["setup"], title: "/kraftier learn …", desc: "Saves something you learned. If it's a rule, it offers to add it to your rules.", copy: "/kraftier learn " },
    { id: "cmd-kraftier-add-tool", type: "Command", cats: ["setup"], title: "/kraftier add-tool …", desc: "Adds a new tool to the kit: its own page, this site and the rules.", copy: "/kraftier add-tool " },
    { id: "file-project-template", type: "File", cats: ["start"], title: "Project rules template", desc: "A fill-in-the-blanks CLAUDE.md for one project: stack, design direction, tools.", file: "kraftier/templates/project-CLAUDE.md" },

    // ── Web design ───────────────────────────────────────────────
    { id: "prompt-polish-screen", type: "Prompt", cats: ["web", "polish"], title: "Polish a screen", desc: "Get a critique ordered by impact, then the top fixes made.", copy: "Use /impeccable and /emil-design-eng to critique [screen]. List problems from biggest to smallest, then fix the top 5. Check it at phone and desktop width." },
    { id: "prompt-landing-page", type: "Prompt", cats: ["web"], title: "Build a landing page", desc: "A site that doesn't look AI-made, with one considered hero moment.", copy: "Use /design-taste-frontend to build a landing page for [product]. Plain copy, one strong hero, real content, and only motion with a purpose. Check phone and desktop." },
    { id: "skill-design-taste", type: "Skill", cats: ["web"], title: "design-taste-frontend", desc: "Builds websites that look professional, not templated.", copy: "/design-taste-frontend", doc: "tools/skills/README.md" },
    { id: "skill-impeccable", type: "Skill", cats: ["web", "polish"], title: "impeccable", desc: "Critiques and improves any screen: layout, type, colour, spacing, accessibility.", like: "A senior designer looking over your shoulder.", copy: "/impeccable", doc: "tools/skills/README.md" },
    { id: "skill-emil", type: "Skill", cats: ["web", "polish"], title: "emil-design-eng", desc: "The small details that make UI feel great: press states, popovers, transitions.", copy: "/emil-design-eng", doc: "tools/skills/README.md" },
    { id: "skill-apple-design", type: "Skill", cats: ["web", "mobile"], title: "apple-design", desc: "Apple-style motion, materials and typography for the web.", copy: "/apple-design", doc: "tools/skills/README.md" },
    { id: "devtool-interfacekit", type: "Dev tool", cats: ["web", "polish"], title: "InterfaceKit", desc: "Click an element, restyle it, then hand the change to Claude. Building only.", like: "Figma's side panel on your real site.", copy: "npm install interface-kit", doc: "tools/dev-tools/interface-kit.md", link: "https://www.npmjs.com/package/interface-kit", by: "Josh Puckett", license: "MIT" },
    { id: "mcp-figma", type: "MCP", cats: ["web", "setup"], title: "Figma MCP", desc: "Paste a Figma link and Claude builds it. Works both ways.", like: "A bridge from design to code.", copy: "claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp", doc: "tools/mcp-servers/figma.md", by: "Figma" },
    { id: "skill-fix-layout-shift", type: "Skill", cats: ["web", "polish"], title: "fix-layout-shift", desc: "Stops content jumping around while the page loads.", copy: "/fix-layout-shift", doc: "tools/skills/README.md" },

    // ── Mobile ───────────────────────────────────────────────────
    { id: "prompt-mobile-feel", type: "Prompt", cats: ["mobile"], title: "Make it feel good on a phone", desc: "Fix the small things that make a website feel like a website on a phone.", copy: "Use /mobile-native and /gestures to make [screen] feel like a real app on a phone. Add web-haptics where a real phone would give a little buzz." },
    { id: "skill-mobile-native", type: "Skill", cats: ["mobile"], title: "mobile-native", desc: "Fixes sticky hovers, zooming inputs, the notch, and more.", copy: "/mobile-native", doc: "tools/skills/README.md" },
    { id: "skill-gestures", type: "Skill", cats: ["mobile", "motion"], title: "gestures", desc: "Drag, swipe and bottom sheets that follow your finger.", copy: "/gestures", doc: "tools/skills/README.md" },
    { id: "lib-web-haptics", type: "Library", cats: ["mobile"], title: "web-haptics", desc: "Makes a phone vibrate gently on taps that matter.", like: "The little tick you feel in apps.", copy: "npm install web-haptics", doc: "tools/libraries/web-haptics.md", link: "https://haptics.lochie.me", by: "Lochie Axon", license: "MIT" },
    { id: "skill-animate-expo", type: "Skill", cats: ["mobile", "motion"], title: "animate-expo", desc: "Animation for React Native and Expo apps.", copy: "/animate-expo", doc: "tools/skills/README.md" },
    { id: "skill-write-swift", type: "Skill", cats: ["mobile"], title: "write-swift", desc: "Writes modern Swift for native iOS apps.", copy: "/write-swift", doc: "tools/skills/README.md" },

    // ── Animation ────────────────────────────────────────────────
    { id: "prompt-build-animation", type: "Prompt", cats: ["motion"], title: "Build an animation properly", desc: "The right library, reduced motion, and live sliders to tune it.", copy: "Use /animate to build [the thing]. Use the motion library already in this project, respect reduced motion, and add a DialKit panel (development only) so I can tune duration and bounce live." },
    { id: "prompt-find-motion", type: "Prompt", cats: ["motion"], title: "Find what should move", desc: "Suggests motion only where it has a reason, with exact values.", copy: "Run /find-animation-opportunities on this project. Only suggest motion that has a clear reason, with exact values." },
    { id: "lib-motion", type: "Library", cats: ["motion", "web"], title: "Motion", desc: "The main animation library for React.", like: "A remote control for movement.", copy: "npm install motion", doc: "tools/libraries/motion.md", link: "https://motion.dev", by: "Matt Perry", license: "MIT" },
    { id: "lib-gsap", type: "Library", cats: ["motion", "web"], title: "GSAP", desc: "Timelines and scroll-driven animation.", like: "A video-editor timeline for your site.", copy: "npm install gsap", doc: "tools/libraries/gsap.md", link: "https://gsap.com", by: "GreenSock", license: "GSAP no-charge" },
    { id: "lib-three", type: "Library", cats: ["motion", "web"], title: "Three.js", desc: "3D on the web.", like: "A tiny 3D studio in the browser.", copy: "npm install three", doc: "tools/libraries/three.md", link: "https://threejs.org", by: "mrdoob", license: "MIT" },
    { id: "lib-torph", type: "Library", cats: ["motion"], title: "torph", desc: "Text that smoothly morphs into new text.", like: "Letters sliding into place.", copy: "npm install torph", doc: "tools/libraries/torph.md", link: "https://torph.dev", by: "Lochie Axon", license: "MIT" },
    { id: "lib-bloom-menu", type: "Library", cats: ["motion", "web"], title: "bloom-menu", desc: "A button that turns into its menu.", like: "A bud opening into a flower.", copy: "npm install bloom-menu framer-motion", doc: "tools/libraries/bloom-menu.md", link: "https://github.com/joshpuckett/bloom", by: "Josh Puckett", license: "MIT" },
    { id: "devtool-dialkit", type: "Dev tool", cats: ["motion"], title: "DialKit", desc: "Live sliders to tune animation values while you build.", like: "A mixing desk for your UI.", copy: "npm install dialkit motion", doc: "tools/dev-tools/dialkit.md", link: "https://github.com/joshpuckett/dialkit", by: "Josh Puckett", license: "MIT" },
    { id: "skill-animate", type: "Skill", cats: ["motion"], title: "animate", desc: "Builds an animation step by step: should it move, how, how fast, how it stops.", copy: "/animate", doc: "tools/skills/README.md" },
    { id: "skill-choreograph", type: "Skill", cats: ["motion"], title: "choreograph", desc: "Makes several things move together as one.", copy: "/choreograph", doc: "tools/skills/README.md" },
    { id: "skill-gsap-scrolltrigger", type: "Skill", cats: ["motion", "web"], title: "gsap-scrolltrigger", desc: "Scroll-linked animation and pinned sections, from GSAP's makers.", copy: "/gsap-scrolltrigger", doc: "tools/skills/README.md" },
    { id: "skill-interrupt-ui", type: "Skill", cats: ["motion", "polish"], title: "interrupt-ui", desc: "Makes sure every animation can be stopped or reversed halfway.", copy: "/interrupt-ui", doc: "tools/skills/README.md" },
    { id: "skill-animation-vocabulary", type: "Skill", cats: ["motion"], title: "animation-vocabulary", desc: "Tells you the name of an effect you can only describe.", copy: "/animation-vocabulary", doc: "tools/skills/README.md" },
    { id: "mcp-motion-ai-kit", type: "MCP", cats: ["motion", "setup"], title: "Motion AI Kit", desc: "Motion's own docs and examples, for Claude.", like: "A Motion expert next to Claude.", copy: "npx motion-ai", doc: "tools/mcp-servers/motion-ai-kit.md", link: "https://motion.dev/docs/ai-kit-install", by: "Motion", license: "MIT" },

    // ── Review & polish ──────────────────────────────────────────
    { id: "prompt-review-motion", type: "Prompt", cats: ["polish", "motion"], title: "Review the motion", desc: "What to fix and what to remove, checked against the 12 principles.", copy: "Run /review-animations on [component], then check it against the 12 principles of animation using /userinterface-wiki. Tell me what to remove as well as what to improve." },
    { id: "prompt-break-it", type: "Prompt", cats: ["polish"], title: "Try to break it", desc: "Long names, empty lists, emoji: see what falls apart.", copy: "Run /break-ui on [component] with worst-case data." },
    { id: "prompt-agentation-fix", type: "Prompt", cats: ["polish"], title: "Turn my clicks into fixes", desc: "Claude reads the notes you left on the page and fixes them.", copy: "Read my pending Agentation notes and fix each one. Tell me which you fixed." },
    { id: "skill-review-animations", type: "Skill", cats: ["polish", "motion"], title: "review-animations", desc: "Reviews existing motion and says what to fix.", copy: "/review-animations", doc: "tools/skills/README.md" },
    { id: "skill-uiw", type: "Skill", cats: ["polish", "motion", "web"], title: "userinterface-wiki", desc: "150+ UI rules, including the 12 principles of animation.", like: "A senior designer's checklist.", copy: "npx skills add raphaelsalaja/userinterface-wiki", doc: "tools/skills/README.md", link: "https://github.com/raphaelsalaja/userinterface-wiki", by: "Raphael Salaja", license: "MIT" },
    { id: "skill-break-ui", type: "Skill", cats: ["polish"], title: "break-ui", desc: "Tests a screen with nasty data and reports what broke.", copy: "/break-ui", doc: "tools/skills/README.md" },
    { id: "skill-improve-animations", type: "Skill", cats: ["polish", "motion"], title: "improve-animations", desc: "Audits a whole project's motion and writes a plan.", copy: "/improve-animations", doc: "tools/skills/README.md" },
    { id: "devtool-agentation", type: "Dev tool", cats: ["polish", "web"], title: "Agentation", desc: "Leave notes on your page; Claude reads them. Building only.", like: "Sticky notes Claude can read.", copy: "npm install agentation -D", doc: "tools/dev-tools/agentation.md", link: "https://agentation.com", by: "Benji Taylor", license: "PolyForm Shield" },

    // ── Setup & tools ────────────────────────────────────────────
    { id: "file-install", type: "File", cats: ["setup"], title: "Install script", desc: "Connects /kraftier and the rules to Claude in one command.", copy: "bash install.sh", file: "install.sh" },
    { id: "file-rules", type: "File", cats: ["setup"], title: "The rules", desc: "What Claude follows in every project. Edit it to make it yours.", file: "rules/rules.md" },
    { id: "file-about-me", type: "File", cats: ["setup"], title: "About-me template", desc: "Tell Claude who you are, in five lines.", file: "rules/about-me.example.md" },
    { id: "file-skill", type: "File", cats: ["setup"], title: "The /kraftier command", desc: "The skill file that powers /kraftier.", file: "kraftier/SKILL.md" },
    { id: "mcp-context7", type: "MCP", cats: ["setup"], title: "Context7", desc: "Up-to-date docs for any library, so Claude doesn't guess.", like: "The newest manual, not memory.", copy: "claude mcp add --scope user --transport http context7 https://mcp.context7.com/mcp", doc: "tools/mcp-servers/context7.md", link: "https://context7.com", by: "Upstash" },
    { id: "mcp-agentation", type: "MCP", cats: ["setup", "polish"], title: "Agentation MCP", desc: "Lets Claude read your Agentation notes.", like: "The mailbox for your sticky notes.", copy: "claude mcp add --scope user agentation -- npx -y agentation-mcp server", doc: "tools/mcp-servers/agentation-mcp.md", link: "https://agentation.com/mcp", by: "Benji Taylor", license: "PolyForm Shield" },
    { id: "mcp-pencil", type: "MCP", cats: ["setup", "web"], title: "Pencil", desc: "A design canvas Claude can draw in. Install the app.", like: "A shared sketchbook.", doc: "tools/mcp-servers/pencil.md", link: "https://pencil.dev", by: "Pencil" },
    { id: "mcp-dessn", type: "MCP", cats: ["setup", "web"], title: "Dessn", desc: "Your real app as live frames on a design canvas.", doc: "tools/mcp-servers/dessn.md", link: "https://dessn.ai", by: "Dessn" },
  ],

  changelog: [
    ["2026-12-14", "Headline on one line, and a quieter centred footer."],
    ["2026-12-12", "New rule: before building, check who has done it before and how to do it better."],
    ["2026-12-11", "The guide gets the same centred header. The brand page is gone: the fox lives on the home page."],
    ["2026-12-11", "Sleeker: centred hero and tabs, a three-part header, pill buttons, calmer tabs."],
    ["2026-12-11", "New How it works page: the whole story in plain words, with a jump-to menu and copy buttons."],
    ["2026-12-10", "Simpler: one category at a time, compact rows, Start here by default. Header icon is now the 3D fox's face."],
    ["2026-12-10", "Meet the fox: a 3D papercraft mascot that watches you, plus a flat fox-face icon. Brand page added."],
    ["2026-12-10", "Felt like an app: Saved items, ⌘K quick copy, project progress, toasts, sliding tabs, drag-to-close sheet. Anonymous stats on."],
    ["2026-12-10", "Turned the dashboard into a site: categories, search, guided start, downloads."],
    ["2026-12-10", "Made it public-ready: plain-language docs, a page per tool, installer, license."],
    ["2026-12-10", "Created Kraftier."],
  ],
};
