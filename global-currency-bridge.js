(function () {
  var CURS = {
    USD: { sym: "$", rate: 1.0, spr: "250.00", gmc: "79.00", fix: "29.00" },
    EUR: { sym: "€", rate: 0.92, spr: "229.00", gmc: "69.00", fix: "27.00" },
    GBP: { sym: "£", rate: 0.78, spr: "195.00", gmc: "59.00", fix: "23.00" },
    CAD: { sym: "CA$", rate: 1.38, spr: "345.00", gmc: "109.00", fix: "39.00" },
    AUD: { sym: "A$", rate: 1.54, spr: "385.00", gmc: "119.00", fix: "45.00" },
    MXN: { sym: "MX$", rate: 19.1, spr: "4790.00", gmc: "1490.00", fix: "549.00" },
    CHF: { sym: "CHF ", rate: 0.88, spr: "219.00", gmc: "69.00", fix: "26.00" }
  };

  function detectCur() {
    try {
      var q = new URLSearchParams(location.search).get("currency");
      if (q && CURS[q.toUpperCase()]) return q.toUpperCase();
      var saved = localStorage.getItem("ls_currency");
      if (saved && CURS[saved]) return saved;
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
      var lang = (navigator.language || "").toLowerCase();
      if (tz.indexOf("london") > -1 || lang === "en-gb") return "GBP";
      if (tz.indexOf("zurich") > -1) return "CHF";
      if (tz.indexOf("mexico") > -1 || tz.indexOf("monterrey") > -1 || lang === "es-mx") return "MXN";
      if (tz.indexOf("sydney") > -1 || tz.indexOf("melbourne") > -1 || lang === "en-au") return "AUD";
      if (tz.indexOf("toronto") > -1 || tz.indexOf("vancouver") > -1 || lang === "en-ca") return "CAD";
      if (tz.indexOf("europe/") > -1) return "EUR";
    } catch (_) {}
    return "USD";
  }

  function applyCur(cKey) {
    var c = CURS[cKey] || CURS.USD;
    try { localStorage.setItem("ls_currency", cKey); } catch (_) {}

    document.querySelectorAll('a[href*="paypal.com/cgi-bin/webscr"]').forEach(function (a) {
      var orig = a.dataset.origHref || a.getAttribute("href") || "";
      a.dataset.origHref = orig;
      var am = orig.match(/amount=([0-9.]+)/i);
      if (am) {
        var usd = parseFloat(am[1]);
        var loc = am[1];
        if (Math.abs(usd - 250) < 1) loc = c.spr;
        else if (Math.abs(usd - 79) < 1) loc = c.gmc;
        else if (Math.abs(usd - 29) < 1) loc = c.fix;
        else if (cKey !== "USD" && isFinite(usd)) {
          loc = cKey === "MXN" ? String(Math.round((usd * c.rate) / 10) * 10) + ".00" : (Math.round(usd * c.rate)).toFixed(2);
        }
        var next = orig
          .replace(/amount=[0-9.]+/i, "amount=" + loc)
          .replace(/currency_code=[A-Z]{3}/i, "currency_code=" + cKey);
        a.setAttribute("href", next);
      }
    });

    document.querySelectorAll('a[href*="storedoctor.storedoctor-ai.workers.dev"]').forEach(function (a) {
      var orig = a.dataset.origSd || a.getAttribute("href") || "";
      a.dataset.origSd = orig;
      var clean = orig.split("?")[0];
      a.setAttribute("href", clean + "?currency=" + cKey);
    });

    document.querySelectorAll("[data-ls-cur]").forEach(function (btn) {
      var active = btn.getAttribute("data-ls-cur") === cKey;
      btn.style.background = active ? "#0f766e" : "transparent";
      btn.style.color = active ? "#ffffff" : "#cbd5e1";
    });
  }

  function mountBar() {
    if (document.getElementById("ls-global-cur-bar") || !document.body) return;
    var cur = detectCur();
    var bar = document.createElement("div");
    bar.id = "ls-global-cur-bar";
    bar.style.cssText = "background:#0b1220;color:#cbd5e1;font-family:system-ui,-apple-system,sans-serif;font-size:12px;padding:7px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;border-bottom:1px solid rgba(148,163,184,0.22);max-width:100%;overflow-x:clip;";

    var lbl = document.createElement("span");
    lbl.textContent = "Global PayPal Currency:";
    lbl.style.fontWeight = "600";
    bar.appendChild(lbl);

    Object.keys(CURS).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-ls-cur", k);
      b.textContent = k;
      b.style.cssText = "cursor:pointer;padding:2px 8px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:#cbd5e1;font-size:12px;font-weight:700;";
      b.addEventListener("click", function () { applyCur(k); });
      bar.appendChild(b);
    });

    var sep = document.createElement("span");
    sep.textContent = "|";
    sep.style.opacity = "0.4";
    bar.appendChild(sep);

    var sdEn = document.createElement("a");
    sdEn.href = "https://storedoctor.storedoctor-ai.workers.dev/sprint?currency=" + cur;
    sdEn.textContent = "StoreDoctor Shopify Audit";
    sdEn.style.cssText = "color:#38bdf8;text-decoration:none;font-weight:700;";
    bar.appendChild(sdEn);

    var sdEs = document.createElement("a");
    sdEs.href = "https://storedoctor.storedoctor-ai.workers.dev/es?currency=" + (cur === "EUR" || cur === "MXN" ? cur : "USD");
    sdEs.textContent = "Espanol (/es)";
    sdEs.style.cssText = "color:#5eead4;text-decoration:none;font-weight:700;margin-left:6px;";
    bar.appendChild(sdEs);

    document.body.insertBefore(bar, document.body.firstChild);
    applyCur(cur);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBar);
  } else {
    mountBar();
  }
})();
