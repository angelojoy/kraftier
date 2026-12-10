/* Kraftier fox: a papercraft mascot built in 3D with Three.js.
   - Every part is a low-poly shape with flat facets, like folded paper, with a matte paper grain.
   - Soft studio light and a soft shadow on an invisible floor, so it sits on any background.
   - Alive but quiet: breathes, blinks, flicks an ear, sways its tail, watches the cursor. Tap: a small hop.
   - Pauses off-screen or when the tab is hidden. Reduced motion: one still pose.
   Use: <div data-kraftier-fox></div>  (size it with CSS; it fills the box)
        <div data-kraftier-fox="portrait"></div>  → a still close-up of the face (used to make the icon) */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const COLORS = { terra: 0xd4552b, terraDeep: 0xb9461f, cream: 0xf3e9da, ink: 0x2a1d18, eye: 0x17110f };

// Paper grain: a little noise texture used to roughen the surface, so it reads as paper not plastic.
function paperTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"), img = g.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const x = (i / 4) % 256, fibre = Math.sin(x * 0.9 + Math.random() * 2) * 10;
    const v = 200 + Math.random() * 40 + fibre;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  return t;
}

// Deterministic "hand-folded" wobble so no two facets are perfectly regular.
function jitter(geo, amount, seed) {
  const p = geo.attributes.position, s = (n) => { const x = Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); };
  const seen = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!seen.has(key)) seen.set(key, [(s(i) - .5) * amount, (s(i + 7) - .5) * amount, (s(i + 13) - .5) * amount]);
    const d = seen.get(key);
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildFox(paper) {
  const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.92, metalness: 0, roughnessMap: paper, bumpMap: paper, bumpScale: 0.6, ...opts });
  const M = { terra: mat(COLORS.terra), deep: mat(COLORS.terraDeep), cream: mat(COLORS.cream), ink: mat(COLORS.ink),
              eye: new THREE.MeshStandardMaterial({ color: COLORS.eye, roughness: 0.18, metalness: 0 }),
              shine: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
  const mesh = (geo, m, pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0]) => {
    const o = new THREE.Mesh(geo, m); o.position.set(...pos); o.scale.set(...scale); o.rotation.set(...rot);
    o.castShadow = true; return o;
  };
  const ico = (detail, seed, amt = 0.05) => jitter(new THREE.IcosahedronGeometry(1, detail), amt, seed);

  const fox = new THREE.Group();

  // Body (long, so the three-quarter view shows it) and a cream chest patch
  const body = new THREE.Group(); body.position.set(0, 0.62, 0); fox.add(body);
  body.add(mesh(ico(1, 1, .022), M.terra, [0, 0, 0], [0.40, 0.36, 0.60]));
  body.add(mesh(ico(1, 2, .01), M.cream, [0, 0.0, 0.46], [0.2, 0.24, 0.15]));

  // Short legs with dark "socks"
  const leg = (x, z, seed) => {
    const g = new THREE.Group(); g.position.set(x, 0.26, z);
    g.add(mesh(jitter(new THREE.CylinderGeometry(0.075, 0.068, 0.34, 5), .012, seed), M.terra, [0, 0.05, 0]));
    g.add(mesh(jitter(new THREE.CylinderGeometry(0.071, 0.064, 0.17, 5), .01, seed + 1), M.ink, [0, -0.17, 0]));
    return g;
  };
  fox.add(leg(-0.19, 0.32, 3), leg(0.19, 0.32, 5), leg(-0.19, -0.32, 7), leg(0.19, -0.32, 9));

  // Tail: big, swept up and back, cream tip
  const tail = new THREE.Group(); tail.position.set(0, 0.7, -0.5); fox.add(tail);
  const tailInner = new THREE.Group(); tailInner.rotation.x = 0.85; tail.add(tailInner);
  tailInner.add(mesh(ico(1, 11, .025), M.terra, [0, 0, -0.4], [0.24, 0.24, 0.5]));
  tailInner.add(mesh(ico(1, 12, .015), M.cream, [0, 0, -0.86], [0.165, 0.165, 0.2]));

  // Head: pivots at the neck. Base turn so the face looks toward the viewer.
  const head = new THREE.Group(); head.position.set(0, 1.0, 0.36); fox.add(head);
  const face = new THREE.Group(); face.rotation.y = -0.36; head.add(face);
  face.add(mesh(ico(1, 21, .018), M.terra, [0, 0.12, 0], [0.42, 0.36, 0.38]));
  face.add(mesh(ico(1, 22, .012), M.cream, [0, -0.02, 0.15], [0.34, 0.18, 0.27]));     // lower face, cheek to cheek
  face.add(mesh(jitter(new THREE.ConeGeometry(0.12, 0.42, 4), .008, 24), M.cream, [0, -0.02, 0.48], [1, 0.75, 1], [Math.PI / 2, Math.PI / 4, 0]));  // snout: long and pointed
  face.add(mesh(new THREE.IcosahedronGeometry(0.048, 0), M.ink, [0, -0.005, 0.68]));      // nose

  const eyes = [];
  for (const sd of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(sd * 0.16, 0.115, 0.3); face.add(e);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.074, 24, 16), M.eye); ball.castShadow = true; e.add(ball);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), M.shine); glint.position.set(-0.024, 0.03, 0.06); e.add(glint);
    eyes.push(e);
  }

  const ears = [];
  for (const sd of [-1, 1]) {
    const ear = new THREE.Group(); ear.position.set(sd * 0.22, 0.38, -0.04); ear.rotation.set(-0.12, 0, -sd * 0.3); face.add(ear);
    ear.add(mesh(jitter(new THREE.ConeGeometry(0.16, 0.4, 3), .01, 30 + sd), M.terra, [0, 0.13, 0], [1, 1, 0.5]));
    ear.add(mesh(new THREE.ConeGeometry(0.1, 0.27, 3), M.cream, [0, 0.09, 0.045], [1, 1, 0.3]));
    ears.push(ear);
  }

  return { fox, body, head, tail, eyes, ears };
}

function mount(el) {
  const portrait = el.dataset.kraftierFox === "portrait";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power", preserveDrawingBuffer: portrait });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:manipulation";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  camera.position.set(2.15, 1.6, 5.2); camera.lookAt(0, 0.8, 0);

  // Studio light: warm key from the front-left, soft fill from the sky, a cool rim from behind.
  scene.add(new THREE.HemisphereLight(0xfff4ea, 0x5a3a2c, 1.25));
  const key = new THREE.DirectionalLight(0xfff0e2, 2.4); key.position.set(-2.2, 4.2, 3.2); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 8; key.shadow.bias = -0.0008;
  Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 12 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd8c4, 1.1); rim.position.set(2.5, 2.5, -3); scene.add(rim);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const paper = paperTexture();
  const F = buildFox(paper);
  F.fox.rotation.y = 0.95;                      // three-quarter view: body side-on, face turned to you
  scene.add(F.fox);

  // Portrait: frame the face in close-up, slightly turned, no floor shadow.
  if (portrait) {
    floor.visible = false;
    F.fox.children.forEach(c => { if (c !== F.head) c.visible = false; });   // head only: a clean icon
    F.fox.rotation.y = 0.75;
    scene.updateMatrixWorld(true);
    const target = new THREE.Vector3(); F.head.getWorldPosition(target); target.y += 0.2;
    const dir = new THREE.Vector3(); F.head.children[0].getWorldDirection(dir);
    dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.38).normalize();
    camera.fov = 30;
    camera.position.copy(target).addScaledVector(dir, 2.05); camera.position.y += 0.18;
    camera.lookAt(target);
  }

  // ----- Motion -----
  const S = { t: 0, last: 0, raf: 0, visible: true,
              look: [0, 0], lookTo: [0, 0], pointer: false,
              hop: 0, hopV: 0, blinkAt: 2.5, blink: 0, earAt: 4, ear: 0, earSide: 0 };

  const resize = () => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  };

  const pose = (dt) => {
    const t = S.t;
    // Breathing
    F.body.scale.setScalar(1); F.body.scale.y = 1 + Math.sin(t * 1.9) * 0.018;
    // Head: watch the cursor if there is one, otherwise look around slowly.
    if (!S.pointer) S.lookTo = [Math.sin(t * 0.45) * 0.22, Math.sin(t * 0.31) * 0.08];
    const k = 1 - Math.pow(0.004, dt);
    S.look[0] += (S.lookTo[0] - S.look[0]) * k; S.look[1] += (S.lookTo[1] - S.look[1]) * k;
    F.head.rotation.set(-S.look[1], S.look[0], S.look[0] * -0.25 + Math.sin(t * 0.7) * 0.03);
    // Tail sway (a little faster while you're near)
    F.tail.rotation.y = Math.sin(t * (S.pointer ? 3.2 : 1.5)) * (S.pointer ? 0.28 : 0.16);
    // Blink every few seconds
    if (t > S.blinkAt) { S.blink = 1; S.blinkAt = t + 2.5 + Math.random() * 3.5; }
    S.blink = Math.max(0, S.blink - dt * 7);
    const lid = 1 - Math.sin(S.blink * Math.PI) * 0.9;
    F.eyes.forEach(e => e.scale.set(1, lid, 1));
    // Ear flick now and then
    if (t > S.earAt) { S.ear = 1; S.earSide = Math.random() < .5 ? 0 : 1; S.earAt = t + 4 + Math.random() * 5; }
    S.ear = Math.max(0, S.ear - dt * 4);
    F.ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.z = -s * 0.28 + (i === S.earSide ? Math.sin(S.ear * Math.PI) * 0.35 * s : 0); });
    // Hop: a little spring
    S.hopV += (-S.hop * 90 - S.hopV * 9) * dt; S.hop += S.hopV * dt;
    F.fox.position.y = Math.max(0, S.hop);
  };

  const render = () => renderer.render(scene, camera);
  const frame = (now) => {
    const dt = Math.min(0.05, (now - (S.last || now)) / 1000); S.last = now; S.t += dt;
    pose(dt); render();
    S.raf = S.visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const start = () => { if (portrait) return; if (!S.raf && !reduce.matches) { S.last = 0; S.raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(S.raf); S.raf = 0; };

  if (portrait) { new ResizeObserver(() => { resize(); render(); }).observe(el); resize(); }
  const host = el.closest("[data-fox-host]") || el;
  host.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1, y = ((e.clientY - r.top) / r.height) * 2 - 1;
    S.pointer = true; S.lookTo = [Math.max(-0.6, Math.min(0.6, x * 0.7)) - 0.25, Math.max(-0.3, Math.min(0.3, y * 0.35))];
  });
  host.addEventListener("pointerleave", () => { S.pointer = false; });
  el.addEventListener("pointerdown", () => { if (!reduce.matches) S.hopV = 2.6; });

  new ResizeObserver(() => { resize(); render(); }).observe(el);
  new IntersectionObserver(([en]) => { S.visible = en.isIntersecting; S.visible ? start() : stop(); }).observe(el);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduce.addEventListener?.("change", () => (reduce.matches ? stop() : start()));

  resize(); S.t = 1.2; pose(0.016);
  if (portrait) { S.look = [0, 0]; F.head.rotation.set(0, 0, 0); F.eyes.forEach(e => e.scale.set(1, 1, 1)); }
  render();
  el.dataset.ready = "1";
  if (!portrait) start();
}

document.querySelectorAll("[data-kraftier-fox]").forEach((el) => { try { mount(el); } catch (err) { console.warn("Kraftier fox:", err); el.dataset.failed = "1"; } });
