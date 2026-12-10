/* Kraftier mark: a cut stone in three tiers, rendered as a lit surface with a WebGL2 shader.
   - Light drifts slowly; on hover it turns toward the cursor and the tiers ease apart.
   - Pauses when off-screen or the tab is hidden. Reduced motion: one still frame.
   - No WebGL2? Falls back to the flat SVG mark.
   Use: <canvas data-kraftier-mark></canvas>  (size it with CSS)
        data-interactive → hover turns the light and lifts the tiers
        data-idle        → the light drifts on its own (use for one big mark per page, not small ones) */
(() => {
  const VERT = `#version 300 es
  in vec2 a; out vec2 v;
  void main(){ v = a; gl_Position = vec4(a, 0., 1.); }`;

  const FRAG = `#version 300 es
  precision highp float;
  in vec2 v; out vec4 o;
  uniform vec2 uRes; uniform float uTime; uniform vec2 uLight; uniform float uLift;

  mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
  float sdRoundBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
  float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }

  // Smooth value noise, for a faint stone-like variation in tone.
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
  // Edge profile: 0 at the rim, easing to 1 with zero slope, so there's no visible crease.
  float profile(float d, float w){ float x = clamp(-d / w, 0., 1.); return 1. - pow(1. - x, 3.); }

  const float GAP = 0.055;   // space between tiers
  const float CUT = 0.26;    // where the tiers are sliced

  // Which tier a point belongs to: 2 top, 1 middle, 0 bottom.
  float tierOf(float y){ return y > CUT ? 2. : (y < -CUT ? 0. : 1.); }

  // Signed distance to the mark (negative inside).
  float mark(vec2 p){
    float t = tierOf(p.y);
    float shift = (t - 1.) * (0.04 + uLift * 0.05);          // tiers step sideways; more on hover
    vec2 q = rot(0.78539816) * (p - vec2(shift, (t - 1.) * uLift * 0.035));
    float d = sdRoundBox(q, vec2(0.62), 0.12);
    d = max(d, -(abs(p.y - CUT) - GAP * .5));                 // slice 1
    d = max(d, -(abs(p.y + CUT) - GAP * .5));                 // slice 2
    return d;
  }

  void main(){
    vec2 p = v * 1.0;
    float px = 2.0 / uRes.y;
    float d = mark(p);
    float alpha = 1. - smoothstep(-px, px, d);
    if (alpha <= 0.) { o = vec4(0.); return; }

    // Rounded edge: height eases in from the rim and flattens smoothly (no crease line).
    float w = 0.07;
    float e = 0.003;
    float h  = profile(d, w);
    float hx = profile(mark(p + vec2(e, 0.)), w);
    float hy = profile(mark(p + vec2(0., e)), w);
    vec3 n = normalize(vec3((h - hx) / e * 0.05, (h - hy) / e * 0.05, 1.));

    vec3 L = normalize(vec3(uLight, 1.15));
    float diff = clamp(dot(n, L), 0., 1.);
    float spec = pow(clamp(dot(reflect(-L, n), vec3(0., 0., 1.)), 0., 1.), 12.);

    float t = tierOf(p.y);
    vec3 base = vec3(0.831, 0.333, 0.169);                    // terracotta #d4552b
    base *= mix(0.80, 1.08, t * .5);                          // lower tiers sit in shade
    vec3 shade = vec3(0.36, 0.11, 0.05);
    vec3 warm  = vec3(1.0, 0.86, 0.74);

    // Faint, slow-moving tone variation, like fired clay or stone.
    float stone = vnoise(p * 3.2 + t * 7.) * 0.6 + vnoise(p * 9. - t * 3.) * 0.4;
    base *= 0.95 + stone * 0.1;

    vec3 col = mix(shade, base, 0.6 + 0.4 * diff);
    col += warm * spec * 0.26;

    // Slow sheen across the face; each tier catches it a beat apart.
    float sweep = mod(uTime * 0.11 + t * 0.06, 2.6) - 1.3;
    float band = exp(-pow((dot(p, normalize(vec2(1., .55))) - sweep) * 5.5, 2.));
    col += warm * band * 0.16 * h;

    // Fine grain so it reads as material, not a gradient.
    col += (hash(gl_FragCoord.xy + floor(uTime * 8.)) - .5) * 0.035;

    o = vec4(col * alpha, alpha);
  }`;

  const SVG = `<svg viewBox="-1 -1 2 2" aria-hidden="true"><defs>
    <clipPath id="kt"><rect x="-1" y="-1" width="2" height=".7125"/></clipPath>
    <clipPath id="km"><rect x="-1" y="-.2325" width="2" height=".465"/></clipPath>
    <clipPath id="kb"><rect x="-1" y=".2875" width="2" height=".7125"/></clipPath>
    <rect id="kd" x="-.62" y="-.62" width="1.24" height="1.24" rx=".12" transform="rotate(45)"/></defs>
    <g clip-path="url(#kt)"><use href="#kd" fill="#e2683d" transform="translate(.04 0)"/></g>
    <g clip-path="url(#km)"><use href="#kd" fill="#d4552b"/></g>
    <g clip-path="url(#kb)"><use href="#kd" fill="#b9461f" transform="translate(-.04 0)"/></g></svg>`;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  function mount(canvas) {
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) { const s = document.createElement("span"); s.className = canvas.className + " mark-svg"; s.innerHTML = SVG; canvas.replaceWith(s); return; }

    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uLight = U("uLight"), uLift = U("uLift");
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const interactive = canvas.hasAttribute("data-interactive");
    const idle = canvas.hasAttribute("data-idle");
    const REST = [-0.55, 0.7];
    const state = { t: 0, light: [-0.55, 0.7], lightTo: [-0.55, 0.7], lift: 0, liftTo: 0, visible: true, raf: 0, last: 0 };

    const size = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, state.t);
      gl.uniform2f(uLight, state.light[0], state.light[1]);
      gl.uniform1f(uLift, state.lift);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = now => {
      const dt = Math.min(0.05, (now - (state.last || now)) / 1000); state.last = now;
      state.t += dt;
      // Idle: the light drifts in a slow ellipse. Hover: it eases toward the cursor.
      if (state.liftTo === 0) state.lightTo = idle ? [Math.cos(state.t * 0.35) * 0.65, 0.55 + Math.sin(state.t * 0.35) * 0.35] : REST;
      const k = 1 - Math.pow(0.001, dt);                       // frame-rate independent easing
      state.light[0] += (state.lightTo[0] - state.light[0]) * k * 0.9;
      state.light[1] += (state.lightTo[1] - state.light[1]) * k * 0.9;
      state.lift += (state.liftTo - state.lift) * k;
      draw();
      // Small marks stop once they've settled back to rest after a hover.
      const settled = !idle && state.liftTo === 0 && state.lift < 0.002 && Math.abs(state.light[0] - REST[0]) < 0.002 && Math.abs(state.light[1] - REST[1]) < 0.002;
      state.raf = state.visible && !document.hidden && !settled ? requestAnimationFrame(frame) : 0;
    };
    const start = () => { if (!state.raf && !reduce.matches) { state.last = 0; state.raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(state.raf); state.raf = 0; };

    if (interactive) {
      const host = canvas.closest("[data-mark-host]") || canvas;
      const aim = e => {
        const r = canvas.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 2 - 1, y = -(((e.clientY - r.top) / r.height) * 2 - 1);
        state.lightTo = [Math.max(-1.4, Math.min(1.4, x * 1.2)), Math.max(-1.4, Math.min(1.4, y * 1.2))];
        state.liftTo = 1; start();
      };
      const release = () => { state.liftTo = 0; };
      host.addEventListener("pointermove", aim);
      host.addEventListener("pointerdown", aim);             // touch: press to lift
      host.addEventListener("pointerleave", release);
      host.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") release(); });
      host.addEventListener("pointercancel", release);
    }

    new ResizeObserver(() => { size(); draw(); }).observe(canvas);
    new IntersectionObserver(([en]) => { state.visible = en.isIntersecting; state.visible && idle ? start() : stop(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : idle && start());
    reduce.addEventListener?.("change", () => reduce.matches ? stop() : idle && start());

    size(); state.t = 2.2; draw();                             // a good-looking still frame first
    if (idle) start();
  }

  window.KraftierMark = { mount, SVG };
  document.querySelectorAll("canvas[data-kraftier-mark]").forEach(c => { try { mount(c); } catch (err) { console.warn("Kraftier mark:", err); } });
})();
