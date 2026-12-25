// Turning the camel round with a finger. The flat pictures of camel.js stay on the screen until the finger moves;
// then light 3D models (camel3d/*.bin, made by tools/camel3d/bake.py and pack_models.py) take their place.
// Camera and lamps repeat tools/camel3d/scene.py, so the change from the picture to the model is hardly seen.
(() => {
  const AZ = 14, CENTRE = [.04, 0, .05], HEIGHT = 2.35, LENS = 85 / 36, DIST = HEIGHT * LENS, W = 760, H = 1100, VIEW = [130, 30, 500, 1060];
  const VS = `attribute vec3 p; attribute vec3 n; attribute vec2 t; uniform vec3 lo, sz, eye, rx, ry, rz; uniform vec4 fit; uniform float bias;
    varying vec3 vn; varying vec2 vt;
    void main() { vec3 q = lo + p * sz - eye; float z = dot(q, rz); vec2 s = vec2(dot(q, rx), dot(q, ry)) / z * fit.xy + fit.zw;
      vn = n; vt = t; float d = z - bias; gl_Position = vec4(s * z, ((d - ${(DIST - 2).toFixed(3)}) / 4.0 * 2.0 - 1.0) * z, z); }`;
  const FS = `precision mediump float; varying vec3 vn; varying vec2 vt; uniform sampler2D tex; uniform vec3 key, fill, rim; uniform float alpha;
    void main() { vec3 n = normalize(vn), c = pow(texture2D(tex, vt).rgb, vec3(2.2));
      vec3 l = .55 * vec3(1., .95, .9) + .50 * vec3(1., .94, .86) * max(0., dot(n, key) * .85 + .15) + .20 * vec3(.9, .93, 1.) * max(0., dot(n, fill)) + .60 * vec3(1., .9, .8) * max(0., dot(n, rim));
      gl_FragColor = vec4(pow(c * l, vec3(1. / 2.2)) * alpha, alpha); }`;
  const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const files = {};
  const read = name => files[name] || (files[name] = fetch(`camel3d/${name}.bin`).then(r => { if (!r.ok) throw new Error(name + " " + r.status); return r.arrayBuffer(); }).then(async b => {
    const [nv, ni, nw] = new Uint32Array(b, 0, 3), box = new Float32Array(b, 12, 6); let o = 36; const at = n => { const k = o; o += n; return k; };
    const m = { ni, lo: box.slice(0, 3), sz: box.slice(3), p: new Uint8Array(b, at(nv * 8), nv * 8), n: new Uint8Array(b, at(nv * 4), nv * 4), t: new Uint8Array(b, at(nv * 4), nv * 4) };
    const len = ni * 2; m.i = new Uint8Array(b, at(len + (4 - len % 4) % 4), len); const url = URL.createObjectURL(new Blob([new Uint8Array(b, o, nw)], { type: "image/webp" }));
    m.im = await new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = url; }); URL.revokeObjectURL(url); return m;
  }).catch(e => { delete files[name]; throw e; }));

  function stage(canvas) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return null;
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const u = n => gl.getUniformLocation(pr, n), A = { p: gl.getAttribLocation(pr, "p"), n: gl.getAttribLocation(pr, "n"), t: gl.getAttribLocation(pr, "t") }, U = {}; "lo sz eye rx ry rz fit bias key fill rim alpha".split(" ").forEach(n => { U[n] = u(n); });
    Object.values(A).forEach(a => gl.enableVertexAttribArray(a)); gl.enable(gl.DEPTH_TEST); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const up = new Map(), buf = (k, d) => { const x = gl.createBuffer(); gl.bindBuffer(k, x); gl.bufferData(k, d, gl.STATIC_DRAW); return x; };
    const ready = m => { let g = up.get(m); if (g) return g;
      g = { p: buf(gl.ARRAY_BUFFER, m.p), n: buf(gl.ARRAY_BUFFER, m.n), t: buf(gl.ARRAY_BUFFER, m.t), i: buf(gl.ELEMENT_ARRAY_BUFFER, m.i), x: gl.createTexture() }; gl.bindTexture(gl.TEXTURE_2D, g.x);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m.im); const pot = !(m.im.width & (m.im.width - 1));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (pot) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, pot ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); up.set(m, g); return g; };
    // parts: [{ m, bias }]; turn: degrees; box: the place of the flat picture inside the canvas (CSS pixels)
    return { draw(parts, turn, box) {
      const dpr = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight; if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const a = (AZ + turn) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), rot = v => [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]], off = rot([0, -DIST, .12]), eye = off.map((v, i) => v + CENTRE[i]);
      const rz = norm(off.map(v => -v)), rx = norm([rz[1], -rz[0], 0]), ry = [rx[1] * rz[2] - rx[2] * rz[1], rx[2] * rz[0] - rx[0] * rz[2], rx[0] * rz[1] - rx[1] * rz[0]];
      const k = Math.min(box.w / VIEW[2], box.h / VIEW[3]), f = H * LENS, ox = box.x + (box.w - VIEW[2] * k) / 2, oy = box.y + (box.h - VIEW[3] * k) / 2, X = ox + (W / 2 - VIEW[0]) * k, Y = oy + (H / 2 - VIEW[1]) * k;
      gl.uniform3fv(U.eye, eye); gl.uniform3fv(U.rx, rx); gl.uniform3fv(U.ry, ry); gl.uniform3fv(U.rz, rz); gl.uniform4f(U.fit, f * k / w * 2, f * k / h * 2, X / w * 2 - 1, 1 - Y / h * 2);
      gl.uniform3fv(U.key, norm(rot([-1.8, -2.6, 2.3]))); gl.uniform3fv(U.fill, norm(rot([2.6, -2.2, .7]))); gl.uniform3fv(U.rim, norm(rot([1.2, 2.6, 2.1])));
      for (const { m, bias, alpha } of parts) {
        const g = ready(m); gl.uniform3fv(U.lo, m.lo); gl.uniform3fv(U.sz, m.sz); gl.uniform1f(U.bias, bias); gl.uniform1f(U.alpha, alpha || 1);
        gl.bindBuffer(gl.ARRAY_BUFFER, g.p); gl.vertexAttribPointer(A.p, 3, gl.UNSIGNED_SHORT, true, 8, 0); gl.bindBuffer(gl.ARRAY_BUFFER, g.n); gl.vertexAttribPointer(A.n, 3, gl.BYTE, true, 4, 0); gl.bindBuffer(gl.ARRAY_BUFFER, g.t); gl.vertexAttribPointer(A.t, 2, gl.UNSIGNED_SHORT, true, 4, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.i); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, g.x); gl.drawElements(gl.TRIANGLES, m.ni, gl.UNSIGNED_SHORT, 0);
      }
    } };
  }
  // ---------- The finger ----------
  const BIAS = { feet: .01, legs: .015, wrist: .02, body: .03, neck: .035, head: .04 };          // clothes over clothes: which one wins where they nearly touch
  function parts(worn) {
    const CM = window.JAMAL_CAMEL, out = [];
    CM.layers(worn).forEach(([, n]) => {
      if (n === "lids" || n === "body") return;
      if (n.startsWith("head-")) { out.unshift(["base-" + n.slice(5), 0]); return; }
      out.push([n, n === "sash" ? .02 : BIAS[CM.BY_ID[n].slot] || 0]);
    });
    return out;
  }
  const can = () => !!window.WebGLRenderingContext;

  // el: the button with the flat camel. tap(): a touch without turning. Returns { update(worn), front() }.
  function attach(el, tap) {
    let worn = {}, turn = 0, speed = 0, on = false, want = 0, st, cv, now = null, frame = 0, last = 0, grip = null, moved = false, home = false, stamp = 0;
    const wrap = a => ((a + 180) % 360 + 360) % 360 - 180;
    const paint = () => {
      const s = el.querySelector(".camel"); if (!now || !s) return;
      const a = cv.getBoundingClientRect(), b = s.getBoundingClientRect(); st.draw(now, turn, { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height });
    };
    const show = v => { if (on === v) return; on = v; if (v) paint(); el.classList.toggle("turned", v); };
    const tick = t => {
      const dt = Math.min(40, t - last || 16); last = t; frame = 0;
      if (home) { const d = wrap(turn); turn = d * Math.exp(-dt / 110); if (Math.abs(turn) < .4) { turn = 0; home = false; paint(); show(false); return; } }
      else if (!grip) { turn += speed * dt; speed *= Math.exp(-dt / 260); if (Math.abs(speed) < .004) { speed = 0; if (Math.abs(wrap(turn)) < 9) home = true; } }
      paint(); if (home || (speed && !grip)) go();
    };
    const go = () => { if (!frame) { frame = requestAnimationFrame(tick); } };
    const load = async () => {
      const my = ++want, P = parts(worn);
      try {
        const M = await Promise.all(P.map(p => read(p[0]))); if (my !== want) return;
        if (!cv) { cv = document.createElement("canvas"); cv.className = "camel-3d"; cv.setAttribute("aria-hidden", "true"); }
        if (!cv.isConnected) el.append(cv);
        if (!st) { st = stage(cv); if (!st) return; cv.addEventListener("webglcontextlost", () => { show(false); turn = 0; now = null; st = null; cv.remove(); cv = null; }); }
        now = M.map((m, i) => ({ m, bias: P[i][1] })); if (grip && moved) show(true); else if (on) paint();
      } catch (e) { console.warn("3D:", e); }
    };
    el.addEventListener("pointerdown", e => { if (e.button || !can(worn)) return; grip = { id: e.pointerId, x: e.clientX, x0: e.clientX, y0: e.clientY }; moved = false; home = false; speed = 0; if (!now) load(); });
    el.addEventListener("pointermove", e => {
      if (!grip || e.pointerId !== grip.id) return;
      if (!moved) { if (Math.abs(e.clientX - grip.x0) < 7) return; moved = true; grip.x = e.clientX; stamp = e.timeStamp; try { el.setPointerCapture(e.pointerId); } catch (_) {} if (now) show(true); return; }
      const dx = e.clientX - grip.x; grip.x = e.clientX; if (!on) return;
      const d = -dx * 200 / Math.max(200, el.querySelector(".camel").getBoundingClientRect().height * .47); turn += d; const dt = Math.max(1, e.timeStamp - stamp); stamp = e.timeStamp; speed = speed * .6 + Math.max(-1.2, Math.min(1.2, d / dt)) * .4; go();
    });
    const end = e => { if (!grip || e.pointerId !== grip.id) return; grip = null; if (e.timeStamp - stamp > 80) speed = 0; if (on) { if (!speed) speed = .0041; last = performance.now(); go(); } };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    el.addEventListener("click", e => { if (moved) { moved = false; e.preventDefault(); return; } if (on) front(); else tap(); });
    el.addEventListener("keydown", e => { const k = { ArrowLeft: 20, ArrowRight: -20 }[e.key]; if (!k || !can(worn)) return; e.preventDefault(); home = false; (now ? Promise.resolve() : load()).then(() => { if (!now) return; turn += k; show(true); paint(); }); });
    const front = () => { if (!on) return; speed = 0; home = true; last = performance.now(); go(); };
    addEventListener("resize", () => { if (on) paint(); });
    return { front, update(w) { worn = Object.assign({}, w); const ok = can(worn); el.classList.toggle("can-turn", ok); now = on ? now : null; if (!ok) { want++; now = null; turn = 0; speed = 0; home = false; show(false); } else if (on) load(); return ok; } };
  }
  window.JAMAL_SPIN = { read, stage, attach, parts };
})();
