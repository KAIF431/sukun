/* ==========================================================================
   SUKUN — WhatsApp Image Share Card (lazy-loaded on first Share tap)
   Renders a crisp 1080x1350 PNG card using Ocean Teal (#087f8c / #0d5c75)
   on a calm light Ice-Blue/White canvas with zero gold.
   Exposes window.SukunShare.open({ type, arabic, translation, reference, title, url }).
   Never alters Quran, Hadith, or Dua text passed by the caller.
   ========================================================================== */
(function () {
  "use strict";

  const WIDTH = 1080;
  const HEIGHT = 1350;
  const SITE_NAME = "Sukun";
  const SITE_URL = "https://kaif431.github.io/sukun/";

  const PALETTE = {
    bgTop: "#f0f7fb",
    bgBottom: "#e4f0f7",
    cardBg: "#ffffff",
    cardBorder: "#d1e3ed",
    teal: "#087f8c",
    tealDeep: "#0d5c75",
    tealSoft: "rgba(8, 127, 140, 0.08)",
    tealLine: "rgba(8, 127, 140, 0.22)",
    inkArabic: "#0d2c3f",
    inkBody: "#1e354a",
    inkMuted: "#52798e",
    badgeBg: "#e8f4f8",
    badgeText: "#0d5c75",
    white: "#ffffff"
  };

  const TYPE_LABELS = {
    ayah: "Quran Ayah",
    dua: "Masnoon Dua",
    hadith: "Sahih Hadith"
  };

  const STYLE_PRESETS = [
    { ar: 54, tr: 34, ref: 24 },
    { ar: 48, tr: 31, ref: 23 },
    { ar: 44, tr: 28, ref: 22 },
    { ar: 38, tr: 26, ref: 21 },
    { ar: 34, tr: 24, ref: 20 },
    { ar: 30, tr: 22, ref: 19 },
    { ar: 26, tr: 20, ref: 18 },
    { ar: 24, tr: 18, ref: 17 }
  ];

  function asExactString(v) {
    return v == null ? "" : String(v);
  }

  function isRtlText(str) {
    if (!str) return false;
    const rtlMatches = str.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g);
    return !!(rtlMatches && rtlMatches.length > str.length * 0.25);
  }

  function textOf(d) {
    d = d || {};
    const parts = [];
    if (d.title) parts.push(d.title);
    if (d.arabic) parts.push(d.arabic);
    if (d.translation) parts.push(d.translation);
    if (d.reference) parts.push(d.reference);
    parts.push("From " + SITE_NAME + ": " + (d.url || location.href.split("#")[0]));
    return parts.join("\n\n");
  }

  async function ensureFonts(needsUrdu) {
    const waitReady =
      document.fonts && document.fonts.ready
        ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))])
        : Promise.resolve();
    await waitReady;

    if (document.fonts && typeof document.fonts.load === "function") {
      const loads = [
        document.fonts.load('400 54px "Amiri Quran"').catch(() => {}),
        document.fonts.load('600 32px "Plus Jakarta Sans"').catch(() => {}),
        document.fonts.load('400 24px "Plus Jakarta Sans"').catch(() => {})
      ];
      if (needsUrdu) {
        loads.push(document.fonts.load('400 30px "Noto Nastaliq Urdu"').catch(() => {}));
      }
      await Promise.race([Promise.all(loads), new Promise(r => setTimeout(r, 2000))]);
    }
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    if (!text) return [];
    const paragraphs = text.split(/\r?\n/);
    const lines = [];
    for (let p = 0; p < paragraphs.length; p++) {
      const para = paragraphs[p];
      if (!para) {
        lines.push("");
        continue;
      }
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const candidate = line + " " + words[i];
        if (ctx.measureText(candidate).width <= maxWidth) {
          line = candidate;
        } else {
          lines.push(line);
          line = words[i];
        }
      }
      lines.push(line);
    }
    return lines;
  }

  function measureLayout(ctx, data, preset, maxWidth) {
    const arabic = asExactString(data.arabic);
    const translation = asExactString(data.translation);
    const reference = asExactString(data.reference);

    let total = 0;

    let arLines = [];
    const arFont = '400 ' + preset.ar + 'px "Amiri Quran", "Amiri", serif';
    const arLineH = Math.round(preset.ar * 1.95);
    if (arabic) {
      ctx.font = arFont;
      arLines = wrapLines(ctx, arabic, maxWidth);
      total += arLines.length * arLineH;
    }

    let trLines = [];
    const trIsRtl = isRtlText(translation);
    const trFont = trIsRtl
      ? '400 ' + preset.tr + 'px "Noto Nastaliq Urdu", "Amiri", serif'
      : '500 ' + preset.tr + 'px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    const trLineH = Math.round(preset.tr * (trIsRtl ? 1.95 : 1.52));
    if (translation) {
      ctx.font = trFont;
      trLines = wrapLines(ctx, translation, maxWidth);
      if (arabic) total += 56; // space for divider
      total += trLines.length * trLineH;
    }

    let refLines = [];
    const refFont = '600 ' + preset.ref + 'px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    const refLineH = Math.round(preset.ref * 1.45);
    if (reference) {
      ctx.font = refFont;
      refLines = wrapLines(ctx, reference, maxWidth - 48);
      if (arabic || translation) total += 40;
      total += refLines.length * refLineH + 22;
    }

    return {
      preset,
      total,
      arLines,
      arFont,
      arLineH,
      trLines,
      trFont,
      trLineH,
      trIsRtl,
      refLines,
      refFont,
      refLineH
    };
  }

  function drawDivider(ctx, cx, y) {
    const span = 180;
    ctx.save();
    ctx.strokeStyle = PALETTE.tealLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - span, y);
    ctx.lineTo(cx - 18, y);
    ctx.moveTo(cx + 18, y);
    ctx.lineTo(cx + span, y);
    ctx.stroke();

    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath();
    ctx.moveTo(cx, y - 7);
    ctx.lineTo(cx + 7, y);
    ctx.lineTo(cx, y + 7);
    ctx.lineTo(cx - 7, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawArchBackdrop(ctx, cardX, cardY, cardW, cardH) {
    ctx.save();
    // Subtle translucent teal corner rings clipped inside the outer canvas
    ctx.fillStyle = PALETTE.tealSoft;
    ctx.beginPath();
    ctx.arc(WIDTH * 0.12, HEIGHT * 0.08, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(WIDTH * 0.88, HEIGHT * 0.92, 260, 0, Math.PI * 2);
    ctx.fill();

    // Card drop shadow + surface
    ctx.shadowColor = "rgba(13, 92, 117, 0.12)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = PALETTE.cardBg;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 34);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Crisp card border
    ctx.strokeStyle = PALETTE.cardBorder;
    ctx.lineWidth = 2;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 34);
    ctx.stroke();

    // Top Ocean Teal accent bar clipped inside rounded card top
    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 34);
    ctx.clip();
    const barGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
    barGrad.addColorStop(0, PALETTE.teal);
    barGrad.addColorStop(1, PALETTE.tealDeep);
    ctx.fillStyle = barGrad;
    ctx.fillRect(cardX, cardY, cardW, 14);
    ctx.restore();

    // Inner subtle hairline frame
    ctx.strokeStyle = PALETTE.tealLine;
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, cardX + 22, cardY + 28, cardW - 44, cardH - 50, 22);
    ctx.stroke();
    ctx.restore();
  }

  function drawCard(data, canvas) {
    data = data || {};
    const c = canvas || document.createElement("canvas");
    c.width = WIDTH;
    c.height = HEIGHT;
    const ctx = c.getContext("2d");

    // 1. Soft Ice-Blue background (no gold)
    const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    bg.addColorStop(0, PALETTE.bgTop);
    bg.addColorStop(1, PALETTE.bgBottom);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const cardX = 56;
    const cardY = 56;
    const cardW = WIDTH - 112;
    const cardH = HEIGHT - 112;
    const cx = WIDTH / 2;

    drawArchBackdrop(ctx, cardX, cardY, cardW, cardH);

    // 2. Top category badge (Ocean Teal pill)
    const typeKey = String(data.type || "").toLowerCase();
    const badgeLabel = (TYPE_LABELS[typeKey] || SITE_NAME).toUpperCase();
    ctx.save();
    ctx.font = '700 21px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    const badgeW = Math.ceil(ctx.measureText(badgeLabel).width) + 54;
    const badgeH = 44;
    const badgeX = cx - badgeW / 2;
    const badgeY = cardY + 64;

    const pillGrad = ctx.createLinearGradient(badgeX, badgeY, badgeX + badgeW, badgeY);
    pillGrad.addColorStop(0, PALETTE.teal);
    pillGrad.addColorStop(1, PALETTE.tealDeep);
    ctx.fillStyle = pillGrad;
    roundRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 22);
    ctx.fill();

    ctx.fillStyle = PALETTE.white;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "ltr";
    ctx.fillText(badgeLabel, cx, badgeY + badgeH / 2 + 1);
    ctx.restore();

    // 3. Fit exact Arabic, translation, and reference inside content safe zone
    const contentTop = cardY + 144;
    const footerTop = cardY + cardH - 122;
    const maxContentH = footerTop - contentTop - 24;
    const maxTextW = cardW - 140;

    let layout = null;
    for (let i = 0; i < STYLE_PRESETS.length; i++) {
      const m = measureLayout(ctx, data, STYLE_PRESETS[i], maxTextW);
      layout = m;
      if (m.total <= maxContentH) break;
    }

    let y = contentTop + Math.max(0, Math.floor((maxContentH - layout.total) / 2));

    // 3a. Arabic text in Amiri Quran
    if (layout.arLines.length) {
      ctx.save();
      ctx.font = layout.arFont;
      ctx.fillStyle = PALETTE.inkArabic;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.direction = "rtl";
      for (let i = 0; i < layout.arLines.length; i++) {
        ctx.fillText(layout.arLines[i], cx, y);
        y += layout.arLineH;
      }
      ctx.restore();
    }

    // 3b. Translation
    if (layout.trLines.length) {
      if (layout.arLines.length) {
        drawDivider(ctx, cx, y + 26);
        y += 56;
      }
      ctx.save();
      ctx.font = layout.trFont;
      ctx.fillStyle = PALETTE.inkBody;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.direction = layout.trIsRtl ? "rtl" : "ltr";
      for (let i = 0; i < layout.trLines.length; i++) {
        ctx.fillText(layout.trLines[i], cx, y);
        y += layout.trLineH;
      }
      ctx.restore();
    }

    // 3c. Reference pill
    if (layout.refLines.length) {
      if (layout.arLines.length || layout.trLines.length) y += 40;
      ctx.save();
      ctx.font = layout.refFont;
      const maxRefW = layout.refLines.reduce((m, l) => Math.max(m, ctx.measureText(l).width), 0);
      const boxW = Math.min(maxTextW, Math.ceil(maxRefW) + 48);
      const boxH = layout.refLines.length * layout.refLineH + 22;
      const boxX = cx - boxW / 2;
      ctx.fillStyle = PALETTE.badgeBg;
      roundRectPath(ctx, boxX, y, boxW, boxH, 16);
      ctx.fill();

      ctx.fillStyle = PALETTE.badgeText;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.direction = "ltr";
      let ry = y + 11;
      for (let i = 0; i < layout.refLines.length; i++) {
        ctx.fillText(layout.refLines[i], cx, ry);
        ry += layout.refLineH;
      }
      ctx.restore();
    }

    // 4. Footer: small "Sukun" + site URL at bottom
    ctx.save();
    ctx.strokeStyle = PALETTE.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cardX + 70, footerTop);
    ctx.lineTo(cardX + cardW - 70, footerTop);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.direction = "ltr";
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillStyle = PALETTE.tealDeep;
    ctx.fillText(SITE_NAME, cx, footerTop + 20);

    ctx.font = '500 20px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.fillText(SITE_URL, cx, footerTop + 56);
    ctx.restore();

    return c;
  }

  function showToast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
      return;
    }
    let el = document.getElementById("skShareToast");
    if (!el) {
      el = document.createElement("p");
      el.id = "skShareToast";
      el.setAttribute("role", "status");
      el.style.cssText = [
        "position:fixed",
        "left:50%",
        "bottom:20px",
        "transform:translateX(-50%)",
        "z-index:9999",
        "margin:0",
        "max-width:calc(100vw - 32px)",
        "box-sizing:border-box",
        "padding:10px 18px",
        "border-radius:999px",
        "background:#0d5c75",
        "color:#ffffff",
        'font:600 14px/1.4 "Plus Jakarta Sans",system-ui,sans-serif',
        "text-align:center",
        "box-shadow:0 8px 24px rgba(13,44,63,0.22)",
        "transition:opacity 0.2s ease",
        "pointer-events:none"
      ].join(";");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => {
      el.style.opacity = "0";
    }, 2600);
  }

  function fileNameFor(d) {
    const raw = [d && d.type ? d.type : "card", d && d.reference ? d.reference : ""]
      .join("-")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
    return "sukun-" + (raw || "card") + ".png";
  }

  function canvasToPngBlob(canvas) {
    return new Promise((resolve, reject) => {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(blob => {
          if (blob) resolve(blob);
          else reject(new Error("Canvas PNG encoding failed"));
        }, "image/png");
        return;
      }
      try {
        const dataUrl = canvas.toDataURL("image/png");
        const bin = atob(dataUrl.split(",")[1]);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        resolve(new Blob([bytes], { type: "image/png" }));
      } catch (err) {
        reject(err);
      }
    });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function open(d) {
    d = d || {};
    const tr = asExactString(d.translation);
    await ensureFonts(isRtlText(tr));

    const canvas = drawCard(d);
    const blob = await canvasToPngBlob(canvas);
    const filename = fileNameFor(d);

    let file = null;
    try {
      file = new File([blob], filename, { type: "image/png" });
    } catch (e) {
      file = null;
    }

    if (
      file &&
      typeof navigator.share === "function" &&
      (typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] }))
    ) {
      try {
        await navigator.share({
          files: [file],
          title: d.title || d.reference || SITE_NAME
        });
        return "shared";
      } catch (err) {
        if (err && err.name === "AbortError") return "cancelled";
      }
    }

    triggerDownload(blob, filename);
    showToast("Image card downloaded. Ready to share on WhatsApp.");
    return "downloaded";
  }

  window.SukunShare = {
    open,
    drawCard,
    textOf,
    SIZE: { width: WIDTH, height: HEIGHT },
    stub: false
  };
})();
