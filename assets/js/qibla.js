/* ==========================================================================
   SUKUN — Qibla direction (qibla.html only)
   The direction is worked out on this device (great-circle bearing to the Kaaba).
   City search: Open-Meteo geocoding. Compass: the phone's own sensor.
   ========================================================================== */
(function () {
  "use strict";

  const KAABA = { lat: 21.4225, lng: 39.8262 };
  const PLACE_KEY = "sukun_qibla_place_v1";
  const PRAYER_KEY = "sukun_prayer_settings_v1";
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

  // ---------- Pure helpers (also used by tests/qibla_verification.js) ----------
  function qiblaBearing(lat, lng) {
    const p1 = rad(lat), p2 = rad(KAABA.lat), dl = rad(KAABA.lng - lng);
    const y = Math.sin(dl) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  function distanceKm(lat, lng) {
    const p1 = rad(lat), p2 = rad(KAABA.lat), dp = p2 - p1, dl = rad(KAABA.lng - lng);
    const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
    return 6371.0088 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  const POINTS = ["North", "North-North-East", "North-East", "East-North-East", "East", "East-South-East", "South-East", "South-South-East",
    "South", "South-South-West", "South-West", "West-South-West", "West", "West-North-West", "North-West", "North-North-West"];
  function compassName(b) { return POINTS[Math.round(((b % 360) + 360) % 360 / 22.5) % 16]; }
  // Phone heading in degrees from North, or null when the reading has no true North.
  function headingFromEvent(e, screenAngle) {
    let h = null;
    if (e && typeof e.webkitCompassHeading === "number" && !isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
    else if (e && e.absolute === true && typeof e.alpha === "number") h = 360 - e.alpha;
    if (h === null) return null;
    return (((h + (screenAngle || 0)) % 360) + 360) % 360;
  }
  // Signed turn from where the phone points to the Qibla: + is right, − is left.
  function turnBy(heading, bearing) { return ((bearing - heading + 540) % 360) - 180; }
  function turnHint(heading, bearing) {
    const d = turnBy(heading, bearing);
    if (Math.abs(d) <= 5) return { facing: true, text: "You are facing the Qibla" };
    return { facing: false, text: `Turn ${d > 0 ? "right" : "left"} ${Math.round(Math.abs(d))}°` };
  }
  // Smooth a stream of angles without jumping at 359° → 0°.
  function smoothAngle(prev, next, k) {
    if (prev === null || prev === undefined) return next;
    return (((prev + turnBy(prev, next) * k) % 360) + 360) % 360;
  }
  // "Hyderabad, India" → { name: "Hyderabad", country: "india" }
  function parseCityQuery(q) {
    const parts = String(q || "").split(",").map(s => s.trim()).filter(Boolean);
    return { name: parts[0] || "", country: parts.length > 1 ? parts[parts.length - 1].toLowerCase() : "" };
  }
  function placesFrom(json, country) {
    const list = (json && Array.isArray(json.results) ? json.results : [])
      .filter(r => Number.isFinite(r.latitude) && Number.isFinite(r.longitude))
      .map(r => ({ name: [r.name, r.admin1, r.country].filter(Boolean).join(", "), lat: Math.round(r.latitude * 100) / 100, lng: Math.round(r.longitude * 100) / 100, cc: String(r.country_code || "").toLowerCase(), country: String(r.country || "").toLowerCase() }));
    if (!country) return list;
    const want = country === "uae" ? "ae" : country === "uk" ? "gb" : country === "usa" || country === "us" ? "us" : "";
    const hit = list.filter(p => p.country.startsWith(country) || (want && p.cc === want) || p.cc === country);
    return hit.length ? hit : list;
  }

  window.SukunQibla = { KAABA, qiblaBearing, distanceKm, compassName, headingFromEvent, turnBy, turnHint, smoothAngle, parseCityQuery, placesFrom };

  if (typeof document === "undefined" || !document.getElementById("qiblaApp")) return;

  // ---------- Page ----------
  const $ = id => document.getElementById(id);
  const dial = $("qiblaDial"), arrow = $("qiblaArrow"), status = $("qiblaStatus");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let place = null, bearing = null, heading = null, listening = false, gotReading = false;
  let lastLiveMsg = "", lastLiveTime = 0, lastFacing = null;

  function announceQibla(msg, force) {
    const el = $("qiblaLiveStatus");
    if (!el || !msg) return;
    const now = Date.now();
    if (!force && msg === lastLiveMsg) return;
    if (!force && now - lastLiveTime < 1800) return;
    lastLiveMsg = msg;
    lastLiveTime = now;
    el.textContent = msg;
  }
  function setStatus(t) { status.textContent = t || ""; }
  function savePlace(p) { try { localStorage.setItem(PLACE_KEY, JSON.stringify(p)); } catch (e) {} }
  function loadPlace() {
    try {
      const p = JSON.parse(localStorage.getItem(PLACE_KEY) || "null");
      if (p && Number.isFinite(p.lat) && Number.isFinite(p.lng)) return p;
    } catch (e) {}
    try { // Prayer Times already knows a rounded location
      const s = JSON.parse(localStorage.getItem(PRAYER_KEY) || "null");
      if (s && Number.isFinite(s.lat) && Number.isFinite(s.lng)) return { name: "Your location (from Prayer Times)", lat: s.lat, lng: s.lng };
    } catch (e) {}
    return null;
  }

  function show(p) {
    place = p;
    bearing = qiblaBearing(p.lat, p.lng);
    $("qiblaPlace").textContent = p.name;
    $("qiblaDeg").textContent = Math.round(bearing) + "°";
    $("qiblaPoint").textContent = compassName(bearing);
    $("qiblaDist").textContent = Math.round(distanceKm(p.lat, p.lng)).toLocaleString("en-US") + " km";
    $("qiblaResult").hidden = false;
    $("qiblaEmpty").hidden = true;
    arrow.setAttribute("transform", `rotate(${bearing.toFixed(1)} 130 130)`);
    paint();
    announceQibla(`Qibla for ${p.name}: ${Math.round(bearing)}° from North (${compassName(bearing)}), ${Math.round(distanceKm(p.lat, p.lng)).toLocaleString("en-US")} km to Makkah.`, true);
  }

  // The dial turns by the shortest way: going past North (359° → 1°) is a 2° step, not a full spin.
  let dialAngle = 0, lastH = null;
  function paint() {
    const h = heading === null ? 0 : heading;
    if (heading === null) { dialAngle = 0; lastH = null; }
    else if (lastH === null) { dialAngle = h; lastH = h; }
    else { const d = ((h - lastH) % 360 + 540) % 360 - 180; dialAngle += d; lastH = h; }
    dial.style.transform = `rotate(${(-dialAngle).toFixed(1)}deg)`;
    const hint = $("qiblaHint");
    if (heading === null || bearing === null) {
      hint.textContent = bearing === null ? "" : `Face ${Math.round(bearing)}° from North (${compassName(bearing)}).`;
      hint.classList.remove("is-facing");
      return;
    }
    const t = turnHint(heading, bearing);
    hint.textContent = t.text;
    hint.classList.toggle("is-facing", t.facing);
    if (t.facing !== lastFacing) {
      lastFacing = t.facing;
      announceQibla(t.text, true);
    } else {
      announceQibla(t.text, false);
    }
  }

  // ---------- Compass ----------
  const absEvent = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
  function onOrient(e) {
    const angle = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    const h = headingFromEvent(e, angle);
    if (h === null) return;
    gotReading = true;
    heading = smoothAngle(heading, h, 0.25);
    $("qiblaCompassBtn").hidden = true;
    $("qiblaLive").hidden = false;
    paint();
  }
  async function startCompass() {
    if (listening) return;
    try {
      const D = window.DeviceOrientationEvent;
      if (D && typeof D.requestPermission === "function") {
        const r = await D.requestPermission();
        if (r !== "granted") { setStatus("Compass permission was not given. You can still use the direction shown above."); return; }
      }
    } catch (e) { setStatus("The compass could not be started. You can still use the direction shown above."); return; }
    window.addEventListener(absEvent, onOrient);
    listening = true;
    setStatus("Hold your phone flat, screen up. If the direction looks wrong, move the phone in a figure 8 to calibrate.");
    setTimeout(() => {
      if (!gotReading) setStatus("No compass was found on this device. Use the degrees above with a normal compass, or face " + compassName(bearing || 0) + ".");
    }, 3000);
  }
  $("qiblaCompassBtn").addEventListener("click", startCompass);
  if (!("DeviceOrientationEvent" in window)) $("qiblaCompassBtn").hidden = true;

  // ---------- Choosing a place ----------
  const results = $("qiblaResults");
  let searchId = 0;
  async function searchCity(q) {
    const { name, country } = parseCityQuery(q);
    const id = ++searchId;
    if (name.length < 2) { setStatus("Please type a city name."); return; }
    setStatus("Looking for " + name + "…");
    results.innerHTML = "";
    try {
      const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=8&language=en&format=json`);
      if (!r.ok) throw new Error("http " + r.status);
      const json = await r.json();
      if (id !== searchId) return; // a newer search has started
      const list = placesFrom(json, country).slice(0, 5);
      if (!list.length) { setStatus("That city was not found. Please check the spelling, e.g. Hyderabad, India."); return; }
      setStatus("");
      if (list.length === 1) { choose(list[0]); return; }
      results.innerHTML = `<p class="qibla-pick">Which one do you mean?</p>` + list.map((p, i) => `<button type="button" data-i="${i}">${esc(p.name)}</button>`).join("");
      results.onclick = e => { const b = e.target.closest("[data-i]"); if (b) choose(list[+b.dataset.i]); };
    } catch (e) {
      if (id !== searchId) return;
      setStatus("The city could not be looked up right now. Please check your internet connection, or use your location.");
    }
  }
  function choose(p) {
    searchId++; // a place was picked (or the location was used): ignore any search still loading
    results.innerHTML = "";
    const saved = { name: p.name, lat: p.lat, lng: p.lng };
    savePlace(saved);
    show(saved);
    setStatus("");
  }
  $("qiblaForm").addEventListener("submit", e => { e.preventDefault(); searchCity($("qiblaCity").value); });
  $("qiblaChips").addEventListener("click", e => { const b = e.target.closest("[data-city]"); if (b) { $("qiblaCity").value = b.dataset.city; searchCity(b.dataset.city); } });
  $("qiblaGeoBtn").addEventListener("click", () => {
    if (!navigator.geolocation) { setStatus("Location is not available in this browser. Please type your city."); return; }
    setStatus("Finding your location…");
    navigator.geolocation.getCurrentPosition(pos => {
      choose({ name: "Your location", lat: Math.round(pos.coords.latitude * 100) / 100, lng: Math.round(pos.coords.longitude * 100) / 100 });
    }, () => setStatus("Location permission was not given. Please type your city instead."), { timeout: 15000, maximumAge: 600000 });
  });

  const start = loadPlace();
  if (start) show(start);
  else { $("qiblaEmpty").hidden = false; paint(); }
})();
