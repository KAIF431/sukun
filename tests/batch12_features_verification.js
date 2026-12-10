/**
 * SUKUN — Batch 12 Features Verification (Playwright 390px & 1440px E2E)
 * Usage: node tests/batch12_features_verification.js
 *
 * Tests at both 390px and 1440px:
 * 1. Continuous Ayah audio (next Ayah starts after current ends; mock ended event)
 * 2. Stop/Pause and sleep timer ("15" min timer + "end" of Surah + Stop button)
 * 3. Hadith audio continuing to next hadith (mock speechSynthesis)
 * 4. Backup export -> Restore round-trip of all sukun_* keys
 * 5. "Report a mistake" opening mailto: with the right reference
 * 6. Friday Al-Kahf line showing only on Friday (mock the date)
 * 7. Hifz Hide/Peek toggle and tap-to-peek
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const { execFile } = require("child_process");

const root = path.join(__dirname, "..");
const reportJsSrc = fs.readFileSync(path.join(root, "assets/js/report.js"), "utf8");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function startServer() {
  return new Promise(resolve => {
    const s = http.createServer((req, res) => {
      const clean = (req.url || "/").split("?")[0].replace(/^\/+/, "") || "index.html";
      const fp = path.resolve(root, clean);
      if (!fp.startsWith(root) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404);
        res.end();
        return;
      }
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
import json, sys, tempfile, os
from playwright.sync_api import sync_playwright

base_url = sys.argv[1]
results = []

def record(name, ok, detail=""):
    results.append({"name": name, "ok": bool(ok), "detail": str(detail or "")})
    tag = "PASS" if ok else "FAIL"
    print(f"{tag:4s} {name}" + (f" -> {detail}" if not ok and detail else f" ({detail})" if detail else ""))

MOCK_HADITH_ARA = {
    "hadiths": [
        {"hadithnumber": 1, "text": "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ"},
        {"hadithnumber": 2, "text": "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ"},
        {"hadithnumber": 3, "text": "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ"},
    ]
}
MOCK_HADITH_ENG = {
    "hadiths": [
        {"hadithnumber": 1, "text": "Actions are judged by intentions."},
        {"hadithnumber": 2, "text": "Islam is built upon five pillars."},
        {"hadithnumber": 3, "text": "A Muslim is one from whose tongue and hand others are safe."},
    ]
}
MOCK_HADITH_URD = {
    "hadiths": [
        {"hadithnumber": 1, "text": "تمام اعمال کا دارومدار نیتوں پر ہے۔"},
        {"hadithnumber": 2, "text": "اسلام کی بنیاد پانچ چیزوں پر ہے۔"},
        {"hadithnumber": 3, "text": "مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے محفوظ رہیں۔"},
    ]
}

def fulfill_mock_routes(r):
    u = r.request.url
    if u.startswith(base_url):
        r.continue_()
    elif "/sections/1.json" in u and "ara-bukhari" in u:
        r.fulfill(status=200, content_type="application/json", body=json.dumps(MOCK_HADITH_ARA))
    elif "/sections/1.json" in u and "eng-bukhari" in u:
        r.fulfill(status=200, content_type="application/json", body=json.dumps(MOCK_HADITH_ENG))
    elif "/sections/1.json" in u and "urd-bukhari" in u:
        r.fulfill(status=200, content_type="application/json", body=json.dumps(MOCK_HADITH_URD))
    else:
        r.abort()

INIT_MEDIA_AND_TTS_MOCK = """
(() => {
  try {
    HTMLMediaElement.prototype.play = function () {
      Object.defineProperty(this, 'paused', { value: false, configurable: true });
      this.dispatchEvent(new Event('play'));
      return Promise.resolve();
    };
    HTMLMediaElement.prototype.pause = function () {
      Object.defineProperty(this, 'paused', { value: true, configurable: true });
      this.dispatchEvent(new Event('pause'));
    };
  } catch (e) {}

  window.__spokenUtterances = [];
  window.SpeechSynthesisUtterance = function (txt) {
    this.text = txt || '';
    this.lang = '';
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
    this.onend = null;
    this.onerror = null;
  };
  const fakeSynth = {
    speaking: false,
    pending: false,
    paused: false,
    getVoices() {
      return [
        { lang: 'ar-SA', name: 'Mock Arabic Voice', default: true },
        { lang: 'ur-PK', name: 'Mock Urdu Voice', default: false },
      ];
    },
    speak(u) {
      this.speaking = true;
      window.__spokenUtterances.push(u);
    },
    cancel() {
      this.speaking = false;
    },
    pause() { this.paused = true; },
    resume() { this.paused = false; },
    addEventListener() {},
    removeEventListener() {},
  };
  try {
    Object.defineProperty(window, 'speechSynthesis', { value: fakeSynth, configurable: true });
  } catch (e) {}
})();
"""

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)

    for w in (390, 1440):
        h = 844 if w == 390 else 900
        tag = f"{w}px"

        # --- Test 1, 2, 7: Continuous Ayah audio + Pause/Stop + Sleep Timer + Hifz Hide/Peek ---
        ctx = b.new_context(viewport={"width": w, "height": h})
        pg = ctx.new_page()
        pg.add_init_script(INIT_MEDIA_AND_TTS_MOCK)
        pg.clock.install(time=1796985000000)  # fixed timestamp; advance timers cleanly
        pg.route("**/*", fulfill_mock_routes)
        page_errors = []
        pg.on("pageerror", lambda e: page_errors.append(str(e)))
        pg.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg.wait_for_function("() => typeof openModal === 'function'")

        pg.evaluate("() => openModal('surah-mulk')")
        pg.wait_for_selector("#modalBody .quran-ayah-card .ayah-audio-play-btn")

        # 1. Continuous Ayah audio
        pg.locator("#modalBody .quran-ayah-card .ayah-audio-play-btn").nth(0).click()
        pg.wait_for_selector("#ayahChainBar:not([hidden])")
        now1 = pg.text_content("#ayahChainNow")
        card0_playing = pg.locator("#modalBody .quran-ayah-card").nth(0).evaluate("el => el.classList.contains('is-playing')")
        pg.evaluate("() => ayahChain.audio.dispatchEvent(new Event('ended'))")
        now2 = pg.text_content("#ayahChainNow")
        card1_playing = pg.locator("#modalBody .quran-ayah-card").nth(1).evaluate("el => el.classList.contains('is-playing')")
        record(f"[{tag}] Continuous Ayah audio advances onended",
               ("1" in now1) and card0_playing and ("2" in now2) and card1_playing,
               f"now1={now1!r}, now2={now2!r}")

        # 2. Pause / Resume / Sleep timer / Stop
        pg.click('#ayahChainBar [data-chain="pause"]')
        paused_txt = pg.text_content("#ayahChainNow")
        pause_btn_txt = pg.text_content('#ayahChainBar [data-chain="pause"]')
        pg.click('#ayahChainBar [data-chain="pause"]')
        resumed_txt = pg.text_content("#ayahChainNow")
        resume_btn_txt = pg.text_content('#ayahChainBar [data-chain="pause"]')

        # Test sleep timer "end" of Surah: trigger auto-advance to different surah (68:1)
        pg.select_option("#ayahChainSleep", "end")
        end_label = pg.text_content("#ayahChainNow")
        pg.evaluate("() => { ayahChain.auto = true; playSingleAyahAudio(68, 1, 10, '68_1', '68:1'); }")
        stopped_by_end = pg.evaluate("() => document.getElementById('ayahChainBar').hidden === true")

        # Restart playback and test 15-min sleep timer via mocked clock
        pg.locator("#modalBody .quran-ayah-card .ayah-audio-play-btn").nth(0).click()
        pg.select_option("#ayahChainSleep", "15")
        sleep15_label = pg.text_content("#ayahChainNow")
        pg.clock.fast_forward(15 * 60 * 1000 + 100)
        stopped_by_timer = pg.evaluate("() => document.getElementById('ayahChainBar').hidden === true")

        # Restart and test manual Stop button
        pg.locator("#modalBody .quran-ayah-card .ayah-audio-play-btn").nth(0).click()
        pg.click('#ayahChainBar [data-chain="stop"]')
        stopped_by_btn = pg.evaluate("() => document.getElementById('ayahChainBar').hidden === true")

        record(f"[{tag}] Stop/Pause & Sleep timer",
               paused_txt.startswith("Paused") and pause_btn_txt == "Resume"
               and resumed_txt.startswith("Playing") and resume_btn_txt == "Pause"
               and ("end of the Surah" in end_label) and stopped_by_end
               and ("stops in 15 min" in sleep15_label) and stopped_by_timer and stopped_by_btn,
               f"end={stopped_by_end}, timer15={stopped_by_timer}, stop={stopped_by_btn}")

        # 7. Hifz Hide/Peek (open <details class="hifz-box"> first)
        pg.locator("#modalBody details summary").first.click()
        cb = pg.locator("#modalBody .hifz-hide")
        cb.wait_for(state="visible")
        cb.check()
        pg.wait_for_timeout(280)
        hidden_cls = pg.locator("#globalModal .modal-content").evaluate("el => el.classList.contains('hifz-hidden')")
        blur_before = pg.locator("#modalBody .quran-ayah-card .ayah-arabic-text").nth(0).evaluate("el => getComputedStyle(el).filter")
        pg.locator("#modalBody .quran-ayah-card .ayah-arabic-text").nth(0).click()
        pg.wait_for_timeout(280)
        peek_on = pg.locator("#modalBody .quran-ayah-card").nth(0).evaluate("el => el.classList.contains('is-peek')")
        blur_peek = pg.locator("#modalBody .quran-ayah-card .ayah-arabic-text").nth(0).evaluate("el => getComputedStyle(el).filter")
        blur_other = pg.locator("#modalBody .quran-ayah-card .ayah-arabic-text").nth(1).evaluate("el => getComputedStyle(el).filter")
        pg.locator("#modalBody .quran-ayah-card .ayah-arabic-text").nth(0).click()
        pg.wait_for_timeout(280)
        peek_off = pg.locator("#modalBody .quran-ayah-card").nth(0).evaluate("el => !el.classList.contains('is-peek')")
        record(f"[{tag}] Hifz Hide/Peek toggles Arabic visibility",
               hidden_cls and ("blur" in blur_before) and peek_on and (blur_peek == "none") and ("blur" in blur_other) and peek_off,
               f"blur={blur_before}, peek={blur_peek}, other={blur_other}")

        pg.evaluate("() => closeModal()")
        ctx.close()

        # --- Test 3: Hadith audio continuing to next hadith (mock speechSynthesis) ---
        ctx = b.new_context(viewport={"width": w, "height": h})
        pg = ctx.new_page()
        pg.add_init_script(INIT_MEDIA_AND_TTS_MOCK)
        pg.route("**/*", fulfill_mock_routes)
        pg.on("pageerror", lambda e: page_errors.append(str(e)))
        pg.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg.wait_for_function("() => typeof openHadithModal === 'function'")
        pg.evaluate("() => openHadithModal('bukhari', 1)")
        pg.wait_for_selector("#hadithChapterList .hd-item .hd-voice-btn.tts-ar")
        pg.locator("#hadithChapterList .hd-item .hd-voice-btn.tts-ar").nth(0).click()
        cnt1 = pg.evaluate("() => window.__spokenUtterances.length")
        txt1 = pg.evaluate("() => window.__spokenUtterances[0]?.text || ''")
        pg.evaluate("() => { const u = window.__spokenUtterances[0]; if (u && typeof u.onend === 'function') u.onend(); }")
        cnt2 = pg.evaluate("() => window.__spokenUtterances.length")
        txt2 = pg.evaluate("() => window.__spokenUtterances[1]?.text || ''")
        record(f"[{tag}] Hadith audio continues to next hadith",
               cnt1 == 1 and cnt2 == 2 and (MOCK_HADITH_ARA["hadiths"][0]["text"] in txt1) and (MOCK_HADITH_ARA["hadiths"][1]["text"] in txt2),
               f"cnt1={cnt1}, cnt2={cnt2}")
        ctx.close()

        # --- Test 4: Backup export -> Restore round-trip of all sukun_* keys ---
        ctx = b.new_context(viewport={"width": w, "height": h}, accept_downloads=True)
        pg = ctx.new_page()
        pg.route("**/*", fulfill_mock_routes)
        pg.on("dialog", lambda d: d.accept())
        pg.on("pageerror", lambda e: page_errors.append(str(e)))
        pg.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg.wait_for_function("() => typeof window.sukunOpenSettings === 'function'")

        seed = {
            "sukun_hasanat_total": "1420",
            "sukun_bookmarks": json.dumps(["surah-mulk"]),
            "sukun_hifz_status_v1": json.dumps({"67": "learning"}),
            "sukun_reciter_v1": "husary",
            "sukun_custom_check": "roundtrip-ok",
        }
        pg.evaluate("(obj) => { localStorage.clear(); for (const [k, v] of Object.entries(obj)) localStorage.setItem(k, v); }", seed)
        pg.evaluate("() => window.sukunOpenSettings()")
        pg.wait_for_selector("#skBackup")
        with pg.expect_download() as dl_info:
            pg.click("#skBackup")
        dl = dl_info.value
        tmp_backup = os.path.join(tempfile.gettempdir(), f"sukun_backup_test_{w}.json")
        dl.save_as(tmp_backup)
        exported = json.loads(open(tmp_backup, "r", encoding="utf-8").read())

        pg.evaluate("() => localStorage.clear()")
        with pg.expect_navigation(wait_until="domcontentloaded", timeout=10000):
            pg.set_input_files("#skRestoreFile", tmp_backup)
        restored = pg.evaluate("""(keys) => {
            const out = {};
            for (const k of keys) out[k] = localStorage.getItem(k);
            return out;
        }""", list(seed.keys()))
        all_match = all(restored.get(k) == v for k, v in seed.items())
        record(f"[{tag}] Backup export -> Restore round-trip",
               exported.get("app") == "sukun" and exported.get("kind") == "backup" and all_match,
               f"exported_keys={len(exported.get('data', {}))}, restored_match={all_match}")
        ctx.close()

        # --- Test 5: "Report a mistake" opening mailto: with the right reference ---
        ctx = b.new_context(viewport={"width": w, "height": h})
        pg = ctx.new_page()
        def handle_report_route(r):
            if "/assets/js/report.js" in r.request.url:
                src = ${JSON.stringify(reportJsSrc)}
                hooked = src.replace("location.href = mailLink(d, what, note);", "window.__lastMailto = mailLink(d, what, note);")
                r.fulfill(status=200, content_type="application/javascript; charset=utf-8", body=hooked)
            else:
                fulfill_mock_routes(r)
        pg.route("**/*", handle_report_route)
        pg.on("pageerror", lambda e: page_errors.append(str(e)))
        pg.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg.wait_for_function("() => typeof openModal === 'function' && window.SukunReport")
        pg.evaluate("() => openModal('surah-mulk')")
        pg.wait_for_selector("#modalBody .quran-ayah-card .report-btn")
        pg.locator("#modalBody .quran-ayah-card .report-btn").nth(0).click()
        pg.wait_for_selector(".report-dialog[open]")
        ref_shown = pg.text_content("#reportRef")
        pg.fill("#reportNote", "Test typo check")
        pg.click(".report-send")
        mailto_url = pg.evaluate("() => window.__lastMailto || ''")
        record(f"[{tag}] Report a mistake builds & opens mailto: with ref",
               mailto_url.startswith("mailto:kaifofficial4@gmail.com?") and ("67%3A1" in mailto_url or "67:1" in ref_shown) and ("Test%20typo%20check" in mailto_url),
               f"ref={ref_shown!r}, mailto_ok={mailto_url.startswith('mailto:')}")
        ctx.close()

        # --- Test 6: Friday Jumu'ah / Al-Kahf ribbon shows ONLY on Friday (mock the date) ---
        # Thursday 2026-12-10
        ctx_thu = b.new_context(viewport={"width": w, "height": h})
        pg_thu = ctx_thu.new_page()
        pg_thu.clock.install(time="2026-12-10T10:00:00")
        pg_thu.route("**/*", fulfill_mock_routes)
        pg_thu.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg_thu.wait_for_selector(".top-ribbon .ribbon-hijri")
        thu_day = pg_thu.evaluate("() => new Date().getDay()")
        thu_count = pg_thu.locator(".ribbon-jumuah").count()
        ctx_thu.close()

        # Friday 2026-12-11
        ctx_fri = b.new_context(viewport={"width": w, "height": h})
        pg_fri = ctx_fri.new_page()
        pg_fri.clock.install(time="2026-12-11T10:00:00")
        pg_fri.route("**/*", fulfill_mock_routes)
        pg_fri.goto(base_url + "index.html", wait_until="domcontentloaded")
        pg_fri.wait_for_selector(".ribbon-jumuah")
        fri_day = pg_fri.evaluate("() => new Date().getDay()")
        fri_text = pg_fri.text_content(".ribbon-jumuah")
        fri_href = pg_fri.get_attribute(".ribbon-jumuah", "href")
        fri_visible = pg_fri.locator(".ribbon-jumuah").is_visible()
        ctx_fri.close()

        record(f"[{tag}] Friday Jumu'ah/Al-Kahf ribbon shows only on Friday",
               thu_day == 4 and thu_count == 0 and fri_day == 5 and fri_visible and ("Jumu'ah" in fri_text or "Al-Kahf" in fri_text) and ("jumuah.html" in fri_href or "#read=18:1" in fri_href),
               f"thu({thu_day})={thu_count}, fri({fri_day})={fri_visible}:{fri_text!r}")

        record(f"[{tag}] Zero uncaught page errors", len(page_errors) == 0, "; ".join(page_errors))

    b.close()

passed = sum(1 for r in results if r["ok"])
failed = sum(1 for r in results if not r["ok"])
print(f"SUMMARY: {passed}/{len(results)} passed, {failed} failed")
sys.exit(0 if failed == 0 else 1)
`;

  await new Promise(resolve => {
    const child = execFile("python", ["-c", pyScript, baseUrl], { maxBuffer: 5 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (stdout) process.stdout.write(stdout);
      if (stderr) process.stderr.write(stderr);
      server.close();
      process.exit(err ? err.code || 1 : 0);
      resolve();
    });
  });
})();
