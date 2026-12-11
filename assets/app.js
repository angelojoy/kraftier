/* Kraftier site. Plain JavaScript, no build step: works from GitHub Pages or straight from the folder. */
(() => {
  const D = window.CC_DATA, C = window.CC_CONFIG || {};
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\]|.*\.local)$/.test(location.hostname);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const touch = matchMedia("(hover: none)");
  const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
  const repoUrl = `https://github.com/${C.repo}`;
  const catLabel = Object.fromEntries(D.categories.map(c => [c.id, c.label]));
  const byId = Object.fromEntries(D.items.map(i => [i.id, i]));
  const TYPES = ["Prompt", "Command", "Skill", "Library", "Dev tool", "MCP", "File"];

  const ICON = {
    copy: '<svg class="i-copy" viewBox="0 0 16 16"><rect x="5" y="5" width="9" height="9" rx="2"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>',
    check: '<svg class="i-check" viewBox="0 0 16 16"><path d="m3 8.5 3 3 7-7"/></svg>',
    down: '<svg viewBox="0 0 16 16"><path d="M8 2v9m-4-4 4 4 4-4M3 14h10"/></svg>',
    star: '<svg viewBox="0 0 20 20"><path d="m10 2.6 2.3 4.7 5.2.8-3.8 3.6.9 5.1L10 14.4l-4.6 2.4.9-5.1-3.8-3.6 5.2-.8z"/></svg>',
    tick: '<svg viewBox="0 0 16 16"><path d="m3 8.5 3 3 7-7"/></svg>',
  };
  const copyBtn = (text, id, label, extra = "") =>
    `<button class="copy" data-copy="${esc(text)}" data-id="${esc(id)}" data-label="${esc(label)}" aria-label="Copy ${esc(label)}" ${extra}>` +
    `<span class="ic" aria-hidden="true">${ICON.copy}${ICON.check}</span><span class="lbl"><span class="l1">Copy</span><span class="l2">Copied</span></span></button>`;

  /* ---------- Stats (PostHog, cookieless) ---------- */
  const A = C.analytics || {};
  const statsOn = !isLocal && !!A.provider;
  const track = (name, props = {}) => {
    if (!statsOn) return;
    try {
      if (A.provider === "posthog" && window.posthog) window.posthog.capture(name, props);
      if (A.provider === "goatcounter" && window.goatcounter?.count)
        window.goatcounter.count({ path: `${name}/${props.id || props.category || props.file || ""}`, title: name, event: true });
    } catch (_) {}
  };
  if (statsOn && A.provider === "posthog" && A.key) {
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    window.posthog.init(A.key, {
      api_host: A.host || "https://eu.i.posthog.com",
      persistence: "memory",            // no cookies, nothing stored on the visitor's device
      person_profiles: "identified_only",
      autocapture: false, capture_pageview: true, capture_pageleave: true,
      disable_session_recording: true, enable_heatmaps: false, capture_dead_clicks: false,
      disable_surveys: true, advanced_disable_feature_flags: true,
    });
    window.posthog.register({ site: A.site || "kraftier" });
  }
  if (statsOn && A.provider === "goatcounter" && A.code) {
    const s = document.createElement("script");
    s.async = true; s.dataset.goatcounter = `https://${A.code}.goatcounter.com/count`; s.src = "https://gc.zgo.at/count.js";
    document.head.append(s);
  }
  $("#statsNote").hidden = !A.provider;

  /* ---------- Saved items & path progress (stay in this browser) ---------- */
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  let saved = new Set(store.get("cc-saved", []).filter(id => byId[id]));
  let pathDone = new Set(store.get("cc-path", []));

  /* ---------- Links ---------- */
  const docHref = p => isLocal ? encodeURI(p) : `${repoUrl}/blob/${C.branch}/${p}`;
  const fileHref = p => encodeURI(p);
  $("#ghLink").href = repoUrl;
  $("#dlKit").href = `${repoUrl}/archive/refs/heads/${C.branch}.zip`;
  $("#dlKit").addEventListener("click", () => track("download_kit"));
  const cloneText = `git clone ${repoUrl}.git ~/kraftier`;
  $("#updated").textContent = `Updated ${D.updated}`;
  // Give static copy buttons their icons.
  $$(".code .copy").forEach(b => { b.querySelector(".ic").innerHTML = ICON.copy + ICON.check; b.querySelector(".lbl").innerHTML = '<span class="l1">Copy</span><span class="l2">Copied</span>'; });

  /* ---------- State <-> URL ---------- */
  const state = { cat: "start", type: null, q: "" };
  const CATS = ["all", "saved", ...D.categories.map(c => c.id)];
  const readHash = () => {
    const h = new URLSearchParams(location.hash.slice(1));
    state.cat = CATS.includes(h.get("cat")) ? h.get("cat") : "start";
    state.type = TYPES.includes(h.get("type")) ? h.get("type") : null;
    return h.get("item");
  };
  const writeHash = () => {
    const h = new URLSearchParams();
    if (state.cat !== "start") h.set("cat", state.cat);
    if (state.type) h.set("type", state.type);
    history.replaceState(null, "", h.toString() ? `#${h}` : location.pathname + location.search);
  };

  /* ---------- Cards ---------- */
  const starBtn = it => `<button class="star" data-star="${esc(it.id)}" aria-pressed="${saved.has(it.id)}" aria-label="${saved.has(it.id) ? "Remove from saved" : "Save"} ${esc(it.title)}" title="Save for later">${ICON.star}</button>`;
  const actionsFor = it => {
    let html = "";
    if (it.copy) html += `<span class="snippet">${esc(it.copy)}</span>${copyBtn(it.copy, it.id, it.title)}`;
    if (it.file) html += `${it.copy ? "" : `<span class="snippet">${esc(it.file)}</span>`}<a class="dl" href="${fileHref(it.file)}" download data-file="${esc(it.file)}" aria-label="Download ${esc(it.title)}">${ICON.down}</a>`;
    return html;
  };
  // One compact row per item: what it is, one line about it, then save + copy. Click the row for details.
  const card = it => `
    <article class="card row" data-type="${esc(it.type)}" data-open="${esc(it.id)}" tabindex="0" role="button" aria-label="${esc(it.title)}: ${esc(it.desc)}">
      <span class="dot" aria-hidden="true"></span>
      <div class="row-main"><h3>${esc(it.title)}</h3><p>${esc(it.desc)}</p></div>
      <span class="row-type">${esc(it.type)}</span>
      <div class="row-actions">${starBtn(it)}${it.copy ? copyBtn(it.copy, it.id, it.title) : ""}${it.file ? `<a class="dl" href="${fileHref(it.file)}" download data-file="${esc(it.file)}" aria-label="Download ${esc(it.title)}">${ICON.down}</a>` : ""}</div>
    </article>`;
  const list = items => `<div class="list">${items.map(card).join("")}</div>`;

  /* ---------- Tabs: two identical lists, the top one clipped to the active tab ---------- */
  const tabDefs = () => [
    ...D.categories.map(c => ({ id: c.id, label: c.label, n: c.id === "start" ? null : D.items.filter(i => i.cats.includes(c.id)).length })),
    { id: "saved", label: "Saved", n: saved.size, icon: ICON.star },
    { id: "all", label: "All", n: D.items.length },
  ];
  const tabHTML = (t, live) => `<button class="tab" ${live ? `data-cat="${t.id}" aria-current="${state.cat === t.id && !state.q}"` : 'tabindex="-1"'}>${t.icon || ""}${esc(t.label)}${t.n == null ? "" : `<span class="n">${t.n}</span>`}</button>`;
  const renderTabs = () => {
    const defs = tabDefs();
    $("#tabs").innerHTML = defs.map(t => tabHTML(t, true)).join("");
    $("#tabsActive").innerHTML = defs.map(t => tabHTML(t, false)).join("");
    moveTabClip();
  };
  const moveTabClip = (instant) => {
    const layer = $("#tabsActive"), track = $("#tabsTrack");
    const active = state.q ? null : $(`#tabs [data-cat="${state.cat}"]`);
    layer.classList.toggle("no-anim", !!instant);
    if (!active) { layer.style.clipPath = "inset(0 100% 0 0 round 99px)"; return; }
    const w = track.offsetWidth, l = active.offsetLeft, r = w - (l + active.offsetWidth);
    layer.style.clipPath = `inset(0 ${r}px 0 ${l}px round 99px)`;
    if (instant) requestAnimationFrame(() => layer.classList.remove("no-anim"));
  };
  const scrollTabIntoView = () => {
    const el = $(`#tabs [data-cat="${state.cat}"]`), nav = $(".tabs");
    if (!el) return;
    const left = el.offsetLeft - nav.clientWidth / 2 + el.offsetWidth / 2;
    nav.scrollTo({ left, behavior: reduce.matches ? "auto" : "smooth" });
  };

  /* ---------- Rendering ---------- */
  const matches = (it, q) => {
    const hay = [it.title, it.desc, it.like, it.copy, it.type, it.by, ...it.cats.map(c => catLabel[c])].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  };
  const ORDER = ["Prompt", "Command", "Library", "Dev tool", "Skill", "MCP", "File"];
  const typeChips = items => {
    const present = TYPES.filter(t => items.some(i => i.type === t));
    if (present.length < 2) return "";
    return `<div class="filters" role="group" aria-label="Filter by type">
      <button class="chip" data-type-filter="" aria-pressed="${!state.type}">All types</button>
      ${present.map(t => `<button class="chip" data-type="${t}" data-type-filter="${t}" aria-pressed="${state.type === t}"><span class="dot"></span>${t}</button>`).join("")}
    </div>`;
  };

  let animateNext = false;
  const render = () => {
    renderTabs();
    let html = "";

    if (state.q) {
      const found = D.items.filter(i => matches(i, state.q));
      html = `<div class="section-head"><h2>${found.length} result${found.length === 1 ? "" : "s"}</h2><p>for “${esc(state.q)}” · press <kbd>⌘K</kbd> to copy without the mouse</p></div>` +
        (found.length ? list(found)
                      : `<div class="empty"><b>Nothing matches “${esc(state.q)}”</b>Try “animation”, “phone” or “figma”.</div>`);
    } else if (state.cat === "start") {
      const setup = [
        { t: "Get the kit", c: cloneText, id: "setup-clone" },
        { t: "Run the installer", c: "bash ~/kraftier/install.sh", id: "setup-install" },
        { t: "Check it worked, in any project", c: "/kraftier status", id: "setup-status" },
      ];
      const handy = D.items.filter(i => i.cats[0] === "start" && !D.path.some(p => p.copy === i.copy));
      html = `
        <section class="block">
          <div class="section-head"><h2>New project? Six steps</h2><p><span id="pathProgress"></span> <button class="link-btn" id="pathReset" hidden>Start over</button></p></div>
          <div class="progress" aria-hidden="true"><span id="pathBar"></span></div>
          <ol id="pathList" class="steps"></ol>
        </section>
        <section class="block">
          <div class="section-head"><h2>First time? Set up once</h2><p>Takes about two minutes.</p></div>
          <ol class="steps">${setup.map((s, i) => `<li><span class="num" aria-hidden="true"><b>${i + 1}</b></span><div><span class="step">${esc(s.t)}</span><span class="what">${esc(s.c)}</span></div>${copyBtn(s.c, s.id, s.t)}</li>`).join("")}</ol>
        </section>
        ${handy.length ? `<section class="block"><div class="section-head"><h2>Handy extras</h2></div>${list(handy)}</section>` : ""}
        <details class="explain">
          <summary>New to this? How it all fits together</summary>
          <dl class="idea">
            <div><dt>Rules</dt><dd>The note you give a new teammate on day one. Claude follows them in every project.</dd></div>
            <div><dt>Skills</dt><dd>Recipe cards for one job. Type <code>/name</code> to use one.</dd></div>
            <div><dt>MCP servers</dt><dd>Plugs that connect Claude to other apps. Install once.</dd></div>
            <div><dt>Libraries</dt><dd>Lego sets your project is built from. Install per project.</dd></div>
          </dl>
          <p class="explain-more"><a href="guide.html">Read the full guide: what it is, how to use it, every command →</a></p>
        </details>`;
    } else if (state.cat === "all") {
      html = D.categories.filter(c => c.id !== "start").map(c => {
        const items = D.items.filter(i => i.cats[0] === c.id).sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
        return items.length ? `<section class="block"><div class="section-head"><h2>${esc(c.label)}</h2><p>${esc(c.blurb)}</p></div>${list(items)}</section>` : "";
      }).join("");
    } else if (state.cat === "saved") {
      const items = [...saved].map(id => byId[id]).filter(Boolean);
      const copyable = items.filter(i => i.copy);
      html = `<div class="section-head"><h2>Saved</h2><p>Your go-to items. They stay in this browser.</p></div>` +
        (items.length
          ? `${copyable.length > 1 ? `<div class="bundle">${copyBtn(copyable.map(i => `# ${i.title}\n${i.copy}`).join("\n\n"), "saved-bundle", `all ${copyable.length} saved items`)}</div>` : ""}${list(items)}`
          : `<div class="empty">${ICON.star}<b>Nothing saved yet</b>Tap the star on anything you use a lot. It'll be waiting here for your next project.</div>`);
    } else {
      const c = D.categories.find(x => x.id === state.cat);
      const inCat = D.items.filter(i => i.cats.includes(c.id)).sort((a, b) =>
        (b.cats[0] === c.id) - (a.cats[0] === c.id) || ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
      const shown = state.type ? inCat.filter(i => i.type === state.type) : inCat;
      html = `<div class="section-head"><h2>${esc(c.label)}</h2><p>${esc(c.blurb)}</p></div>${typeChips(inCat)}${list(shown)}`;
    }
    $("#results").innerHTML = html;
    if (state.cat === "start" && !state.q) renderPath();

    // Cards cascade in only when you switch views — never while typing.
    if (animateNext) { animateNext = false; enterCards(); }
  };

  const enterCards = () => {
    const cards = $$("#results .card").filter(c => c.getBoundingClientRect().top < innerHeight).slice(0, 12);
    cards.forEach((el, i) => {
      const delay = Math.round(i * 32 + i * i * 1.5); // slightly slowing cascade
      el.animate(
        reduce.matches ? [{ opacity: 0 }, { opacity: 1 }]
                       : [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: reduce.matches ? 150 : 280, delay: reduce.matches ? 0 : delay, easing: EASE_OUT, fill: "backwards" });
    });
  };

  const renderPath = () => {
    $("#pathList").innerHTML = D.path.map((p, i) => `
      <li class="${pathDone.has(i) ? "done" : ""}" data-step="${i}">
        <span class="num" aria-hidden="true"><b>${i + 1}</b>${ICON.tick}</span>
        <div><span class="step">${esc(p.step)}</span><span class="what">${esc(p.copy)}</span><span class="note">${esc(p.note)}</span></div>
        ${copyBtn(p.copy, `path-${i + 1}`, `step ${i + 1}`, `data-step="${i}"`)}
      </li>`).join("");
    updateProgress();
  };
  const updateProgress = () => {
    const n = pathDone.size, total = D.path.length;
    $("#pathBar").style.transform = `scaleX(${n / total})`;
    $("#pathProgress").textContent = n === 0 ? "Copy each one as you go." : n === total ? "All done. Go build something great." : `${n} of ${total} done`;
    $("#pathReset").hidden = n === 0;
  };

  /* ---------- Toast ---------- */
  const toast = $("#toast"); let toastT;
  const showToast = (text, kind = "copied") => {
    toast.querySelector(".toast-ic").innerHTML = kind === "saved" ? ICON.star.replace('viewBox="0 0 20 20"', 'viewBox="0 0 20 20" style="fill:currentColor;stroke:none;width:12px;height:12px;color:var(--ink)"') : ICON.tick;
    toast.classList.toggle("saved", kind === "saved");
    if (toast.classList.contains("show")) {
      toast.classList.add("swap");
      setTimeout(() => { $("#toastText").textContent = text; toast.classList.remove("swap"); }, 120);
    } else {
      $("#toastText").textContent = text;
      toast.classList.add("show");
    }
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 2200);
  };
  // Don't let the toast time out while the tab is hidden.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(toastT);
    else if (toast.classList.contains("show")) toastT = setTimeout(() => toast.classList.remove("show"), 1600);
  });

  /* ---------- Copy ---------- */
  const copyText = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.append(ta); ta.select();
      const ok = document.execCommand("copy"); ta.remove(); return ok;
    }
  };
  const buzz = () => { if (touch.matches && navigator.vibrate) navigator.vibrate(8); };
  const doCopy = async (text, id, label, btn) => {
    if (!(await copyText(text))) { showToast("Couldn't copy. Select the text instead."); return false; }
    buzz();
    showToast(`Copied ${label}`);
    track("copy", { id });
    if (btn) {
      btn.classList.add("done");
      clearTimeout(btn._t); btn._t = setTimeout(() => btn.classList.remove("done"), 1600);
    }
    return true;
  };

  /* ---------- Save ---------- */
  const pop = el => {
    if (reduce.matches) return;
    el.animate([{ transform: "scale(.8)" }, { transform: "scale(1)" }],
      { duration: 420, easing: "linear(0, .36 12%, .82 27%, 1.08 40%, 1.12 47%, 1.04 60%, .99 74%, 1)" });
  };
  const toggleSave = (id, btn) => {
    const on = !saved.has(id);
    on ? saved.add(id) : saved.delete(id);
    store.set("cc-saved", [...saved]);
    $$(`[data-star="${CSS.escape(id)}"]`).forEach(b => {
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", `${on ? "Remove from saved" : "Save"} ${byId[id].title}`);
    });
    if (on && btn) pop(btn.querySelector("svg"));
    buzz();
    showToast(on ? `Saved ${byId[id].title}` : `Removed ${byId[id].title}`, on ? "saved" : "copied");
    track(on ? "save" : "unsave", { id });
    if (state.cat === "saved" && !on) render(); else renderTabs();
  };

  /* ---------- Details sheet (drag down to close on phones) ---------- */
  const sheet = $("#sheet"), inner = $("#sheetInner");
  const openItem = id => {
    const it = byId[id];
    if (!it) return;
    const links = [
      it.doc && `<a class="btn" href="${docHref(it.doc)}" target="_blank" rel="noopener">Read the guide</a>`,
      it.link && `<a class="btn" href="${esc(it.link)}" target="_blank" rel="noopener" data-out="${esc(it.id)}">Maker's site ↗</a>`,
    ].filter(Boolean).join("");
    $("#sheetBody").innerHTML = `
      ${starBtn(it)}
      <span class="type" data-type="${esc(it.type)}"><span class="dot"></span>${esc(it.type)}</span>
      <h2 id="sheetTitle">${esc(it.title)}</h2>
      <p>${esc(it.desc)}</p>
      ${it.like ? `<p class="like">Think of it like: ${esc(it.like)}</p>` : ""}
      ${it.copy ? `<div class="big">${esc(it.copy)}</div>` : ""}
      <div class="row">
        ${it.copy ? copyBtn(it.copy, it.id, it.title) : ""}
        ${it.file ? `<a class="dl" href="${fileHref(it.file)}" download data-file="${esc(it.file)}">${ICON.down}Download</a>` : ""}
        ${links}
      </div>
      <div class="cats">${it.cats.map(c => `<a href="#cat=${c}" data-cat-link="${c}">${esc(catLabel[c])}</a>`).join("")}</div>
      ${it.by || it.license ? `<div class="meta">${it.by ? `Made by ${esc(it.by)}` : ""}${it.by && it.license ? " · " : ""}${it.license ? `License: ${esc(it.license)}` : ""}</div>` : ""}`;
    sheet.style.transform = "";
    if (!sheet.open) sheet.showModal();
    inner.scrollTop = 0;
    history.replaceState(null, "", `#item=${encodeURIComponent(id)}`);
    track("open_item", { id });
  };
  // Update the link the moment the sheet closes (don't wait for the 'close' event, which some browsers delay).
  const closeSheet = () => { if (sheet.open) { sheet.close(); writeHash(); } };
  $("#sheetClose").addEventListener("click", closeSheet);
  sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("cancel", () => writeHash()); // Esc
  sheet.addEventListener("close", () => { writeHash(); sheet.style.transform = ""; });

  // Drag-to-dismiss: follows the finger 1:1, resists upward pulls, closes on distance or a quick flick.
  let drag = null;
  inner.addEventListener("pointerdown", e => {
    if (!touch.matches || drag) return;
    const r = inner.getBoundingClientRect();
    const onHandle = e.clientY - r.top < 32 || inner.scrollTop <= 0 && e.target.closest(".sheet-inner") && !e.target.closest("button, a, .big");
    if (!onHandle) return;
    drag = { y0: e.clientY, t0: performance.now(), dy: 0, id: e.pointerId };
  });
  inner.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const raw = e.clientY - drag.y0;
    if (!sheet.classList.contains("dragging")) {
      if (Math.abs(raw) < 6) return;
      if (raw < 0 && inner.scrollTop > 0) { drag = null; return; }
      sheet.classList.add("dragging"); inner.setPointerCapture(e.pointerId);
    }
    drag.dy = raw > 0 ? raw : -Math.sqrt(-raw) * 2; // friction when pulling up
    sheet.style.transform = `translateY(${drag.dy}px)`;
  });
  const endDrag = e => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const { dy, t0 } = drag; drag = null;
    if (!sheet.classList.contains("dragging")) return;
    sheet.classList.remove("dragging");
    const velocity = dy / (performance.now() - t0);
    if (dy > 120 || (dy > 20 && velocity > 0.11)) { sheet.style.transform = ""; closeSheet(); }
    else {
      sheet.style.transition = "transform .35s cubic-bezier(0.32, 0.72, 0, 1)";
      sheet.style.transform = "";
      setTimeout(() => (sheet.style.transition = ""), 360);
    }
  };
  inner.addEventListener("pointerup", endDrag);
  inner.addEventListener("pointercancel", endDrag);

  /* ---------- Quick copy palette (⌘K). Keyboard-first, so no animation at all. ---------- */
  const palette = $("#palette"), pq = $("#pq"), plist = $("#plist");
  let pItems = [], pSel = 0;
  const renderPalette = () => {
    const q = pq.value.trim();
    let groups;
    if (q) groups = [["Results", D.items.filter(i => (i.copy || i.file) && matches(i, q)).slice(0, 30)]];
    else groups = [
      ["Saved", [...saved].map(id => byId[id]).filter(i => i && i.copy)],
      ["Prompts", D.items.filter(i => i.type === "Prompt" && !saved.has(i.id))],
      ["Commands", D.items.filter(i => i.type === "Command" && !saved.has(i.id))],
    ].filter(g => g[1].length);
    pItems = groups.flatMap(g => g[1]);
    pSel = Math.min(pSel, Math.max(0, pItems.length - 1));
    let idx = 0;
    plist.innerHTML = pItems.length ? groups.map(([label, items]) =>
      `<li class="plabel" role="presentation">${label}</li>` + items.map(it => {
        const i = idx++;
        return `<li class="pitem" role="option" id="pi-${i}" data-pi="${i}" aria-selected="${i === pSel}" data-type="${esc(it.type)}">
          <span class="dot"></span><span><span class="t">${esc(it.title)}</span><span class="s">${esc(it.copy || it.file)}</span></span><span class="k">${it.copy ? "Copy" : "Download"}</span></li>`;
      }).join("")).join("")
      : `<li class="plabel" role="presentation">Nothing matches</li>`;
    pq.setAttribute("aria-activedescendant", pItems.length ? `pi-${pSel}` : "");
  };
  const moveSel = d => {
    if (!pItems.length) return;
    pSel = (pSel + d + pItems.length) % pItems.length;
    $$("#plist .pitem").forEach(el => el.setAttribute("aria-selected", +el.dataset.pi === pSel));
    $(`#pi-${pSel}`)?.scrollIntoView({ block: "nearest" });
    pq.setAttribute("aria-activedescendant", `pi-${pSel}`);
  };
  const choose = (i, details) => {
    const it = pItems[i]; if (!it) return;
    palette.close();
    if (details) { openItem(it.id); return; }
    if (it.copy) doCopy(it.copy, it.id, it.title);
    else if (it.file) { track("download_file", { file: it.file }); location.href = fileHref(it.file); }
    track("palette_use", { id: it.id });
  };
  const openPalette = () => {
    closeSheet();
    pq.value = ""; pSel = 0; renderPalette();
    palette.showModal(); pq.focus();
    track("palette_open");
  };
  $("#openPalette").addEventListener("click", openPalette);
  pq.addEventListener("input", () => { pSel = 0; renderPalette(); });
  pq.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); }
    else if (e.key === "Enter") { e.preventDefault(); choose(pSel, e.shiftKey); }
  });
  plist.addEventListener("pointermove", e => {
    const li = e.target.closest(".pitem"); if (!li || +li.dataset.pi === pSel) return;
    pSel = +li.dataset.pi; $$("#plist .pitem").forEach(el => el.setAttribute("aria-selected", el === li));
  });
  plist.addEventListener("click", e => { const li = e.target.closest(".pitem"); if (li) choose(+li.dataset.pi, e.shiftKey); });
  palette.addEventListener("click", e => { if (e.target === palette) palette.close(); });

  /* ---------- Clicks ---------- */
  const goCat = cat => {
    state.cat = cat; state.type = null; state.q = ""; $("#q").value = "";
    animateNext = true; writeHash(); render(); scrollTabIntoView();
    // If you'd scrolled past the top of the list, jump back to it so the new cards are in view.
    const top = $("#results").getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: top + scrollY - 140, behavior: "auto" });
    if (cat !== "all") track("open_category", { category: cat });
  };

  document.addEventListener("click", e => {
    const cp = e.target.closest(".copy");
    if (cp) {
      e.stopPropagation();
      const text = cp.dataset.copyFrom ? $("#" + cp.dataset.copyFrom).textContent : cp.dataset.copy;
      doCopy(text, cp.dataset.id, cp.dataset.label || "", cp).then(ok => {
        if (!ok || cp.dataset.step == null) return;
        pathDone.add(+cp.dataset.step); store.set("cc-path", [...pathDone]);
        cp.closest("li").classList.add("done"); updateProgress();
      });
      return;
    }
    const st = e.target.closest("[data-star]");
    if (st) { e.stopPropagation(); toggleSave(st.dataset.star, st); return; }
    const dl = e.target.closest("[data-file]");
    if (dl) { e.stopPropagation(); track("download_file", { file: dl.dataset.file }); showToast(`Downloading ${dl.dataset.file.split("/").pop()}`); return; }
    const out = e.target.closest("[data-out]");
    if (out) { track("open_link", { id: out.dataset.out }); return; }

    const tab = e.target.closest("#tabs .tab");
    if (tab) { if (tab.dataset.cat !== state.cat || state.q) goCat(tab.dataset.cat); return; }
    const chip = e.target.closest("[data-type-filter]");
    if (chip) { state.type = chip.dataset.typeFilter || null; animateNext = true; writeHash(); render(); return; }
    const catLink = e.target.closest("[data-cat-link]");
    if (catLink) { e.preventDefault(); closeSheet(); goCat(catLink.dataset.catLink); return; }
    const home = e.target.closest("[data-home]");
    if (home) { e.preventDefault(); goCat("start"); window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" }); return; }
    if (e.target.closest("#pathReset")) { pathDone.clear(); store.set("cc-path", []); renderPath(); return; }

    const c = e.target.closest("[data-open]");
    if (c && !e.target.closest("a")) openItem(c.dataset.open);
  });

  /* ---------- Keys ---------- */
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.open ? palette.close() : openPalette(); return; }
    const inField = /input|textarea/i.test(document.activeElement?.tagName);
    if (e.key === "/" && !inField && !sheet.open && !palette.open) { e.preventDefault(); $("#q").focus(); return; }
    if (e.key === "Escape" && document.activeElement === $("#q") && $("#q").value) { $("#q").value = ""; state.q = ""; render(); return; }
    const c = e.target.closest?.("[data-open]");
    if (c && (e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); openItem(c.dataset.open); }
  });

  // Search updates instantly: it happens on every keystroke, so no animation.
  $("#q").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });

  const topBar = $(".top");
  addEventListener("scroll", () => topBar.classList.toggle("scrolled", scrollY > 4), { passive: true });
  addEventListener("resize", () => moveTabClip(true));

  addEventListener("hashchange", () => {
    const item = readHash();
    state.q = ""; $("#q").value = "";
    render();
    if (item) openItem(item); else closeSheet();
  });

  /* ---------- Start ---------- */
  const startItem = readHash();
  render(); moveTabClip(true);
  if (startItem) openItem(startItem);
})();
