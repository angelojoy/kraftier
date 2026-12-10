/* ClaudeCraft site. Plain JavaScript, no build step: works from GitHub Pages or straight from the folder. */
(() => {
  const D = window.CC_DATA, C = window.CC_CONFIG || {};
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isLocal = location.protocol === "file:";
  const repoUrl = `https://github.com/${C.repo}`;
  const catLabel = Object.fromEntries(D.categories.map(c => [c.id, c.label]));
  const TYPES = ["Prompt", "Command", "Skill", "Library", "Dev tool", "MCP", "File"];
  const icon = {
    copy: '<svg viewBox="0 0 16 16"><rect x="5" y="5" width="9" height="9" rx="2"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>',
    check: '<svg viewBox="0 0 16 16"><path d="m3 8.5 3 3 7-7"/></svg>',
    down: '<svg viewBox="0 0 16 16"><path d="M8 2v9m-4-4 4 4 4-4M3 14h10"/></svg>',
  };

  /* ---------- Usage stats (only if switched on in config.js) ---------- */
  const A = C.analytics || {};
  const track = (name, props = {}) => {
    try {
      if (A.provider === "posthog" && window.posthog) window.posthog.capture(name, props);
      if (A.provider === "goatcounter" && window.goatcounter?.count)
        window.goatcounter.count({ path: `${name}/${props.id || props.category || props.file || ""}`, title: name, event: true });
    } catch (_) {}
  };
  if (!isLocal && A.provider === "posthog" && A.key) {
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    window.posthog.init(A.key, { api_host: A.host || "https://us.i.posthog.com", persistence: "memory", autocapture: false, capture_pageview: true, disable_session_recording: true });
  }
  if (!isLocal && A.provider === "goatcounter" && A.code) {
    const s = document.createElement("script");
    s.async = true; s.dataset.goatcounter = `https://${A.code}.goatcounter.com/count`; s.src = "https://gc.zgo.at/count.js";
    document.head.append(s);
  }

  /* ---------- Links ---------- */
  const docHref = p => isLocal ? encodeURI(p) : `${repoUrl}/blob/${C.branch}/${p}`;
  const fileHref = p => encodeURI(p);
  const kitZip = `${repoUrl}/archive/refs/heads/${C.branch}.zip`;
  $("#ghLink").href = repoUrl;
  $("#dlKit").href = kitZip;
  $("#dlKit").addEventListener("click", () => track("download_kit"));
  $("#cloneCmd").textContent = `git clone ${repoUrl}.git ~/claudecraft`;
  $("#updated").textContent = `Updated ${D.updated}`;

  /* ---------- State <-> URL ---------- */
  const state = { cat: "all", type: null, q: "" };
  const readHash = () => {
    const h = new URLSearchParams(location.hash.slice(1));
    state.cat = D.categories.some(c => c.id === h.get("cat")) ? h.get("cat") : "all";
    state.type = TYPES.includes(h.get("type")) ? h.get("type") : null;
    return h.get("item");
  };
  const writeHash = () => {
    const h = new URLSearchParams();
    if (state.cat !== "all") h.set("cat", state.cat);
    if (state.type) h.set("type", state.type);
    history.replaceState(null, "", h.toString() ? `#${h}` : location.pathname + location.search);
  };

  /* ---------- Rendering ---------- */
  const actionsFor = (it, where) => {
    let html = "";
    if (it.copy) html += `<span class="snippet">${esc(it.copy)}</span><button class="copy" data-copy="${esc(it.copy)}" data-id="${esc(it.id)}" aria-label="Copy ${esc(it.title)}">${icon.copy}Copy</button>`;
    if (it.file) html += `${it.copy ? "" : `<span class="snippet">${esc(it.file)}</span>`}<a class="dl" href="${fileHref(it.file)}" download data-file="${esc(it.file)}" aria-label="Download ${esc(it.title)}">${icon.down}${where === "sheet" ? "Download" : ""}</a>`;
    return html;
  };

  const card = it => `
    <article class="card" data-type="${esc(it.type)}" data-open="${esc(it.id)}">
      <span class="type"><span class="dot"></span>${esc(it.type)}</span>
      <h3>${esc(it.title)}</h3>
      <p>${esc(it.desc)}</p>
      ${it.copy || it.file ? `<div class="actions">${actionsFor(it)}</div>` : ""}
    </article>`;

  const tabs = () => {
    const count = id => id === "all" ? D.items.length : D.items.filter(i => i.cats.includes(id)).length;
    $("#tabs").innerHTML = [{ id: "all", label: "All" }, ...D.categories].map(c =>
      `<button class="tab" data-cat="${c.id}" aria-current="${state.cat === c.id && !state.q}">${esc(c.label)}<span class="n">${count(c.id)}</span></button>`).join("");
  };

  const matches = (it, q) => {
    const hay = [it.title, it.desc, it.like, it.copy, it.type, it.by, ...it.cats.map(c => catLabel[c])].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  };

  const typeChips = items => {
    const present = TYPES.filter(t => items.some(i => i.type === t));
    if (present.length < 2) return "";
    return `<div class="filters" role="group" aria-label="Filter by type">
      <button class="chip" data-type-filter="" aria-pressed="${!state.type}">All types</button>
      ${present.map(t => `<button class="chip" data-type="${t}" data-type-filter="${t}" aria-pressed="${state.type === t}"><span class="dot"></span>${t}</button>`).join("")}
    </div>`;
  };

  const render = () => {
    tabs();
    const home = state.cat === "all" && !state.q;
    $("#path").hidden = !home;
    let html = "";

    if (state.q) {
      const found = D.items.filter(i => matches(i, state.q));
      html = `<div class="section-head"><h2>${found.length} result${found.length === 1 ? "" : "s"}</h2><p>for “${esc(state.q)}”</p></div>` +
        (found.length ? `<div class="grid">${found.map(card).join("")}</div>`
                      : `<div class="empty">Nothing matches. Try “animation”, “phone” or “figma”.</div>`);
    } else if (home) {
      html = D.categories.map(c => {
        const items = D.items.filter(i => i.cats[0] === c.id);
        return `<div class="group"><div class="section-head"><h2>${esc(c.label)}</h2><p>${esc(c.blurb)}</p></div>
          <div class="grid">${items.map(card).join("")}</div></div>`;
      }).join("");
    } else {
      const c = D.categories.find(x => x.id === state.cat);
      // Things that belong mainly here come first, then by type: prompts before tools.
      const order = ["Prompt", "Command", "Library", "Dev tool", "Skill", "MCP", "File"];
      const inCat = D.items.filter(i => i.cats.includes(c.id)).sort((a, b) =>
        (b.cats[0] === c.id) - (a.cats[0] === c.id) || order.indexOf(a.type) - order.indexOf(b.type));
      const shown = state.type ? inCat.filter(i => i.type === state.type) : inCat;
      html = `<div class="section-head"><h2>${esc(c.label)}</h2><p>${esc(c.blurb)}</p></div>${typeChips(inCat)}
        <div class="grid">${shown.map(card).join("")}</div>`;
    }
    $("#results").innerHTML = html;
  };

  const renderPath = () => {
    $("#pathList").innerHTML = D.path.map((p, i) => `
      <li><div><span class="step">${esc(p.step)}</span><span class="what">${esc(p.copy)}</span><span class="note">${esc(p.note)}</span></div>
      <button class="copy" data-copy="${esc(p.copy)}" data-id="path-${i + 1}" aria-label="Copy step ${i + 1}">${icon.copy}Copy</button></li>`).join("");
  };

  /* ---------- Details sheet ---------- */
  const sheet = $("#sheet");
  const openItem = id => {
    const it = D.items.find(i => i.id === id);
    if (!it) return;
    const links = [
      it.doc && `<a class="btn" href="${docHref(it.doc)}" target="_blank" rel="noopener">Read the guide</a>`,
      it.link && `<a class="btn" href="${esc(it.link)}" target="_blank" rel="noopener" data-out="${esc(it.id)}">Maker's site ↗</a>`,
    ].filter(Boolean).join("");
    $("#sheetBody").innerHTML = `
      <span class="type" data-type="${esc(it.type)}" style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--tc)"><span class="dot"></span>${esc(it.type)}</span>
      <h2 id="sheetTitle">${esc(it.title)}</h2>
      <p>${esc(it.desc)}</p>
      ${it.like ? `<p class="like">Think of it like: ${esc(it.like)}</p>` : ""}
      ${it.copy ? `<div class="big">${esc(it.copy)}</div>` : ""}
      <div class="row">
        ${it.copy ? `<button class="copy" data-copy="${esc(it.copy)}" data-id="${esc(it.id)}">${icon.copy}Copy</button>` : ""}
        ${it.file ? `<a class="dl" href="${fileHref(it.file)}" download data-file="${esc(it.file)}">${icon.down}Download</a>` : ""}
        ${links}
      </div>
      <div class="cats">${it.cats.map(c => `<a href="#cat=${c}" data-cat-link="${c}">${esc(catLabel[c])}</a>`).join("")}</div>
      ${it.by || it.license ? `<div class="meta">${it.by ? `Made by ${esc(it.by)}` : ""}${it.by && it.license ? " · " : ""}${it.license ? `License: ${esc(it.license)}` : ""}</div>` : ""}`;
    if (!sheet.open) sheet.showModal();
    history.replaceState(null, "", `#item=${encodeURIComponent(id)}`);
    track("open_item", { id });
  };
  const closeSheet = () => { if (sheet.open) { sheet.close(); writeHash(); } };
  $("#sheetClose").addEventListener("click", closeSheet);
  sheet.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("close", writeHash);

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

  /* ---------- Events ---------- */
  document.addEventListener("click", async e => {
    const cp = e.target.closest(".copy");
    if (cp) {
      e.stopPropagation();
      const text = cp.dataset.copyFrom ? $("#" + cp.dataset.copyFrom).textContent : cp.dataset.copy;
      if (await copyText(text)) {
        cp.innerHTML = `${icon.check}Copied`; cp.classList.add("done");
        clearTimeout(cp._t); cp._t = setTimeout(() => { cp.innerHTML = `${icon.copy}Copy`; cp.classList.remove("done"); }, 1500);
        track("copy", { id: cp.dataset.id });
      }
      return;
    }
    const dl = e.target.closest("[data-file]");
    if (dl) { e.stopPropagation(); track("download_file", { file: dl.dataset.file }); return; }
    const out = e.target.closest("[data-out]");
    if (out) { track("open_link", { id: out.dataset.out }); return; }

    const tab = e.target.closest(".tab");
    if (tab) {
      state.cat = tab.dataset.cat; state.type = null; state.q = ""; $("#q").value = "";
      writeHash(); render();
      if (state.cat !== "all") track("open_category", { category: state.cat });
      return;
    }
    const chip = e.target.closest("[data-type-filter]");
    if (chip) { state.type = chip.dataset.typeFilter || null; writeHash(); render(); return; }

    const catLink = e.target.closest("[data-cat-link]");
    if (catLink) { e.preventDefault(); sheet.close(); state.cat = catLink.dataset.catLink; state.type = null; state.q = ""; $("#q").value = ""; writeHash(); render(); window.scrollTo({ top: $("#tabs").offsetTop - 60 }); return; }

    const home = e.target.closest("[data-home]");
    if (home) { e.preventDefault(); state.cat = "all"; state.type = null; state.q = ""; $("#q").value = ""; writeHash(); render(); window.scrollTo({ top: 0 }); return; }

    const c = e.target.closest("[data-open]");
    if (c && !e.target.closest("a")) openItem(c.dataset.open);
  });

  // Cards are opened with Enter/Space too.
  document.addEventListener("keydown", e => {
    const inField = /input|textarea/i.test(document.activeElement?.tagName);
    if (e.key === "/" && !inField && !sheet.open) { e.preventDefault(); $("#q").focus(); return; }
    if (e.key === "Escape" && document.activeElement === $("#q") && $("#q").value) { $("#q").value = ""; state.q = ""; render(); return; }
    const c = e.target.closest?.("[data-open]");
    if (c && (e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); openItem(c.dataset.open); }
  });

  // Search updates instantly (no animation: it happens on every keystroke).
  $("#q").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });

  // Make cards keyboard-focusable after each render.
  new MutationObserver(() => document.querySelectorAll(".card").forEach(c => { c.tabIndex = 0; c.setAttribute("role", "button"); }))
    .observe($("#results"), { childList: true });

  const top = $(".top");
  addEventListener("scroll", () => top.classList.toggle("scrolled", scrollY > 4), { passive: true });

  /* ---------- Start ---------- */
  // Links like #item=lib-motion or #cat=mobile work even when you're already on the page.
  addEventListener("hashchange", () => {
    const item = readHash();
    state.q = ""; $("#q").value = "";
    render();
    if (item) openItem(item); else if (sheet.open) sheet.close();
  });

  const startItem = readHash();
  renderPath(); render();
  if (startItem) openItem(startItem);
  // Page visits are counted by the analytics script itself.
})();
