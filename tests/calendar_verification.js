/**
 * SUKUN — Islamic Calendar Verification (Unit + Playwright 390px & 1440px)
 * Usage: node tests/calendar_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "calendar.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/calendar.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/calendar.js"), "utf8");
const hijriJs = fs.readFileSync(path.join(root, "assets/js/hijri.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/calendar.js")], { encoding: "utf8" });
check("assets/js/calendar.js syntax valid", syn.status === 0, syn.stderr);

// Unit check: match 3 dates directly with hijri.js (including 1 Ramadan 1448)
const ctx = { window: {}, Intl };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(hijriJs, ctx);
vm.runInContext(js, ctx);
const H = ctx.SukunHijri;
const C = ctx.SukunCalendar;

// Find 1 Ramadan 1448 with offset -1 and verify calendar.js matches hijri.js on 3 key dates
const upcoming1448 = H.upcoming(2027, 1, 1, -1, 12);
const ram1448 = upcoming1448.find(e => e.m === 9 && e.d === 1 && e.hijriYear === 1448);
const eid1448 = upcoming1448.find(e => e.m === 10 && e.d === 1 && e.hijriYear === 1448);
const ashura1449 = H.upcoming(2027, 6, 1, -1, 12).find(e => e.m === 1 && e.d === 10);

function matchesHijri(ev) {
  if (!ev) return false;
  const gy = ev.date.getUTCFullYear(), gm = ev.date.getUTCMonth() + 1, gd = ev.date.getUTCDate();
  const data = C.getMonthData(gy, gm, -1);
  const cell = data.cells.find(c => c.gDay === gd);
  const direct = H.hijriFor(gy, gm, gd, -1);
  return cell && cell.hijri.y === direct.y && cell.hijri.m === direct.m && cell.hijri.d === direct.d && Boolean(cell.keyEvent);
}
check("matches hijri.js on 1 Ramadan 1448, 1 Shawwal 1448 (Eid al-Fitr), and 10 Muharram (Ashura)", matchesHijri(ram1448) && matchesHijri(eid1448) && matchesHijri(ashura1449));

check("does NOT add 27 Rajab or 15 Shaban", !/27\s*Rajab|15\s*Sha'?ban/i.test(all));
check("includes local moon sighting note", html.includes("Date may differ by a day with local moon sighting."));
check("full OG/canonical tags & no gold, no Hindi, no secrets", /property="og:title"/.test(html) && /rel="canonical"/.test(html) && !/#d4af37|#f3cf7a|#c9a227/i.test(css) && !/[\u0900-\u097F]/.test(all));

const MIME = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json; charset=utf-8" };
function startServer() {
  return new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const clean = (req.url || "/").split("?")[0].replace(/^\/+/, "") || "index.html";
      const fp = path.resolve(root, clean);
      if (!fp.startsWith(root) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
      fs.createReadStream(fp).pipe(res);
    });
    s.listen(0, "127.0.0.1", () => resolve(s));
  });
}

(async () => {
  const server = await startServer();
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;
  const pyScript = `
import json, sys
from playwright.sync_api import sync_playwright
base_url = sys.argv[1]
res = {"errors": []}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    for w in (390, 1440):
        ctx = b.new_context(viewport={"width": w, "height": 844})
        pg = ctx.new_page()
        pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base_url) else r.abort())
        pg.on("pageerror", lambda e: res["errors"].append(f"{w}:{e}"))
        pg.goto(base_url + "calendar.html", wait_until="domcontentloaded")
        pg.wait_for_selector(".cal-cell[data-gday]")
        initial_title = pg.text_content("#calMonthTitle")
        has_today = pg.evaluate("() => Boolean(document.querySelector('.cal-cell.is-today'))")
        pg.click("#calNext")
        next_title = pg.text_content("#calMonthTitle")
        pg.click("#calToday")
        back_title = pg.text_content("#calMonthTitle")
        pg.evaluate("() => window.SukunCalendar.setView(2027, 2)")
        ram_events = pg.text_content("#calMonthEvents")
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        res[str(w)] = {
            "cells": pg.evaluate("() => document.querySelectorAll('.cal-cell[data-gday]').length"),
            "hasToday": has_today,
            "navOk": initial_title != next_title and back_title == initial_title,
            "ramEvents": ram_events,
            "overflow": overflow
        }
        ctx.close()
    b.close()
print(json.dumps(res))
`;
  try {
    const out = await new Promise((resolve, reject) => {
      execFile("python", ["-c", pyScript, baseUrl], { encoding: "utf8" }, (err, stdout, stderr) => {
        if (err) reject(new Error((stderr || "") + "\n" + err.message));
        else resolve(stdout);
      });
    });
    const r = JSON.parse(out.trim().split("\n").pop());
    for (const w of ["390", "1440"]) {
      const info = r[w];
      check(`at ${w}px renders month grid, highlights today, Prev/Today/Next work, Ramadan event shown, zero overflow`, info.cells === 28 && info.hasToday && info.navOk && info.ramEvents.includes("1 Ramadan") && !info.overflow, JSON.stringify(info));
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "CALENDAR CHECKS FAILED" : "ALL CALENDAR CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
