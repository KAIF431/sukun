/**
 * SUKUN — 99 Names Practice (names-quiz.html) Verification
 * Usage: node tests/names_quiz_verification.js
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const vm = require("vm");
const { execFile, spawnSync } = require("child_process");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "names-quiz.html"), "utf8");
const css = fs.readFileSync(path.join(root, "assets/css/names-quiz.css"), "utf8");
const js = fs.readFileSync(path.join(root, "assets/js/names-quiz.js"), "utf8");
const asmaData = fs.readFileSync(path.join(root, "assets/js/asma-data.js"), "utf8");
const all = html + "\n" + css + "\n" + js;

let passed = 0, failed = 0;
function check(name, ok, detail) {
  if (ok) { passed++; console.log("PASS ", name); }
  else { failed++; console.log("FAIL ", name, detail ? "-> " + detail : ""); }
}

const syn = spawnSync(process.execPath, ["--check", path.join(root, "assets/js/names-quiz.js")], { encoding: "utf8" });
check("assets/js/names-quiz.js syntax valid", syn.status === 0, syn.stderr);

// Unit test: buildQuestion uses ONLY SukunAsmaData and produces 4 distinct options with 1 exact match
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(asmaData, ctx);
vm.runInContext(js, ctx);
const names = ctx.window.SukunAsmaData.names;
const Q = ctx.window.SukunNamesQuiz;
const sampleQ = Q.buildQuestion(names[0], names);
check("loads all 99 Names strictly from asma-data.js", names.length === 99 && html.includes("assets/js/asma-data.js"));
check("builds 4 distinct options with exactly 1 correct answer", sampleQ.options.length === 4 && sampleQ.options.filter(o => o.isCorrect).length === 1 && new Set(sampleQ.options.map(o => o.en)).size === 4);
const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
check("full OG tags, Ocean Teal, Amiri Quran, zero gold, zero CDN, no Hindi/secrets", /property="og:title"/.test(html) && css.includes("#087f8c") && css.includes("Amiri Quran") && !/#d4af37|#f3cf7a|#c9a227|\bgold\b/i.test(cssNoComments) && !/cdn\.|unpkg|jsdelivr/i.test(html + js) && !/[\u0900-\u097F]/.test(all));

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
        pg.goto(base_url + "names-quiz.html", wait_until="domcontentloaded")
        pg.wait_for_selector(".nq-opt")

        # Complete a 10-question round intentionally missing Q1 and answering Q2..10 accurately or checking retry
        opt_count = pg.evaluate("() => document.querySelectorAll('.nq-opt').length")
        # Pick wrong answer on question 1, right answer on remaining 9
        for i in range(10):
            cur_num = pg.text_content(".nq-num-pill").replace("Name #", "").strip()
            target_en = pg.evaluate(f"() => window.SukunAsmaData.names.find(x => x.n === {cur_num}).en")
            if i == 0:
                pg.locator(f'.nq-opt:not([data-n="{cur_num}"])').first.click()
            else:
                pg.click(f'.nq-opt[data-n="{cur_num}"]')
            pg.click("#nqNextBtn")

        pg.wait_for_selector("#nqRetryWrong")
        retry_text = pg.text_content("#nqRetryWrong")
        best_saved = pg.evaluate("() => JSON.parse(localStorage.getItem('sukun_names_quiz_best_v1') || 'null')")
        best_badge = pg.text_content("#nqBestBadge")

        # Click Retry wrong ones (should have 1 question)
        pg.click("#nqRetryWrong")
        pg.wait_for_selector(".nq-opt")
        retry_hud = pg.text_content(".nq-hud")

        # Switch to Flashcards mode and reveal meaning
        pg.click('.nq-mode-btn[data-mode="flashcards"]')
        pg.wait_for_selector("#nqFlashFlip")
        pg.click("#nqFlashFlip")
        flash_revealed = pg.evaluate("() => Boolean(document.querySelector('.nq-flash-en'))")
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")

        res[str(w)] = {
            "optCount": opt_count,
            "retryText": retry_text,
            "bestSaved": best_saved,
            "bestBadge": best_badge,
            "retryHud": retry_hud,
            "flashRevealed": flash_revealed,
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
      check(
        `at ${w}px renders 4 options, saves 9/10 best score, triggers Retry wrong ones (1), flips flashcard & zero overflow`,
        info.optCount === 4 &&
          info.retryText.includes("Retry wrong ones (1)") &&
          info.bestSaved &&
          info.bestSaved.score === 9 &&
          info.bestSaved.total === 10 &&
          info.retryHud.includes("Question 1 of 1") &&
          info.flashRevealed &&
          !info.overflow,
        JSON.stringify(info)
      );
    }
    check("zero uncaught page errors", r.errors.length === 0, JSON.stringify(r.errors));
  } finally {
    server.close();
  }
  console.log(`\n${failed ? "NAMES QUIZ CHECKS FAILED" : "ALL NAMES QUIZ CHECKS PASSED"} — ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
