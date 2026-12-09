/* ==========================================================================
   SUKUN — Zakat Calculator (zakat.html)
   100% client-side calculation; nothing is sent anywhere; saved in localStorage.
   Nisab thresholds (Hanafi method): Silver 612.36 g (default) | Gold 87.48 g.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "sukun_zakat_v1";
  const SILVER_NISAB_G = 612.36;
  const GOLD_NISAB_G = 87.48;
  const RATE = 0.025;

  const CURRENCIES = {
    INR: { symbol: "₹", locale: "en-IN", label: "INR (₹)" },
    USD: { symbol: "$", locale: "en-US", label: "USD ($)" },
    GBP: { symbol: "£", locale: "en-GB", label: "GBP (£)" },
    SAR: { symbol: "SAR ", locale: "en-US", label: "SAR" },
    AED: { symbol: "AED ", locale: "en-US", label: "AED" }
  };

  function num(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function calculateZakat(input) {
    const s = input || {};
    const cash = num(s.cash);
    const goldVal = num(s.goldGrams) * num(s.goldPrice);
    const silverVal = num(s.silverGrams) * num(s.silverPrice);
    const stock = num(s.stock);
    const owed = num(s.owed);
    const debts = num(s.debts);

    const gross = cash + goldVal + silverVal + stock + owed;
    const net = Math.max(0, gross - debts);

    const standard = s.nisab === "gold" ? "gold" : "silver";
    const nisabThreshold =
      standard === "gold" ? GOLD_NISAB_G * num(s.goldPrice) : SILVER_NISAB_G * num(s.silverPrice);

    const hasRate = nisabThreshold > 0;
    const aboveNisab = hasRate && net >= nisabThreshold;
    const zakatDue = aboveNisab ? Math.round(net * RATE * 100) / 100 : 0;

    return {
      gross,
      debts,
      net,
      standard,
      nisabThreshold,
      hasRate,
      aboveNisab,
      zakatDue
    };
  }

  function formatMoney(amount, code) {
    const cfg = CURRENCIES[code] || CURRENCIES.INR;
    try {
      const formatted = new Intl.NumberFormat(cfg.locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount || 0);
      return cfg.symbol + formatted;
    } catch (e) {
      return cfg.symbol + (amount || 0).toFixed(2);
    }
  }

  window.SukunZakat = {
    SILVER_NISAB_G,
    GOLD_NISAB_G,
    RATE,
    calculateZakat,
    formatMoney
  };

  if (typeof document === "undefined" || !document.getElementById("zakatApp")) return;

  const FIELDS = ["currency", "cash", "goldGrams", "goldPrice", "silverGrams", "silverPrice", "stock", "owed", "debts"];
  let nisab = "silver";

  function readFormState() {
    const st = { nisab };
    FIELDS.forEach(id => {
      const el = document.getElementById("zk-" + id);
      st[id] = el ? el.value : "";
    });
    return st;
  }

  function writeFormState(st) {
    if (!st) return;
    nisab = st.nisab === "gold" ? "gold" : "silver";
    FIELDS.forEach(id => {
      const el = document.getElementById("zk-" + id);
      if (el && st[id] !== undefined) el.value = st[id];
    });
    document.querySelectorAll(".zakat-nisab-btn").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.nisab === nisab));
    });
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function update() {
    const st = readFormState();
    saveState(st);
    const r = calculateZakat(st);
    const cur = st.currency || "INR";

    document.getElementById("zkOutGross").textContent = formatMoney(r.gross, cur);
    document.getElementById("zkOutDebts").textContent = "− " + formatMoney(r.debts, cur);
    document.getElementById("zkOutNet").textContent = formatMoney(r.net, cur);
    document.getElementById("zkOutNisab").textContent = r.hasRate
      ? formatMoney(r.nisabThreshold, cur) + ` (${r.standard === "gold" ? "87.48 g gold" : "612.36 g silver"})`
      : `Enter ${r.standard} price per gram`;
    document.getElementById("zkOutDue").textContent = formatMoney(r.zakatDue, cur);

    const elig = document.getElementById("zkEligibility");
    if (!r.hasRate) {
      elig.textContent = `Enter today's ${r.standard} price per gram to check the ${r.standard === "gold" ? "87.48 g" : "612.36 g"} Nisab threshold.`;
    } else if (r.aboveNisab) {
      elig.textContent = "Above Nisab: Zakat of 2.5% applies if held for one full lunar year (Hawl).";
    } else {
      elig.textContent = "Below Nisab: Zakat is not obligatory below the Nisab threshold.";
    }
  }

  function init() {
    const saved = loadState();
    if (saved) writeFormState(saved);

    FIELDS.forEach(id => {
      const el = document.getElementById("zk-" + id);
      if (el) el.addEventListener("input", update);
    });

    document.querySelectorAll(".zakat-nisab-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        nisab = btn.dataset.nisab === "gold" ? "gold" : "silver";
        document.querySelectorAll(".zakat-nisab-btn").forEach(b => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        update();
      });
    });

    const resetBtn = document.getElementById("zkReset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        writeFormState({
          currency: "INR",
          nisab: "silver",
          cash: "",
          goldGrams: "",
          goldPrice: "",
          silverGrams: "",
          silverPrice: "",
          stock: "",
          owed: "",
          debts: ""
        });
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        update();
      });
    }

    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Quran 9:60 (who may receive Zakat): loaded from the Quran text service when the section opens,
  // never typed by hand. If it cannot load, the link to the Quran reader stays.
  (function () {
    const box = document.getElementById("zkAyah960");
    if (!box) return;
    const fold = box.closest("details");
    let loaded = false;
    async function load() {
      if (loaded) return;
      loaded = true;
      try {
        const res = await fetch("https://api.alquran.cloud/v1/ayah/9:60/editions/quran-uthmani,en.sahih");
        const json = await res.json();
        const ar = json && json.data && json.data[0];
        const en = json && json.data && json.data[1];
        if (!ar || !ar.text) throw new Error("no text");
        const pAr = document.createElement("p");
        pAr.className = "zakat-ar"; pAr.lang = "ar"; pAr.dir = "rtl"; pAr.textContent = ar.text;
        const pEn = document.createElement("p");
        pEn.className = "zakat-ayah-en"; pEn.textContent = en && en.text ? `"${en.text}"` : "";
        const ref = box.querySelector(".zakat-ayah-ref");
        ref.textContent = "Surah At-Tawbah 9:60 (Saheeh International)";
        const wait = box.querySelector(".zakat-ayah-wait");
        box.insertBefore(pAr, ref);
        box.insertBefore(pEn, ref);
        if (wait) wait.remove();
      } catch (e) {
        loaded = false;
      }
    }
    if (fold) fold.addEventListener("toggle", () => { if (fold.open) load(); });
  })();
})();
