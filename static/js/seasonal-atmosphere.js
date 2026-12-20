/*!
 * Global Seasonal Atmosphere Engine — Pureland / Technocrat Press / Vietnamese Waves
 * Zero-dependency, GPU-only, non-blocking overlay that shifts automatically by festival window.
 * Preview anytime: ?season=christmas | ?season=tet | ?season=mid_autumn | ?season=off
 */
(function () {
    "use strict";
    if (typeof window === "undefined" || window.__SEASONAL_ATMOSPHERE_LOADED__) return;
    window.__SEASONAL_ATMOSPHERE_LOADED__ = true;

    var STORAGE_KEY = "tp_seasonal_mode"; // "full" | "calm" | "off"
    var STYLE_ID = "tp-seasonal-style";
    var ROOT_ID = "tp-seasonal-root";
    var TOGGLE_ID = "tp-seasonal-toggle";

    // Lunar calendar windows (inclusive YYYY-MM-DD in local time)
    var LUNAR_WINDOWS = {
        tet: [
            ["2026-02-05", "2026-02-26"],
            ["2027-01-25", "2027-02-15"],
            ["2028-01-15", "2028-02-05"],
            ["2029-02-02", "2029-02-23"],
            ["2030-01-22", "2030-02-12"]
        ],
        mid_autumn: [
            ["2026-09-18", "2026-09-29"],
            ["2027-09-08", "2027-09-19"],
            ["2028-09-26", "2028-10-07"]
        ]
    };

    var SEASON_META = {
        christmas: {
            icon: "🎄",
            labelEn: "Christmas",
            particleCount: 22,
            calmCount: 0,
            sleigh: true
        },
        tet: {
            icon: "🌸",
            labelEn: "Tết",
            particleCount: 18,
            calmCount: 0,
            sleigh: true
        },
        mid_autumn: {
            icon: "🏮",
            labelEn: "Mid-Autumn",
            particleCount: 12,
            calmCount: 0,
            sleigh: false
        }
    };

    function pad2(n) { return n < 10 ? "0" + n : String(n); }

    function todayISO() {
        var d = new Date();
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
    }

    function inRanges(iso, ranges) {
        for (var i = 0; i < ranges.length; i++) {
            if (iso >= ranges[i][0] && iso <= ranges[i][1]) return true;
        }
        return false;
    }

    function detectSeason() {
        try {
            var q = new URLSearchParams(window.location.search).get("season");
            if (q) {
                var norm = q.toLowerCase().trim();
                if (norm === "off" || norm === "none") return null;
                if (norm === "xmas") norm = "christmas";
                if (norm === "trungthu" || norm === "mid-autumn") norm = "mid_autumn";
                if (SEASON_META[norm]) return norm;
            }
        } catch (e) {}

        var iso = todayISO();
        var mmdd = iso.slice(5);
        // Fixed annual Christmas window: Dec 18 -> Dec 27
        if (mmdd >= "12-18" && mmdd <= "12-27") return "christmas";
        if (inRanges(iso, LUNAR_WINDOWS.tet)) return "tet";
        if (inRanges(iso, LUNAR_WINDOWS.mid_autumn)) return "mid_autumn";
        return null;
    }

    function getPref() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            if (v === "full" || v === "calm" || v === "off") return v;
        } catch (e) {}
        try {
            if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return "calm";
            }
        } catch (e) {}
        return "full";
    }

    function savePref(mode) {
        try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;
        var st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = [
            ".tp-season-root{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:35;contain:layout style;}",
            ".tp-season-root[data-mode='off']{display:none;}",
            ".tp-season-flake{position:absolute;top:-24px;will-change:transform,opacity;user-select:none;pointer-events:none;}",
            ".tp-season-snow-dot{border-radius:999px;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#dbeafe 72%,rgba(147,197,253,0.45) 100%);box-shadow:0 0 5px rgba(96,165,250,0.42),0 0 2px rgba(15,23,42,0.16);}",
            ".dark .tp-season-snow-dot,[data-theme='dark'] .tp-season-snow-dot{background:radial-gradient(circle at 35% 35%,#ffffff 0%,#e0f2fe 70%,rgba(186,230,253,0.35) 100%);box-shadow:0 0 6px rgba(224,242,254,0.55);}",
            ".tp-season-snow-star{color:#60a5fa;text-shadow:0 0 5px rgba(147,197,253,0.7),0 0 1px rgba(15,23,42,0.18);line-height:1;}",
            ".dark .tp-season-snow-star,[data-theme='dark'] .tp-season-snow-star{color:#e0f2fe;text-shadow:0 0 6px rgba(186,230,253,0.72);}",
            "@keyframes tp-fall{0%{transform:translate3d(0,-3vh,0) rotate(0deg);}50%{transform:translate3d(var(--tp-sway,22px),52vh,0) rotate(180deg);}100%{transform:translate3d(calc(var(--tp-sway,22px) * -0.45),108vh,0) rotate(360deg);}}",
            "@keyframes tp-rise{0%{transform:translate3d(0,106vh,0) rotate(-3deg);opacity:0;}12%{opacity:0.86;}88%{opacity:0.82;}100%{transform:translate3d(var(--tp-sway,28px),-10vh,0) rotate(4deg);opacity:0;}}",
            "@keyframes tp-sleigh-glide{0%{transform:translate3d(-260px,14px,0) scale(0.92);opacity:0;}4%{opacity:0.94;}45%{transform:translate3d(46vw,2px,0) scale(0.98);opacity:0.95;}90%{opacity:0.9;}100%{transform:translate3d(calc(100vw + 260px),18px,0) scale(0.92);opacity:0;}}",
            "@keyframes tp-twinkle{0%,100%{opacity:0.45;transform:scale(0.88);}50%{opacity:1;transform:scale(1.18);}}",
            "@keyframes tp-sway-corner{0%,100%{transform:rotate(-2.2deg);}50%{transform:rotate(2.2deg);}}",
            ".tp-season-sleigh{position:absolute;top:2px;left:0;width:236px;height:66px;will-change:transform,opacity;animation:tp-sleigh-glide 18s linear 2.5s infinite;filter:drop-shadow(0 2px 5px rgba(15,23,42,0.22));opacity:0;}",
            ".tp-season-root[data-mode='calm'] .tp-season-flake,.tp-season-root[data-mode='calm'] .tp-season-sleigh{display:none;}",
            ".tp-season-corner{position:absolute;right:12px;bottom:8px;width:82px;height:108px;opacity:0.9;filter:drop-shadow(0 3px 8px rgba(15,23,42,0.18));transform-origin:bottom center;}",
            ".tp-season-corner.is-tet{width:96px;height:96px;top:6px;bottom:auto;right:10px;transform-origin:top center;animation:tp-sway-corner 6s ease-in-out infinite;}",
            ".tp-season-corner.is-autumn{width:76px;height:92px;top:8px;bottom:auto;right:14px;transform-origin:top center;animation:tp-sway-corner 5.5s ease-in-out infinite;}",
            ".tp-season-light{transform-box:fill-box;transform-origin:center;animation:tp-twinkle 2.2s ease-in-out infinite;}",
            ".tp-season-toggle{position:fixed;left:12px;bottom:12px;z-index:36;display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:999px;border:1px solid rgba(148,163,184,0.38);background:rgba(255,255,255,0.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#1e293b;font-size:11px;font-weight:600;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(15,23,42,0.08);transition:opacity 0.18s ease,transform 0.18s ease;opacity:0.72;pointer-events:auto;}",
            ".tp-season-toggle:hover{opacity:1;transform:translateY(-1px);}",
            ".dark .tp-season-toggle,[data-theme='dark'] .tp-season-toggle{background:rgba(15,23,42,0.74);border-color:rgba(148,163,184,0.28);color:#e2e8f0;}",
            "@media (max-width:760px){.tp-season-corner{width:58px;height:76px;right:6px;bottom:76px;opacity:0.78;}.tp-season-corner.is-tet,.tp-season-corner.is-autumn{top:4px;bottom:auto;width:62px;height:66px;right:6px;}.tp-season-toggle{left:8px;bottom:78px;padding:4px 7px;font-size:10.5px;}.tp-season-sleigh{width:176px;height:50px;}}",
            "@media (prefers-reduced-motion:reduce){.tp-season-flake,.tp-season-sleigh{display:none!important;}.tp-season-light,.tp-season-corner{animation:none!important;}}",
            "@media print{.tp-season-root,.tp-season-toggle{display:none!important;}}"
        ].join("\n");
        document.head.appendChild(st);
    }

    function christmasTreeSVG() {
        return '<svg viewBox="0 0 90 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<defs>' +
            '<linearGradient id="tpcPine1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#065f46"/></linearGradient>' +
            '<linearGradient id="tpcPine2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#047857"/></linearGradient>' +
            '<linearGradient id="tpcGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#d97706"/></linearGradient>' +
            '</defs>' +
            '<ellipse cx="45" cy="109" rx="22" ry="4" fill="#cbd5e1" opacity="0.55"/>' +
            '<rect x="39" y="92" width="12" height="17" rx="2" fill="#78350f"/>' +
            '<path d="M45 48 L12 94 Q45 99 78 94 Z" fill="url(#tpcPine1)"/>' +
            '<path d="M45 30 L17 70 Q45 75 73 70 Z" fill="url(#tpcPine2)"/>' +
            '<path d="M45 16 L24 46 Q45 50 66 46 Z" fill="url(#tpcPine1)"/>' +
            '<path d="M29 44 Q45 49 61 44" stroke="#e0f2fe" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.72"/>' +
            '<path d="M22 68 Q45 74 68 68" stroke="#e0f2fe" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.65"/>' +
            '<path d="M28 57 Q45 64 62 57" stroke="#fbbf24" stroke-width="1.3" fill="none" stroke-dasharray="2 2.5" opacity="0.9"/>' +
            '<path d="M20 82 Q45 90 70 82" stroke="#fbbf24" stroke-width="1.3" fill="none" stroke-dasharray="2 2.5" opacity="0.9"/>' +
            '<circle class="tp-season-light" cx="37" cy="36" r="2.7" fill="#fb7185" style="animation-delay:0.1s"/>' +
            '<circle class="tp-season-light" cx="53" cy="40" r="2.5" fill="#fde047" style="animation-delay:0.8s"/>' +
            '<circle class="tp-season-light" cx="31" cy="59" r="2.9" fill="#fef08a" style="animation-delay:0.4s"/>' +
            '<circle class="tp-season-light" cx="46" cy="61" r="2.8" fill="#ef4444" style="animation-delay:1.2s"/>' +
            '<circle class="tp-season-light" cx="60" cy="60" r="2.6" fill="#38bdf8" style="animation-delay:0.6s"/>' +
            '<circle class="tp-season-light" cx="25" cy="83" r="3" fill="#ef4444" style="animation-delay:0.9s"/>' +
            '<circle class="tp-season-light" cx="41" cy="86" r="2.9" fill="#fef08a" style="animation-delay:1.5s"/>' +
            '<circle class="tp-season-light" cx="57" cy="85" r="2.9" fill="#fb7185" style="animation-delay:0.2s"/>' +
            '<circle class="tp-season-light" cx="69" cy="83" r="2.4" fill="#38bdf8" style="animation-delay:1.1s"/>' +
            '<polygon class="tp-season-light" points="45,4 47.6,10.6 54.6,11.2 49.2,15.6 50.9,22.4 45,18.7 39.1,22.4 40.8,15.6 35.4,11.2 42.4,10.6" fill="url(#tpcGold)"/>' +
            '</svg>';
    }

    function santaSleighSVG() {
        return '<svg viewBox="0 0 240 68" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<defs>' +
            '<linearGradient id="tpcTrail" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fde047" stop-opacity="0"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0.55"/></linearGradient>' +
            '</defs>' +
            '<path d="M2 46 Q24 41 44 45" stroke="url(#tpcTrail)" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
            '<circle cx="14" cy="40" r="1.4" fill="#fbbf24" opacity="0.65"/>' +
            '<circle cx="28" cy="49" r="1.2" fill="#f59e0b" opacity="0.65"/>' +
            '<circle cx="38" cy="37" r="1.1" fill="#fde047" opacity="0.8"/>' +
            // Reins
            '<path d="M98 35 Q128 38 156 30 M156 30 Q176 34 196 29" stroke="#d97706" stroke-width="1.2" fill="none" opacity="0.72"/>' +
            // Sleigh & Santa
            '<g fill="#7f1d1d">' +
            '<path d="M44 46 L94 46 C101 46 105 40 104 34 L98 34 C98 38 95 40 90 40 L52 40 L48 28 L42 29 Z"/>' +
            '<path d="M38 51 L96 51 C104 51 109 47 109 42 L106 42 C106 45 102 48 96 48 L39 48 C35 48 34 45 36 43 L34 42 C31 46 33 51 38 51 Z" fill="#b45309"/>' +
            '<circle cx="58" cy="31" r="7" fill="#92400e"/>' +
            '<circle cx="76" cy="24" r="5" fill="#fed7aa"/>' +
            '<path d="M68 40 Q69 27 77 27 Q85 27 86 40 Z" fill="#b91c1c"/>' +
            '<path d="M71 21 Q76 11 84 18 L79 20 Z" fill="#b91c1c"/>' +
            '<circle cx="84" cy="18" r="2" fill="#f8fafc"/>' +
            '<path d="M73 26 Q76 32 80 26 Z" fill="#f8fafc"/>' +
            '</g>' +
            // Reindeer 1 (back)
            '<g transform="translate(132,18)" fill="#78350f">' +
            '<ellipse cx="18" cy="19" rx="12" ry="5.5"/>' +
            '<path d="M27 16 L31 6 L37 7 L34 11 L30 18 Z"/>' +
            '<path d="M30 6 L28 0 M30 3 L25 2 M32 6 L34 0 M33 3 L38 2" stroke="#78350f" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
            '<path d="M10 23 L4 34 M16 24 L14 35 M24 23 L30 33 M27 22 L35 28" stroke="#78350f" stroke-width="2" fill="none" stroke-linecap="round"/>' +
            '</g>' +
            // Reindeer 2 (lead — Rudolph)
            '<g transform="translate(182,13)" fill="#92400e">' +
            '<ellipse cx="19" cy="20" rx="13" ry="5.8"/>' +
            '<path d="M28 17 L33 6 L40 8 L36 12 L31 19 Z"/>' +
            '<path d="M31 6 L29 -1 M31 3 L26 2 M34 6 L36 -1 M35 3 L40 2" stroke="#78350f" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
            '<path d="M10 24 L3 36 M17 25 L15 36 M25 24 L32 34 M28 22 L37 29" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round"/>' +
            '<circle class="tp-season-light" cx="40.5" cy="9.2" r="2.6" fill="#ef4444"/>' +
            '</g>' +
            '</svg>';
    }

    function tetCornerSVG() {
        return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<line x1="60" y1="0" x2="60" y2="20" stroke="#b45309" stroke-width="1.6"/>' +
            '<rect x="44" y="20" width="32" height="5" rx="2" fill="#d97706"/>' +
            '<ellipse cx="60" cy="44" rx="22" ry="20" fill="#dc2626" stroke="#f59e0b" stroke-width="1.8"/>' +
            '<ellipse cx="60" cy="44" rx="11" ry="20" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.8"/>' +
            '<rect x="46" y="63" width="28" height="5" rx="2" fill="#d97706"/>' +
            '<path d="M60 68 L60 88 M56 68 L54 84 M64 68 L66 84" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round"/>' +
            '<text x="60" y="49" text-anchor="middle" fill="#fef08a" font-size="13" font-weight="bold" font-family="serif">福</text>' +
            '<circle cx="24" cy="24" r="6" fill="#fda4af" opacity="0.9"/><circle cx="24" cy="24" r="2" fill="#fef08a"/>' +
            '<circle cx="34" cy="14" r="5" fill="#fb7185" opacity="0.85"/><circle cx="34" cy="14" r="1.6" fill="#fef08a"/>' +
            '<circle cx="18" cy="38" r="4.5" fill="#facc15" opacity="0.9"/><circle cx="18" cy="38" r="1.4" fill="#92400e"/>' +
            '</svg>';
    }

    function tetSkyLanternSVG() {
        return '<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<g transform="translate(80,10)">' +
            '<ellipse cx="20" cy="20" rx="14" ry="18" fill="#f59e0b" opacity="0.85"/>' +
            '<ellipse cx="20" cy="24" rx="7" ry="9" fill="#fef08a" opacity="0.9"/>' +
            '<rect x="14" y="36" width="12" height="3" rx="1" fill="#92400e"/>' +
            '</g></svg>';
    }

    function autumnCornerSVG() {
        return '<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
            '<line x1="40" y1="0" x2="40" y2="20" stroke="#92400e" stroke-width="1.6"/>' +
            '<polygon class="tp-season-light" points="40,20 47,36 65,36 50,47 56,64 40,54 24,64 30,47 15,36 33,36" fill="#f59e0b" stroke="#b91c1c" stroke-width="2"/>' +
            '<circle cx="40" cy="43" r="6" fill="#fef08a" opacity="0.85"/>' +
            '<path d="M40 64 L40 84" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/>' +
            '</svg>';
    }

    function buildParticles(root, season) {
        var meta = SEASON_META[season];
        var frag = document.createDocumentFragment();
        var count = meta.particleCount;
        for (var i = 0; i < count; i++) {
            var el = document.createElement("span");
            var leftPct = ((i * 37.3 + (i % 5) * 11) % 98) + 1;
            var delay = -((i * 1.9) % 14);
            var sway = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 9)) + "px";

            if (season === "christmas") {
                var isStar = i % 3 === 0;
                var sz = isStar ? (10 + (i % 3) * 3) : (4 + (i % 4) * 1.4);
                el.className = "tp-season-flake " + (isStar ? "tp-season-snow-star" : "tp-season-snow-dot");
                el.style.width = isStar ? "auto" : sz + "px";
                el.style.height = isStar ? "auto" : sz + "px";
                el.style.fontSize = isStar ? sz + "px" : "";
                el.style.opacity = (0.38 + (i % 4) * 0.14).toFixed(2);
                el.style.animation = "tp-fall " + (9.5 + (i % 5) * 2.2).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                if (isStar) el.textContent = i % 6 === 0 ? "❄" : "✦";
            } else if (season === "tet") {
                el.className = "tp-season-flake";
                el.style.fontSize = (11 + (i % 3) * 3) + "px";
                el.style.opacity = "0.78";
                el.style.animation = "tp-fall " + (10 + (i % 5) * 2.4).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                el.textContent = i % 2 === 0 ? "🌸" : "🌼";
            } else {
                el.className = "tp-season-flake";
                el.style.fontSize = (14 + (i % 3) * 4) + "px";
                el.style.animation = "tp-rise " + (14 + (i % 4) * 3).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                el.textContent = "🏮";
            }
            el.style.left = leftPct.toFixed(1) + "%";
            el.style.setProperty("--tp-sway", sway);
            frag.appendChild(el);
        }
        root.appendChild(frag);
    }

    var currentSeason = null;
    var currentMode = "full";

    function render(season, mode) {
        var oldRoot = document.getElementById(ROOT_ID);
        if (oldRoot) oldRoot.remove();
        var oldBtn = document.getElementById(TOGGLE_ID);
        if (oldBtn) oldBtn.remove();

        currentSeason = season;
        currentMode = mode;
        if (!season || !SEASON_META[season]) return;

        injectStyles();
        var root = document.createElement("div");
        root.id = ROOT_ID;
        root.className = "tp-season-root";
        root.setAttribute("aria-hidden", "true");
        root.dataset.season = season;
        root.dataset.mode = mode;

        if (mode !== "off") {
            buildParticles(root, season);
            if (SEASON_META[season].sleigh) {
                var sleigh = document.createElement("div");
                sleigh.className = "tp-season-sleigh";
                sleigh.innerHTML = season === "tet" ? tetSkyLanternSVG() : santaSleighSVG();
                root.appendChild(sleigh);
            }
            var corner = document.createElement("div");
            corner.className = "tp-season-corner" + (season === "tet" ? " is-tet" : season === "mid_autumn" ? " is-autumn" : "");
            corner.innerHTML = season === "christmas" ? christmasTreeSVG() : season === "tet" ? tetCornerSVG() : autumnCornerSVG();
            root.appendChild(corner);
        }
        document.body.appendChild(root);

        // Discreet 1-click toggle pill (cycles full -> calm -> off)
        var btn = document.createElement("button");
        btn.id = TOGGLE_ID;
        btn.type = "button";
        btn.className = "tp-season-toggle";
        var modeLabel = mode === "full" ? "" : mode === "calm" ? "Calm" : "Off";
        btn.textContent = SEASON_META[season].icon + (modeLabel ? " " + modeLabel : "");
        btn.title = SEASON_META[season].labelEn + " atmosphere (" + mode.toUpperCase() + ") — click to switch Full / Calm / Off";
        btn.setAttribute("aria-label", btn.title);
        btn.addEventListener("click", function () {
            var next = mode === "full" ? "calm" : mode === "calm" ? "off" : "full";
            savePref(next);
            render(season, next);
        });
        document.body.appendChild(btn);
    }

    function boot() {
        var season = detectSeason();
        if (!season) return;
        render(season, getPref());
    }

    window.SeasonalAtmosphere = {
        getSeason: function () { return currentSeason; },
        getMode: function () { return currentMode; },
        setMode: function (mode) {
            if (mode !== "full" && mode !== "calm" && mode !== "off") return;
            savePref(mode);
            render(currentSeason || detectSeason(), mode);
        },
        preview: function (season, mode) {
            if (!season || season === "off") return render(null, "off");
            render(season, mode || "full");
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
    } else {
        boot();
    }
})();
