/* ==========================================================================
   SUKUN — 99 Names in 3D (asma.html only, loaded when the 3D view is opened)
   Plain CSS 3D transforms: no 3D library is downloaded. Shapes follow Sukun's own
   Asma-ul-Husna project (github.com/KAIF431/asma-ul-husna).
   ========================================================================== */
(function () {
  "use strict";

  const UNIT = 0.52; // the original shapes were built for a radius of 820; ours is ~430
  const CARD_W = 118, CARD_H = 140;

  // ---------- Pure shape maths (also used by tests) ----------
  // Every point is { x, y, z, dir:[dx,dy,dz] } in the original's y-up space; dir is where the card faces.
  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  const FRONT = [0, 0, 1];

  function shapes(count) {
    const N = count;
    const out = { sphere: [], crescent: [], ring: [], dome: [], helix: [], vortex: [], table: [], grid: [] };
    for (let i = 0; i < N; i++) {
      // Sphere (golden spiral), cards face outward
      const phi = Math.acos(-1 + (2 * i + 1) / N), theta = Math.sqrt(N * Math.PI) * phi, R = 820;
      const sx = R * Math.sin(phi) * Math.sin(theta), sy = R * Math.cos(phi), sz = R * Math.sin(phi) * Math.cos(theta);
      out.sphere.push({ x: sx, y: sy, z: sz, dir: norm([sx, sy, sz]) });

      // Crescent (hilal): a "C" that is thick in the middle and thin at the tips, facing the viewer
      const t = (i / (N - 1)) * 2 - 1, thick = Math.cos(t * Math.PI * 0.5), tier = (i % 3) - 1;
      const ca = t * 2.2, cr = 820 + tier * 120 * thick;
      out.crescent.push({ x: -cr * Math.cos(ca) + 120 + 160 * thick, y: cr * Math.sin(ca), z: tier * 60 * thick, dir: FRONT });

      // Ring (torus): four bands of 25 around a tube, cards facing outward
      const band = Math.floor(i / 25), u = ((i % 25) + band * 0.5) * (Math.PI * 2 / 25), v = (band - 1.5) * 0.6, RM = 860, rm = 300;
      const rx = (RM + rm * Math.cos(v)) * Math.cos(u), rz = (RM + rm * Math.cos(v)) * Math.sin(u), ry = rm * Math.sin(v);
      out.ring.push({ x: rx, y: ry, z: rz, dir: norm([Math.cos(u) * Math.cos(v), Math.sin(v), Math.sin(u) * Math.cos(v)]) });

      // Dome: seven rings rising to the top
      const ti = Math.floor(i / 14), ang = (i % 14) * (Math.PI * 2 / 14), h = ti / 7;
      const dr = 880 * Math.cos(h * Math.PI * 0.48), dy = h * 750 - 320;
      const dx = dr * Math.cos(ang), dz = dr * Math.sin(ang);
      out.dome.push({ x: dx, y: dy, z: dz, dir: norm([dx, 200, dz]) });

      // Helix
      const ht = i * 0.175 + Math.PI, hy = -(i * 12) + 580;
      const hx = 900 * Math.sin(ht), hz = 900 * Math.cos(ht);
      out.helix.push({ x: hx, y: hy, z: hz, dir: norm([hx, 0, hz]) });

      // Vortex
      const p = i / (N - 1), vr = 260 + p * 820, vt = p * Math.PI * 7.5, vy = p * 700 - 350;
      const vx = vr * Math.cos(vt), vz = vr * Math.sin(vt);
      out.vortex.push({ x: vx, y: vy, z: vz, dir: norm([vx * 0.5, 80, vz * 0.5]) });

      // Table: 14 x 8, flat, cards side by side
      out.table.push({ x: ((i % 14) - 6.5) * 235, y: -(Math.floor(i / 14) - 3.5) * 280, z: 0, dir: FRONT });

      // Grid: a 5 x 4 x 5 block
      out.grid.push({ x: (i % 5) * 330 - 660, y: -(Math.floor(i / 5) % 4) * 330 + 495, z: Math.floor(i / 20) * 480 - 960, dir: FRONT });
    }
    return out;
  }

  // CSS transform for one card (CSS y points down, so y is flipped).
  function cardTransform(pt) {
    const x = pt.x * UNIT, y = -pt.y * UNIT, z = pt.z * UNIT;
    const d = [pt.dir[0], -pt.dir[1], pt.dir[2]];
    const yaw = Math.atan2(d[0], d[2]), pitch = -Math.asin(Math.max(-1, Math.min(1, d[1])));
    return `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${yaw.toFixed(4)}rad) rotateX(${pitch.toFixed(4)}rad)`;
  }

  const VIEWS = {
    sphere: { lat: -10, zoom: 1 }, crescent: { lat: 0, lon: 0, zoom: 0.95, still: true }, ring: { lat: -22, zoom: 0.9 },
    dome: { lat: -22, zoom: 0.95 }, helix: { lat: -12, zoom: 0.95 }, vortex: { lat: -45, zoom: 0.9 },
    table: { lat: 0, lon: 0, zoom: 0.7, still: true }, grid: { lat: -18, zoom: 0.85 }
  };
  const LABELS = { sphere: "Sphere", crescent: "Crescent", ring: "Ring", dome: "Dome", helix: "Helix", vortex: "Vortex", table: "Table", grid: "Grid" };

  window.SukunAsma3D = { shapes, cardTransform, VIEWS, LABELS, UNIT, CARD_W, CARD_H };

  if (typeof document === "undefined") return;

  // ---------- The 3D view ----------
  function mount(host, opts) {
    const names = opts.names, esc = opts.esc;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SH = shapes(names.length);

    host.innerHTML = `
      <div class="asma3d-bar" role="group" aria-label="3D shape">
        ${Object.keys(LABELS).map(k => `<button type="button" data-shape="${k}" aria-pressed="false">${LABELS[k]}</button>`).join("")}
        <button type="button" class="asma3d-spin" data-spin aria-pressed="false">Spin: Off</button>
      </div>
      <div class="asma3d-stage" tabindex="-1">
        <div class="asma3d-world">
          ${names.map(n => `<button type="button" class="asma3d-card" data-n="${n.n}" aria-label="${n.n}. ${esc(n.tr)} — ${esc(n.en)}">
            <span class="asma3d-no">${n.n}</span>
            <span class="asma3d-ar${n.ar.length > 14 ? " is-long" : ""}" lang="ar" dir="rtl">${esc(n.ar)}</span>
            <span class="asma3d-tr">${esc(n.tr)}</span>
          </button>`).join("")}
        </div>
      </div>
      <p class="asma3d-hint">Drag to turn the shape. Tap a Name to read about it.</p>`;

    const stage = host.querySelector(".asma3d-stage"), world = host.querySelector(".asma3d-world");
    const cards = [...world.querySelectorAll(".asma3d-card")];
    const bar = host.querySelector(".asma3d-bar"), spinBtn = host.querySelector("[data-spin]");
    // Cards fly in at slightly different times, like the original.
    cards.forEach((c, i) => { c.style.transitionDelay = reduce ? "0s" : ((i * 37) % 100) / 200 + "s"; });

    const st = { shape: "", lon: 20, lat: -10, tLon: 20, tLat: -10, zoom: 1, tZoom: 1, spin: !reduce, drag: null, moved: 0, visible: true, raf: 0 };

    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      // Small screens: keep the cards readable (the shape is larger than the screen; drag to see the rest).
      const base = w < 600 ? 0.78 : Math.min(w, h * 1.25) / 1050;
      return Math.max(0.5, Math.min(1.15, base));
    }
    function paint() {
      const k = fit() * st.zoom;
      world.style.transform = `translateZ(-260px) rotateX(${st.lat.toFixed(2)}deg) rotateY(${st.lon.toFixed(2)}deg) scale3d(${k.toFixed(3)}, ${k.toFixed(3)}, ${k.toFixed(3)})`;
    }
    function loop() {
      st.raf = 0;
      if (st.spin && !st.drag && st.visible && !isStill() && !document.hidden) st.tLon += 0.12;
      st.lon += (st.tLon - st.lon) * 0.12;
      st.lat += (st.tLat - st.lat) * 0.12;
      st.zoom += (st.tZoom - st.zoom) * 0.12;
      paint();
      const moving = Math.abs(st.tLon - st.lon) > 0.01 || Math.abs(st.tLat - st.lat) > 0.01 || Math.abs(st.tZoom - st.zoom) > 0.001;
      if (moving || (st.spin && st.visible && !isStill())) kick();
    }
    function isStill() { return !st.shape || !!VIEWS[st.shape].still; }
    function kick() { if (!st.raf && !document.hidden) st.raf = requestAnimationFrame(loop); }

    function setShape(name) {
      if (!SH[name]) return;
      st.shape = name;
      const v = VIEWS[name];
      st.tLat = v.lat;
      if (v.lon !== undefined) st.tLon = Math.round(st.tLon / 360) * 360 + v.lon;
      st.tZoom = v.zoom;
      cards.forEach((c, i) => { c.style.transform = cardTransform(SH[name][i]); });
      // Flat shapes are read from the front, so the card backs stay visible there.
      world.classList.toggle("is-flat", !!v.still);
      bar.querySelectorAll("[data-shape]").forEach(b => b.setAttribute("aria-pressed", b.dataset.shape === name ? "true" : "false"));
      spinBtn.disabled = !!v.still;
      kick();
    }
    function setSpin(on) {
      st.spin = on;
      spinBtn.textContent = on ? "Spin: On" : "Spin: Off";
      spinBtn.setAttribute("aria-pressed", on ? "true" : "false");
      kick();
    }

    bar.addEventListener("click", e => {
      const b = e.target.closest("[data-shape]");
      if (b) setShape(b.dataset.shape);
      else if (e.target.closest("[data-spin]")) setSpin(!st.spin);
    });

    // Drag to turn (mouse, pen or a finger moving sideways; up/down still scrolls the page on phones).
    stage.addEventListener("pointerdown", e => {
      if (e.button !== undefined && e.button !== 0) return;
      st.drag = { x: e.clientX, y: e.clientY, lon: st.tLon, lat: st.tLat, id: e.pointerId };
      st.moved = 0;
    });
    window.addEventListener("pointermove", e => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      st.moved = Math.max(st.moved, Math.hypot(dx, dy));
      st.tLon = d.lon + dx * 0.3;
      if (e.pointerType !== "touch") st.tLat = Math.max(-70, Math.min(70, d.lat - dy * 0.3));
      kick();
    });
    const endDrag = () => { st.drag = null; kick(); };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    world.addEventListener("click", e => {
      const c = e.target.closest(".asma3d-card");
      if (!c) return;
      if (st.moved > 8) { st.moved = 0; return; } // that was a drag, not a tap
      opts.open(+c.dataset.n);
    });

    // Only animate while the shape is on screen.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { st.visible = es[0].isIntersecting; kick(); }).observe(stage);
    }
    document.addEventListener("visibilitychange", kick);
    window.addEventListener("resize", () => { paint(); });

    function filter(set, active) {
      cards.forEach(c => {
        const on = set.has(+c.dataset.n);
        c.classList.toggle("is-dim", !on);
        c.classList.toggle("is-hit", on && active);
        c.tabIndex = on ? 0 : -1;
      });
    }

    setSpin(!reduce);
    paint();
    // Start scattered, then fly into the sphere.
    cards.forEach((c, i) => {
      const a = i * 2.39996, r = 1400 + (i % 7) * 120;
      c.style.transform = `translate3d(${(Math.cos(a) * r * UNIT).toFixed(1)}px, ${(Math.sin(a * 1.3) * r * 0.6 * UNIT).toFixed(1)}px, ${(Math.sin(a) * r * UNIT).toFixed(1)}px)`;
    });
    void world.offsetWidth; // start from the scattered places without animating to them
    world.classList.add("is-anim");
    requestAnimationFrame(() => requestAnimationFrame(() => setShape("sphere")));
    return { setShape, setSpin, filter, state: st };
  }

  window.SukunAsma3D.mount = mount;
})();
