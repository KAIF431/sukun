/* ==========================================================================
   SUKUN — 99 Names on a turning sphere (asma.html only, loaded when 3D is opened)
   Plain CSS 3D transforms: no 3D library is downloaded. The sphere follows Sukun's
   own Asma-ul-Husna project (github.com/KAIF431/asma-ul-husna).
   ========================================================================== */
(function () {
  "use strict";

  const UNIT = 0.52; // the original sphere was built for a radius of 820; ours is ~430
  const CARD_W = 118, CARD_H = 140;

  // ---------- Pure maths (also used by tests) ----------
  // Every point is { x, y, z, dir:[dx,dy,dz] } in y-up space; dir is where the card faces.
  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }

  // Fibonacci (golden-angle) sphere: every card gets an equal share of the surface, so the gaps are
  // even and small, with no large holes. Cards face outward.
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  function sphere(count) {
    const out = [], N = count, R = 780;
    for (let i = 0; i < N; i++) {
      const yy = 1 - (2 * i + 1) / N, rr = Math.sqrt(1 - yy * yy), theta = i * GOLDEN;
      const x = R * rr * Math.sin(theta), y = R * yy, z = R * rr * Math.cos(theta);
      out.push({ x, y, z, dir: norm([x, y, z]) });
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

  window.SukunAsma3D = { sphere, cardTransform, UNIT, CARD_W, CARD_H };

  if (typeof document === "undefined") return;

  // ---------- The 3D view ----------
  function mount(host, opts) {
    const names = opts.names, esc = opts.esc;
    // Reduced motion on the phone, or Sukun's Simple mode: the sphere starts still. The Spin button still works.
    const reduce = (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) ||
      document.documentElement.classList.contains("sk-simple");
    const PTS = sphere(names.length);
    const saved = opts.isSaved || (() => false);

    host.innerHTML = `
      <div class="asma3d-stage" tabindex="-1">
        <div class="asma3d-glow" aria-hidden="true"></div>
        <div class="asma3d-world"><div class="asma3d-spinner">
          ${names.map(n => `<button type="button" class="asma3d-card cat-${esc(n.cat)}" data-n="${n.n}" aria-label="${n.n}. ${esc(n.tr)} — ${esc(n.en)}">
            <span class="asma3d-top"><span class="asma3d-no">${n.n}</span><span class="asma3d-heart" aria-hidden="true">♥</span></span>
            <span class="asma3d-ar${n.ar.length > 14 ? " is-long" : ""}" lang="ar" dir="rtl">${esc(n.ar)}</span>
            <span class="asma3d-tr">${esc(n.tr)}</span>
            <span class="asma3d-dot" aria-hidden="true"></span>
          </button>`).join("")}
        </div></div>
        <button type="button" class="asma3d-spin" data-spin aria-pressed="false">Spin: Off</button>
      </div>
      <p class="asma3d-hint">Drag to turn the sphere. Tap a Name to read about it.</p>`;

    const stage = host.querySelector(".asma3d-stage"), world = host.querySelector(".asma3d-world");
    const cards = [...world.querySelectorAll(".asma3d-card")];
    const spinBtn = host.querySelector("[data-spin]");
    const st = { lon: 20, lat: -10, tLon: 20, tLat: -10, vLon: 0, vLat: 0, spin: !reduce, drag: null, moved: 0, visible: true, raf: 0, ready: false, k: 1, scrollAt: 0 };

    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      // Phones: shrink the sphere so the whole ball, edge cards included, fits inside the box with a
      // margin (radius 430 x scale x ~0.85 perspective, plus half a card, stays under half the width).
      if (w < 600) return Math.max(0.3, Math.min(0.55, w / 950));
      return Math.max(0.5, Math.min(1.15, Math.min(w, h * 1.25) / 1050));
    }
    // The size is measured only when the box changes, never inside the animation frame.
    function measure() { st.k = fit(); }
    function paint() {
      const k = st.k;
      world.style.transform = `translateZ(-260px) rotateX(${st.lat.toFixed(2)}deg) rotateY(${st.lon.toFixed(2)}deg) scale3d(${k.toFixed(3)}, ${k.toFixed(3)}, ${k.toFixed(3)})`;
    }
    function loop() {
      st.raf = 0;
      if (st.drag) {
        st.vLon = (st.tLon - st.lon) * 0.4;
        st.vLat = (st.tLat - st.lat) * 0.4;
        st.lon = st.tLon;
        st.lat = st.tLat;
      } else {
        st.lon += st.vLon;
        st.lat += st.vLat;
        st.vLon *= 0.95;
        st.vLat *= 0.95;
        st.tLon = st.lon;
        st.tLat = st.lat;
      }
      paint();
      const moving = st.drag || Math.abs(st.vLon) > 0.01 || Math.abs(st.vLat) > 0.01;
      if (moving) kick();
    }
    // The slow spin is a CSS animation on its own layer, so it runs off the main thread (smooth on phones);
    // it rests while dragging, off screen, or in a hidden tab.
    function spinState() {
      stage.classList.toggle("is-spinning", !!(st.spin && st.ready && !st.drag && st.visible && !document.hidden));
    }
    function kick() { if (!st.raf && !document.hidden) st.raf = requestAnimationFrame(loop); }

    function setSpin(on) {
      st.spin = on;
      spinBtn.textContent = on ? "Spin: On" : "Spin: Off";
      spinBtn.setAttribute("aria-pressed", on ? "true" : "false");
      spinState();
      kick();
    }
    spinBtn.addEventListener("click", e => { e.stopPropagation(); stage.classList.add("is-user-spin"); setSpin(!st.spin); });
    spinBtn.addEventListener("pointerdown", e => e.stopPropagation());

    // Drag to turn (mouse, pen or a finger moving sideways; up/down still scrolls the page on phones).
    stage.addEventListener("pointerdown", e => {
      if (e.button !== undefined && e.button !== 0) return;
      st.drag = { x: e.clientX, y: e.clientY, lon: st.lon, lat: st.lat, id: e.pointerId, t: Date.now() };
      st.vLon = 0;
      st.vLat = 0;
      st.moved = 0;
      spinState();
    });
    window.addEventListener("pointermove", e => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      st.moved = Math.max(st.moved, Math.hypot(dx, dy));
      st.tLon = d.lon + dx * 0.35;
      if (e.pointerType !== "touch") st.tLat = Math.max(-70, Math.min(70, d.lat - dy * 0.35));
      kick();
    });
    const endDrag = () => {
      if (!st.drag) return;
      st.drag = null;
      setTimeout(() => { st.moved = 0; }, 0); // the click that ends a drag still sees "moved"
      spinState();
      kick();
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    world.addEventListener("click", e => {
      const c = e.target.closest(".asma3d-card");
      if (!c) return;
      if (e.detail !== 0 && st.moved > 8) { st.moved = 0; return; } // that was a drag, not a tap (keyboard clicks have detail 0)
      opts.open(+c.dataset.n);
    });

    // Only animate while the sphere is on screen.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { st.visible = es[0].isIntersecting; spinState(); kick(); }).observe(stage);
    }
    document.addEventListener("visibilitychange", () => { spinState(); kick(); });
    window.addEventListener("resize", () => { measure(); paint(); });
    if ("ResizeObserver" in window) new ResizeObserver(() => { measure(); paint(); }).observe(stage);

    function filter(set, active) {
      cards.forEach(c => {
        const on = set.has(+c.dataset.n);
        c.classList.toggle("is-dim", !on);
        c.classList.toggle("is-hit", on && active);
        c.tabIndex = on ? 0 : -1;
      });
    }
    function markSaved() { cards.forEach(c => c.classList.toggle("is-saved", saved(+c.dataset.n))); }

    markSaved();
    measure();
    // Cards are placed once, straight on the sphere; the whole ball fades and settles in as one layer
    // (99 separate fly-in animations made phones stutter). The spin starts after the fade.
    cards.forEach((c, i) => { c.style.transform = cardTransform(PTS[i]); });
    paint();
    stage.classList.add("is-intro");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      stage.classList.add("is-in");
      st.ready = true;
      setTimeout(() => setSpin(!reduce), reduce ? 0 : 700);
    }));
    return { setSpin, filter, markSaved, state: st };
  }

  window.SukunAsma3D.mount = mount;
})();
