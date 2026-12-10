/* Kraftier mark: an origami crane, rendered as folded paper with a WebGL2 shader.
   - Every facet is a flat plane of paper at its own angle, lit in 3D, so each fold catches the light differently.
   - Two-sided paper: terracotta outside, warm cream inside (shown where a fold turns the paper over).
   - The wings breathe slowly; on hover the near wing lifts and the light follows the cursor.
   - Pauses when off-screen or the tab is hidden. Reduced motion: one still frame.
   - No WebGL2? Falls back to the flat SVG mark.
   Use: <canvas data-kraftier-mark></canvas>  (size it with CSS)
        data-interactive → hover turns the light and lifts the wing
        data-idle        → the wings breathe on their own (use for one big mark per page, not small ones) */
(() => {
  const VERT = `#version 300 es
  in vec2 a; out vec2 v;
  void main(){ v = a; gl_Position = vec4(a, 0., 1.); }`;

  const FRAG = `#version 300 es
  precision highp float;
  in vec2 v; out vec4 o;
  uniform vec2 uRes; uniform float uTime; uniform vec2 uLight; uniform float uLift; uniform float uBreath;

  float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }

  // Signed distance to a triangle (negative inside). After Inigo Quilez.
  float sdTri(vec2 p, vec2 p0, vec2 p1, vec2 p2){
    vec2 e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2;
    vec2 v0 = p - p0, v1 = p - p1, v2 = p - p2;
    vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0., 1.);
    vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0., 1.);
    vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0., 1.);
    float s = sign(e0.x * e2.y - e0.y * e2.x);
    vec2 d = min(min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
                     vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
                     vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
    return -sqrt(d.x) * sign(d.y);
  }

  const vec3 TERRA = vec3(0.80, 0.34, 0.19);
  const vec3 CREAM = vec3(0.95, 0.90, 0.82);

  vec4 acc = vec4(0.);   // premultiplied colour + alpha, painted back to front
  vec2 P; float PX; vec3 L;

  // Paint one facet: 3D corners (x, y, depth), which side of the paper shows.
  void facet(vec3 a, vec3 b, vec3 c, float inside){
    float d = sdTri(P, a.xy, b.xy, c.xy);
    float cov = 1. - smoothstep(-PX, PX, d);
    if (cov <= 0.) return;
    vec3 n = normalize(cross(b - a, c - a)); if (n.z < 0.) n = -n;
    float diff = dot(n, L) * .5 + .5;
    vec3 paper = mix(TERRA, CREAM, inside);
    vec3 col = paper * (0.42 + 0.72 * diff);
    col += vec3(1., .93, .85) * pow(max(dot(reflect(-L, n), vec3(0, 0, 1)), 0.), 18.) * 0.12;   // soft paper sheen
    col *= mix(0.86, 1., smoothstep(0., 0.022, -d));             // soft shadow tucked into each crease
    float fibre = vnoise(P * vec2(46., 9.) + a.xy * 13.) * .6 + vnoise(P * 140.) * .4;          // washi fibres
    col *= 0.97 + fibre * 0.05;
    acc = vec4(col, 1.) * cov + acc * (1. - cov);
  }

  void main(){
    // Tilt the bird ~10° so it reads as flying, and centre it.
    float r = -0.17; P = mat2(cos(r), -sin(r), sin(r), cos(r)) * (v * 1.04) + vec2(0., 0.05); PX = 2.08 / uRes.y;
    L = normalize(vec3(uLight, 1.1));

    // Wing motion: a slow breath, plus a lift on hover. b raises the wing tips and tilts them toward you.
    // A crane seen from above, wings spread. Each wing is folded along a crease into two panels:
    // terracotta in front, cream behind (where the fold turns the paper over).
    // b lifts the wing tips (up the page and toward you), which changes how each panel catches the light.
    float b = uBreath * 0.45 + uLift;
    float tipY = 0.58 + b * 0.10, tipZ = 0.10 + b * 0.32;
    vec3 WL = vec3(-0.92, tipY, tipZ), WR = vec3(0.92, tipY, tipZ);           // wing tips
    vec3 EL = vec3(-0.46, 0.08 + b * 0.04, 0.16 + b * 0.12);                // left wing elbow (gives the wing its breadth)
    vec3 ER = vec3( 0.46, 0.08 + b * 0.04, 0.16 + b * 0.12);
    vec3 Rf = vec3(0., 0.22, 0.24), Rc = vec3(0., -0.09, 0.42), Rb = vec3(0., -0.20, 0.24);  // wing roots: front edge, crease, back edge
    vec3 Bt = vec3(0., 0.32, 0.32), Bb = vec3(0., -0.40, 0.32);              // body ridge, top and bottom
    vec3 Bl = vec3(-0.13, -0.04, 0.08), Br = vec3(0.13, -0.04, 0.08);        // body sides
    vec3 Nl = vec3(-0.06, 0.24, 0.12), Nr = vec3(0.06, 0.24, 0.12), Nt = vec3(0.02, 0.82, 0.18);   // neck
    vec3 Hl = vec3(-0.012, 0.69, 0.16), Hr = vec3(0.058, 0.70, 0.16);        // where the head folds over
    vec3 Tl = vec3(-0.08, -0.30, 0.12), Tr = vec3(0.08, -0.30, 0.12), Tt = vec3(0., -0.72, 0.16);  // tail

    facet(Tl, Bb, Tt, 0.); facet(Bb, Tr, Tt, 0.);         // tail, two faces either side of its ridge
    facet(Rf, Rc, WL, 0.);                                // left wing, front panel
    facet(Rc, EL, WL, 1.); facet(Rc, Rb, EL, 1.);         // left wing, back panel (cream: the fold turns the paper over)
    facet(Rf, Rc, WR, 0.);                                // right wing, front panel
    facet(Rc, ER, WR, 1.); facet(Rc, Rb, ER, 1.);         // right wing, back panel
    facet(Bt, Bl, Bb, 0.); facet(Bt, Bb, Br, 0.);         // body, ridge down the middle
    facet(Nl, Bt, Nt, 0.); facet(Bt, Nr, Nt, 0.);         // neck
    facet(Hl, Hr, Nt, 1.);                                // head tip, folded over (cream)

    // Fine grain over everything so it never reads as a flat gradient.
    acc.rgb += (hash(gl_FragCoord.xy + floor(uTime * 8.)) - .5) * 0.03 * acc.a;
    o = acc;
  }`;

  // Flat version (favicons, docs, no-WebGL fallback). Same folds, pre-shaded.
  const SVG = `<svg viewBox="-1 -1 2 2" aria-hidden="true"><g><polygon points="-0.019,0.345 0.073,0.426 0.125,0.730" fill="#c3532e" stroke="#c3532e" stroke-width=".008"/><polygon points="0.073,0.426 0.133,0.319 0.125,0.730" fill="#923e23" stroke="#923e23" stroke-width=".008"/><polygon points="-0.028,-0.161 0.023,0.133 -0.961,-0.370" fill="#e05f35" stroke="#e05f35" stroke-width=".008"/><polygon points="0.023,0.133 -0.442,0.040 -0.961,-0.370" fill="#e8dcc9" stroke="#e8dcc9" stroke-width=".008"/><polygon points="0.023,0.133 0.041,0.237 -0.442,0.040" fill="#c9bfae" stroke="#c9bfae" stroke-width=".008"/><polygon points="-0.028,-0.161 0.023,0.133 0.783,-0.669" fill="#e66237" stroke="#e66237" stroke-width=".008"/><polygon points="0.023,0.133 0.430,-0.110 0.783,-0.669" fill="#c7bdac" stroke="#c7bdac" stroke-width=".008"/><polygon points="0.023,0.133 0.041,0.237 0.430,-0.110" fill="#aaa192" stroke="#aaa192" stroke-width=".008"/><polygon points="-0.044,-0.256 -0.109,0.106 0.073,0.426" fill="#d15932" stroke="#d15932" stroke-width=".008"/><polygon points="-0.044,-0.256 0.073,0.426 0.138,0.064" fill="#a34527" stroke="#a34527" stroke-width=".008"/><polygon points="-0.088,-0.170 -0.044,-0.256 -0.106,-0.733" fill="#ca5630" stroke="#ca5630" stroke-width=".008"/><polygon points="-0.044,-0.256 0.026,-0.190 -0.106,-0.733" fill="#974024" stroke="#974024" stroke-width=".008"/><polygon points="-0.115,-0.605 -0.051,-0.625 -0.106,-0.733" fill="#f8ebd6" stroke="#f8ebd6" stroke-width=".008"/></g></svg>`;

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
    const uRes = U("uRes"), uTime = U("uTime"), uLight = U("uLight"), uLift = U("uLift"), uBreath = U("uBreath");
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const interactive = canvas.hasAttribute("data-interactive");
    const idle = canvas.hasAttribute("data-idle");
    const REST = [-0.5, 0.75];
    const state = { t: 0, light: [...REST], lightTo: [...REST], lift: 0, liftTo: 0, breath: 0, visible: true, raf: 0, last: 0 };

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
      gl.uniform1f(uBreath, state.breath);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = now => {
      const dt = Math.min(0.05, (now - (state.last || now)) / 1000); state.last = now;
      state.t += dt;
      // Idle: a slow breath (about 6 s) and a light that drifts. Hover: light eases toward the cursor.
      if (idle) state.breath = (Math.sin(state.t * 1.05) + 1) * 0.5;
      if (state.liftTo === 0) state.lightTo = idle ? [Math.cos(state.t * 0.3) * 0.6, 0.6 + Math.sin(state.t * 0.3) * 0.3] : REST;
      const k = 1 - Math.pow(0.002, dt);                        // frame-rate independent easing
      state.light[0] += (state.lightTo[0] - state.light[0]) * k;
      state.light[1] += (state.lightTo[1] - state.light[1]) * k;
      state.lift += (state.liftTo - state.lift) * k * 0.8;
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

    size(); state.t = 1.5; state.breath = 0.4; draw();        // a good-looking still frame first
    if (idle) start();
  }

  window.KraftierMark = { mount, SVG };
  document.querySelectorAll("canvas[data-kraftier-mark]").forEach(c => { try { mount(c); } catch (err) { console.warn("Kraftier mark:", err); } });
})();
