/*!
 * Seasonal Atmosphere Kernel v2.2.0 — L7 Pluggable Theme Registry
 * Zero-dependency · GPU-only · Non-blocking · Zero-delete plug-in / plug-out
 *
 * Architecture:
 *   1. Immutable Micro-Kernel (registry, schedule resolver, profile scaler, DOM + Canvas lifecycle)
 *   2. Built-in Theme Plugins (new_year, christmas, tet, mid_autumn) registered via identical public API
 *   3. Hot-Plug External Themes: call window.SeasonalAtmosphere.register(plugin) anytime
 *
 * Site Profiles (set via <script data-season-profile="showcase|reader|cockpit">):
 *   - showcase (default): full atmosphere (1.0x particles, sky flyover, fireworks, corner emblem)
 *   - reader:             gentle atmosphere for audio/book study (0.65x particles, calmer opacity)
 *   - cockpit:            minimal atmosphere for focus/OKR/Visual (0.45x particles, slower cadence)
 *
 * Runtime API:
 *   SeasonalAtmosphere.register(plugin)        // Hot-plug a new festival theme
 *   SeasonalAtmosphere.enable(id) / disable(id)// Plug in / plug out without deleting code
 *   SeasonalAtmosphere.preview(id, mode)       // Preview any theme ("off" hides immediately)
 *   SeasonalAtmosphere.setMode("full"|"calm"|"off")
 *   SeasonalAtmosphere.resolve(dateISO?)       // Deterministic schedule + priority resolver
 *   SeasonalAtmosphere.list() / status()       // Inspect registered plugins & active state
 *   SeasonalAtmosphere.destroy()               // Clean teardown (DOM, Canvas RAF, CSS, listeners)
 *
 * URL Override: ?season=new_year | ?season=christmas | ?season=tet | ?season=mid_autumn | ?season=off
 */
(function (root) {
    "use strict";
    if (!root || root.__SEASONAL_KERNEL_V2__) return;
    root.__SEASONAL_KERNEL_V2__ = true;

    var STORAGE_KEY = "tp_seasonal_mode";
    var STYLE_ID = "tp-seasonal-style";
    var ROOT_ID = "tp-seasonal-root";
    var TOGGLE_ID = "tp-seasonal-toggle";

    // Profile policies keep focus workspaces calm while showcase pages feel festive.
    var PROFILES = {
        showcase: { particleScale: 1.0,  opacityScale: 1.0,  flyover: true,  flyoverDurationMul: 1.0,  fireworkIntervalMul: 1.0,  fireworkSparkMul: 1.0 },
        reader:   { particleScale: 0.65, opacityScale: 0.78, flyover: true,  flyoverDurationMul: 1.25, fireworkIntervalMul: 1.55, fireworkSparkMul: 0.75 },
        cockpit:  { particleScale: 0.45, opacityScale: 0.65, flyover: true,  flyoverDurationMul: 1.45, fireworkIntervalMul: 2.0,  fireworkSparkMul: 0.62 }
    };

    var KERNEL_CSS = [
        ".tp-season-root{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:35;contain:layout style;}",
        ".tp-season-root[data-mode='off']{display:none;}",
        ".tp-season-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block;}",
        ".tp-season-flake{position:absolute;top:-24px;will-change:transform,opacity;user-select:none;pointer-events:none;}",
        ".tp-season-snow-dot{border-radius:999px;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#dbeafe 72%,rgba(147,197,253,0.45) 100%);box-shadow:0 0 5px rgba(96,165,250,0.42),0 0 2px rgba(15,23,42,0.16);}",
        ".dark .tp-season-snow-dot,[data-theme='dark'] .tp-season-snow-dot{background:radial-gradient(circle at 35% 35%,#ffffff 0%,#e0f2fe 70%,rgba(186,230,253,0.35) 100%);box-shadow:0 0 6px rgba(224,242,254,0.55);}",
        ".tp-season-snow-star{color:#60a5fa;text-shadow:0 0 5px rgba(147,197,253,0.7),0 0 1px rgba(15,23,42,0.18);line-height:1;}",
        ".dark .tp-season-snow-star,[data-theme='dark'] .tp-season-snow-star{color:#e0f2fe;text-shadow:0 0 6px rgba(186,230,253,0.72);}",
        ".tp-season-gold-dot{border-radius:999px;background:radial-gradient(circle at 35% 35%,#fef3c7 0%,#f59e0b 70%,rgba(217,119,6,0.35) 100%);box-shadow:0 0 5px rgba(245,158,11,0.45);}",
        ".tp-season-gold-star{color:#d97706;text-shadow:0 0 5px rgba(251,191,36,0.62);line-height:1;}",
        ".dark .tp-season-gold-star,[data-theme='dark'] .tp-season-gold-star{color:#fde047;text-shadow:0 0 7px rgba(253,224,71,0.72);}",
        "@keyframes tp-fall{0%{transform:translate3d(0,-3vh,0) rotate(0deg);}50%{transform:translate3d(var(--tp-sway,22px),52vh,0) rotate(180deg);}100%{transform:translate3d(calc(var(--tp-sway,22px) * -0.45),108vh,0) rotate(360deg);}}",
        "@keyframes tp-rise{0%{transform:translate3d(0,106vh,0) rotate(-3deg);opacity:0;}12%{opacity:0.86;}88%{opacity:0.82;}100%{transform:translate3d(var(--tp-sway,28px),-10vh,0) rotate(4deg);opacity:0;}}",
        "@keyframes tp-sleigh-glide{0%{transform:translate3d(-440px,10px,0) scale(0.92);opacity:0;}5%{opacity:0.98;}45%{transform:translate3d(42vw,2px,0) scale(1);opacity:1;}90%{opacity:0.96;}100%{transform:translate3d(calc(100vw + 440px),12px,0) scale(0.92);opacity:0;}}",
        "@keyframes tp-twinkle{0%,100%{opacity:0.45;transform:scale(0.88);}50%{opacity:1;transform:scale(1.18);}}",
        "@keyframes tp-sway-corner{0%,100%{transform:rotate(-2.2deg);}50%{transform:rotate(2.2deg);}}",
        ".tp-season-sleigh{position:absolute;top:2px;left:0;width:390px;height:128px;will-change:transform,opacity;filter:drop-shadow(0 4px 10px rgba(15,23,42,0.22));opacity:0;}",
        ".tp-season-sleigh-img{display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none;}",
        ".tp-season-root[data-mode='calm'] .tp-season-flake,.tp-season-root[data-mode='calm'] .tp-season-sleigh,.tp-season-root[data-mode='calm'] .tp-season-canvas{display:none;}",
        ".tp-season-corner{position:absolute;left:16px;bottom:10px;width:82px;height:108px;opacity:0.92;filter:drop-shadow(0 3px 8px rgba(15,23,42,0.18));transform-origin:bottom center;}",
        ".tp-season-corner.is-newyear{width:84px;height:84px;left:14px;bottom:12px;opacity:0.94;}",
        ".tp-season-corner.is-tet{width:96px;height:96px;top:6px;bottom:auto;left:12px;transform-origin:top center;animation:tp-sway-corner 6s ease-in-out infinite;}",
        ".tp-season-corner.is-autumn{width:76px;height:92px;top:8px;bottom:auto;left:14px;transform-origin:top center;animation:tp-sway-corner 5.5s ease-in-out infinite;}",
        ".tp-season-light{transform-box:fill-box;transform-origin:center;animation:tp-twinkle 2.2s ease-in-out infinite;}",
        ".tp-season-toggle{position:fixed;right:24px;bottom:14px;z-index:36;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:34px;padding:0 11px;border-radius:999px;border:1px solid rgba(148,163,184,0.48);background:rgba(255,255,255,0.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#1e293b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:12.5px;font-weight:600;line-height:1;letter-spacing:0.01em;white-space:nowrap;cursor:pointer;box-shadow:0 3px 12px rgba(15,23,42,0.12);transition:opacity 0.18s ease,transform 0.18s ease,border-color 0.18s ease;opacity:0.94;pointer-events:auto;}",
        ".tp-season-toggle[data-mode='off']{opacity:0.78;color:#64748b;}",
        ".tp-season-toggle:hover{opacity:1;transform:translateY(-1px);border-color:rgba(100,116,139,0.7);}",
        ".dark .tp-season-toggle,[data-theme='dark'] .tp-season-toggle{background:rgba(15,23,42,0.88);border-color:rgba(148,163,184,0.36);color:#e2e8f0;}",
        ".dark .tp-season-toggle[data-mode='off'],[data-theme='dark'] .tp-season-toggle[data-mode='off']{color:#94a3b8;}",
        "@media (max-width:760px){.tp-season-corner{width:54px;height:70px;left:8px;bottom:78px;opacity:0.82;}.tp-season-corner.is-newyear{width:58px;height:58px;left:8px;bottom:78px;}.tp-season-corner.is-tet,.tp-season-corner.is-autumn{top:4px;bottom:auto;width:60px;height:64px;left:6px;}.tp-season-toggle{right:10px;bottom:78px;height:31px;font-size:11.5px;padding:0 9px;gap:4px;}.tp-season-sleigh{width:236px;height:78px;}}",
        "@media (prefers-reduced-motion:reduce){.tp-season-flake,.tp-season-sleigh,.tp-season-canvas{display:none!important;}.tp-season-light,.tp-season-corner{animation:none!important;}}",
        "@media print{.tp-season-root,.tp-season-toggle{display:none!important;}}"
    ].join("\n");

    // -------------------------------------------------------------------------
    // Kernel State
    // -------------------------------------------------------------------------
    var registry = new Map();
    var activeCleanup = null;
    var state = {
        profile: "showcase",
        activeId: null,
        mode: "full",
        mounted: false
    };

    var hasDOM = typeof document !== "undefined";

    function detectProfile() {
        if (!hasDOM) return "showcase";
        var sc = document.currentScript || document.querySelector("script[src*='seasonal-atmosphere.js']");
        var attr = sc && sc.getAttribute("data-season-profile");
        if (attr && PROFILES[attr]) return attr;
        if (document.documentElement && PROFILES[document.documentElement.getAttribute("data-season-profile")]) {
            return document.documentElement.getAttribute("data-season-profile");
        }
        return "showcase";
    }

    function pad2(n) { return n < 10 ? "0" + n : String(n); }

    function todayISO() {
        var d = new Date();
        return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
    }

    function normalizeAlias(id) {
        var n = String(id || "").toLowerCase().trim();
        if (n === "xmas") return "christmas";
        if (n === "ny" || n === "nye" || n === "new-year" || n === "newyear" || n === "fireworks") return "new_year";
        if (n === "trungthu" || n === "mid-autumn") return "mid_autumn";
        if (n === "lunar" || n === "lunar-new-year") return "tet";
        return n;
    }

    function matchSchedule(theme, iso) {
        var sch = theme.schedules || {};
        var mmdd = iso.slice(5);
        // Specific ISO range wins over recurring annual MM-DD (specificity: 2 vs 1)
        if (Array.isArray(sch.isoRanges)) {
            for (var i = 0; i < sch.isoRanges.length; i++) {
                var r = sch.isoRanges[i];
                if (iso >= r[0] && iso <= r[1]) return { matched: true, specificity: 2 };
            }
        }
        if (Array.isArray(sch.annualMMDD)) {
            for (var j = 0; j < sch.annualMMDD.length; j++) {
                var a = sch.annualMMDD[j];
                // Handles year-wrap windows like ["12-20", "01-05"]
                var hit = a[0] <= a[1] ? (mmdd >= a[0] && mmdd <= a[1]) : (mmdd >= a[0] || mmdd <= a[1]);
                if (hit) return { matched: true, specificity: 1 };
            }
        }
        return { matched: false, specificity: 0 };
    }

    function getQueryOverride() {
        if (!hasDOM || !root.location) return null;
        try {
            var q = new URLSearchParams(root.location.search).get("season");
            if (!q) return null;
            return normalizeAlias(q);
        } catch (e) { return null; }
    }

    function resolve(dateISO) {
        var iso = dateISO || todayISO();
        var q = !dateISO ? getQueryOverride() : null;
        if (q === "off" || q === "none") return null;
        if (q && registry.has(q)) return q;

        if (!dateISO && root.SEASONAL_OVERRIDE) {
            var ov = normalizeAlias(root.SEASONAL_OVERRIDE);
            if (ov === "off" || ov === "none") return null;
            if (registry.has(ov)) return ov;
        }

        var candidates = [];
        registry.forEach(function (theme) {
            if (!theme.enabled) return;
            var hit = matchSchedule(theme, iso);
            if (hit.matched) {
                candidates.push({
                    id: theme.id,
                    priority: typeof theme.priority === "number" ? theme.priority : 0,
                    specificity: hit.specificity
                });
            }
        });
        if (!candidates.length) return null;
        candidates.sort(function (a, b) {
            return (b.priority - a.priority) || (b.specificity - a.specificity) || a.id.localeCompare(b.id);
        });
        return candidates[0].id;
    }

    function getPref() {
        if (!hasDOM) return "full";
        try {
            var v = root.localStorage.getItem(STORAGE_KEY);
            if (v === "full" || v === "calm" || v === "off") return v;
        } catch (e) {}
        try {
            if (root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return "calm";
            }
        } catch (e) {}
        return "full";
    }

    function savePref(mode) {
        if (!hasDOM) return;
        try { root.localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
    }

    function ensureStyle() {
        if (!hasDOM || document.getElementById(STYLE_ID)) return;
        var st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = KERNEL_CSS;
        document.head.appendChild(st);
    }

    function runCleanup() {
        if (typeof activeCleanup === "function") {
            try { activeCleanup(); } catch (e) {}
            activeCleanup = null;
        }
    }

    function destroy() {
        runCleanup();
        if (!hasDOM) {
            state.activeId = null;
            state.mounted = false;
            return;
        }
        var r = document.getElementById(ROOT_ID);
        if (r) r.remove();
        var b = document.getElementById(TOGGLE_ID);
        if (b) b.remove();
        var s = document.getElementById(STYLE_ID);
        if (s) s.remove();
        state.activeId = null;
        state.mounted = false;
    }

    function mount(id, mode) {
        runCleanup();
        if (!hasDOM) {
            state.activeId = id && registry.has(id) ? id : null;
            state.mode = mode || "full";
            return;
        }
        var oldRoot = document.getElementById(ROOT_ID);
        if (oldRoot) oldRoot.remove();
        var oldBtn = document.getElementById(TOGGLE_ID);
        if (oldBtn) oldBtn.remove();

        var theme = id ? registry.get(id) : null;
        if (!theme) {
            var oldStyle = document.getElementById(STYLE_ID);
            if (oldStyle) oldStyle.remove();
            state.activeId = null;
            state.mounted = false;
            return;
        }

        ensureStyle();
        var prof = PROFILES[state.profile] || PROFILES.showcase;
        var effMode = mode || "full";
        state.activeId = theme.id;
        state.mode = effMode;
        state.mounted = true;

        var container = document.createElement("div");
        container.id = ROOT_ID;
        container.className = "tp-season-root";
        container.setAttribute("aria-hidden", "true");
        container.dataset.season = theme.id;
        container.dataset.mode = effMode;
        container.dataset.profile = state.profile;

        if (effMode !== "off") {
            if (theme.particles && typeof theme.particles.render === "function") {
                var count = Math.max(0, Math.round((theme.particles.count || 0) * prof.particleScale));
                var frag = document.createDocumentFragment();
                for (var i = 0; i < count; i++) {
                    var node = theme.particles.render(i, prof);
                    if (node) frag.appendChild(node);
                }
                container.appendChild(frag);
            }
            if (prof.flyover && theme.skyFlyover && (theme.skyFlyover.img || typeof theme.skyFlyover.svg === "function")) {
                var fly = document.createElement("div");
                fly.className = "tp-season-sleigh";
                var dur = Math.round((theme.skyFlyover.durationSec || 22) * prof.flyoverDurationMul);
                var del = theme.skyFlyover.delaySec != null ? theme.skyFlyover.delaySec : 2.0;
                fly.style.animation = "tp-sleigh-glide " + dur + "s linear " + del + "s infinite";
                if (theme.skyFlyover.img) {
                    var im = document.createElement("img");
                    im.className = "tp-season-sleigh-img";
                    im.src = theme.skyFlyover.img;
                    im.alt = "";
                    im.decoding = "async";
                    fly.appendChild(im);
                } else {
                    fly.innerHTML = theme.skyFlyover.svg();
                }
                container.appendChild(fly);
            }
            if (theme.corner && typeof theme.corner.svg === "function") {
                var corner = document.createElement("div");
                corner.className = "tp-season-corner" + (theme.corner.className ? " " + theme.corner.className : "");
                corner.innerHTML = theme.corner.svg();
                container.appendChild(corner);
            }
            if (effMode === "full" && typeof theme.mountCanvas === "function") {
                var rm = false;
                try { rm = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
                if (!rm) {
                    activeCleanup = theme.mountCanvas(container, prof) || null;
                }
            }
        }
        document.body.appendChild(container);

        var btn = document.createElement("button");
        btn.id = TOGGLE_ID;
        btn.type = "button";
        btn.className = "tp-season-toggle";
        btn.dataset.mode = effMode;
        var lbl = effMode === "full" ? "Effects: On" : effMode === "calm" ? "Effects: Calm" : "Effects: Off";
        btn.textContent = (theme.icon || "✦") + " " + lbl;
        btn.title = (theme.label || theme.id) + " (" + effMode.toUpperCase() + " · " + state.profile + ") — click to switch On / Calm / Off";
        btn.setAttribute("aria-label", btn.title);
        btn.addEventListener("click", function () {
            var next = effMode === "full" ? "calm" : effMode === "calm" ? "off" : "full";
            savePref(next);
            mount(theme.id, next);
        });
        document.body.appendChild(btn);
    }

    function register(plugin) {
        if (!plugin || typeof plugin.id !== "string" || !plugin.id.trim()) {
            throw new Error("[SeasonalKernel] Plugin requires a non-empty string id.");
        }
        var norm = Object.assign({
            enabled: true,
            priority: 10,
            label: plugin.id,
            icon: "✦",
            schedules: {}
        }, plugin, { id: normalizeAlias(plugin.id) });
        registry.set(norm.id, norm);
        return norm.id;
    }

    function setEnabled(id, flag) {
        var key = normalizeAlias(id);
        var theme = registry.get(key);
        if (!theme) return false;
        theme.enabled = Boolean(flag);
        if (hasDOM && state.mounted) {
            mount(resolve(), getPref());
        }
        return true;
    }

    // -------------------------------------------------------------------------
    // Built-in Reusable Theme Plugins (never deleted — just scheduled / toggled)
    // -------------------------------------------------------------------------
    register({
        id: "new_year",
        label: "New Year Fireworks",
        icon: "🎆",
        priority: 35,
        enabled: true,
        schedules: {
            annualMMDD: [["12-26", "01-05"]]
        },
        particles: {
            count: 14,
            render: function (i, prof) {
                var el = document.createElement("span");
                var isStar = i % 2 === 0;
                var sz = isStar ? (9 + (i % 3) * 3) : (3.5 + (i % 3) * 1.4);
                var leftPct = ((i * 41.7 + (i % 4) * 13) % 96) + 2;
                var delay = -((i * 2.1) % 15);
                var sway = ((i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)) + "px";
                el.className = "tp-season-flake " + (isStar ? "tp-season-gold-star" : "tp-season-gold-dot");
                el.style.width = isStar ? "auto" : sz + "px";
                el.style.height = isStar ? "auto" : sz + "px";
                el.style.fontSize = isStar ? sz + "px" : "";
                el.style.opacity = ((0.30 + (i % 4) * 0.11) * prof.opacityScale).toFixed(2);
                el.style.left = leftPct.toFixed(1) + "%";
                el.style.setProperty("--tp-sway", sway);
                el.style.animation = "tp-fall " + (11.5 + (i % 5) * 2.4).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                if (isStar) el.textContent = i % 4 === 0 ? "✦" : "·";
                return el;
            }
        },
        mountCanvas: function (container, prof) {
            var canvas = document.createElement("canvas");
            canvas.className = "tp-season-canvas";
            canvas.setAttribute("aria-hidden", "true");
            container.appendChild(canvas);
            var ctx = canvas.getContext && canvas.getContext("2d");
            if (!ctx) return null;

            var dpr = Math.min(root.devicePixelRatio || 1, 2);
            var w = 0, h = 0;
            function resize() {
                w = root.innerWidth || 1200;
                h = root.innerHeight || 800;
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
                canvas.style.width = w + "px";
                canvas.style.height = h + "px";
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
            resize();

            function isDark() {
                var html = document.documentElement;
                return (html && html.getAttribute("data-theme") === "dark") ||
                       (document.body && document.body.classList.contains("dark"));
            }

            var LIGHT_PALETTES = [
                ["#d97706", "#b45309", "#f59e0b"],
                ["#0f766e", "#0d9488", "#d97706"],
                ["#be123c", "#e11d48", "#f59e0b"],
                ["#1d4ed8", "#0284c7", "#d97706"],
                ["#7c3aed", "#db2777", "#f59e0b"]
            ];
            var DARK_PALETTES = [
                ["#fde047", "#f59e0b", "#fef9c3"],
                ["#2dd4bf", "#fde047", "#f8fafc"],
                ["#fb7185", "#fde047", "#fda4af"],
                ["#60a5fa", "#fde047", "#e0f2fe"],
                ["#c4b5fd", "#f472b6", "#fef08a"]
            ];

            var rockets = [];
            var sparks = [];
            var rafId = null;
            var timerId = null;
            var dead = false;

            function spawnRocket(isSalvo) {
                if (dead || document.hidden) return;
                // Bias bursts toward left/right sky margins & upper 36% so central prose stays crisp.
                var side = Math.random();
                var xPct = side < 0.42 ? (0.08 + Math.random() * 0.24)
                         : side < 0.84 ? (0.68 + Math.random() * 0.24)
                         : (0.36 + Math.random() * 0.28);
                var startX = w * xPct + (Math.random() - 0.5) * 40;
                var targetY = h * (0.10 + Math.random() * (isSalvo ? 0.22 : 0.24));
                var pals = isDark() ? DARK_PALETTES : LIGHT_PALETTES;
                var colors = pals[Math.floor(Math.random() * pals.length)];
                rockets.push({
                    x: startX,
                    y: h * (0.85 + Math.random() * 0.12),
                    vx: (Math.random() - 0.5) * 1.1,
                    vy: -(6.8 + Math.random() * 2.4),
                    targetY: targetY,
                    colors: colors,
                    trail: []
                });
            }

            function burst(x, y, colors) {
                var baseCount = Math.round((56 + Math.random() * 24) * prof.fireworkSparkMul);
                var count = Math.max(30, baseCount);
                var styleWillow = Math.random() < 0.35;
                var hasInnerRing = Math.random() < 0.68;
                // Luminous burst core flash
                sparks.push({
                    x: x, y: y, vx: 0, vy: 0,
                    life: 1.0, decay: 0.085, size: 18,
                    color: colors[0], gravity: 0, isFlash: true, trail: []
                });
                // Outer grand chrysanthemum / willow crown
                for (var i = 0; i < count; i++) {
                    var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.1;
                    var speed = (styleWillow ? 3.2 : 4.2) + Math.random() * (styleWillow ? 3.8 : 4.6);
                    sparks.push({
                        x: x,
                        y: y,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed - (styleWillow ? 0.5 : 0.15),
                        life: 1.0,
                        decay: (styleWillow ? 0.0085 : 0.0115) + Math.random() * 0.006,
                        size: 2.6 + Math.random() * 2.2,
                        color: colors[i % colors.length],
                        gravity: styleWillow ? 0.085 : 0.062,
                        trail: []
                    });
                }
                // Secondary inner sparkling ring for lush multi-layered look
                if (hasInnerRing) {
                    var innerCount = Math.round(count * 0.45);
                    var innerCol = colors[colors.length - 1];
                    for (var j = 0; j < innerCount; j++) {
                        var ang2 = (Math.PI * 2 * j) / innerCount + 0.08;
                        var spd2 = 1.9 + Math.random() * 1.9;
                        sparks.push({
                            x: x,
                            y: y,
                            vx: Math.cos(ang2) * spd2,
                            vy: Math.sin(ang2) * spd2,
                            life: 0.96,
                            decay: 0.014 + Math.random() * 0.006,
                            size: 2.1 + Math.random() * 1.5,
                            color: innerCol,
                            gravity: 0.048,
                            trail: []
                        });
                    }
                }
            }

            function scheduleNext() {
                if (dead) return;
                var delay = (1850 + Math.random() * 1450) * prof.fireworkIntervalMul;
                timerId = root.setTimeout(function () {
                    spawnRocket(false);
                    if (Math.random() < 0.52) {
                        root.setTimeout(function () { spawnRocket(true); }, 280 + Math.random() * 240);
                    }
                    if (Math.random() < 0.22) {
                        root.setTimeout(function () { spawnRocket(true); }, 640 + Math.random() * 260);
                    }
                    scheduleNext();
                }, delay);
            }

            function tick() {
                if (dead) return;
                ctx.clearRect(0, 0, w, h);
                var alphaScale = prof.opacityScale * (isDark() ? 1.0 : 0.92);

                for (var r = rockets.length - 1; r >= 0; r--) {
                    var rk = rockets[r];
                    rk.trail.push({ x: rk.x, y: rk.y });
                    if (rk.trail.length > 10) rk.trail.shift();
                    rk.x += rk.vx;
                    rk.y += rk.vy;
                    rk.vy *= 0.985;

                    for (var t = 0; t < rk.trail.length; t++) {
                        var tr = rk.trail[t];
                        ctx.globalAlpha = ((t + 1) / rk.trail.length) * 0.62 * alphaScale;
                        ctx.fillStyle = rk.colors[0];
                        ctx.beginPath();
                        ctx.arc(tr.x, tr.y, 2.2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.globalAlpha = 0.95 * alphaScale;
                    ctx.fillStyle = rk.colors[0];
                    ctx.beginPath();
                    ctx.arc(rk.x, rk.y, 3.1, 0, Math.PI * 2);
                    ctx.fill();

                    if (rk.y <= rk.targetY || rk.vy > -1.2) {
                        burst(rk.x, rk.y, rk.colors);
                        rockets.splice(r, 1);
                    }
                }

                for (var s = sparks.length - 1; s >= 0; s--) {
                    var sp = sparks[s];
                    if (sp.isFlash) {
                        sp.life -= sp.decay;
                        if (sp.life <= 0) { sparks.splice(s, 1); continue; }
                        var grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.size * (2.6 - sp.life));
                        grad.addColorStop(0, sp.color);
                        grad.addColorStop(1, "rgba(255,255,255,0)");
                        ctx.globalAlpha = sp.life * 0.42 * alphaScale;
                        ctx.fillStyle = grad;
                        ctx.beginPath();
                        ctx.arc(sp.x, sp.y, sp.size * (2.6 - sp.life), 0, Math.PI * 2);
                        ctx.fill();
                        continue;
                    }
                    sp.trail.push({ x: sp.x, y: sp.y });
                    if (sp.trail.length > 8) sp.trail.shift();
                    sp.x += sp.vx;
                    sp.y += sp.vy;
                    sp.vx *= 0.972;
                    sp.vy = sp.vy * 0.972 + sp.gravity;
                    sp.life -= sp.decay;

                    if (sp.life <= 0) {
                        sparks.splice(s, 1);
                        continue;
                    }
                    if (sp.trail.length > 1) {
                        ctx.globalAlpha = sp.life * 0.56 * alphaScale;
                        ctx.strokeStyle = sp.color;
                        ctx.lineWidth = Math.max(1.3, sp.size * 0.72);
                        ctx.lineCap = "round";
                        ctx.beginPath();
                        ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
                        for (var k = 1; k < sp.trail.length; k++) {
                            ctx.lineTo(sp.trail[k].x, sp.trail[k].y);
                        }
                        ctx.stroke();
                    }
                    ctx.globalAlpha = Math.min(1, sp.life * 1.08) * alphaScale;
                    ctx.fillStyle = sp.color;
                    ctx.beginPath();
                    ctx.arc(sp.x, sp.y, sp.size * (0.45 + 0.6 * sp.life), 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.globalAlpha = 1;
                rafId = root.requestAnimationFrame(tick);
            }

            root.addEventListener("resize", resize);
            // Grand opening trio right on page load!
            root.setTimeout(function () { spawnRocket(false); }, 250);
            root.setTimeout(function () { spawnRocket(true); }, 680);
            root.setTimeout(function () { spawnRocket(true); }, 1180);
            scheduleNext();
            rafId = root.requestAnimationFrame(tick);

            return function cleanup() {
                dead = true;
                if (rafId != null) root.cancelAnimationFrame(rafId);
                if (timerId != null) root.clearTimeout(timerId);
                root.removeEventListener("resize", resize);
                if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
            };
        },
        corner: {
            className: "is-newyear",
            svg: function () {
                var d = new Date();
                var yr = d.getMonth() >= 10 ? d.getFullYear() + 1 : d.getFullYear();
                return '<svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
                    '<defs><linearGradient id="tpnyRing" x1="0" y1="0" x2="1" y2="1">' +
                    '<stop offset="0%" stop-color="#f59e0b"/><stop offset="55%" stop-color="#d97706"/><stop offset="100%" stop-color="#0f766e"/></linearGradient>' +
                    '<linearGradient id="tpnyBg" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#0d3b32"/></linearGradient></defs>' +
                    '<circle cx="44" cy="44" r="39" fill="url(#tpnyBg)" stroke="url(#tpnyRing)" stroke-width="2.4"/>' +
                    '<circle cx="44" cy="44" r="33" fill="none" stroke="#fde047" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.72"/>' +
                    '<g stroke="#fde047" stroke-width="1.3" stroke-linecap="round" opacity="0.85">' +
                    '<line class="tp-season-light" x1="44" y1="15" x2="44" y2="21" style="animation-delay:0.1s"/>' +
                    '<line class="tp-season-light" x1="44" y1="67" x2="44" y2="73" style="animation-delay:0.7s"/>' +
                    '<line class="tp-season-light" x1="23" y1="23" x2="27" y2="27" style="animation-delay:0.4s"/>' +
                    '<line class="tp-season-light" x1="65" y1="23" x2="61" y2="27" style="animation-delay:0.9s"/>' +
                    '</g>' +
                    '<text x="44" y="34" text-anchor="middle" fill="#fde047" font-size="7.5" font-weight="700" letter-spacing="1.6" font-family="-apple-system,sans-serif">HAPPY</text>' +
                    '<text x="44" y="51" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="700" letter-spacing="0.8" font-family="Georgia,serif">' + yr + '</text>' +
                    '<text x="44" y="62" text-anchor="middle" fill="#5eead4" font-size="6.8" font-weight="700" letter-spacing="1.2" font-family="-apple-system,sans-serif">NEW YEAR</text>' +
                    '</svg>';
            }
        }
    });

    register({
        id: "christmas",
        label: "Christmas",
        icon: "🎄",
        priority: 30,
        enabled: true,
        schedules: {
            annualMMDD: [["12-18", "12-25"]]
        },
        particles: {
            count: 22,
            render: function (i, prof) {
                var el = document.createElement("span");
                var isStar = i % 3 === 0;
                var sz = isStar ? (10 + (i % 3) * 3) : (4 + (i % 4) * 1.4);
                var leftPct = ((i * 37.3 + (i % 5) * 11) % 98) + 1;
                var delay = -((i * 1.9) % 14);
                var sway = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 9)) + "px";
                el.className = "tp-season-flake " + (isStar ? "tp-season-snow-star" : "tp-season-snow-dot");
                el.style.width = isStar ? "auto" : sz + "px";
                el.style.height = isStar ? "auto" : sz + "px";
                el.style.fontSize = isStar ? sz + "px" : "";
                el.style.opacity = ((0.38 + (i % 4) * 0.14) * prof.opacityScale).toFixed(2);
                el.style.left = leftPct.toFixed(1) + "%";
                el.style.setProperty("--tp-sway", sway);
                el.style.animation = "tp-fall " + (9.5 + (i % 5) * 2.2).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                if (isStar) el.textContent = i % 6 === 0 ? "❄" : "✦";
                return el;
            }
        },
        skyFlyover: {
            durationSec: 22,
            delaySec: 1.8,
            img: "/images/seasonal/santa-sleigh.webp?v=2.1.0",
            svg: function () {
                return '<svg viewBox="0 0 340 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
                    '<defs>' +
                    '<linearGradient id="tpcDust" x1="0" y1="0" x2="1" y2="0">' +
                    '<stop offset="0%" stop-color="#fef08a" stop-opacity="0"/>' +
                    '<stop offset="55%" stop-color="#fbbf24" stop-opacity="0.35"/>' +
                    '<stop offset="100%" stop-color="#fde047" stop-opacity="0.88"/>' +
                    '</linearGradient>' +
                    '<linearGradient id="tpcSleigh" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#991b1b"/>' +
                    '<stop offset="100%" stop-color="#450a0a"/>' +
                    '</linearGradient>' +
                    '<linearGradient id="tpcDeer" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0%" stop-color="#b45309"/>' +
                    '<stop offset="65%" stop-color="#78350f"/>' +
                    '<stop offset="100%" stop-color="#451a03"/>' +
                    '</linearGradient>' +
                    '<linearGradient id="tpcGoldRail" x1="0" y1="0" x2="1" y2="0">' +
                    '<stop offset="0%" stop-color="#d97706"/>' +
                    '<stop offset="50%" stop-color="#fef08a"/>' +
                    '<stop offset="100%" stop-color="#b45309"/>' +
                    '</linearGradient>' +
                    '<radialGradient id="tpcNoseGlow" cx="50%" cy="50%" r="50%">' +
                    '<stop offset="0%" stop-color="#ff6b6b" stop-opacity="0.95"/>' +
                    '<stop offset="45%" stop-color="#ef4444" stop-opacity="0.55"/>' +
                    '<stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>' +
                    '</radialGradient>' +
                    '</defs>' +
                    // Swirling stardust ribbon trailing behind sleigh
                    '<path d="M4 69 C28 60, 44 74, 72 64 C84 60, 92 59, 98 60" stroke="url(#tpcDust)" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
                    '<path d="M18 58 C40 52, 56 62, 82 54" stroke="url(#tpcDust)" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.7"/>' +
                    '<g fill="#fde047">' +
                    '<circle class="tp-season-light" cx="22" cy="61" r="1.4" style="animation-delay:0.1s"/>' +
                    '<circle class="tp-season-light" cx="38" cy="70" r="1.1" style="animation-delay:0.6s"/>' +
                    '<circle class="tp-season-light" cx="54" cy="57" r="1.6" style="animation-delay:0.3s"/>' +
                    '<circle class="tp-season-light" cx="72" cy="67" r="1.2" style="animation-delay:0.9s"/>' +
                    '<path class="tp-season-light" d="M62 50 l1 2.8 2.8 1 -2.8 1 -1 2.8 -1-2.8 -2.8-1 2.8-1z" style="animation-delay:0.4s"/>' +
                    '<path class="tp-season-light" d="M32 51 l0.8 2 2 0.8 -2 0.8 -0.8 2 -0.8-2 -2-0.8 2-0.8z" style="animation-delay:1.1s"/>' +
                    '</g>' +
                    // Graceful sleigh & Santa
                    '<g transform="translate(56,12)">' +
                    // Gift sack overflowing behind Santa
                    '<path d="M14 44 C10 35, 13 24, 21 21 C27 19, 34 22, 36 28 C38 35, 36 44, 30 46 Z" fill="#7c2d12"/>' +
                    '<path d="M18 22 C16 17, 21 15, 25 18 C28 15, 33 17, 30 22 Z" fill="#b45309"/>' +
                    // Tiny wrapped gift peek
                    '<rect x="24" y="18" width="8" height="7" rx="1" transform="rotate(-14 28 21)" fill="#047857"/>' +
                    '<line x1="28" y1="17" x2="28" y2="25" transform="rotate(-14 28 21)" stroke="#fde047" stroke-width="1"/>' +
                    // Santa torso, arm waving reins, billowing hat & beard
                    '<path d="M34 45 C32 34, 36 23, 44 23 C51 23, 55 31, 55 41 L55 46 Z" fill="#b91c1c"/>' +
                    '<path d="M35 39 Q44 41 55 39" stroke="#f8fafc" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
                    '<path d="M47 29 C53 27, 58 29, 63 32" stroke="#b91c1c" stroke-width="4.2" stroke-linecap="round" fill="none"/>' +
                    '<circle cx="64" cy="32.5" r="2.2" fill="#f8fafc"/>' +
                    '<circle cx="45" cy="18.5" r="4.6" fill="#fed7aa"/>' +
                    '<path d="M41.5 20.5 C42 28, 49 28, 50.5 21 C47.5 22.5, 44 22.5, 41.5 20.5 Z" fill="#f8fafc"/>' +
                    '<path d="M40 16 C40 9.5, 45.5 6.8, 50 9.2 C45.5 9.2, 41 11.2, 37.2 15.6 C35 18, 33 18.4, 31.2 17.4 L32 19.6 C35.5 20.5, 39 18.8, 41 17 L49.8 16.5 Z" fill="#b91c1c"/>' +
                    '<ellipse cx="45" cy="16.2" rx="5.3" ry="1.9" fill="#f8fafc"/>' +
                    '<circle cx="31" cy="18.4" r="2.2" fill="#f8fafc"/>' +
                    // Sculpted Victorian sleigh body
                    '<path d="M8 46 C4 39, 7 31, 14 31 C11 35, 13 41, 20 42 L48 42 C56 42, 61 36, 65 29 C69 29, 71 33, 68 39 C65 47, 57 52, 46 52 L19 52 C13 52, 10 49, 8 46 Z" fill="url(#tpcSleigh)"/>' +
                    '<path d="M8 46 C4 39, 7 31, 14 31 C12 36, 15 41, 22 42 L48 42 C56 42, 61 36, 65 29" stroke="url(#tpcGoldRail)" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
                    '<path d="M18 47 C30 50, 45 50, 58 45" stroke="#fde047" stroke-width="0.9" fill="none" opacity="0.65"/>' +
                    // Curved sleigh runners + struts
                    '<line x1="22" y1="51" x2="20" y2="59" stroke="url(#tpcGoldRail)" stroke-width="1.9"/>' +
                    '<line x1="51" y1="51" x2="53" y2="58" stroke="url(#tpcGoldRail)" stroke-width="1.9"/>' +
                    '<path d="M6 56 C4 60, 7 62, 13 62 L58 61 C66 61, 71 57, 73 51 C74 48, 71 47, 70 49 C69 53, 65 57, 58 58 L14 59 C9 59, 8 58, 9 56 Z" fill="url(#tpcGoldRail)"/>' +
                    '</g>' +
                    // Sweeping golden reins connecting sleigh to reindeer arc
                    '<path d="M120 44 C144 48, 166 43, 194 35 C218 28, 240 24, 266 22 C282 20, 294 21, 304 20" stroke="#d97706" stroke-width="1.05" fill="none" opacity="0.8"/>' +
                    '<path d="M121 46 C152 54, 184 48, 214 39 C238 31, 262 28, 286 25" stroke="#fbbf24" stroke-width="0.7" fill="none" opacity="0.55"/>' +
                    // Helper leaping reindeer silhouette (4 in ascending formation: Donner, Blitzen, Dasher, Rudolph!)
                    // Deer 1 (back-lower)
                    '<g transform="translate(154,32) scale(0.86) rotate(-6)">' +
                    '<path d="M5 20 C11 13, 21 13, 29 14.5 C31 12, 32.5 7, 34 4.5 C35.5 2.5, 39 3, 42 6.5 C43.5 8, 42.5 10, 40 10.2 L36.5 10.5 C35 16, 33 21.5, 27.5 23.5 C20 26, 12 25.5, 5 20 Z" fill="url(#tpcDeer)" stroke="#fbbf24" stroke-width="0.45" stroke-opacity="0.45"/>' +
                    '<path d="M6.5 19 L2 15.5 L6.5 17.5 Z" fill="#92400e"/>' +
                    '<path d="M10.5 22 L4.5 31.5 L1.5 30.5 M16.5 23.5 L13.5 32.5 M27 21.5 L33.5 28.5 L37.5 26.8 M29 19 L37.5 22" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '<path d="M35.5 4 L33.5 -4 M34.5 0.5 L30.5 -1.5 M37 3.5 L40.5 -3 M38.5 0.5 L43.5 -1.2" stroke="#92400e" stroke-width="1.25" fill="none" stroke-linecap="round"/>' +
                    '<path d="M29.5 14.5 L34.5 16.5" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/><circle cx="32.2" cy="15.8" r="1.3" fill="#fde047"/>' +
                    '</g>' +
                    // Deer 2 (mid-upper)
                    '<g transform="translate(192,24) scale(0.9) rotate(-8)">' +
                    '<path d="M5 20 C11 13, 21 13, 29 14.5 C31 12, 32.5 7, 34 4.5 C35.5 2.5, 39 3, 42 6.5 C43.5 8, 42.5 10, 40 10.2 L36.5 10.5 C35 16, 33 21.5, 27.5 23.5 C20 26, 12 25.5, 5 20 Z" fill="url(#tpcDeer)" stroke="#fbbf24" stroke-width="0.45" stroke-opacity="0.45"/>' +
                    '<path d="M6.5 19 L2 15.5 L6.5 17.5 Z" fill="#92400e"/>' +
                    '<path d="M10.5 22 L4.5 31.5 L1.5 30.5 M16.5 23.5 L13.5 32.5 M27 21.5 L33.5 28.5 L37.5 26.8 M29 19 L37.5 22" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '<path d="M35.5 4 L33.5 -4 M34.5 0.5 L30.5 -1.5 M37 3.5 L40.5 -3 M38.5 0.5 L43.5 -1.2" stroke="#92400e" stroke-width="1.25" fill="none" stroke-linecap="round"/>' +
                    '<path d="M29.5 14.5 L34.5 16.5" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/><circle cx="32.2" cy="15.8" r="1.3" fill="#fde047"/>' +
                    '</g>' +
                    // Deer 3 (forward-lower)
                    '<g transform="translate(232,19) scale(0.94) rotate(-7)">' +
                    '<path d="M5 20 C11 13, 21 13, 29 14.5 C31 12, 32.5 7, 34 4.5 C35.5 2.5, 39 3, 42 6.5 C43.5 8, 42.5 10, 40 10.2 L36.5 10.5 C35 16, 33 21.5, 27.5 23.5 C20 26, 12 25.5, 5 20 Z" fill="url(#tpcDeer)" stroke="#fbbf24" stroke-width="0.45" stroke-opacity="0.45"/>' +
                    '<path d="M6.5 19 L2 15.5 L6.5 17.5 Z" fill="#92400e"/>' +
                    '<path d="M10.5 22 L4.5 31.5 L1.5 30.5 M16.5 23.5 L13.5 32.5 M27 21.5 L33.5 28.5 L37.5 26.8 M29 19 L37.5 22" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '<path d="M35.5 4 L33.5 -4 M34.5 0.5 L30.5 -1.5 M37 3.5 L40.5 -3 M38.5 0.5 L43.5 -1.2" stroke="#92400e" stroke-width="1.25" fill="none" stroke-linecap="round"/>' +
                    '<path d="M29.5 14.5 L34.5 16.5" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/><circle cx="32.2" cy="15.8" r="1.3" fill="#fde047"/>' +
                    '</g>' +
                    // Deer 4 (Lead — Rudolph with radiant nose & golden bell!)
                    '<g transform="translate(274,12) scale(1.0) rotate(-10)">' +
                    '<path d="M5 20 C11 13, 21 13, 29 14.5 C31 12, 32.5 7, 34 4.5 C35.5 2.5, 39 3, 42.5 6.8 C44 8.2, 43 10.2, 40.2 10.4 L36.5 10.5 C35 16, 33 21.5, 27.5 23.5 C20 26, 12 25.5, 5 20 Z" fill="url(#tpcDeer)" stroke="#fbbf24" stroke-width="0.55" stroke-opacity="0.6"/>' +
                    '<path d="M6.5 19 L2 15.5 L6.5 17.5 Z" fill="#92400e"/>' +
                    '<path d="M10.5 22 L4 32 L1 30.8 M16.5 23.5 L13 33 M27 21.5 L34.5 29 L38.5 27.2 M29 19 L38.5 22.5" stroke="#78350f" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
                    '<path d="M35.5 4 L32.5 -5 M34 0 L29.5 -2 M37 3.5 L41.5 -3.5 M38.5 0 L44 -1.5" stroke="#92400e" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
                    '<path d="M29.5 14.5 L34.5 16.5" stroke="#dc2626" stroke-width="2.1" stroke-linecap="round"/><circle cx="32.2" cy="15.8" r="1.4" fill="#fde047"/>' +
                    '<circle cx="43.5" cy="8.2" r="6.8" fill="url(#tpcNoseGlow)"/>' +
                    '<circle class="tp-season-light" cx="43.5" cy="8.2" r="2.3" fill="#ff3b30"/>' +
                    '</g>' +
                    '</svg>';
            }
        },
        corner: {
            className: "is-christmas",
            svg: function () {
                return '<svg viewBox="0 0 90 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
                    '<defs><linearGradient id="tpcPine1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#065f46"/></linearGradient>' +
                    '<linearGradient id="tpcPine2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#047857"/></linearGradient>' +
                    '<linearGradient id="tpcGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>' +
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
                    '<polygon class="tp-season-light" points="45,4 47.6,10.6 54.6,11.2 49.2,15.6 50.9,22.4 45,18.7 39.1,22.4 40.8,15.6 35.4,11.2 42.4,10.6" fill="url(#tpcGold)"/></svg>';
            }
        }
    });

    register({
        id: "tet",
        label: "Tết (Lunar New Year)",
        icon: "🌸",
        priority: 40,
        enabled: true,
        schedules: {
            isoRanges: [
                ["2026-02-05", "2026-02-26"],
                ["2027-01-25", "2027-02-15"],
                ["2028-01-15", "2028-02-05"],
                ["2029-02-02", "2029-02-23"],
                ["2030-01-22", "2030-02-12"]
            ]
        },
        particles: {
            count: 18,
            render: function (i, prof) {
                var el = document.createElement("span");
                var leftPct = ((i * 37.3 + (i % 5) * 11) % 98) + 1;
                var delay = -((i * 1.9) % 14);
                var sway = ((i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 9)) + "px";
                el.className = "tp-season-flake";
                el.style.fontSize = (11 + (i % 3) * 3) + "px";
                el.style.opacity = (0.78 * prof.opacityScale).toFixed(2);
                el.style.left = leftPct.toFixed(1) + "%";
                el.style.setProperty("--tp-sway", sway);
                el.style.animation = "tp-fall " + (10 + (i % 5) * 2.4).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                el.textContent = i % 2 === 0 ? "🌸" : "🌼";
                return el;
            }
        },
        skyFlyover: {
            durationSec: 22,
            delaySec: 3,
            svg: function () {
                return '<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
                    '<g transform="translate(80,10)"><ellipse cx="20" cy="20" rx="14" ry="18" fill="#f59e0b" opacity="0.85"/>' +
                    '<ellipse cx="20" cy="24" rx="7" ry="9" fill="#fef08a" opacity="0.9"/>' +
                    '<rect x="14" y="36" width="12" height="3" rx="1" fill="#92400e"/></g></svg>';
            }
        },
        corner: {
            className: "is-tet",
            svg: function () {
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
                    '<circle cx="18" cy="38" r="4.5" fill="#facc15" opacity="0.9"/><circle cx="18" cy="38" r="1.4" fill="#92400e"/></svg>';
            }
        }
    });

    register({
        id: "mid_autumn",
        label: "Mid-Autumn",
        icon: "🏮",
        priority: 20,
        enabled: true,
        schedules: {
            isoRanges: [
                ["2026-09-18", "2026-09-29"],
                ["2027-09-08", "2027-09-19"],
                ["2028-09-26", "2028-10-07"],
                ["2029-09-15", "2029-09-26"],
                ["2030-09-05", "2030-09-16"]
            ]
        },
        particles: {
            count: 12,
            render: function (i, prof) {
                var el = document.createElement("span");
                var leftPct = ((i * 37.3 + (i % 5) * 11) % 98) + 1;
                var delay = -((i * 2.1) % 14);
                var sway = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 8)) + "px";
                el.className = "tp-season-flake";
                el.style.fontSize = (14 + (i % 3) * 4) + "px";
                el.style.opacity = (0.82 * prof.opacityScale).toFixed(2);
                el.style.left = leftPct.toFixed(1) + "%";
                el.style.setProperty("--tp-sway", sway);
                el.style.animation = "tp-rise " + (14 + (i % 4) * 3).toFixed(1) + "s linear " + delay.toFixed(1) + "s infinite";
                el.textContent = "🏮";
                return el;
            }
        },
        corner: {
            className: "is-autumn",
            svg: function () {
                return '<svg viewBox="0 0 80 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
                    '<line x1="40" y1="0" x2="40" y2="20" stroke="#92400e" stroke-width="1.6"/>' +
                    '<polygon class="tp-season-light" points="40,20 47,36 65,36 50,47 56,64 40,54 24,64 30,47 15,36 33,36" fill="#f59e0b" stroke="#b91c1c" stroke-width="2"/>' +
                    '<circle cx="40" cy="43" r="6" fill="#fef08a" opacity="0.85"/>' +
                    '<path d="M40 64 L40 84" stroke="#b91c1c" stroke-width="2" stroke-linecap="round"/></svg>';
            }
        }
    });

    // Public Kernel API
    var api = {
        version: "2.2.0",
        register: register,
        enable: function (id) { return setEnabled(id, true); },
        disable: function (id) { return setEnabled(id, false); },
        resolve: resolve,
        preview: function (id, mode) {
            if (!id || normalizeAlias(id) === "off" || normalizeAlias(id) === "none") return destroy();
            var key = normalizeAlias(id);
            if (!registry.has(key)) return false;
            mount(key, mode || "full");
            return true;
        },
        setMode: function (mode) {
            if (mode !== "full" && mode !== "calm" && mode !== "off") return;
            savePref(mode);
            mount(state.activeId || resolve(), mode);
        },
        setProfile: function (profile) {
            if (!PROFILES[profile]) return false;
            state.profile = profile;
            if (state.mounted) mount(state.activeId, state.mode);
            return true;
        },
        list: function () {
            var out = [];
            registry.forEach(function (t) {
                out.push({ id: t.id, label: t.label, icon: t.icon, enabled: t.enabled, priority: t.priority });
            });
            return out;
        },
        status: function () {
            return { version: "2.2.0", profile: state.profile, activeId: state.activeId, mode: state.mode, mounted: state.mounted, count: registry.size };
        },
        destroy: destroy
    };

    root.SeasonalAtmosphere = api;

    function boot() {
        state.profile = detectProfile();
        var active = resolve();
        if (!active) return; // Zero DOM, zero CSS, zero CPU off-season
        mount(active, getPref());
    }

    if (hasDOM) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", boot, { once: true });
        } else {
            boot();
        }
    }
})(typeof window !== "undefined" ? window : globalThis);
