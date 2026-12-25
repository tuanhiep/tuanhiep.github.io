(function () {
    "use strict";

    // Reusable UI helpers
    function esc(s) {
        return String(s || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function syncRangeCSS(input) {
        if (!input) return;
        input.style.setProperty("--attr-min", input.min || "0");
        input.style.setProperty("--attr-max", input.max || "100");
        input.style.setProperty("--control-value", input.value);
    }

    function renderMetricsHtml(m1, m2) {
        return (
            '<div class="wia-metrics">' +
            '<div class="wia-metric"><span class="wia-metric-label">' + esc(m1.label) + '</span><span class="wia-metric-val ' + (m1.tone || "") + '">' + esc(m1.value) + "</span></div>" +
            '<div class="wia-metric"><span class="wia-metric-label">' + esc(m2.label) + '</span><span class="wia-metric-val ' + (m2.tone || "") + '">' + esc(m2.value) + "</span></div>" +
            "</div>"
        );
    }

    function framedSvg(opts, fallbackSvg) {
        if (window.WavesAtlasComponents && typeof window.WavesAtlasComponents.framedScene === "function") {
            return window.WavesAtlasComponents.framedScene(opts);
        }
        return fallbackSvg || "";
    }

    function demoLang(isFr) {
        if (new URLSearchParams(window.location.search).get("lang") === "vi") return "vi";
        return isFr ? "fr" : "en";
    }

    function detectContext() {
        var shell = document.querySelector(".va-shell");
        if (!shell) return null;
        var path = (window.location.pathname || "").toLowerCase();
        var kickerEl = shell.querySelector(".va-kicker");
        var kicker = kickerEl ? kickerEl.textContent : "";

        var vol = null;
        if (/^\/(?:fr\/)?demo\/(?:folk-tales|contes-vietnamiens)/.test(path) || /^\/vtf?\//.test(path) || /vol\.\s*i\b|folk tales|contes populaires/i.test(kicker)) {
            vol = "vol1";
        } else if (/^\/(?:fr\/)?demo\/(?:myths|mythes-vietnamiens)/.test(path) || /^\/vmf?\//.test(path) || /vol\.\s*ii\b|sacred myths|mythes sacrés/i.test(kicker)) {
            vol = "vol2";
        } else if (/^\/(?:fr\/)?demo\/hero/.test(path) || /^\/vhf?\//.test(path) || /vol\.\s*iii\b|historical epics|épopées historiques/i.test(kicker)) {
            vol = "vol3";
        } else if (/^\/(?:fr\/)?demo\/tet/.test(path) || /^\/vtet\//.test(path) || /tết stories|tet stories/i.test(kicker)) {
            vol = "tet";
        } else if (/^\/(?:fr\/)?demo\/kitchen-stories/.test(path) || /^\/vk\//.test(path)) {
            vol = "kitchen";
        } else if (/^\/(?:fr\/)?demo\/proverbs-cadao/.test(path) || /^\/vp\//.test(path)) {
            vol = "proverbs";
        }
        if (!vol) return null;

        var rawLesson = shell.getAttribute("data-va-lesson") || "";
        var lesson = rawLesson.padStart(2, "0");
        var key = vol + ":" + lesson;
        if (!STORY_REGISTRY[key]) return null;

        var isFr =
            /^\/fr\//.test(path) ||
            /^\/demo\/(?:contes-vietnamiens|mythes-vietnamiens|heros-vietnamiens)/.test(path) ||
            /^\/v[tmh]f\//.test(path) ||
            document.documentElement.lang === "fr";

        return {
            shell: shell,
            vol: vol,
            lesson: lesson,
            key: key,
            lang: demoLang(isFr)
        };
    }

    function tr(lang, en, fr, vi) {
        return lang === "fr" || lang === true ? fr : lang === "vi" ? vi : en;
    }

    function getUiLabels(vol, lang) {
        if (vol === "vol1") {
            return {
                tabSim: tr(lang, "🎭 Wit & Logic Lab", "🎭 Atelier de Logique", "🎭 Góc Suy Ngẫm"),
                tabQuiz: tr(lang, "⚖️ Wisdom Check", "⚖️ Morale & Finesse", "⚖️ Thử Suy Nghĩ"),
                footPrefix: tr(lang, "Interactive Wit Lab · Vol. I", "Atelier Interactif · Vol. I Contes", "Atlas Truyện Dân Gian · Tập I"),
                footNote: tr(lang, "Experiment with choices to see how Vietnamese folk wit exposes vanity and sharp logic.", "Testez chaque choix pour voir comment l'humour populaire révèle le bon sens.", "Thử các lựa chọn để thấy cái duyên và sự sắc sảo của truyện cười dân gian."),
                correctPrefix: tr(lang, "✅ Spot-On — Folk Wisdom: ", "✅ Juste — Sagesse Populaire : ", "✅ Chuẩn xác — Ý vị dân gian: "),
                wrongPrefix: tr(lang, "🔍 Tale Check: ", "🔍 Regard Critique : ", "🔍 Gợi ý từ truyện: ")
            };
        }
        if (vol === "tet") {
            return {
                tabSim: "🏮 Tết Cultural Lab",
                tabQuiz: "⚖️ Custom Check",
                footPrefix: "Interactive Tết Lab · Vietnamese Waves™",
                footNote: "Compare north vs. south blossoms, zodiac twists, and holiday customs hands-on.",
                correctPrefix: "✅ Spot-On — Tết Heritage: ",
                wrongPrefix: "🔍 Cultural Check: "
            };
        }
        if (vol === "vol2") {
            return {
                tabSim: tr(lang, "🌌 Myth & Cosmos Studio", "🌌 Studio Mythique", "🌌 Không Gian Thần Thoại"),
                tabQuiz: tr(lang, "⚖️ Cultural Meaning", "⚖️ Sens Sacré", "⚖️ Ý Nghĩa Văn Hóa"),
                footPrefix: tr(lang, "Interactive Myth Studio · Vol. II", "Atelier Culturel · Vol. II Mythes", "Atlas Thần Thoại · Tập II"),
                footNote: tr(lang, "Explore the origin myths, sacred symbols, and enduring cultural values of Vietnam.", "Explorez les forces originelles, symboles et choix qui façonnent la culture vietnamienne.", "Khám phá biểu tượng khởi nguyên và giá trị văn hóa Việt Nam qua từng bước."),
                correctPrefix: tr(lang, "✅ Confirmed — Heritage Principle: ", "✅ Exact — Héritage Confirmé : ", "✅ Chính xác — Mạch nguồn di sản: "),
                wrongPrefix: tr(lang, "🔍 Myth Reality Check: ", "🔍 Détail du Mythe : ", "🔍 Chi tiết truyền thuyết: ")
            };
        }
        if (vol === "kitchen") {
            return {
                tabSim: tr(lang, "🍲 Culinary Broth Lab", "🍲 Atelier Culinaire", "🍲 Bếp Lửa & Tỷ Lệ"),
                tabQuiz: tr(lang, "⚖️ Kitchen Science", "⚖️ Science de Cuisine", "⚖️ Bí Quyết Nấu Chuẩn"),
                footPrefix: tr(lang, "Interactive Cooking Atlas · Kitchen Stories", "Atlas Culinaire · Kitchen Stories", "Atlas Ẩm Thực · Gian Bếp Việt"),
                footNote: tr(lang, "Slide simmer temperature to see why bare simmering keeps Hanoi pho broth crystal clear.", "Ajustez la température pour comprendre la clarté ambrée du bouillon phở.", "Kéo nhiệt độ nồi nước dùng để thấy vì sao lửa liu riu giữ nước phở trong vắt."),
                correctPrefix: tr(lang, "✅ Confirmed — Kitchen Law: ", "✅ Exact — Secret de Cuisine : ", "✅ Chuẩn xác — Lời dặn của bếp: "),
                wrongPrefix: tr(lang, "🔍 Broth Check: ", "🔍 Vérification : ", "🔍 Kiểm tra bếp: ")
            };
        }
        if (vol === "proverbs") {
            return {
                tabSim: tr(lang, "🎋 Lục Bát Prosody Lab", "🎋 Atelier de Rythme", "🎋 Nhịp Thơ Lục Bát"),
                tabQuiz: tr(lang, "⚖️ Living Wisdom", "⚖️ Sagesse Orale", "⚖️ Ý Nghĩa Ca Dao"),
                footPrefix: tr(lang, "Interactive Poetry Atlas · Ca Dao & Proverbs", "Atlas Poétique · Ca Dao", "Atlas Ca Dao · Tục Ngữ"),
                footNote: tr(lang, "Compare classical 6–8 rhyme chains against Southern folk variations preserved since 1897.", "Comparez la chaîne de rimes 6–8 classique aux variantes chantées du Sud.", "So sánh cách gieo vần 6–8 cổ điển và biến thể vần lưng Nam Bộ."),
                correctPrefix: tr(lang, "✅ Confirmed — Prosody & Meaning: ", "✅ Exact — Rythme & Sagesse : ", "✅ Chuẩn xác — Nhịp & Đạo lý: "),
                wrongPrefix: tr(lang, "🔍 Verse Check: ", "🔍 Détail du Vers : ", "🔍 Kiểm tra câu ca dao: ")
            };
        }
        return {
            tabSim: tr(lang, "🗺️ Battle Atlas & Simulator", "🗺️ Atlas Tactique & Simulateur", "🗺️ Sa Bàn Chiến Lược"),
            tabQuiz: tr(lang, "⚖️ Commander's Dilemma", "⚖️ Dilemme du Stratège", "⚖️ Bài Toán Chủ Tướng"),
            footPrefix: tr(lang, "Interactive War-Room · Vol. III", "Atelier Stratégique · Vol. III", "Atlas Lịch Sử · Tập III"),
            footNote: tr(lang, "Adjust terrain, tempo, and discipline controls to test how terrain engineering beats numerical size.", "Manipulez terrain, tempo et discipline pour observer comment la stratégie bat le nombre.", "Điều chỉnh địa hình, nhịp độ và kỷ luật để thấy cách lấy ít địch nhiều."),
            correctPrefix: tr(lang, "✅ Confirmed — Strategic Principle: ", "✅ Exact — Loi Stratégique Confirmée : ", "✅ Chính xác — Nguyên lý chiến lược: "),
            wrongPrefix: tr(lang, "🔍 Chronicle Reality Check: ", "🔍 Nuance Historique : ", "🔍 Đối chiếu sử liệu: ")
        };
    }

    // ------------------------------------------------------------------
    // REUSABLE PRIMITIVE 1: Slider + Presets + Dynamic Cross-Section SVG
    // Used by Vol III 01, Vol III 07, Vol II 01, Vol I 01
    // ------------------------------------------------------------------
    function mountThresholdEngine(stageEl, hudEl, badgeEl, lang, cfg, step1) {
        var state = Object.assign({}, cfg.initialState, { animating: false, timer: null, showArt: Boolean(step1) });
        var controls = window.WavesAtlasComponents.rangeControl(hudEl, {
            id: "wia-thresh-range", min: cfg.min, max: cfg.max, step: cfg.step
        }, function (value) {
            stopAnim();
            state.showArt = false;
            state.val = value;
            render();
        });
        var details = document.createElement("div");
        hudEl.append(details);

        function stopAnim() {
            if (state.timer) {
                clearInterval(state.timer);
                state.timer = null;
            }
            state.animating = false;
        }

        function render() {
            var out = cfg.compute(state, lang);
            var onArt = Boolean(step1 && state.showArt);
            badgeEl.textContent = onArt ? step1.badge : out.badge;
            stageEl.innerHTML = onArt ? step1.svg : out.svg;

            var artBtn = step1
                ? '<button type="button" class="wia-btn' + (onArt ? " is-active" : "") + '" data-wia-art="1">' + esc(step1.btnLabel) + "</button>"
                : "";
            var labBtns = cfg.buttons
                ? cfg.buttons(state, lang).map(function (b) {
                    var cls = onArt ? String(b.cls || "").replace(/\bis-active\b/g, "").trim() : (b.cls || "");
                    return '<button type="button" class="wia-btn ' + cls + '" data-wia-act="' + esc(b.act) + '">' + esc(b.label) + "</button>";
                }).join("")
                : "";
            var btnsHtml = (artBtn || labBtns) ? '<div class="wia-btn-row">' + artBtn + labBtns + "</div>" : '<div class="wia-btn-row"></div>';

            controls.update(state.val, out.sliderLabel, out.sliderPill);
            syncRangeCSS(controls.input);
            details.innerHTML = btnsHtml + renderMetricsHtml(out.m1, out.m2) +
                '<p class="wia-brief">' + (onArt ? step1.brief : out.brief) + "</p>";

            var backArt = details.querySelector("[data-wia-art]");
            if (backArt) {
                backArt.addEventListener("click", function () {
                    stopAnim();
                    state.showArt = true;
                    render();
                });
            }
            details.querySelectorAll("[data-wia-act]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    state.showArt = false;
                    cfg.onAction(btn.getAttribute("data-wia-act"), state, render, stopAnim);
                });
            });
        }

        render();
    }

    // ------------------------------------------------------------------
    // REUSABLE PRIMITIVE 2: Multi-Stage Vector Atlas + Posture Toggle
    // Used by Vol III 14, Vol III 26, Vol II 02, Vol II 25
    // ------------------------------------------------------------------
    function mountStageMapEngine(stageEl, hudEl, badgeEl, lang, cfg, step1) {
        var state = Object.assign({}, cfg.initialState, { showArt: Boolean(step1) });
        var controls = cfg.useSlider ? window.WavesAtlasComponents.rangeControl(hudEl, {
            id: "wia-map-range", min: 1, max: cfg.maxStage, step: 1
        }, function (value) {
            state.showArt = false;
            state.stage = value;
            render();
        }) : null;
        var details = document.createElement("div");
        hudEl.append(details);

        function render() {
            var out = cfg.compute(state, lang);
            var onArt = Boolean(step1 && state.showArt);
            badgeEl.textContent = onArt ? step1.badge : out.badge;
            stageEl.innerHTML = onArt ? step1.svg : out.svg;

            var topControlHtml = "";
            if (controls) {
                controls.update(state.stage, out.stageLabel, out.stagePill);
                syncRangeCSS(controls.input);
            } else {
                var stageBtns = (step1 ? [{ id: "__art__", label: step1.btnLabel, active: onArt }] : [])
                    .concat(out.stageButtons.map(function (b) { return { id: b.id, label: b.label, active: !onArt && b.active }; }));
                var pillTxt = step1
                    ? (onArt ? "1 / " + (out.stageButtons.length + 1) : (state.stage + 1) + " / " + (out.stageButtons.length + 1))
                    : out.stagePill;
                topControlHtml =
                    '<div class="wia-control-group">' +
                    '<div class="wia-label-row"><label>' + esc(out.stageLabel) + '</label><span class="wia-val-pill">' + esc(pillTxt) + "</span></div>" +
                    '<div class="wia-btn-row" style="min-height:auto;">' +
                    stageBtns.map(function (b) {
                        return '<button type="button" class="wia-btn' + (b.active ? " is-active" : "") + '" data-wia-stage="' + b.id + '">' + esc(b.label) + "</button>";
                    }).join("") +
                    "</div>" +
                    "</div>";
            }

            var togglesHtml =
                '<div class="wia-btn-row">' +
                (controls && step1 ? '<button type="button" class="wia-btn' + (onArt ? " is-active" : "") + '" data-wia-art="1">' + esc(step1.btnLabel) + "</button>" : "") +
                out.toggles.map(function (t) {
                    return '<button type="button" class="wia-btn ' + (t.cls || "") + '" data-wia-tog="' + esc(t.id) + '">' + esc(t.label) + "</button>";
                }).join("") +
                "</div>";

            details.innerHTML = topControlHtml + togglesHtml + renderMetricsHtml(out.m1, out.m2) + '<p class="wia-brief">' + (onArt ? step1.brief : out.brief) + "</p>";

            var artBtn = details.querySelector("[data-wia-art]");
            if (artBtn) {
                artBtn.addEventListener("click", function () {
                    state.showArt = true;
                    render();
                });
            }
            details.querySelectorAll("[data-wia-stage]").forEach(function (b) {
                b.addEventListener("click", function () {
                    var raw = b.getAttribute("data-wia-stage");
                    if (raw === "__art__") {
                        state.showArt = true;
                    } else {
                        state.showArt = false;
                        state.stage = parseInt(raw, 10);
                    }
                    render();
                });
            });
            details.querySelectorAll("[data-wia-tog]").forEach(function (b) {
                b.addEventListener("click", function () {
                    state.showArt = false;
                    cfg.onToggle(b.getAttribute("data-wia-tog"), state);
                    render();
                });
            });
        }

        render();
    }

    // ------------------------------------------------------------------
    // REUSABLE PRIMITIVE 3: Choice / Offer / Craft Paradox Simulator
    // Used by Vol I 30 (Bờm), Vol I 39 (Rope), Vol I 41 (Ducks), Vol II 05 (Bánh Chưng)
    // ------------------------------------------------------------------
    function mountTradeoffEngine(stageEl, hudEl, badgeEl, lang, cfg, step1) {
        var state = { idx: cfg.defaultIdx || 0, detailMode: false, showArt: Boolean(step1) };

        function render() {
            var out = cfg.compute(state, lang);
            var onArt = Boolean(step1 && state.showArt);
            badgeEl.textContent = onArt ? step1.badge : out.badge;
            stageEl.innerHTML = onArt ? step1.svg : out.svg;
            var totalSteps = out.choices.length + (step1 ? 1 : 0);
            var pillTxt = step1
                ? (onArt ? "1 / " + totalSteps : (state.idx + 2) + " / " + totalSteps)
                : out.pill;

            hudEl.innerHTML =
                '<div class="wia-control-group">' +
                '<div class="wia-label-row"><label>' + esc(out.controlTitle) + '</label><span class="wia-val-pill">' + esc(pillTxt) + "</span></div>" +
                "</div>" +
                '<div class="wia-btn-row">' +
                (step1 ? '<button type="button" class="wia-btn' + (onArt ? " is-active" : "") + '" data-wia-art="1">' + esc(step1.btnLabel) + "</button>" : "") +
                out.choices.map(function (c, i) {
                    var activeCls = !onArt && state.idx === i ? (c.danger ? " is-action" : " is-active") : "";
                    return '<button type="button" class="wia-btn' + activeCls + '" data-wia-idx="' + i + '">' + esc(c.label) + "</button>";
                }).join("") +
                (out.extraToggle ? '<button type="button" class="wia-btn' + (!onArt && state.detailMode ? " is-active" : "") + '" data-wia-detail="1">' + esc(out.extraToggle) + "</button>" : "") +
                "</div>" +
                (out.m1 && out.m2 ? renderMetricsHtml(out.m1, out.m2) : "") +
                '<p class="wia-brief">' + (onArt ? step1.brief : out.brief) + "</p>";

            var artBtn = hudEl.querySelector("[data-wia-art]");
            if (artBtn) {
                artBtn.addEventListener("click", function () {
                    state.showArt = true;
                    render();
                });
            }
            hudEl.querySelectorAll("[data-wia-idx]").forEach(function (b) {
                b.addEventListener("click", function () {
                    var hadFocus = document.activeElement === b;
                    state.showArt = false;
                    state.idx = parseInt(b.getAttribute("data-wia-idx"), 10);
                    render();
                    if (hadFocus) {
                        hudEl.querySelectorAll("[data-wia-idx]")[state.idx].focus({ preventScroll: true });
                    }
                });
            });
            var extraBtn = hudEl.querySelector("[data-wia-detail]");
            if (extraBtn) {
                extraBtn.addEventListener("click", function () {
                    state.showArt = false;
                    state.detailMode = !state.detailMode;
                    render();
                });
            }
        }

        render();
    }

    // ==================================================================
    // STORY SPECIFICATIONS REGISTRY (12 SHOWCASES ACROSS VOL I, II, III)
    // ==================================================================
    var STORY_REGISTRY = {

        "tet:01": {
            type: "tradeoff",
            defaultIdx: 1,
            meta: function (fr) {
                var isFr = fr === true || fr === "fr";
                return {
                    kicker: isFr ? "🧹 Atelier Têt 01 · Chổi Mới Đón Xuân" : "🧹 Tết Custom Lab 01 · Don’t Touch That Broom!",
                    title: isFr ? "Balayer le Jour 1 vs. Tout Préparer Avant Minuit" : "Day-One Broom Taboo: Sweep at Dawn vs. Finish Before Giao Thừa",
                    quiz: {
                        prompt: "Why does Grandma tell Dad Sam to give the bamboo broom a paid holiday on Mùng 1 morning?",
                        options: [
                            { tag: "Option A · Keep Fortune Inside", text: "Deep-cleaning finishes BEFORE midnight so Day One rests peacefully and sweeps zero good luck out the door.", ok: true, feedback: "Spot-on! Vietnamese families scrub everything in the week before Tết (tổng vệ sinh) so Mùng 1 welcomes calm warmth and good fortune." },
                            { tag: "Option B · Broken Broom", text: "Because bamboo brooms melt in cool morning sunshine.", ok: false, feedback: "Not quite! The broom is totally fine—it is resting symbolically so luck stays indoors on New Year's Day." },
                            { tag: "Option C · Wait a Month", text: "Families never clean their floors for an entire lunar month.", ok: false, feedback: "No worries—the pause only lasts the main festival days, and if crumbs spill you gently tuck them into a corner!" }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var rest = st.idx === 1;
                var artSrc = /^\/demo\//.test(window.location.pathname) ? "/images/books/previews/tet-story-01.jpg" : "/images/story-art/tet/01.jpg";
                return {
                    badge: rest ? "🏮 Mùng 1 Peace: Broom Resting!" : "⚠️ Oops! Sweeping Luck Out!",
                    controlTitle: "Choose Dad Sam's Mùng 1 Morning Plan",
                    pill: rest ? "Rest & Smile (Lucky!)" : "Sweep Porch at 7 AM",
                    choices: [
                        { label: "🧹 Sweep Right Now", danger: true },
                        { label: "🪷 Rest the Broom" }
                    ],
                    m1: { label: "Family Fortune Kept", value: rest ? "100% Inside" : "Swept Outside!", tone: rest ? "is-good" : "is-danger" },
                    m2: { label: "Dad Sam's Stress", value: rest ? "0% (Porch VP)" : "High (Kids Yelling!)", tone: rest ? "is-good" : "is-warn" },
                    brief: rest
                        ? "<strong>Chổi Mới Đón Xuân:</strong> Clean hard <em>before</em> midnight on New Year's Eve (<em>Giao Thừa</em>). On Day One, leave stray pink petals by the doorway—sip tangerine tea and let good luck settle indoors."
                        : "<strong>Classic Rookie Move:</strong> Sweeping straight out the front door on <em>Mùng 1</em> playfully symbolizes pushing warm blessings out into the street!",
                    svg: framedSvg({
                        label: "Mùng 1 Broom Custom Simulator",
                        topPill: rest ? "🏮 Day One Hospitality: Rest, Tea & Good Fortune" : "⚠️ Classic Tết Oops: Sweeping Pink Petals Out!",
                        footerNote: rest ? "Tổng vệ sinh before midnight → Rest on Mùng 1" : "Kids: 'DAD! FREEZE! That peach petal is lucky!'",
                        frames: [
                            { shape: "rect", x: 34, y: 58, w: 360, h: 244, src: artSrc, fx: 50, fy: 45, zoom: 1.06, dimmed: !rest, accent: rest ? "jade" : "danger", badge: rest ? "🪷 Peach Petals Kept" : "🧹 Freeze!", caption: rest ? "Vice President of Relaxation" : "Luck Heading for the Gutter!" }
                        ],
                        extraSvg: '<rect x="418" y="72" width="188" height="94" rx="14" fill="' + (rest ? "#ecfdf5" : "#fff1f2") + '" stroke="' + (rest ? "#059669" : "#e11d48") + '" stroke-width="2.5"/>' +
                            '<text x="512" y="108" text-anchor="middle" font-size="24">' + (rest ? "🍊 🍵 ✨" : "😱 🧹 💨") + '</text>' +
                            '<text x="512" y="140" text-anchor="middle" fill="' + (rest ? "#065f46" : "#be123c") + '" font-size="12.5" font-weight="800">' + (rest ? "Broom on Holiday" : "Sweep = Luck Out") + '</text>' +
                            '<rect x="418" y="182" width="188" height="98" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
                            '<text x="512" y="216" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Polite Rule</text>' +
                            '<text x="512" y="238" text-anchor="middle" fill="#78350f" font-size="11">' + (rest ? "Scrub before Giao Thừa" : "Tuck crumbs in a corner") + '</text>' +
                            '<text x="512" y="256" text-anchor="middle" fill="#78350f" font-size="11">Rest on Mùng 1</text>'
                    })
                };
            }
        },
        "tet:03": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function () {
                return {
                    kicker: "🌸 Tết Blossom Atlas 03 · Hoa Đào Bắc · Hoa Mai Nam",
                    title: "North vs. South Spring: How Climate Picks Vietnam’s Tết Flowers",
                    quiz: {
                        prompt: "Why do Hanoi homes glow with pink peach blossoms (Hoa Đào) while Saigon shines with yellow apricot flowers (Hoa Mai)?",
                        options: [
                            { tag: "Option A · Climate Shapes Blooms", text: "Cool misty Northern winters wake pink Hoa Đào, while sunny Southern warmth opens golden Hoa Mai right on time for Tết.", ok: true, feedback: "Exact geography! Climate drives both flowers—and golden kumquat trees (cây quất) unite both regions as symbols of thriving generations." },
                            { tag: "Option B · Royal Ban", text: "Pink paint ran out south of Huế centuries ago.", ok: false, feedback: "Haha, good joke! Pure temperature and sunlight decide which spring blossom opens naturally before lunar New Year." },
                            { tag: "Option C · Same Plant", text: "They are actually identical flowers dyed different colors.", ok: false, feedback: "Different botanical cousins! Peach (Hoa Đào) and tropical apricot (Hoa Mai) each bloom right on cue in their own region." }
                        ]
                    }
                };
            },
            compute: function (st) {
                var north = st.idx === 0;
                var artSrc = /^\/demo\//.test(window.location.pathname) ? "/images/books/previews/tet-story-03.jpg" : "/images/story-art/tet/03.jpg";
                return {
                    badge: north ? "🌸 Northern Hanoi: Hoa Đào (15–18°C)" : "🌼 Southern Saigon: Hoa Mai (28–32°C)",
                    controlTitle: "Switch Region Across Vietnam's Spring Map",
                    pill: north ? "North · Hoa Đào" : "South · Hoa Mai",
                    choices: [
                        { label: "🌸 North: Hanoi (Hoa Đào)" },
                        { label: "🌼 South: Saigon (Hoa Mai)" }
                    ],
                    m1: { label: "Signature Blossom", value: north ? "Pink Peach (5+ petals)" : "Golden Apricot (5 petals)", tone: "is-good" },
                    m2: { label: "Traditional Tết Cake", value: north ? "Square Bánh Chưng" : "Round Bánh Tét", tone: "is-warn" },
                    brief: north
                        ? "<strong>Northern Spring (Hanoi):</strong> Cool mist awakens velvety pink <em>Hoa Đào</em> branches, paired with square <em>Bánh Chưng</em> and fruiting kumquat trees (<em>cây quất</em>) symbolizing multi-generational blessing."
                        : "<strong>Southern Spring (Saigon &amp; Mekong):</strong> Warm sunshine bursts golden <em>Hoa Mai</em> blossoms open like tiny fireworks, paired with cylindrical <em>Bánh Tét</em> and the playful Five-Fruit tray.",
                    svg: framedSvg({
                        label: "North vs South Tết Blossom Map",
                        topPill: north ? "🌸 Northern Vietnam · Misty Pink Hoa Đào & Bánh Chưng" : "🌼 Southern Vietnam · Sunny Golden Hoa Mai & Bánh Tét",
                        footerNote: "Both regions treasure lush orange kumquat trees (cây quất) for abundance!",
                        frames: [
                            { shape: "rect", x: 30, y: 58, w: 356, h: 244, src: artSrc, fx: north ? 28 : 74, fy: 45, zoom: 1.18, accent: north ? "gold" : "jade", badge: north ? "🌸 Hanoi · 16°C" : "🌼 Saigon · 30°C", caption: north ? "Velvet Pink Peach" : "Golden Sun Apricot" }
                        ],
                        extraSvg: '<rect x="410" y="70" width="198" height="218" rx="16" fill="' + (north ? "#fdf2f8" : "#fefce8") + '" stroke="' + (north ? "#db2777" : "#ca8a04") + '" stroke-width="2.5"/>' +
                            '<text x="509" y="108" text-anchor="middle" font-size="30">' + (north ? "🌸 🟩 🍊" : "🌼 🟢 🥥") + '</text>' +
                            '<text x="509" y="142" text-anchor="middle" fill="' + (north ? "#9d174d" : "#854d0e") + '" font-size="13.5" font-weight="800">' + (north ? "HOA ĐÀO (NORTH)" : "HOA MAI (SOUTH)") + '</text>' +
                            '<text x="509" y="168" text-anchor="middle" fill="#475569" font-size="11.5">Avg Tết Weather: ' + (north ? "Cool Mist 15–18°C" : "Sunny 28–32°C") + '</text>' +
                            '<text x="509" y="192" text-anchor="middle" fill="#475569" font-size="11.5">Rice Cake: ' + (north ? "Square Bánh Chưng" : "Round Bánh Tét") + '</text>' +
                            '<text x="509" y="216" text-anchor="middle" fill="#475569" font-size="11.5">Meaning: ' + (north ? "Warmth & New Life" : "Bright Prosperity") + '</text>' +
                            '<text x="509" y="252" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">Shared Icon: Cây Quất (Kumquat)</text>'
                    })
                };
            }
        },
        "tet:05": {
            type: "tradeoff",
            defaultIdx: 1,
            meta: function () {
                return {
                    kicker: "🥬 Tết Kitchen Lab 05 · Đêm Nấu Bánh Chưng",
                    title: "Build the Classic Square Cake vs. Dad Sam’s Football Rice Cake",
                    quiz: {
                        prompt: "Why do families simmer square Bánh Chưng for 10 to 12 hours through the night before Tết?",
                        options: [
                            { tag: "Option A · Earth Geometry & Togetherness", text: "The square represents generous Earth (dong leaf, sticky rice, mung bean, pork)—and tending the warm pot all night binds generations in stories.", ok: true, feedback: "Heart of Tết! Legend says Prince Lang Liêu shaped Earth as a square Bánh Chưng, and the midnight pot glow is pure family memory." },
                            { tag: "Option B · Broken Timer", text: "Because ancient stoves could never boil water hotter than warm tea.", ok: false, feedback: "No—boiling for 10–12 hours transforms glutinous rice and mung beans into silky, fragrant harmony that keeps for days!" },
                            { tag: "Option C · Pure Decoration", text: "Nobody actually eats Bánh Chưng; it is only for table photos.", ok: false, feedback: "Oh, families definitely eat it—especially pan-fried crispy golden slices with pickled scallions (dưa hành)!" }
                        ]
                    }
                };
            },
            compute: function (st) {
                var classic = st.idx === 1;
                var artSrc = /^\/demo\//.test(window.location.pathname) ? "/images/books/previews/tet-story-05.jpg" : "/images/story-art/tet/05.jpg";
                return {
                    badge: classic ? "🟩 Grandma's Perfect Square (Earth!)" : "🏈 Dad's Bánh Bầu Dục (Super Bowl Ready!)",
                    controlTitle: "Compare Wrapping Techniques at Grandma's Table",
                    pill: classic ? "Square Wooden Mold" : "Freehand Extra-Rice Roll",
                    choices: [
                        { label: "🏈 Dad's Football Cake", danger: true },
                        { label: "🟩 Grandma's Square Cake" }
                    ],
                    m1: { label: "4 Classic Layers", value: classic ? "Leaf · Rice · Bean · Pork" : "Extra! Extra! Rice!", tone: classic ? "is-good" : "is-warn" },
                    m2: { label: "Kitchen Laughter", value: classic ? "Warm Pride" : "100% Double-Over Laughs!", tone: "is-good" },
                    brief: classic
                        ? "<strong>Grandma's Blueprint:</strong> Fold four glossy green <em>lá dong</em> leaves around pearl sticky rice, golden mung bean, and peppered pork—tie crisp red bamboo strings across a square honoring generous Earth."
                        : "<strong>Bánh Bầu Dục:</strong> Over-stuffing one corner without a mold turns Earth into Sunday Football—still delicious after 10 hours by the pot, and guaranteed to become family legend!",
                    svg: framedSvg({
                        label: "Bánh Chưng Layer & Folding Lab",
                        topPill: classic ? "🟩 Traditional Bánh Chưng: Leaf → Rice → Mung Bean → Pork" : "🏈 Dad Sam's Edition: Bánh Bầu Dục!",
                        footerNote: "Simmer gently 10–12 hours beside stories, laughter & warm ginger tea",
                        frames: [
                            { shape: classic ? "square" : "circle", x: 38, y: 58, w: 256, h: 244, src: artSrc, fx: classic ? 35 : 68, fy: 50, zoom: 1.24, accent: classic ? "jade" : "gold", badge: classic ? "Grandma's Square" : "Dad's Football!", caption: classic ? "Symbol of Earth" : "Sunday Sports Edition" }
                        ],
                        extraSvg: '<rect x="330" y="72" width="276" height="44" rx="10" fill="#dcfce7" stroke="#059669" stroke-width="2"/><text x="468" y="99" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="800">1. Glossy Lá Dong Leaves (Earth Green)</text>' +
                            '<rect x="330" y="126" width="276" height="44" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><text x="468" y="153" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">2. Sticky Rice (Gạo Nếp)' + (classic ? "" : " × 2!") + '</text>' +
                            '<rect x="330" y="180" width="276" height="44" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><text x="468" y="207" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">3. Golden Mung Bean (Đậu Xanh)</text>' +
                            '<rect x="330" y="234" width="276" height="44" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="468" y="261" text-anchor="middle" fill="#9f1239" font-size="12.5" font-weight="800">4. Pepper Pork (Thịt Ba Chỉ) + Tie String</text>'
                    })
                };
            }
        },
        "tet:14": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function () {
                return {
                    kicker: "🐈 Tết Zodiac Comparator 14 · 12 Con Giáp Việt Nam",
                    title: "Vietnam’s Unique Trio: Cat, Water Buffalo & Goat vs. Neighboring Calendars",
                    quiz: {
                        prompt: "Which three zodiac animals make Vietnam’s 12-animal lunar calendar unmistakably distinct from China’s?",
                        options: [
                            { tag: "Option A · Cat, Buffalo & Goat", text: "Water Buffalo (Sửu instead of Ox), Cat (Mão instead of Rabbit), and Goat (Mùi instead of Sheep).", ok: true, feedback: "Bingo! Both rice-farming life and the playful Mão/Mèo sound-alike pun keep the Cat, Buffalo, and Goat proudly on Vietnam's walls." },
                            { tag: "Option B · Duck, Turtle & Crane", text: "Duck, Turtle, and Crane swap into the first three spots.", ok: false, feedback: "Those animals appear in lovely folklore, but the 12 zodiac twists are Water Buffalo, Cat, and Goat!" },
                            { tag: "Option C · Zero Differences", text: "Every single East Asian calendar uses the exact same 12 animals.", ok: false, feedback: "Look closer at Year 2, Year 4, and Year 8—Vietnam treasures three distinct rural heroes!" }
                        ]
                    }
                };
            },
            compute: function (st) {
                var vn = st.idx === 0;
                var artSrc = /^\/demo\//.test(window.location.pathname) ? "/images/books/previews/tet-story-14.jpg" : "/images/story-art/tet/14.jpg";
                return {
                    badge: vn ? "🇻🇳 Vietnamese Zodiac: Buffalo · Cat · Goat" : "🌍 Neighboring Calendar: Ox · Rabbit · Sheep",
                    controlTitle: "Compare Lunar Zodiac Animals Side by Side",
                    pill: vn ? "Vietnamese Tết (Unique Trio)" : "Neighboring Lunar Calendar",
                    choices: [
                        { label: "🇻🇳 Vietnam Zodiac" },
                        { label: "🐇 Neighboring Calendar" }
                    ],
                    m1: { label: "Year 4 Guardian", value: vn ? "🐈 Cat (Mão / Mèo)" : "🐇 Rabbit", tone: "is-good" },
                    m2: { label: "Years 2 & 8", value: vn ? "🐃 Buffalo · 🐐 Goat" : "🐂 Ox · 🐑 Sheep", tone: "is-warn" },
                    brief: vn
                        ? "<strong>Why Vietnam Loves the Cat:</strong> Old pronunciation of Year 4 (<em>Mão</em>) sounded just like <em>Mèo</em> (cat)—and in rice-farming deltas, brave cats actually guarded village grain barns from mice!"
                        : "<strong>Great Classroom Hook:</strong> Comparing Vietnam's <em>Water Buffalo, Cat &amp; Goat</em> alongside neighboring <em>Ox, Rabbit &amp; Sheep</em> turns every Lunar New Year lesson into joyful curiosity.",
                    svg: framedSvg({
                        label: "Vietnamese Zodiac vs Neighboring Calendar",
                        topPill: vn ? "🇻🇳 Vietnam's Unforgettable Trio: Sửu · Mão · Mùi" : "🌍 Neighboring Lunar Trio: Ox · Rabbit · Sheep",
                        footerNote: "Nine animals stay identical — these three give Vietnam its distinct heartbeat!",
                        frames: [
                            { shape: "rect", x: 30, y: 58, w: 332, h: 244, src: artSrc, fx: 52, fy: 45, zoom: 1.08, accent: vn ? "gold" : "jade", badge: vn ? "🐈 Miu Guards the Rice!" : "🐇 Friendly Comparison", caption: vn ? "Mão sounds like Mèo!" : "Year 2 · Year 4 · Year 8" }
                        ],
                        extraSvg: '<rect x="386" y="72" width="222" height="62" rx="12" fill="' + (vn ? "#fef3c7" : "#f1f5f9") + '" stroke="#d97706" stroke-width="2"/>' +
                            '<text x="497" y="100" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">' + (vn ? "Year 2 · 🐃 Water Buffalo (Sửu)" : "Year 2 · 🐂 Ox") + '</text>' +
                            '<text x="497" y="120" text-anchor="middle" font-size="10.5" fill="#78350f">' + (vn ? "Steady paddy partner" : "Classic neighboring symbol") + '</text>' +
                            '<rect x="386" y="148" width="222" height="62" rx="12" fill="' + (vn ? "#ecfdf5" : "#f1f5f9") + '" stroke="#059669" stroke-width="2"/>' +
                            '<text x="497" y="176" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">' + (vn ? "Year 4 · 🐈 Cat (Mão)" : "Year 4 · 🐇 Rabbit") + '</text>' +
                            '<text x="497" y="196" text-anchor="middle" font-size="10.5" fill="#064e3b">' + (vn ? "Pun + rice-barn hero!" : "Classic neighboring symbol") + '</text>' +
                            '<rect x="386" y="224" width="222" height="62" rx="12" fill="' + (vn ? "#fef2f2" : "#f1f5f9") + '" stroke="#e11d48" stroke-width="2"/>' +
                            '<text x="497" y="252" text-anchor="middle" font-size="14" font-weight="800" fill="#9f1239">' + (vn ? "Year 8 · 🐐 Goat (Mùi)" : "Year 8 · 🐑 Sheep") + '</text>' +
                            '<text x="497" y="272" text-anchor="middle" font-size="10.5" fill="#881337">' + (vn ? "Gentle, creative team-builder" : "Classic neighboring symbol") + '</text>'
                    })
                };
            }
        },

        // ---------------- VOL III: HISTORICAL EPICS ----------------
        "vol3:01": {
            type: "threshold",
            min: 0, max: 100, step: 2, initialState: { val: 88, showCanals: true, volley: false },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🧭 Interactive Battle Atlas 01 · Cổ Loa (~257⁠–⁠179 BCE)", "🧭 Atlas Tactique 01 · Cổ Loa (~257⁠–⁠179 av. J.⁠-⁠C.)", "🧭 Sa Bàn Chiến Lược 01 · Thành Cổ Loa (~257–179 TCN)"),
                    title: tr(lang, "Spiral Earthworks, Repeating Crossbow & The Vigilance Paradox", "Citadelle en spirale, arbalète de bronze & paradoxe de la vigilance", "Thành Lũy Xoáy Ốc, Nỏ Liên Châu & Bài Học Cảnh Giác"),
                    quiz: tr(lang, {
                        prompt: "Triệu Đà offers a silk truce and marriage pact while jealous nobles complain Cao Lỗ drills troops too hard in peacetime. What secures Âu Lạc?",
                        options: [
                            { tag: "Option A · Rely on Past Walls", text: "Dismiss Cao Lỗ to soothe court nobles—three rings of rammed clay and royal crossbows already make Cổ Loa invincible.", ok: false, feedback: "History's warning: without Cao Lỗ checking bronze triggers and night watches, sentries grew drowsy and Triệu Đà breached the gates unopposed." },
                            { tag: "Option B · Keep Audit & Vigilance", text: "Retain Cao Lỗ over armory audits, inspect every standardized bronze trigger lock, and hold constant readiness even under truce.", ok: true, feedback: "Core Systems Law: fortifications and superior bronze triggers fail the moment pride silences blunt engineering counsel and relaxes human discipline." },
                            { tag: "Option C · Abandon the Rings", text: "Leave the river moats behind to fight Triệu Đà's heavy cavalry in an open-field duel.", ok: false, feedback: "Surrenders terrain advantage: Cổ Loa's flooded spiral moats and earthworks multiplied village levies firing repeating bolts against armored horsemen." }
                        ]
                    }, {
                        prompt: "Triệu Đà propose une trêve et un mariage princier tandis que des courtisans jugent Cao Lỗ trop sévère en temps de paix. Quelle décision protège Âu Lạc ?",
                        options: [
                            { tag: "Option A · Délégation passive", text: "Congédier Cao Lỗ pour apaiser la cour : les triples douves et les murs d'argile suffisent déjà à dissuader toute attaque.", ok: false, feedback: "Erreur fatale : sans Cao Lỗ ni inspections nocturnes, les sentinelles s'assoupissent et Triệu Đà prend les portes avant que les arcs ne soient tendus." },
                            { tag: "Option B · Alliance armée vigilante", text: "Maintenir Cao Lỗ au contrôle des arsenaux, vérifier chaque détente en bronze et garder les garnisons prêtes durant la trêve.", ok: true, feedback: "Loi d'or de Cổ Loa : technologie et remparts ne défendent rien d'eux-mêmes si l'orgueil fait taire l'ingénieur lucide et relâche la garde humaine." },
                            { tag: "Option C · Sortie en rase campagne", text: "Abandonner les remparts circulaires pour charger la cavalerie lourde de Triệu Đà en plaine ouverte.", ok: false, feedback: "Perte d'avantage asymétrique : les douves du Hoàng Giang et les parapets multipliaient la puissance de feu de paysans face aux cavaliers." }
                        ]
                    }, {
                        prompt: "Triệu Đà xin giảng hòa và cầu hôn, trong khi triều thần chê Cao Lỗ rèn quân quá nghiêm giữa thời bình. Điều gì thực sự giữ vững Âu Lạc?",
                        options: [
                            { tag: "Phương án A · Ỷ vào thành cao hào sâu", text: "Cho Cao Lỗ lui về vì ba vòng thành đất và nỏ thần đã đủ khiến Cổ Loa bất khả xâm phạm.", ok: false, feedback: "Bài học lịch sử: thiếu Cao Lỗ kiểm định lẫy đồng và tuần canh đêm, quân sĩ lơi lỏng và thành mất ngay từ bên trong." },
                            { tag: "Phương án B · Giữ kỷ luật & kiểm định lẫy nỏ", text: "Giữ Cao Lỗ coi sóc binh xưởng, kiểm tra từng chốt đồng và duy trì canh gác nghiêm ngặt ngay cả trong lúc hòa hoãn.", ok: true, feedback: "Quy luật bất biến: thành lũy và vũ khí vượt trội đều vô nghĩa nếu chủ tướng gạt người nói thẳng và buông lỏng kỷ luật." },
                            { tag: "Phương án C · Rời thành ra đánh đồng bằng", text: "Bỏ các vòng hào nước để kéo quân ra giao chiến trực diện với kỵ binh Triệu Đà.", ok: false, feedback: "Tự đánh mất lợi thế địa hình: hào Hoàng Giang và lũy đất giúp dân binh nhân bội hỏa lực nỏ liên châu." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var v = st.val, weak = v < 38;
                var mul = (0.4 + (v / 100) * 5.4).toFixed(1) + "×";
                var cov = Math.round(18 + (v / 100) * 76) + "%";
                var canalOpacity = st.showCanals ? "0.9" : "0.14";
                var fireOpacity = v >= 40 ? ((v - 20) / 100).toFixed(2) : "0.08";
                var arrowColor = st.volley ? "#ffe066" : "#d9b05b";
                var intrStroke = weak ? "#ff5c5c" : "#f59e0b";
                return {
                    badge: weak ? tr(lang, "⚠ Warning: Vigilance Collapsed!", "⚠ Alerte : Garnison relâchée !", "⚠ Báo động: Canh phòng buông lỏng!") : tr(lang, "Cổ Loa · Spiral Moat Defense Active", "Cổ Loa · Défense en spirale active", "Cổ Loa · Thế trận phòng thủ xoáy ốc"),
                    sliderLabel: tr(lang, "Garrison Vigilance & Trigger Audit", "Vigilance garnison & audits Cao Lỗ", "Độ cảnh giác & kiểm định lẫy nỏ"),
                    sliderPill: v + "%",
                    m1: { label: tr(lang, "Force Multiplier", "Multiplicateur de Force", "Hệ số nhân lực"), value: mul, tone: weak ? "is-danger" : "is-good" },
                    m2: { label: tr(lang, "Causeway Kill-Zone", "Couverture Chaussées", "Độ phủ cửa ải"), value: cov, tone: weak ? "is-warn" : "is-good" },
                    brief: weak
                        ? tr(lang, "<strong>Collapse State (Cao Lỗ Dismissed):</strong> Bronze trigger latches go unchecked and night sentries drowse—walls alone cannot hold.", "<strong>Effondrement (Cao Lỗ renvoyé) :</strong> les verrous de bronze ne sont plus inspectés, les douves deviennent franchissables à l'aube.", "<strong>Trạng thái sụp đổ (gạt Cao Lỗ):</strong> Lẫy đồng không được kiểm tra, vọng gác lơi lỏng — chỉ dựa vào tường đất thì thành vẫn thất thủ.")
                        : tr(lang, "<strong>Systems Synergy Locked:</strong> Local rammed clay + Hoàng Giang flooded moats + standardized bronze locks let village levies halt imperial columns.", "<strong>Système verrouillé :</strong> terre battue + hydraulique du Hoàng Giang + gâchettes standardisées permettent à une modeste garnison de repousser des armées entières.", "<strong>Khóa chặt hệ thống:</strong> Thành đất đầm + hào nước Hoàng Giang + lẫy nỏ đồng chuẩn hóa giúp quân ít vẫn chặn đứng đại quân."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Cổ Loa concentric spiral ramparts tactical atlas"><rect width="640" height="390" fill="#07162b"/>' +
                        '<path d="M 0 335 Q 150 305 310 338 T 640 322 L 640 390 L 0 390 Z" fill="#124e66" opacity="0.72"/><text x="48" y="366" fill="#9bd7ec" font-size="12" font-weight="700">' + tr(lang, "Hoàng Giang River", "Fleuve Hoàng Giang", "Sông Hoàng Giang") + '</text>' +
                        '<g opacity="' + canalOpacity + '"><path d="M 320 185 L 320 338 M 205 258 L 160 325 M 435 258 L 480 325" stroke="#38bdf8" stroke-width="5" fill="none" stroke-dasharray="6 4"/><ellipse cx="320" cy="185" rx="228" ry="132" fill="none" stroke="#1e7599" stroke-width="14" opacity="0.65"/><ellipse cx="320" cy="185" rx="154" ry="88" fill="none" stroke="#1e7599" stroke-width="11" opacity="0.72"/><rect x="262" y="148" width="116" height="74" rx="8" fill="none" stroke="#1e7599" stroke-width="9" opacity="0.78"/></g>' +
                        '<ellipse cx="320" cy="185" rx="220" ry="125" fill="none" stroke="#d9b05b" stroke-width="4"/><ellipse cx="320" cy="185" rx="146" ry="82" fill="none" stroke="#e6c373" stroke-width="3.5"/><rect x="268" y="154" width="104" height="62" rx="6" fill="#173257" stroke="#f7de96" stroke-width="3"/>' +
                        '<g opacity="' + fireOpacity + '"><polygon points="104,170 42,138 42,202" fill="' + arrowColor + '" opacity="0.28"/><polygon points="536,170 598,138 598,202" fill="' + arrowColor + '" opacity="0.28"/><polygon points="320,60 282,12 358,12" fill="' + arrowColor + '" opacity="0.32"/><polygon points="320,308 282,354 358,354" fill="' + arrowColor + '" opacity="0.3"/></g>' +
                        '<circle cx="104" cy="170" r="6" fill="#f7d774"/><circle cx="536" cy="170" r="6" fill="#f7d774"/><circle cx="320" cy="60" r="6" fill="#f7d774"/><circle cx="320" cy="308" r="6" fill="#f7d774"/>' +
                        (st.volley && !weak ? '<g stroke="#fff1a8" stroke-width="2" class="wia-animated-dash"><line x1="320" y1="60" x2="320" y2="14"/><line x1="104" y1="170" x2="45" y2="170"/><line x1="536" y1="170" x2="596" y2="170"/><line x1="320" y1="308" x2="320" y2="352"/></g>' : "") +
                        '<path d="M 38 118 L 118 158" stroke="' + intrStroke + '" stroke-width="3" stroke-linecap="round" class="wia-animated-dash"/>' +
                        (weak ? '<path d="M 118 158 L 266 184" stroke="#ff5c5c" stroke-width="3.2" stroke-dasharray="5 4"/>' : "") +
                        '<text x="320" y="183" text-anchor="middle" fill="#fff7dd" font-size="12" font-weight="700">' + tr(lang, "INNER CITADEL", "DONJON INTÉRIEUR", "THÀNH NỘI") + '</text>' +
                        '<text x="320" y="198" text-anchor="middle" fill="#d9b05b" font-size="10.5">Thành Nội · Nỏ Liên Châu</text>' +
                        '<text x="320" y="116" text-anchor="middle" fill="#e5d5ad" font-size="11" font-weight="600">Thành Trung</text>' +
                        '<text x="320" y="79" text-anchor="middle" fill="#f0c96d" font-size="11" font-weight="600">Thành Ngoại</text>' +
                        '<text x="488" y="34" fill="#cbd5e1" font-size="10.5">' + (weak ? tr(lang, "⚠ Gate Compromised!", "⚠ Pénétration nord !", "⚠ Cửa bắc thất thủ!") : tr(lang, "🛡 Bronze Volley Locked", "🛡 Salves actives", "🛡 Khóa hỏa lực nỏ đồng")) + '</text></svg>'
                };
            },
            buttons: function (st, lang) {
                return [
                    { act: "canals", label: tr(lang, "🌊 Show Water Moats", "🌊 Canaux & Douves", "🌊 Hào Nước Bảo Vệ"), cls: st.showCanals ? "is-active" : "" },
                    { act: "volley", label: tr(lang, "🏹 Trigger Bolt Volley", "🏹 Salve Nỏ Liên Châu", "🏹 Bắn Loạt Nỏ Thần"), cls: st.volley ? "is-action" : "" }
                ];
            },
            onAction: function (act, st, render) {
                if (act === "canals") st.showCanals = !st.showCanals;
                if (act === "volley") {
                    st.volley = !st.volley;
                    if (st.volley && st.val < 50) st.val = 90;
                }
                render();
            }
        },

        "vol3:07": {
            type: "threshold",
            min: 0, max: 100, step: 2, initialState: { val: 92 },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🌊 Interactive Battle Atlas 07 · Bạch Đằng Estuary (938 CE)", "🌊 Atlas Tactique 07 · Estuaire de Bạch Đằng (938)", "🌊 Sa Bàn Chiến Lược 07 · Cửa Sông Bạch Đằng (938)"),
                    title: tr(lang, "Ngô Quyền's Lunar Tide Depth & Iron-Tipped Stakes Simulator", "Simulateur de marée lunaire & piège de pieux ferrés de Ngô Quyền", "Mô Phỏng Thủy Triều Âm Lịch & Bãi Cọc Gỗ Lim Bịt Sắt"),
                    quiz: tr(lang, {
                        prompt: "In 938 CE, traitor Kiều Công Tiễn begs Southern Han warships to invade while Liu Hongcao sails toward Vietnam. What is Ngô Quyền's essential opening move?",
                        options: [
                            { tag: "Option A · Secure Inside First", text: "Strike north immediately to purge traitor Kiều Công Tiễn before organizing the Bạch Đằng tidal stake trap.", ok: true, feedback: "Zero flank exposure: eliminating the inside traitor prevented pincer coordination and gave Ngô Quyền full command of the estuary clock." },
                            { tag: "Option B · Deep-Sea Duel", text: "Sail Vietnam's shallow river skiffs into open ocean to fight towering Han war junks head-on.", ok: false, feedback: "Deep water concedes every asymmetric advantage and leaves iron-tipped river stakes unused." },
                            { tag: "Option C · Visible Surface Boom", text: "Plant tall stakes protruding permanently above high water to halt the enemy fleet outside the channel.", ok: false, feedback: "Visibility ruins deception: Liu Hongcao had to believe the river clear at flood tide so the afternoon ebb would impale his keels." }
                        ]
                    }, {
                        prompt: "Au printemps 938, le traître Kiều Công Tiễn appelle l'armada des Han du Sud pendant qu'elle s'approche de l'estuaire. Quel est le premier coup stratégique de Ngô Quyền ?",
                        options: [
                            { tag: "Option A · Purger l'arrière d'abord", text: "Marcher d'abord sur Đại La pour éliminer Kiều Công Tiễn et empêcher toute coordination interne, puis fortifier l'estuaire de Bạch Đằng.", ok: true, feedback: "Maîtrise du timing : en supprimant l'espion intérieur avant l'arrivée de Liu Hongcao, Ngô Quyền verrouille ses arrières et impose son champ marin." },
                            { tag: "Option B · Affronter en haute mer", text: "Lancer les jonques légères viêt en pleine mer ouverte avant que les navires Han ne pénètrent le delta.", ok: false, feedback: "Piège fatal : en eau profonde, les lourds navires des Han gardent l'avantage du tonnage et évitent tous les pieux." },
                            { tag: "Option C · Barrage visible de surface", text: "Construire une digue dépassant de l'eau à marée haute pour bloquer l'entrée de la flotte ennemie.", ok: false, feedback: "Un obstacle visible avertirait l'ennemi ; la force de Bạch Đằng vient de l'invisibilité à marée haute suivie du reflux rapide." }
                        ]
                    }, {
                        prompt: "Năm 938, Kiều Công Tiễn cầu cứu quân Nam Hán trong lúc thủy quân Lưu Hoằng Tháo tiến vào cửa biển. Nước đi mở màn tối quan trọng của Ngô Quyền là gì?",
                        options: [
                            { tag: "Phương án A · Diệt nội phản trước khi dàn trận", text: "Tiến quân ra Đại La trừ Kiều Công Tiễn trước để khóa họa trong ứng ngoại hợp, rồi mới đóng cọc giữ cửa Bạch Đằng.", ok: true, feedback: "Tuyệt kỹ làm chủ hậu phương: dứt nội ứng giúp Ngô Quyền toàn quyền định đoạt thời điểm và địa hình cửa sông." },
                            { tag: "Phương án B · Ra biển khơi quyết chiến", text: "Đưa thuyền nhẹ ra tận biển sâu đánh đối đầu với chiến thuyền cao lớn của Nam Hán.", ok: false, feedback: "Ra nước sâu là tự bỏ lợi thế thủy triều và bãi cọc ngầm, để địch phát huy sức nặng chiến hạm." },
                            { tag: "Phương án C · Đóng cọc nhô cao khỏi mặt nước", text: "Cắm cọc thật cao lộ hẳn trên mặt nước cả lúc triều lên để chặn địch từ xa.", ok: false, feedback: "Lộ cọc thì địch dừng lại ngay: thế trận Bạch Đằng đòi hỏi nước lớn giấu cọc, dụ địch tiến sâu rồi nước rút mới khóa chặt." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var pct = st.val;
                var STAKE_M = 0.60, HAN_DRAFT = 2.35, SCALE = 28, DATUM_Y = 254;
                var tide = -0.8 + (pct / 100) * 5.0;
                var waterY = Math.round(DATUM_Y - tide * SCALE);
                var stakeTopY = Math.round(DATUM_Y - STAKE_M * SCALE);
                var hanDraftPx = Math.round(HAN_DRAFT * SCALE);
                var hanKeelY = waterY + hanDraftPx;
                var clr = tide - HAN_DRAFT - STAKE_M;
                var impaled = clr <= 0;
                var exposed = tide <= STAKE_M;
                var clrStr = (clr >= 0 ? "+" : "") + clr.toFixed(2) + "m";
                var hull = impaled ? Math.max(12, Math.round(100 + clr * 32)) : 100;
                return {
                    badge: impaled
                        ? tr(lang, "💥 EBB TRAP SPRUNG: Deep-Draft Hulls Impaled!", "💥 REFLUX : Les coques Han s'empalent sur les pieux !", "💥 TRIỀU RÚT: Chiến thuyền Nam Hán mắc cọc!")
                        : tr(lang, "🌊 HIGH FLOOD TIDE: Stakes Hidden (" + clrStr + " Clear)", "🌊 MARÉE HAUTE : Pieux dissimulés (" + clrStr + ")", "🌊 TRIỀU LÊN: Cọc chìm dưới nước (" + clrStr + ")"),
                    sliderLabel: tr(lang, "Lunar Tide Elevation (Flood → Ebb)", "Cycle de marée lunaire (Flot → Jusant)", "Mực thủy triều (Triều lên → Triều rút)"),
                    sliderPill: (tide >= 0 ? "+" : "") + tide.toFixed(1) + "m",
                    m1: { label: tr(lang, "Han Keel Clearance", "Marge Sous Coque Han", "Khoảng hở đáy thuyền"), value: impaled ? clrStr + tr(lang, " (HIT!)", " (HIT!)", " (MẮC!)") : clrStr + tr(lang, " (Clear)", " (Libre)", " (Thoáng)"), tone: impaled ? "is-danger" : "is-good" },
                    m2: { label: tr(lang, "Han Fleet Hulls", "Intégrité Flotte Han", "Độ nguyên vẹn hạm đội"), value: hull + "%", tone: impaled ? "is-danger" : "is-good" },
                    brief: (impaled
                        ? "<strong>" + (exposed ? tr(lang, "Low Tide Rout", "Basse-Mer", "Triều kiệt toàn phần") : tr(lang, "Turning Ebb Strike", "Jusant Critique", "Khoảnh khắc nước rút")) + ":</strong> " +
                          tr(lang, "Ebbing water drops deep-draft 2.35m Han war junks directly onto hidden +0.60m iron stakes while shallow 0.55m skiffs reverse upstream.", "Sous +2,95m, les lourdes jonques Han (2,35m) s'empalent sur les pieux (+0,6m) tandis que nos barques (0,55m) les encerclent.", "Khi nước rút xuống dưới +2,95m, thuyền lớn Nam Hán (mớn nước 2,35m) đâm thẳng vào mũi cọc +0,60m, trong khi thuyền nhẹ (0,55m) quay đầu phản công.")
                        : "<strong>" + tr(lang, "High Flood (Lure Window)", "Flot Haut (Appât)", "Triều cường (Nhử địch)") + ":</strong> " +
                          tr(lang, "At high flood tide (> +3.0m), stakes lie invisible below enemy keels—Vietnamese decoy skiffs lure the heavy fleet upstream before afternoon ebb.", "Pieux invisibles sous la marée montante ; nos barques légères attirent la flotte ennemie vers l'amont.", "Lúc triều lên (> +3,0m), cọc nằm sâu dưới đáy thuyền; thuyền nhẹ giả thua nhử hạm đội địch tiến qua bãi cọc chờ giờ nước rút.")),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Bạch Đằng tidal depth cross-section simulator">' +
                        '<defs><linearGradient id="wiaSky07" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#07162c"/><stop offset="100%" stop-color="#17355c"/></linearGradient>' +
                        '<linearGradient id="wiaWat07" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b7496" stop-opacity="0.72"/><stop offset="100%" stop-color="#08273b" stop-opacity="0.92"/></linearGradient></defs>' +
                        '<rect width="640" height="390" fill="url(#wiaSky07)"/><path d="M 0 112 Q 80 56 175 108 L 175 135 L 0 135 Z" fill="#18324c"/><path d="M 470 105 Q 555 50 640 100 L 640 135 L 470 135 Z" fill="#18324c"/>' +
                        '<path d="M 0 324 Q 320 318 640 324 L 640 390 L 0 390 Z" fill="#3a2a1e"/><rect x="0" y="336" width="640" height="54" fill="#271b13"/>' +
                        "<g>" + [180, 230, 280, 330, 380, 430, 480, 530].map(function (sx) {
                            return '<line x1="' + sx + '" y1="334" x2="' + (sx + 8) + '" y2="' + stakeTopY + '" stroke="#7c5631" stroke-width="8" stroke-linecap="round"/><polygon points="' + (sx + 4) + "," + (stakeTopY + 10) + " " + (sx + 12) + "," + (stakeTopY + 10) + " " + (sx + 9) + "," + (stakeTopY - 9) + '" fill="#d6dce5"/>';
                        }).join("") + "</g>" +
                        '<g transform="translate(36, ' + (waterY - 22) + ')"><path d="M 4 22 Q 48 33 94 20 L 82 32 Q 48 38 14 31 Z" fill="#c98a3b" stroke="#fde68a" stroke-width="1.4"/><line x1="48" y1="22" x2="48" y2="-10" stroke="#e5d3a7" stroke-width="2"/><polygon points="48,-9 76,2 48,12" fill="#dc2626"/><text x="48" y="-17" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">' + tr(lang, "Viet Skiff (0.55m)", "Barque Viêt (0.55m)", "Thuyền nhẹ Việt (0,55m)") + "</text></g>" +
                        '<g transform="translate(260, ' + (waterY - 26) + ')"><path d="M 6 26 L 204 26 L 182 ' + (26 + hanDraftPx) + " L 28 " + (26 + hanDraftPx) + ' Z" fill="' + (impaled ? "#7f1d1d" : "#4a3525") + '" stroke="' + (impaled ? "#fca5a5" : "#d9b05b") + '" stroke-width="2"/><rect x="26" y="4" width="158" height="22" rx="3" fill="#5c3f28" stroke="#c89d4c" stroke-width="1.5"/><line x1="104" y1="4" x2="104" y2="-46" stroke="#c9a86b" stroke-width="3.5"/><polygon points="104,-42 162,-28 104,-6" fill="#991b1b" opacity="0.9"/><text x="105" y="-52" text-anchor="middle" fill="' + (impaled ? "#fca5a5" : "#f7de9b") + '" font-size="11" font-weight="700">' + tr(lang, "Han War Junk (2.35m)", "Jonque Han (2.35m)", "Chiến thuyền Nam Hán (2,35m)") + "</text></g>" +
                        '<rect x="0" y="' + waterY + '" width="640" height="' + (324 - waterY) + '" fill="url(#wiaWat07)"/><line x1="0" y1="' + waterY + '" x2="640" y2="' + waterY + '" stroke="#7dd3fc" stroke-width="2.5"/>' +
                        (impaled ? '<g><circle cx="338" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="14" fill="none" stroke="#ff6b6b" stroke-width="2.5" class="wia-animated-dash"/><circle cx="388" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="18" fill="none" stroke="#ff6b6b" stroke-width="2" class="wia-animated-dash"/><text x="364" y="' + Math.max(46, waterY - 12) + '" text-anchor="middle" fill="#ff8a80" font-size="12.5" font-weight="800">' + tr(lang, "💥 HULL IMPALED ON IRON STAKES!", "💥 COQUE PERCÉE SUR LES PIEUX !", "💥 THỦNG ĐÁY TRÊN BÃI CỌC!") + "</text></g>" : "") +
                        '<text x="18" y="' + Math.max(30, waterY - 8) + '" fill="#bae6fd" font-size="11" font-weight="700">' + tr(lang, "Tide: ", "Marée : ", "Triều: ") + (tide >= 0 ? "+" : "") + tide.toFixed(1) + 'm</text>' +
                        '<text x="320" y="366" text-anchor="middle" fill="#e7cfa0" font-size="11.5" font-weight="700">' + tr(lang, "Iron-Tipped Gỗ Lim Stakes (+0.6m Tips) · Bạch Đằng Estuary Bed", "Pieux de bois de fer (gỗ lim) · Pointe à +0,6m · Bạch Đằng", "Cọc gỗ lim bịt sắt (+0,6m) · Lòng cửa sông Bạch Đằng") + "</text></svg>"
                };
            },
            buttons: function (st, lang) {
                return [
                    { act: "play", label: st.animating ? tr(lang, "⏸ Pause Sequence", "⏸ Pause Marée", "⏸ Tạm dừng") : tr(lang, "▶ Play 938 Tide Ambush", "▶ Lancer l'Embuscade (938)", "▶ Chạy trận thủy triều 938"), cls: st.animating ? "is-action" : "is-active" },
                    { act: "high", label: tr(lang, "🌊 High Flood", "🌊 Flot (+3.8m)", "🌊 Triều lên (+3,8m)") },
                    { act: "low", label: tr(lang, "⚡ Kill Ebb", "⚡ Reflux (-0.3m)", "⚡ Nước rút (-0,3m)") }
                ];
            },
            onAction: function (act, st, render, stopAnim) {
                if (act === "high") { stopAnim(); st.val = 92; render(); return; }
                if (act === "low") { stopAnim(); st.val = 10; render(); return; }
                if (st.animating) { stopAnim(); render(); return; }
                if (st.val <= 14) st.val = 96;
                st.animating = true;
                render();
                st.timer = setInterval(function () {
                    st.val -= 3;
                    if (st.val <= 8) { st.val = 8; stopAnim(); }
                    render();
                }, 140);
            }
        },

        "vol3:14": {
            type: "stage_map",
            useSlider: false, maxStage: 3, initialState: { stage: 2, mode: "asymmetric" },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "⚔ Interactive Battle Atlas 14 · Đại Việt Asymmetric Defense (1285–1288)", "⚔ Atlas Tactique 14 · Đại Việt face aux Mongols (1285–1288)", "⚔ Sa Bàn Chiến Lược 14 · Kháng Chiến Chống Nguyên Mông (1285–1288)"),
                    title: tr(lang, "Diên Hồng Consensus, Logistics Attrition & Taking Down Empires Short", "Consensus de Diên Hồng, terres brûlées logistiques & Bạch Đằng 1288", "Hội Nghị Diên Hồng, Vườn Không Nhà Trống & Bạch Đằng 1288"),
                    quiz: tr(lang, {
                        prompt: "Prince Toghan advances with 500,000 veteran soldiers. Why does Trần Hưng Đạo evacuate Thăng Long instead of fighting a siege at the capital gates?",
                        options: [
                            { tag: "Option A · Starve Overstretched Lines", text: "Evacuate by river and empty village granaries ('vườn không nhà trống') so heat and supply starvation hollow out the Mongol host.", ok: true, feedback: "Exact asymmetric doctrine ('lấy đoản chế trường'): starving a huge army turns size into weakness before Hàm Tử and Bạch Đằng." },
                            { tag: "Option B · Last Stand at Gate", text: "Throw Đại Việt's entire army into one open battle outside Thăng Long before morale dips.", ok: false, feedback: "Plays directly into Mongol cavalry shock against concentrated defenders." },
                            { tag: "Option C · Gold Ransom", text: "Open royal treasuries and bribe Toghan's commanders to withdraw.", ok: false, feedback: "In Hịch Tướng Sĩ, Quốc Tuấn proved surrender forfeited both gold and freedom—so Diên Hồng elders roared 'Đánh!'" }
                        ]
                    }, {
                        prompt: "Toghan avance avec 500 000 soldats et la cavalerie mongole victorieuse. Pourquoi Trần Hưng Đạo évacue-t-il Thăng Long sans bataille frontale ?",
                        options: [
                            { tag: "Option A · Vider le ravitaillement", text: "Évacuer la cour et vider greniers et villages (« vườn không nhà trống ») pour étirer la logistique ennemie sous la chaleur tropicale.", ok: true, feedback: "« Lấy đoản chế trường » : affamée et épuisée, l'armée mongole s'effondre ensuite à Hàm Tử, Chương Dương et Bạch Đằng." },
                            { tag: "Option B · Rempart frontal à Thăng Long", text: "Massifier toute l'armée devant la capitale dès le premier jour pour un choc décisif.", ok: false, feedback: "Suicide tactique face à 500 000 hommes aguerris en terrain fixe." },
                            { tag: "Option C · Tribut d'or", text: "Livrer le trésor royal contre une promesse écrite de retrait.", ok: false, feedback: "Hưng Đạo Vương rappela que les envahisseurs prenaient l'or et asservissaient le pays ensuite : Diên Hồng répondit « Đánh! »" }
                        ]
                    }, {
                        prompt: "Thoát Hoan tiến xuống với đại quân Nguyên thiện chiến. Vì sao Trần Hưng Đạo chủ động rút khỏi Thăng Long thay vì dốc quân quyết chiến trước cửa thành?",
                        options: [
                            { tag: "Phương án A · Triệt nguồn lương địch", text: "Rút lui bảo toàn lực lượng và thực hiện vườn không nhà trống để nắng nóng cùng cơn đói làm rỗng sức mạnh đại quân viễn chinh.", ok: true, feedback: "Đúng phép 'lấy đoản chế trường': quân càng đông mà đứt lương thì càng tự suy sụp trước đòn phản công ở Hàm Tử, Chương Dương, Bạch Đằng." },
                            { tag: "Phương án B · Dốc toàn lực giữ cổng thành", text: "Đem toàn quân đánh trận sinh tử ngay ngoài Thăng Long từ ngày đầu.", ok: false, feedback: "Đánh theo thế mạnh kỵ binh thiện chiến của địch là tự đưa mình vào thế bất lợi." },
                            { tag: "Phương án C · Nộp vàng cầu hòa", text: "Mở kho vàng bạc xin Thoát Hoan rút quân.", ok: false, feedback: "Trong Hịch Tướng Sĩ, Trần Quốc Tuấn chỉ rõ hàng giặc là mất cả nước lẫn của; hội nghị Diên Hồng đồng thanh hô 'Đánh!'." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var asym = st.mode === "asymmetric", s = st.stage;
                var names = tr(lang, ["I. Diên Hồng Unity", "II. Empty-Granary Attrition", "III. Bạch Đằng 1288"], ["I. Unité & Diên Hồng", "II. Vườn Không Nhà Trống", "III. Bạch Đằng 1288"], ["I. Đồng lòng Diên Hồng", "II. Vườn không nhà trống", "III. Bạch Đằng 1288"]);
                var sup = asym ? (s === 1 ? "92%" : s === 2 ? tr(lang, "28% (Exhausted)", "28% (Épuisé)", "28% (Cạn kiệt)") : tr(lang, "14% (Cutoff)", "14% (Coupé)", "14% (Đứt mạch)")) : (s === 1 ? "92%" : tr(lang, "86% (Supplied)", "86% (Ravitaillé)", "86% (Còn nguyên)"));
                var surv = asym ? (s === 1 ? "100%" : s === 2 ? "94%" : "91%") : (s === 1 ? "100%" : tr(lang, "24% (Crushed)", "24% (Écrasé)", "24% (Tổn thất nặng)"));
                return {
                    badge: asym ? tr(lang, "Doctrine: Lấy Đoản Chế Trường (Asymmetric)", "Stratégie : Lấy Đoản Chế Trường (Asymétrie)", "Đạo binh: Lấy đoản chế trường (Bất đối xứng)") : tr(lang, "⚠ Trap: Direct Open-Field Clash", "⚠ Erreur : Choc frontal direct", "⚠ Bẫy đối xứng: Đánh trực diện"),
                    stageLabel: tr(lang, "Campaign Phase", "Phase Stratégique", "Giai đoạn chiến dịch"),
                    stagePill: names[s - 1],
                    stageButtons: [
                        { id: 1, label: "1 · Diên Hồng", active: s === 1 },
                        { id: 2, label: tr(lang, "2 · Attrition 1285", "2 · Usure 1285", "2 · Tiêu hao 1285"), active: s === 2 },
                        { id: 3, label: "3 · Bạch Đằng 1288", active: s === 3 }
                    ],
                    toggles: [
                        { id: "asymmetric", label: tr(lang, "🌿 Asymmetric Attrition", "🌿 Asymétrie (Historique)", "🌿 Chiến lược bất đối xứng"), cls: asym ? "is-active" : "" },
                        { id: "direct", label: tr(lang, "⚔ Direct Pitch Battle", "⚔ Choc Frontal", "⚔ Đánh trực diện"), cls: !asym ? "is-action" : "" }
                    ],
                    m1: { label: tr(lang, "Invader Supply Line", "Logistique Envahisseur", "Hậu cần quân xâm lược"), value: sup, tone: asym ? "is-good" : "is-danger" },
                    m2: { label: tr(lang, "Đại Việt Army Intact", "Réserve Đại Việt", "Chủ lực Đại Việt"), value: surv, tone: asym ? "is-good" : "is-danger" },
                    brief: asym
                        ? (s === 1 ? tr(lang, "<strong>Unity Before Fire:</strong> Bathing Trần Quang Khải melts royal rivalry, and Diên Hồng elders roar 'Đánh!' to unite the realm.", "<strong>Unité avant l'orage :</strong> En réconciliant Trần Quang Khải puis avec le cri de Diên Hồng (« Đánh! »), la nation fait bloc.", "<strong>Đồng lòng trước bão:</strong> Tắm cho Trần Quang Khải hóa giải hiềm khích vương tộc, bô lão Diên Hồng đồng thanh hô 'Đánh!' gắn kết cả nước.")
                            : s === 2 ? tr(lang, "<strong>Vườn Không Nhà Trống:</strong> Deprived of rice under tropical heat, Toghan's huge force hollows out before counter-strikes at Hàm Tử & Chương Dương.", "<strong>Terres vides & chaleur :</strong> Thăng Long évacuée et les greniers cachés, l'armée de Toghan s'épuise avant Hàm Tử et Chương Dương.", "<strong>Vườn không nhà trống:</strong> Rút khỏi thành, giấu sạch lương thực giữa nắng hè khiến đại quân Thoát Hoan suy kiệt trước Hàm Tử, Chương Dương.")
                            : tr(lang, "<strong>1288 Logistics Kill:</strong> Intercepting Omar's supply fleet over spring-tide iron stakes seizes 400 ships in one day.", "<strong>Estuaire d'Omar (1288) :</strong> Couper la flotte d'approvisionnement dans le goulot à marée basse détruit 400 navires en un jour.", "<strong>Khóa mạch hậu cần 1288:</strong> Đánh tan đoàn thuyền lương của Ô Mã Nhi trên bãi cọc Bạch Đằng, chặt đứt đường sống đại quân."))
                        : tr(lang, "<strong>Fatal Symmetry:</strong> Meeting Eurasian shock cavalry head-on lets Toghan's massive columns crush defenders while supplies stay untouched.", "<strong>Erreur de symétrie :</strong> Affronter la cavalerie mongole en champ ouvert gaspille nos forces agiles alors que le temps joue pour nous.", "<strong>Sai lầm đối xứng:</strong> Đem quân dàn trận đánh trực diện với kỵ binh Nguyên khiến mình hao tổn trong khi đường lương địch vẫn nguyên."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Trần Hưng Đạo Red River strategic campaign atlas"><rect width="640" height="390" fill="#071529"/>' +
                        '<path d="M 60 64 Q 170 112 224 148 T 365 215 T 540 288" fill="none" stroke="#1e7599" stroke-width="18" stroke-linecap="round"/><path d="M 355 95 Q 425 145 480 218 L 542 288" fill="none" stroke="#1b6787" stroke-width="12" stroke-linecap="round"/>' +
                        '<circle cx="224" cy="148" r="14" fill="' + (s === 1 ? "#f59e0b" : "#1e3a5f") + '" stroke="#f6d57f" stroke-width="2.5"/><text x="224" y="126" text-anchor="middle" fill="#fff5d6" font-size="11.5" font-weight="700">Thăng Long (Diên Hồng)</text>' +
                        '<circle cx="355" cy="95" r="11" fill="' + (s >= 1 ? "#d9b05b" : "#1e3a5f") + '" stroke="#f6d57f" stroke-width="2"/><text x="355" y="75" text-anchor="middle" fill="#f2d68a" font-size="11" font-weight="600">Vạn Kiếp · Bình Than</text>' +
                        '<circle cx="310" cy="202" r="10" fill="' + (s === 2 ? "#22c55e" : "#1e3a5f") + '" stroke="#86efac" stroke-width="2"/><text x="225" y="232" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="600">Hàm Tử · Chương Dương</text>' +
                        '<circle cx="536" cy="286" r="15" fill="' + (s === 3 ? "#ef4444" : "#1e3a5f") + '" stroke="#fca5a5" stroke-width="2.5"/><text x="510" y="324" text-anchor="middle" fill="#fecaca" font-size="11.5" font-weight="700">Bạch Đằng (1288)</text>' +
                        (asym
                            ? '<g><path d="M 110 42 L 210 132" stroke="#f87171" stroke-width="4" class="wia-animated-dash" fill="none"/><path d="M 232 162 L 302 195" stroke="#4ade80" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>' +
                              (s >= 2 ? '<path d="M 326 196 L 238 156" stroke="#facc15" stroke-width="3.5" class="wia-animated-dash" fill="none"/>' : "") +
                              (s === 3 ? '<path d="M 380 112 L 520 272" stroke="#f87171" stroke-width="4.5" class="wia-animated-dash" fill="none"/>' : "") +
                              '<text x="44" y="34" fill="#fca5a5" font-size="11" font-weight="700">' + tr(lang, "Toghan Invasion Columns", "Colonne Toghan (500 000)", "Cánh quân Thoát Hoan") + "</text></g>"
                            : '<g><line x1="125" y1="54" x2="212" y2="136" stroke="#ef4444" stroke-width="7"/><line x1="256" y1="168" x2="228" y2="152" stroke="#60a5fa" stroke-width="5"/><circle cx="224" cy="148" r="24" fill="none" stroke="#ff5c5c" stroke-width="3" class="wia-animated-dash"/></g>') +
                        "</svg>"
                };
            },
            onToggle: function (id, st) { st.mode = id; }
        },

        "vol3:26": {
            type: "stage_map",
            useSlider: true, maxStage: 5, initialState: { stage: 5, hammocks: true, shields: true },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "⚡ Interactive Battle Atlas 26 · Tết Kỷ Dậu Lightning Campaign (1789)", "⚡ Atlas Tactique 26 · Campagne éclair Têt Kỷ Dậu (1789)", "⚡ Sa Bàn Chiến Lược 26 · Chiến Dịch Thần Tốc Tết Kỷ Dậu (1789)"),
                    title: tr(lang, "3-Man Hammock Blitz, Wet-Straw Shields & Dawn Over Thăng Long", "Marche en hamacs à 3 hommes, boucliers de paille mouillée & reconstruction", "Hành Quân Võng Đôi Ba Người, Lá Chắn Rơm Ướt & Bình Minh Thăng Long"),
                    quiz: tr(lang, {
                        prompt: "On the fifth morning of Tết 1789, Sun Shiyi's army retreats. What immediate decision proves Quang Trung's stature as a statesman?",
                        options: [
                            { tag: "Option A · Education & Talent Edict", text: "Issue Chiếu Cầu Hiền welcoming scholars across factions and fund Nguyễn Thiếp's Sùng Chính Institute in native chữ Nôm.", ok: true, feedback: "Peak statecraft: lightning victory is only the shield—rebuilding national capacity required open classrooms in living Vietnamese speech." },
                            { tag: "Option B · Endless Cross-Border War", text: "Chase broken garrisons deep across winter border passes for years of conquest.", ok: false, feedback: "Quang Trung paired fierce deterrence with pragmatic diplomacy to spare villagers endless war." },
                            { tag: "Option C · Purge Classical Scholars", text: "Silence former northern scholars to govern strictly by military decree.", ok: false, feedback: "He sent humble handwritten letters inviting former critics like La Sơn Phu Tử to rebuild civic learning." }
                        ]
                    }, {
                        prompt: "Le matin même qui suit la libération de Thăng Long, l'armée Qing est en déroute. Quelle priorité révèle l'envergure d'homme d'État de Quang Trung ?",
                        options: [
                            { tag: "Option A · Ouvrir les écoles & appeler les lettrés", text: "Émettre le Chiếu Cầu Hiền pour réconcilier les lettrés et fonder l'institut Sùng Chính en chữ Nôm.", ok: true, feedback: "Grandeur d'État : vaincre sans éduquer la nation laisserait un vide fragile ; le chữ Nôm ouvrit la science à chaque village." },
                            { tag: "Option B · Poursuivre au-delà des frontières", text: "Envahir le territoire Qing profond pendant des années de guerre.", ok: false, feedback: "Quang Trung négocia une paix honorable tout en reconstruisant les fermes et les écoles." },
                            { tag: "Option C · Exclure les lettrés", text: "Bannir tous les mandarins ayant servi les anciennes dynasties.", ok: false, feedback: "À l'opposé du Chiếu Cầu Hiền : il écrivit de sa main aux plus grands esprits comme La Sơn Phu Tử." }
                        ]
                    }, {
                        prompt: "Sáng mùng 5 Tết Kỷ Dậu 1789, quân Thanh tan rã rút chạy. Quyết định nào ngay sau chiến thắng cho thấy tầm vóc trị quốc của vua Quang Trung?",
                        options: [
                            { tag: "Phương án A · Chiêu hiền & mở học chữ Nôm", text: "Ban Chiếu Cầu Hiền mời sĩ phu Bắc Hà cộng tác và lập Viện Sùng Chính dịch sách sang chữ Nôm để mở rộng học vấn.", ok: true, feedback: "Tầm vóc kiệt xuất: chiến thắng quân sự chỉ là tấm khiên; dựng nước bền lâu phải bắt đầu từ giáo dục và chiêu mộ nhân tài." },
                            { tag: "Phương án B · Kéo quân đánh sâu qua biên ải", text: "Đuổi đánh sang tận nội địa phương Bắc trong chiến tranh kéo dài nhiều năm.", ok: false, feedback: "Quang Trung giữ uy răn đe nhưng chủ động bang giao khéo léo để dân sớm hồi sức sau chiến tranh." },
                            { tag: "Phương án C · Gạt bỏ toàn bộ sĩ phu cũ", text: "Cấm hết quan lại cũ tham chính, chỉ dùng quân lệnh.", ok: false, feedback: "Ngược lại, ông viết thư tay tha thiết mời các bậc danh nho như La Sơn Phu Tử Nguyễn Thiếp ra giúp nước." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var ham = st.hammocks, s = st.stage;
                var nodes = tr(lang,
                    [{ x: 90, y: 315, l: "Phú Xuân (25 Nov L)" }, { x: 185, y: 248, l: "Nghệ An · Thọ Hạc" }, { x: 300, y: 185, l: "Tam Điệp (30 Tết)" }, { x: 430, y: 122, l: "Hà Hồi (3rd Night)" }, { x: 545, y: 68, l: "Ngọc Hồi & Đống Đa (5th)" }],
                    [{ x: 90, y: 315, l: "Phú Xuân (25 Nov L)" }, { x: 185, y: 248, l: "Nghệ An · Thọ Hạc" }, { x: 300, y: 185, l: "Tam Điệp (30 Têt)" }, { x: 430, y: 122, l: "Hà Hồi (3e Nuit)" }, { x: 545, y: 68, l: "Ngọc Hồi & Đống Đa (5e)" }],
                    [{ x: 90, y: 315, l: "Phú Xuân (25 Chạp)" }, { x: 185, y: 248, l: "Nghệ An · Thọ Hạc" }, { x: 300, y: 185, l: "Tam Điệp (30 Tết)" }, { x: 430, y: 122, l: "Hà Hồi (Đêm mùng 3)" }, { x: 545, y: 68, l: "Ngọc Hồi · Đống Đa (Mùng 5)" }]);
                var pts = nodes.slice(0, s).map(function (n) { return n.x + "," + n.y; }).join(" ");
                var tempo = ham ? tr(lang, "85 km / day", "85 km / jour", "85 km / ngày") : tr(lang, "28 km / day", "28 km / jour", "28 km / ngày");
                var ready = ham ? tr(lang, "95% Fresh", "95% Fraîche", "95% Sung sức") : tr(lang, "41% Exhausted", "41% Épuisée", "41% Mệt mỏi");
                var surp = ham && s >= 4 ? tr(lang, "96% (Holiday Shock)", "96% (Choc au Têt)", "96% (Đòn bất ngờ Tết)") : tr(lang, "22% (Alerted)", "22% (Alerté)", "22% (Bị lộ)");
                return {
                    badge: ham ? tr(lang, "⚡ 3-Man Rotating Hammocks · 5 Columns", "⚡ Marche en hamacs · 5 Colonnes Fulgurantes", "⚡ Hành quân võng 3 người · 5 đạo tiến công") : tr(lang, "⚠ Standard March · Tempo Lost", "⚠ Marche classique · Ennemi retranché", "⚠ Hành quân thường · Mất yếu tố bất ngờ"),
                    stageLabel: tr(lang, "Campaign Progression (" + s + "/5)", "Chronologie (Étape " + s + "/5)", "Nhịp tiến quân (Chặng " + s + "/5)"),
                    stagePill: nodes[s - 1].l,
                    toggles: [
                        { id: "hammocks", label: ham ? tr(lang, "✓ 3-Man Hammocks (On)", "✓ Hamacs à 3 hommes (On)", "✓ Đi võng thay phiên (Bật)") : tr(lang, "Standard Foot March", "Marche classique", "Đi bộ thường"), cls: ham ? "is-active" : "" },
                        { id: "shields", label: st.shields ? tr(lang, "🛡 Wet-Straw Shields (On)", "🛡 Paille humide (On)", "🛡 Mộc rơm tẩm nước (Bật)") : tr(lang, "No Rolling Shields", "Sans boucliers", "Không lá chắn"), cls: st.shields ? "is-active" : "" }
                    ],
                    m1: { label: tr(lang, "March Speed", "Vitesse d'Avance", "Tốc độ hành quân"), value: tempo, tone: ham ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Surprise Window", "Effet de Surprise", "Độ bất ngờ"), value: surp, tone: ham ? "is-good" : "is-danger" },
                    brief: ham
                        ? tr(lang, "<strong>Rotating Hammock Innovation:</strong> 2 carriers sling 1 resting soldier in continuous shifts—delivering 100,000 fresh fighters (" + ready + ") before Sun Shiyi ends Tết feasts.", "<strong>Logistique éclair :</strong> 2 soldats portent le 3e en hamac et alternent sans pause — 100 000 soldats frais arrivent à Tam Điệp dès le 30 Têt (" + ready + ").", "<strong>Kỷ luật hành quân thần tốc:</strong> Cứ 2 người khiêng 1 người nằm võng thay phiên liên tục — đưa 10 vạn quân tới Tam Điệp đúng 30 Tết vẫn giữ " + ready + ".")
                        : tr(lang, "<strong>Broken Tempo:</strong> Conventional winter marches arrive exhausted (" + ready + ") while enemy garrisons seal every road.", "<strong>Tempo perdu :</strong> sans hamacs rotatifs ni boucliers humides, la troupe arrive épuisée (" + ready + ") devant des forts prévenus.", "<strong>Đứt nhịp độ:</strong> Hành quân bộ thông thường khiến quân mỏi mệt (" + ready + ") khi đụng các đồn lũy đã kịp phòng bị."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Quang Trung 1789 five-column winter campaign map"><rect width="640" height="390" fill="#071326"/>' +
                        '<path d="M 30 350 Q 120 260 245 190 T 520 55" fill="none" stroke="#1c3556" stroke-width="26" stroke-linecap="round"/>' +
                        '<polyline points="' + pts + '" fill="none" stroke="' + (ham ? "#ef4444" : "#94a3b8") + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' + (ham ? ' class="wia-animated-dash"' : "") + "/>" +
                        (s >= 4 ? '<g stroke="#f59e0b" stroke-width="2.5" fill="none" opacity="0.9"><path d="M 300 185 Q 410 188 532 82"/><path d="M 300 185 Q 370 112 522 68"/><path d="M 430 122 L 545 68"/><path d="M 430 122 Q 492 50 548 56"/><path d="M 455 152 Q 558 145 552 80"/></g>' : "") +
                        nodes.map(function (n, idx) {
                            var on = idx + 1 <= s;
                            return '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (idx === 4 && s === 5 ? 11 : 8) + '" fill="' + (on ? "#f6d57f" : "#1e3a5f") + '" stroke="' + (on ? "#ef4444" : "#64748b") + '" stroke-width="2.5"/><text x="' + (n.x + (idx >= 3 ? -86 : 14)) + '" y="' + (n.y + (idx >= 3 ? -12 : 18)) + '" fill="' + (on ? "#fff6db" : "#94a3b8") + '" font-size="11" font-weight="700">' + n.l + "</text>";
                        }).join("") +
                        '<rect x="334" y="255" width="286" height="106" rx="10" fill="rgba(12,30,58,0.9)" stroke="#d9b05b" stroke-width="1.5"/>' +
                        '<text x="350" y="278" fill="#f7de9b" font-size="11.5" font-weight="700">' + tr(lang, "🛡 Ngọc Hồi Shield Module (5th Dawn)", "🛡 Tactique Ngọc Hồi (5e matin)", "🛡 Lá chắn rơm Ngọc Hồi (Mùng 5)") + "</text>" +
                        '<rect x="352" y="294" width="44" height="38" rx="4" fill="' + (st.shields ? "#785a28" : "#334155") + '" stroke="' + (st.shields ? "#60a5fa" : "#f87171") + '" stroke-width="2"/>' +
                        '<path d="M 408 308 L 510 308" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 3"/>' +
                        '<text x="408" y="328" fill="#cbd5e1" font-size="10.5">' + (st.shields ? tr(lang, "Wet straw absorbs musket fire!", "Paille mouillée : absorbe tirs !", "Rơm tẩm bùn nước đỡ đạn hỏa hổ!") : tr(lang, "Exposed charge to cannon fire!", "Assaut exposé sans bouclier !", "Xung phong trần trước hỏa lực!")) + "</text></svg>"
                };
            },
            onToggle: function (id, st) {
                if (id === "hammocks") st.hammocks = !st.hammocks;
                if (id === "shields") st.shields = !st.shields;
            }
        },

        // ---------------- VOL II: SACRED MYTHS ----------------
        "vol2:01": {
            type: "threshold",
            min: 0, max: 100, step: 2, initialState: { val: 85 },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🌌 Interactive Myth Studio 01 · Thần Trụ Trời", "🌌 Studio Mythique 01 · Thần Trụ Trời", "🌌 Thần Thoại 01 · Thần Trụ Trời"),
                    title: tr(lang, "Sky-Lifting Titan: Horizon Clearance & Sculpting Rivers/Peaks", "Le Pilier du Ciel : séparation cosmos, montagnes & vallées", "Cột Chống Trời: Khai Mở Trời Đất & Kiến Tạo Núi Sông"),
                    quiz: tr(lang, {
                        prompt: "Once the sky dome hardened high above, why did Thần Trụ Trời smash down his towering central stone pillar?",
                        options: [
                            { tag: "Option A · Sculpting the Landscape", text: "To scatter its clay and boulders across the flat earth—forming mountains, karst islands, river valleys, and fertile basins.", ok: true, feedback: "Vietnamese cosmogony: dismantling the scaffold turns raw construction into living geography (rivers, peaks, and island bays)." },
                            { tag: "Option B · Fear of Rising Tides", text: "Because ocean currents washed away the muddy pillar base overnight.", ok: false, feedback: "The giant intentionally broke the pillar once sky and earth could stand independently." },
                            { tag: "Option C · Punishment of Spirits", text: "To trap noisy thunder spirits underground.", ok: false, feedback: "His goal from the first breath was opening light, wind, and breathable horizon for living creatures." }
                        ]
                    }, {
                        prompt: "Une fois la voûte céleste solidifiée en hauteur, pourquoi Thần Trụ Trời détruit-il son immense pilier central ?",
                        options: [
                            { tag: "Option A · Sculpteur du paysage", text: "Pour répandre pierres et argile en montagnes, îles et plaines fertiles, laissant la lumière circuler sur un monde vivant.", ok: true, feedback: "Origine cosmogonique : la déconstruction du pilier explique la diversité du relief vietnamien (montagnes, îles d'Hạ Long, vallées fluviales)." },
                            { tag: "Option B · Colère contre le vent", text: "Par peur que les oiseaux ne nichent au sommet de la colonne.", ok: false, feedback: "Le géant voulait précisément créer un espace accueillant pour les vents, les rivières et toute vie sur terre." },
                            { tag: "Option C · Oubli d'architecture", text: "Parce que le pilier s'était effondré sous la pluie.", ok: false, feedback: "Le mythe raconte qu'il dispersa volontairement la colonne devenue inutile une fois le ciel stabilisé." }
                        ]
                    }, {
                        prompt: "Khi vòm trời đã cao rộng và vững chãi, vì sao Thần Trụ Trời lại phá bỏ cây cột đá khổng lồ ở giữa?",
                        options: [
                            { tag: "Phương án A · Kiến tạo núi sông", text: "Để đất đá văng ra muôn phương hóa thành núi cao, đảo đá và đồng bằng, mở ra thế giới sống động.", ok: true, feedback: "Ý nghĩa sáng thế: phá cột chống trời không phải hủy diệt mà là bước chuyển tạo nên địa hình non sông nước Việt." },
                            { tag: "Phương án B · Sợ thủy triều dâng", text: "Vì sóng biển làm sạt lở chân cột chỉ sau một đêm.", ok: false, feedback: "Thần chủ động phá cột khi trời đất đã tự đứng vững." },
                            { tag: "Phương án C · Nhốt thần sấm", text: "Để đè nén các vị thần gây ồn dưới lòng đất.", ok: false, feedback: "Mục đích từ đầu của Thần là mở ánh sáng, gió trời và không gian cho muôn loài." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var p = st.val;
                var skyY = Math.round(230 - (p / 100) * 165);
                var sunOp = (p / 100).toFixed(2);
                var carved = p >= 72;
                return {
                    badge: carved ? tr(lang, "☀️ Sky Cleared · Peaks & Rivers Carved", "☀️ Ciel Soulevé · Monts & Fleuves Sculptés", "☀️ Trời Đã Cao · Non Sông Thành Hình") : tr(lang, "🌫️ Heavy Mist Ceiling · Hoisting Sky", "🌫️ Brume Écrasante · Élévation en cours", "🌫️ Trời Thấp Mù Sương · Đang Đắp Cột"),
                    sliderLabel: tr(lang, "Sky Pillar Elevation (Cột Chống Trời)", "Hauteur du Pilier Céleste (Cột Chống Trời)", "Chiều cao Cột Chống Trời"),
                    sliderPill: Math.round(p * 1.2) + " km",
                    m1: { label: tr(lang, "Sun & Wind Flow", "Clarté & Circulation", "Ánh sáng & Gió trời"), value: p + "%", tone: p >= 65 ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Terrain Formed", "Relief Terrestre", "Địa hình mặt đất"), value: carved ? tr(lang, "Peaks & Valleys", "Monts & Fleuves", "Núi non & Thung lũng") : tr(lang, "Crushed Clay", "Argile Brute", "Đất bùn sơ khai"), tone: carved ? "is-good" : "is-warn" },
                    brief: carved
                        ? tr(lang, "<strong>Room to Breathe:</strong> With the dome anchored high, shattering the stone pillar scatters boulders into hills, karst islands, and fertile river valleys.", "<strong>Espace libéré :</strong> Ciel et Terre étant séparés par la colonne, le géant brise le pilier ; ses éclats deviennent hauts plateaux, rochers karstiques et fleuves chantants.", "<strong>Khai mở không gian:</strong> Khi trời đã cao, Thần đập vỡ cột đá; đất đá tung ra thành núi cao, đảo đá và đồng bằng trù phú.")
                        : tr(lang, "<strong>Smothered Void:</strong> Low gray mist crushes the dark clay below. Raise the pillar to separate heaven and earth.", "<strong>Monde étouffé :</strong> Le ciel bas presse sur la boue froide sans lumière ni vent. Poussez le curseur ou lancez l'élévation pour ouvrir l'horizon.", "<strong>Thuở hỗn mang:</strong> Trời sát mặt đất tối tăm ẩm lạnh. Kéo thanh trượt hoặc bấm nút để nâng cột tách trời đất."),
                    svg: framedSvg({
                        label: "Thần Trụ Trời lifting the sky pillar",
                        topPill: carved ? tr(lang, "☀️ Horizon Lifted · Peaks & Rivers Carved", "☀️ Voûte Dégagée · Monts & Fleuves Sculptés", "☀️ Vòm Trời Mở Rộng · Non Sông Thành Hình") : tr(lang, "🪨 Hoisting Sky Pillar · Elevation: ", "🪨 Élévation du Pilier · Hauteur : ", "🪨 Đắp Cột Chống Trời · Cao độ: ") + Math.round(p * 1.2) + " km",
                        footerNote: carved ? tr(lang, "Original Art · Pillar Shattered into Limestone Karsts & River Deltas", "Illustration Originale · Montagnes & Fleuves Façonnés", "Tranh Gốc · Đá văng muôn phương hóa núi non & sông biển") : tr(lang, "Raise slider to lift the sky dome above primordial mist (" + p + "%)", "Montez le curseur pour élever la voûte céleste (" + p + "%)", "Kéo thanh trượt để nâng vòm trời khỏi màn sương (" + p + "%)"),
                        backdrop: { top: carved ? "#ecfdf5" : "#e2e8f0", bottom: carved ? "#fef9c3" : "#f1f5f9" },
                        frames: [
                            { shape: "hexagon", x: 340, y: 54, w: 266, h: 244, src: "/images/books/previews/vol2-myth-01.jpg", fx: 67, fy: 42, zoom: 1.18, dimmed: !carved, badge: tr(lang, "🪨 Giant & Pillar", "🪨 Géant & Pilier", "🪨 Thần Trụ Trời"), caption: Math.round(p * 1.2) + " km" },
                            { shape: "circle", x: 34, y: 66, w: 224, h: 224, src: "/images/books/previews/vol2-myth-01.jpg", fx: 22, fy: 64, zoom: 1.34, dimmed: !carved, accent: carved ? "jade" : "gold", badge: carved ? tr(lang, "🏔️ Peaks & Rivers", "🏔️ Monts & Fleuves", "🏔️ Núi Non & Sông") : tr(lang, "🌫️ Clay & Mist", "🌫️ Brume Épaisse", "🌫️ Sương Mù Sơ Khai") }
                        ],
                        extraSvg: '<rect x="278" y="88" width="44" height="196" rx="12" fill="#e2e8f0" stroke="#0f766e" stroke-width="2"/>' +
                            '<rect x="281" y="' + Math.round(280 - (p / 100) * 188) + '" width="38" height="' + Math.max(8, Math.round((p / 100) * 188)) + '" rx="9" fill="' + (carved ? "#10b981" : "#d97706") + '"/>' +
                            '<text x="300" y="79" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="800">' + p + '%</text>' +
                            '<text x="300" y="305" text-anchor="middle" font-size="22">' + (carved ? "☀️" : "☁️") + "</text>"
                    })
                };
            },
            buttons: function (st, lang) {
                return [
                    { act: "lift", label: st.animating ? tr(lang, "⏸ Pause Lift", "⏸ Pause", "⏸ Tạm dừng") : tr(lang, "▶ Lift the Sky", "▶ Soulever le Ciel", "▶ Đắp Cột Nâng Trời"), cls: st.animating ? "is-action" : "is-active" },
                    { act: "max", label: tr(lang, "☀️ Full Horizon", "☀️ Sommet Total", "☀️ Trời Đất Phân Định") }
                ];
            },
            onAction: function (act, st, render, stopAnim) {
                if (act === "max") { stopAnim(); st.val = 100; render(); return; }
                if (st.animating) { stopAnim(); render(); return; }
                if (st.val >= 95) st.val = 10;
                st.animating = true;
                render();
                st.timer = setInterval(function () {
                    st.val += 4;
                    if (st.val >= 100) { st.val = 100; stopAnim(); }
                    render();
                }, 120);
            }
        },

        "vol2:02": {
            type: "stage_map",
            useSlider: true, maxStage: 3, initialState: { stage: 2, balanced: true },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🌌 Interactive Myth Studio 02 · Lạc Long Quân & Âu Cơ", "🐉 Studio Mythique 02 · Lạc Long Quân & Âu Cơ", "🐉 Thần Thoại 02 · Lạc Long Quân & Âu Cơ"),
                    title: tr(lang, "The Hundred-Egg Covenant: 50 Highlands & 50 Coastal Seas Alliance", "Le Pacte des Cent Œufs : Alliance Monts (50) & Mers (50)", "Lời Hẹn Bọc Trăm Trứng: 50 Lên Non & 50 Xuống Biển"),
                    quiz: tr(lang, {
                        prompt: "When Dragon Lord Lạc Long Quân and Fairy Âu Cơ parted ways with fifty children each, what enduring covenant bound all hundred siblings?",
                        options: [
                            { tag: "Option A · Unbroken Mutual Aid", text: "Spread across both highlands and seas, yet call upon and rush to rescue one another the moment danger threatens.", ok: true, feedback: "Origin of 'Đồng Bào' (children of one sac): geographic diversity multiplies resilience only when shared kinship holds." },
                            { tag: "Option B · Permanent Separation", text: "Seal mountain passes from sea harbors so neither side interferes.", ok: false, feedback: "They parted in balance, explicitly pledging to never forget each other in need." },
                            { tag: "Option C · Contest for Supremacy", text: "Compete by force over who commands the Red River delta alone.", ok: false, feedback: "The eldest rose peacefully as the first Hùng King at Phong Châu while siblings built complementary provinces." }
                        ]
                    }, {
                        prompt: "Au moment de la séparation entre Lạc Long Quân (Mer) et Âu Cơ (Montagne), quelle règle d'or scelle l'unité des Cent Enfants ?",
                        options: [
                            { tag: "Option A · Entraide mutuelle éternelle", text: "Bien que vivant sur deux milieux distincts, s'appeler et se secourir immédiatement dès qu'un péril menace l'un ou l'autre.", ok: true, feedback: "Âme du mot « Đồng Bào » (même enveloppe) : la diversité géographique devient force complémentaire dès que la solidarité demeure." },
                            { tag: "Option B · Frontière fermée", text: "Interdire tout échange entre les tribus côtières et les hautes terres.", ok: false, feedback: "Au contraire, leur promesse est de ne jamais s'oublier et d'accourir à l'aide mutuelle." },
                            { tag: "Option C · Guerre de succession", text: "Choisir par les armes quel camp régnera seul sur le fleuve Rouge.", ok: false, feedback: "L'accord fut paisible et fonda la dynastie Hùng à Phong Châu." }
                        ]
                    }, {
                        prompt: "Khi Lạc Long Quân và Âu Cơ chia tay đưa 50 con xuống biển, 50 con lên non, lời thề nào gắn kết trăm người con qua muôn đời?",
                        options: [
                            { tag: "Phương án A · Gặp nguy nan cùng cứu giúp", text: "Tuy chia hai ngả rừng biển, hễ một bên gặp biến cố thì báo tin và hết lòng ứng cứu lẫn nhau.", ok: true, feedback: "Cội nguồn hai chữ 'Đồng Bào': địa hình khác biệt trở thành sức mạnh bổ trợ khi cùng chung một cội nguồn." },
                            { tag: "Phương án B · Đóng kín biên ải", text: "Cắt đứt mọi giao lưu giữa miền núi và miền biển.", ok: false, feedback: "Hai bên chia tay trong hòa ái và dặn dò không bao giờ quên nhau khi hữu sự." },
                            { tag: "Phương án C · Tranh giành ngôi vị", text: "Phân thắng bại xem bên nào cai quản châu thổ sông Hồng.", ok: false, feedback: "Người con trưởng lên làm Vua Hùng tại Phong Châu trong sự thuận hòa của cả trăm anh em." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var bal = st.balanced, s = st.stage;
                var highlands = bal ? 50 : 90, sea = bal ? 50 : 10;
                var labels = tr(lang, ["1 · Hundred Eggs Hatch", "2 · Balanced 50 & 50", "3 · Đồng Bào Mutual Pact"], ["1 · Les Cent Œufs", "2 · Le Partage 50 & 50", "3 · Serment Đồng Bào"], ["1 · Bọc trăm trứng nở", "2 · Chia đều 50 & 50", "3 · Lời hẹn Đồng Bào"]);
                return {
                    badge: bal ? tr(lang, "🐉 50 Highlands + 50 Seas: Full Reach", "🐉 50 Monts + 50 Mers : Équilibre Souverain", "🐉 50 Lên Non + 50 Xuống Biển: Thế Cân Bằng") : tr(lang, "⚠ Imbalance: Exposed Maritime Flank", "⚠ Déséquilibre : Un flanc reste exposé", "⚠ Mất cân đối: Bỏ ngỏ mặt biển"),
                    stageLabel: tr(lang, "Origin Stage (" + s + "/3)", "Étape du Mythe (" + s + "/3)", "Chặng truyền thuyết (" + s + "/3)"),
                    stagePill: labels[s - 1],
                    toggles: [
                        { id: "balanced", label: tr(lang, "⚖ 50 Highlands & 50 Seas", "⚖ 50 Monts & 50 Mers", "⚖ 50 Non & 50 Biển"), cls: bal ? "is-active" : "" },
                        { id: "clump", label: tr(lang, "⚠ Force All Inland (90/10)", "⚠ Forcer à l'Intérieur (90/10)", "⚠ Dồn hết lên rừng (90/10)"), cls: !bal ? "is-action" : "" }
                    ],
                    m1: { label: tr(lang, "Highlands & Seas Split", "Montagnes ↔ Mers", "Phân bổ Non – Biển"), value: highlands + " · " + sea, tone: bal ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Realm Coverage", "Résilience Đồng Bào", "Độ bền liên kết"), value: bal ? "100%" : tr(lang, "54% (Lopsided)", "54% (Déséquilibré)", "54% (Lệch cánh)"), tone: bal ? "is-good" : "is-danger" },
                    brief: bal
                        ? tr(lang, "<strong>Balanced Ecosystem:</strong> Âu Cơ leads 50 sons & daughters through misty Phong Châu highlands while Lạc Long Quân anchors 50 along coasts and estuaries—bound by Đồng Bào aid.", "<strong>Complémentarité :</strong> Âu Cơ guide les 50 fils des hautes terres (Phong Châu) tandis que Lạc Long Quân veille sur les 50 enfants des mers — unidos dès qu'une crise surgit.", "<strong>Thế cân bằng non nước:</strong> Âu Cơ đưa 50 con lên vùng đồi núi Phong Châu, Lạc Long Quân dẫn 50 con giữ vùng cửa biển — nương tựa lẫn nhau lúc biến cố.")
                        : tr(lang, "<strong>Lopsided Concentration:</strong> Crowding 90% into one biome leaves maritime trade routes and coastal mouths undefended.", "<strong>Angle mort écologique :</strong> Réunir 90% des tribus en un seul milieu prive le pays des fleuves, pêches et cols stratégiques.", "<strong>Thế lệch:</strong> Dồn 90% về một phía khiến tuyến sông biển và cửa ngõ giao thương bị bỏ trống."),
                    svg: framedSvg({
                        label: "Lạc Long Quân and Âu Cơ 50 Highlands 50 Seas covenant",
                        topPill: labels[s - 1],
                        footerNote: bal ? tr(lang, "⛰️ " + highlands + " Highlands + 🌊 " + sea + " Seas · Đồng Bào Mutual Pact", "⛰️ " + highlands + " Monts + 🌊 " + sea + " Mers · Pacte Đồng Bào", "⛰️ " + highlands + " Lên Non + 🌊 " + sea + " Xuống Biển · Lời Hẹn Đồng Bào") : tr(lang, "⚠️ " + highlands + "/" + sea + " Split: Sea Trade & Estuaries Left Unprotected", "⚠️ Partage " + highlands + "/" + sea + " : Façade Maritime Exposée", "⚠️ Lệch " + highlands + "/" + sea + ": Cửa Biển Thiếu Người Trấn Giữ"),
                        frames: [
                            { shape: "circle", x: 34, y: 66, w: 224, h: 224, src: "/images/books/previews/vol2-myth-02.jpg", fx: 27, fy: 70, zoom: 1.38, badge: tr(lang, "🥚 100 Sacred Eggs", "🥚 Cent Œufs Sacrés", "🥚 Bọc Trăm Trứng"), caption: highlands + " ⛰️ · " + sea + " 🌊" },
                            { shape: "hexagon", x: 368, y: 54, w: 242, h: 244, src: "/images/books/previews/vol2-myth-02.jpg", fx: 69, fy: 45, zoom: 1.32, dimmed: !bal, accent: bal ? "gold" : "danger", badge: tr(lang, "🐉 Dragon & Fairy", "🐉 Dragon & Fée", "🐉 Tiên – Rồng"), caption: bal ? "100% Đồng Bào" : tr(lang, "Exposed Coast", "Côtes Isolées", "Thiếu phòng biển") }
                        ],
                        extraSvg: '<path d="M 262 178 Q 313 134 364 178" fill="none" stroke="' + (bal ? "#059669" : "#dc2626") + '" stroke-width="4" class="' + (s >= 3 && bal ? "wia-animated-dash" : "") + '"/>' +
                            '<circle cx="313" cy="156" r="24" fill="#ffffff" stroke="' + (bal ? "#f59e0b" : "#dc2626") + '" stroke-width="2.5"/>' +
                            '<text x="313" y="164" text-anchor="middle" font-size="22">' + (bal ? "🤝" : "⚠️") + "</text>" +
                            '<text x="313" y="216" text-anchor="middle" fill="' + (bal ? "#065f46" : "#b91c1c") + '" font-size="11.5" font-weight="800">' + (s >= 3 ? "Đồng Bào" : "50 / 50") + "</text>"
                    })
                };
            },
            onToggle: function (id, st) { st.balanced = id === "balanced"; }
        },

        "vol2:05": {
            type: "tradeoff",
            defaultIdx: 1,
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🎍 Cultural Architecture Studio 05 · Lang Liêu (Bánh Chưng & Bánh Dầy)", "🎍 Studio Culturel 05 · Sự Tích Bánh Chưng Bánh Dầy", "🎍 Truyền Thuyết 05 · Bánh Chưng & Bánh Dầy"),
                    title: tr(lang, "Sacred Food Symbolism: Earth Square & Heaven Circle vs. Rare Luxuries", "Géométrie Cosmique : Terres Fécondes vs Mets Exotiques", "Trời Tròn Đất Vuông: Hạt Gạo Quê Hương & Lễ Vật Cao Lương"),
                    quiz: tr(lang, {
                        prompt: "Twenty royal brothers offered rare sea pearls, mountain herbs, and exotic feasts. Why did King Hùng crown poor Prince Lang Liêu's humble rice cakes?",
                        options: [
                            { tag: "Option A · Sacred Grain & Cosmos", text: "They turn ordinary farmers' harvest (sticky rice, mung bean) into living symbols of Square Earth (Bánh Chưng) & Round Heaven (Bánh Dầy).", ok: true, feedback: "Foundational civic value: true kingship honors everyday agricultural labor, filial gratitude, and harmony between Heaven and Earth." },
                            { tag: "Option B · Budget Saving", text: "Because the court treasury wanted cheaper festival banquets.", ok: false, feedback: "Wealthy princes brought limitless luxuries; King Hùng evaluated moral vision rather than price tags." },
                            { tag: "Option C · Shelf Life", text: "Purely because boiled cakes kept longer without salt.", ok: false, feedback: "Practicality helped Tết families, yet the crown was won by uniting humble farmer grain with cosmological reverence." }
                        ]
                    }, {
                        prompt: "Les vingt autres princes rapportèrent perles, cornes rares et festins coûteux. Pourquoi le Roi Hùng choisit-il les simples gâteaux de riz de Lang Liêu ?",
                        options: [
                            { tag: "Option A · Travail du peuple & Cosmos", text: "Ils unissent le travail quotidien des paysans (riz gluant, haricot mungo) aux formes sacrées de la Terre carrée et du Ciel rond.", ok: true, feedback: "Philosophie royale : un souverain digne honore le grain qui nourrit son peuple et l'harmonie entre Ciel, Terre et Ancêtres." },
                            { tag: "Option B · Prix le plus bas", text: "Parce que le trésor du palais manquait d'argent pour acheter des perles.", ok: false, feedback: "Les autres princes avaient déjà apporté des trésors somptueux ; le roi jugeait sur le cœur et le sens." },
                            { tag: "Option C · Goût sucré", text: "Parce que le gâteau de riz durait plus longtemps que la viande séchée.", ok: false, feedback: "La longévité pratique compte au Têt, mais la décision vint d'abord de la piété filiale et du symbolisme agraire." }
                        ]
                    }, {
                        prompt: "Hai mươi người anh dâng toàn sơn hào hải vị quý hiếm. Vì sao Vua Hùng lại chọn cặp bánh giản dị của Lang Liêu để truyền ngôi?",
                        options: [
                            { tag: "Phương án A · Trọng hạt ngọc trời & đạo hiếu", text: "Hai thứ bánh kết tinh từ gạo nếp, đỗ xanh của nhà nông thành biểu tượng Đất Vuông (Bánh Chưng) và Trời Tròn (Bánh Dầy).", ok: true, feedback: "Đạo trị nước gốc rễ: người đứng đầu phải biết trân trọng công lao nông dân, lòng hiếu thảo và sự hòa hợp Trời – Đất." },
                            { tag: "Phương án B · Để tiết kiệm ngân khố", text: "Vì triều đình muốn tổ chức cỗ Tết ít tốn kém.", ok: false, feedback: "Các hoàng tử khác đã dâng đủ kỳ trân dị bảo; Vua Hùng xét chữ tâm và tầm nhìn, không xét giá tiền." },
                            { tag: "Phương án C · Chỉ vì để được lâu", text: "Chỉ vì bánh luộc giữ được nhiều ngày.", ok: false, feedback: "Sự tiện dụng giúp bánh gắn với ngày Tết, nhưng yếu tố quyết định là ý nghĩa nông nghiệp và lòng hiếu kính." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var duo = st.idx === 1;
                return {
                    badge: duo ? tr(lang, "🎍 Crown Winner: Square Earth & Round Sky", "🎍 Offrande Choisie : Ciel Rond & Terre Carrée", "🎍 Lễ Vật Được Chọn: Đất Vuông & Trời Tròn") : tr(lang, "👑 Exotic Delicacies: Rare Cost, Shallow Roots", "👑 Mets Exotiques : Luxe Sans Racines", "👑 Sơn Hào Hải Vị: Đắt Đỏ Nhưng Xa Gốc"),
                    controlTitle: tr(lang, "Compare Royal Tết Offerings", "Comparer les Offrandes Princières", "So sánh hai lễ vật dâng Vua"),
                    pill: duo ? tr(lang, "Lang Liêu (Rice Cakes)", "Lang Liêu (Riz & Feuilles)", "Lang Liêu (Bánh Chưng · Dầy)") : tr(lang, "Princes (Exotic Luxuries)", "Princes (Mets Rares)", "Các hoàng tử (Món hiếm)"),
                    choices: [
                        { label: tr(lang, "👑 20 Princes' Luxuries", "👑 Mets des 20 Princes", "👑 Cỗ lạ 20 hoàng tử"), danger: true },
                        { label: tr(lang, "🎍 Bánh Chưng & Dầy", "🎍 Bánh Chưng & Dầy", "🎍 Bánh Chưng & Bánh Dầy") }
                    ],
                    extraToggle: duo ? (st.detailMode ? tr(lang, "🔍 Layers: ON", "🔍 Couches : ON", "🔍 Xem lớp nhân: Bật") : tr(lang, "🔍 Inspect Layers", "🔍 Couches : OFF", "🔍 Bóc lớp bánh Chưng")) : null,
                    m1: { label: tr(lang, "Cosmic Symbolism", "Piété & Symbolisme", "Ý nghĩa Trời Đất"), value: duo ? tr(lang, "100% (Yin–Yang)", "100% (Âm–Dương)", "100% (Âm–Dương)") : tr(lang, "15% (Status Only)", "15% (Statut)", "15% (Phô trương)"), tone: duo ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Farmers' Harvest Link", "Lien avec le Peuple", "Gắn kết nhà nông"), value: duo ? tr(lang, "Daily Grain Honored", "Perle du Riz", "Tôn vinh hạt lúa") : tr(lang, "Distant Luxury", "Éloigné", "Xa rời dân dã"), tone: duo ? "is-good" : "is-danger" },
                    brief: duo
                        ? tr(lang, "<strong>Sacred Geometry:</strong> Square emerald <em>Bánh Chưng</em> (Earth wrapped in dong leaves, sticky rice, mung bean & pork) paired with round white <em>Bánh Dầy</em> (Heaven) crowns Lang Liêu.", "<strong>Sagesse du Têt :</strong> <em>Bánh Chưng</em> carré (Terre riche, feuille verte de dong, riz, haricot, porc) et <em>Bánh Dầy</em> blanc rond (Ciel pur) unissent ciel, terre et paysans.", "<strong>Hồn cốt ngày Tết:</strong> <em>Bánh Chưng</em> xanh vuông tượng Đất (lá dong, gạo nếp, đỗ xanh, thịt) sánh cùng <em>Bánh Dầy</em> trắng tròn tượng Trời kết nối đạo hiếu và nghề nông.")
                        : tr(lang, "<strong>Status Illusion:</strong> Sea delicacies dazzle banquet tables yet sever kingship from the humble rice paddies sustaining every village.", "<strong>Illusion de richesse :</strong> Perles et gibiers lointains impressionnent les yeux mais oublient le bol de riz qui fait vivre tout le royaume.", "<strong>Ảo ảnh sang trọng:</strong> Ngọc ngà và cao lương làm lóa mắt bàn tiệc nhưng quên mất hạt gạo nuôi sống muôn dân."),
                    svg: duo
                        ? framedSvg({
                            label: "Bánh Chưng Square Earth and Bánh Dầy Round Heaven",
                            topPill: tr(lang, "🎍 Sacred Harmony: Square Earth & Round Sky", "🎍 Géométrie Sacrée : Terre Carrée & Ciel Rond", "🎍 Hồn Cốt Dân Gian: Đất Vuông & Trời Tròn"),
                            footerNote: st.detailMode ? tr(lang, "Layers: 🌿 Dong Leaf → 🍚 Sticky Rice → 🟡 Mung Bean → 🥩 Savory Pork", "Couches : 🌿 Feuille Dong → 🍚 Riz Gluant → 🟡 Haricot Mungo → 🥩 Porc", "4 lớp: 🌿 Lá Dong → 🍚 Gạo Nếp → 🟡 Đỗ Xanh → 🥩 Thịt Mỡ") : tr(lang, "Original Art · Lang Liêu Honors Harvest Grain & Filial Piety", "Illustration Originale · Lang Liêu Honore Récoltes & Piété Filiale", "Tranh Gốc · Lang Liêu Dùng Hạt Gạo Quê Hương Dâng Vua"),
                            frames: [
                                { shape: "square", x: 36, y: 60, w: 236, h: 236, src: "/images/books/previews/vol2-myth-05.jpg", fx: 49, fy: 52, zoom: 1.5, accent: "jade", badge: tr(lang, "⬛ Square Earth", "⬛ Terre Carrée", "⬛ Đất Vuông"), caption: "Bánh Chưng" },
                                { shape: "circle", x: 368, y: 60, w: 236, h: 236, src: "/images/books/previews/vol2-myth-05.jpg", fx: 72, fy: 45, zoom: 1.38, badge: tr(lang, "⚪ Round Sky", "⚪ Ciel Rond", "⚪ Trời Tròn"), caption: tr(lang, "Bánh Dầy & King Hùng", "Bánh Dầy & Roi Hùng", "Bánh Dầy & Vua Hùng") }
                            ],
                            extraSvg: '<line x1="278" y1="178" x2="362" y2="178" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4"/>' +
                                '<circle cx="320" cy="178" r="24" fill="#ffffff" stroke="#d97706" stroke-width="2.5"/><text x="320" y="185" text-anchor="middle" font-size="22">☯️</text>' +
                                (st.detailMode ? '<rect x="274" y="218" width="92" height="58" rx="10" fill="#fffbeb" stroke="#059669" stroke-width="2"/><text x="320" y="238" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">🌿 + 🍚</text><text x="320" y="256" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="800">🟡 + 🥩</text>' : "")
                        })
                        : framedSvg({
                            label: "20 Princes exotic luxuries vs Lang Liêu",
                            topPill: tr(lang, "👑 Exotic Feasts: High Cost, Zero Roots", "👑 Mets Exotiques : Luxe Sans Racines", "👑 Sơn Hào Hải Vị: Đắt Đỏ Nhưng Xa Dân"),
                            footerNote: tr(lang, "Rare sea pearls dazzle eyes yet forget the farmer's rice bowl", "Les perles flattent le regard mais oublient le bol de riz quotidien", "Ngọc ngà hào nhoáng nhưng rời xa hạt gạo nuôi sống muôn dân"),
                            backdrop: { top: "#fef2f2", bottom: "#fffbeb" },
                            frames: [
                                { shape: "rect", x: 40, y: 66, w: 290, h: 230, src: "/images/books/previews/vol2-myth-05.jpg", fx: 30, fy: 50, zoom: 1.25, dimmed: true, accent: "danger", badge: tr(lang, "🎍 Quiet Humility", "🎍 Humilité", "🎍 Lòng Thành") }
                            ],
                            extraSvg: '<rect x="362" y="72" width="236" height="96" rx="16" fill="#ffffff" stroke="#d97706" stroke-width="2.5"/>' +
                                '<text x="480" y="114" text-anchor="middle" font-size="24">💎 🪸 👑</text>' +
                                '<text x="480" y="146" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">' + tr(lang, "20 Princes: Rare Pearls", "20 Princes : Perles Rares", "20 Hoàng Tử: Trân Bảo") + "</text>" +
                                '<rect x="362" y="186" width="236" height="96" rx="16" fill="#fff1f2" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/>' +
                                '<text x="480" y="226" text-anchor="middle" font-size="22">🥀 💨</text>' +
                                '<text x="480" y="258" text-anchor="middle" fill="#be123c" font-size="12.5" font-weight="800">' + tr(lang, "Detached From Daily Rice", "Coupé du Peuple", "Xa Rời Hạt Lúa Quê") + "</text>"
                        })
                };
            }
        },

        "vol2:25": {
            type: "stage_map",
            useSlider: true, maxStage: 4, initialState: { stage: 4, honest: true },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "👠 Interactive Myth Studio 25 · The Golden Slipper (Tấm Cám)", "👠 Studio Mythique 25 · Truyện Tấm Cám", "👠 Cổ Tích 25 · Truyện Tấm Cám"),
                    title: tr(lang, "Constellation of Resilience: Pond Goby, Fruit Tree & Golden Slipper", "Cycle de Persévérance, Bông Bống Bang & Épreuve du Soulier d'Or", "Chuỗi Bền Bỉ: Cá Bống, Đôi Giày Thêu & Quả Thị"),
                    quiz: tr(lang, {
                        prompt: "Through every trial in Tấm Cám, what sharpest contrast separates Tấm's path from Cám's?",
                        options: [
                            { tag: "Option A · Patient Care vs. Envy", text: "Tấm nurtures small living things honestly (feeding the pond goby, tending her work) while Cám steals shortcuts through envy.", ok: true, feedback: "Enduring moral arc: gentle diligence creates allies across cycles, whereas stolen credit crumbles at the final proof." },
                            { tag: "Option B · Clever Sabotage", text: "Tấm secretly sabotaged Cám's bamboo basket at the muddy river.", ok: false, feedback: "In the tale, Cám tricked Tấm into washing her hair and stole Tấm's hard-caught basket." },
                            { tag: "Option C · Bought Fortune", text: "Tấm purchased the golden slipper at a village festival stall.", ok: false, feedback: "Honest gentleness earned quiet protection and revealed truth during the royal slipper test." }
                        ]
                    }, {
                        prompt: "Dans chaque épreuve du conte, qu'est-ce qui distingue profondément l'attitude de Tấm de celle de Cám ?",
                        options: [
                            { tag: "Option A · Bienveillance constante", text: "Tấm soigne humblement les êtres vivants (goujon, loriot) et persévère dans l'honnêteté tandis que Cám cherche des raccourcis par jalousie.", ok: true, feedback: "Cœur du conte vietnamien : la bonté authentique laisse des alliés vivants et une empreinte irréfutable." },
                            { tag: "Option B · Vengeance calculée", text: "Tấm espionne Cám pour piéger sa sœur au concours de pêche.", ok: false, feedback: "Cám déroba elle-même le panier de Tấm par paresse tandis que Tấm travaillait loyalement." },
                            { tag: "Option C · Or hérité", text: "Tấm achète le soulier d'or auprès d'un marchand du port.", ok: false, feedback: "Sa beauté intérieure et la protection bienveillante révèlent la vraie héritière au test du soulier." }
                        ]
                    }, {
                        prompt: "Qua mọi thử thách trong truyện Tấm Cám, điều gì tạo nên ranh giới rõ nhất giữa con đường của Tấm và của Cám?",
                        options: [
                            { tag: "Phương án A · Chăm chỉ thật tâm đối lập với đố kỵ", text: "Tấm nâng niu từng sinh linh nhỏ bé (nuôi cá bống, bền bỉ làm việc) còn Cám mưu mẹo cướp công của người khác.", ok: true, feedback: "Mạch đạo lý của truyện: lòng thiện lương tạo nên những trợ duyên bền bỉ, còn phần cướp công sớm muộn sẽ lộ khi vào phép thử thật." },
                            { tag: "Phương án B · Tấm lén phá giỏ của Cám", text: "Tấm chủ động bày kế tráo giỏ tép ngoài đồng.", ok: false, feedback: "Chính Cám lừa Tấm đi gội đầu rồi trút hết giỏ tép của chị mang về." },
                            { tag: "Phương án C · Mua giày ở phiên chợ", text: "Tấm tự sắm đôi hài vàng trong lễ hội.", ok: false, feedback: "Sự chân thành giúp Tấm được Bụt nâng đỡ và khớp trọn vẹn với đôi hài thử chân." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var s = st.stage, hon = st.honest;
                var nodes = tr(lang,
                    [{ x: 105, y: 265, l: "1 · Pond Goby (Bống)" }, { x: 245, y: 155, l: "2 · Golden Slipper" }, { x: 395, y: 235, l: "3 · Oriole & Tree" }, { x: 530, y: 115, l: "4 · Royal Betel" }],
                    [{ x: 105, y: 265, l: "1 · Goujon (Bống)" }, { x: 245, y: 155, l: "2 · Soulier d'Or" }, { x: 395, y: 235, l: "3 · Pêcher & Loriot" }, { x: 530, y: 115, l: "4 · Bétel Royal" }],
                    [{ x: 105, y: 265, l: "1 · Cá Bống" }, { x: 245, y: 155, l: "2 · Hài Thêu" }, { x: 395, y: 235, l: "3 · Vàng Anh & Xoan" }, { x: 530, y: 115, l: "4 · Miếng Trầu" }]);
                var pts = nodes.slice(0, s).map(function (n) { return n.x + "," + n.y; }).join(" ");
                return {
                    badge: hon ? tr(lang, "🪷 Tấm's Path: Gentle Steadfastness", "🪷 Voie de Tấm : Diligence & Fidélité", "🪷 Đường của Tấm: Cần mẫn & Thiện tâm") : tr(lang, "⚠ Shortcut Path: Borrowed Credit", "⚠ Voie d'Envie : Illusions Éphémères", "⚠ Đường tắt: Tranh công đoạt phần"),
                    stageLabel: tr(lang, "Story Milestone (" + s + "/4)", "Arc Narratif (" + s + "/4)", "Chặng truyện (" + s + "/4)"),
                    stagePill: nodes[s - 1].l,
                    toggles: [
                        { id: "honest", label: tr(lang, "🪷 Diligence (Tấm)", "🪷 Persévérance (Tấm)", "🪷 Bền bỉ thật tâm (Tấm)"), cls: hon ? "is-active" : "" },
                        { id: "shortcut", label: tr(lang, "⚡ Stolen Shortcuts (Cám)", "⚡ Envieux Raccourcis (Cám)", "⚡ Mưu mẹo cướp công (Cám)"), cls: !hon ? "is-action" : "" }
                    ],
                    m1: { label: tr(lang, "Living Allies", "Alliés & Mémoire", "Trợ duyên gắn bó"), value: hon ? (s * 25) + "%" : tr(lang, "10% (Fragile)", "10% (Fragile)", "10% (Mong manh)"), tone: hon ? "is-good" : "is-danger" },
                    m2: { label: tr(lang, "Truth Verdict", "Épreuve Soulier d'Or", "Phép thử hài vàng"), value: hon ? tr(lang, "True Fit Verified", "Ajustement Parfait", "Vừa khít chân thật") : tr(lang, "Ill-Fitting Theft", "Échec", "Không vừa"), tone: hon ? "is-good" : "is-warn" },
                    brief: hon
                        ? tr(lang, "<strong>Resilience Through Care:</strong> Quiet kindness—sharing rice with the small pond goby, weaving cleanly, preparing fragrant betel leaves—carries truth across every trial.", "<strong>Résilience vivante :</strong> Chaque geste de soin sincère envers le petit poisson et les arbres de la cour survit aux coups du sort.", "<strong>Sức bền từ lòng thiện:</strong> Từ bát cơm sẻ cho cá bống đến miếng trầu têm cánh phượng, sự chăm chút thật tâm luôn tìm được đường về.")
                        : tr(lang, "<strong>Stolen Credit Collapses:</strong> Tricking someone out of a fish basket brings temporary boasting that fails the moment genuine fit is tested.", "<strong>Vol de panier :</strong> Les trophées pris à autrui s'effondrent au premier test véritable du soulier d'or.", "<strong>Công cướp không bền:</strong> Trút giỏ tép hay mượn áo đẹp chỉ hào nhoáng chốc lát, rồi tự lộ trước phép thử thật."),
                    svg: framedSvg({
                        label: "Tấm Cám golden-framed milestones",
                        topPill: nodes[s - 1].l,
                        footerNote: hon ? tr(lang, "True Character Endures Across Every Transformation", "La bonté authentique demeure à travers chaque épreuve", "Cốt cách chân thật bền bỉ qua mọi hóa thân") : tr(lang, "Envy & Borrowed Merit Cannot Pass the Final Test", "L'envie ne tient pas face à la vérité", "Đố kỵ và công mượn khó vượt qua phép thử cuối"),
                        backdrop: { top: hon ? "#eefcf6" : "#fff1f2", bottom: "#fef9e7" },
                        frames: [
                            s === 1 ? { shape: "circle", x: 38, y: 58, w: 244, h: 244, src: "/images/books/previews/vol2-myth-25.jpg", fx: 39, fy: 73, zoom: 1.48, dimmed: !hon, badge: "🐟 Cá Bống", caption: tr(lang, "Stone Well Friend", "Puits de Pierre", "Giếng Đá Quê") }
                            : s === 2 ? { shape: "hexagon", x: 38, y: 58, w: 256, h: 244, src: "/images/books/previews/vol2-myth-25.jpg", fx: 75, fy: 85, zoom: 1.5, dimmed: !hon, badge: "👠 Hài Thêu", caption: tr(lang, "Golden Slipper", "Soulier d'Or", "Đôi Hài Vàng") }
                            : s === 3 ? { shape: "square", x: 38, y: 58, w: 244, h: 244, src: "/images/books/previews/vol2-myth-25.jpg", fx: 63, fy: 43, zoom: 1.35, dimmed: !hon, badge: "🪷 Tấm & Bụt", caption: tr(lang, "Gentle Resilience", "Persévérance", "Thiện Tâm") }
                            : { shape: "rect", x: 34, y: 66, w: 294, h: 226, src: "/images/books/previews/vol2-myth-25.jpg", fx: 54, fy: 54, zoom: 1.12, dimmed: !hon, accent: hon ? "jade" : "danger", badge: "✨ True Reunion", caption: tr(lang, "Full Tableau", "Tableau Complet", "Trọn Vẹn Sum Vầy") }
                        ],
                        extraSvg: '<rect x="348" y="64" width="256" height="240" rx="18" fill="#ffffff" stroke="' + (hon ? "#0d9488" : "#e11d48") + '" stroke-width="2"/>' +
                            '<polyline points="' + nodes.slice(0, s).map(function (_, idx) { return (378 + idx * 62) + "," + (idx % 2 === 0 ? 156 : 112); }).join(" ") + '" fill="none" stroke="' + (hon ? "#059669" : "#dc2626") + '" stroke-width="3.5" class="' + (hon ? "wia-animated-dash" : "") + '"/>' +
                            nodes.map(function (n, idx) {
                                var on = idx + 1 <= s;
                                var nx = 378 + idx * 62, ny = idx % 2 === 0 ? 156 : 112;
                                var icons = ["🐟", "👠", "🐦", "🍃"];
                                return '<circle cx="' + nx + '" cy="' + ny + '" r="' + (on ? 19 : 13) + '" fill="' + (on ? (hon ? "#dcfce7" : "#ffe4e6") : "#f1f5f9") + '" stroke="' + (on ? "#d97706" : "#94a3b8") + '" stroke-width="2.2"/><text x="' + nx + '" y="' + (ny + 6) + '" text-anchor="middle" font-size="' + (on ? 17 : 12) + '">' + icons[idx] + "</text>";
                            }).join("") +
                            '<text x="476" y="218" text-anchor="middle" fill="#134e4a" font-size="13" font-weight="800">' + esc(nodes[s - 1].l) + "</text>" +
                            '<text x="476" y="246" text-anchor="middle" fill="' + (hon ? "#047857" : "#be123c") + '" font-size="11.5" font-weight="700">' + (hon ? tr(lang, "Living Allies · Fit Verified ✓", "Alliés fidèles · Vérité", "Trợ duyên thiện tâm · Chân thật") : tr(lang, "Borrowed Glory Collapses ✕", "Éclat volé fragile", "Công cướp không bền")) + "</text>" +
                            '<text x="476" y="276" text-anchor="middle" font-size="18">' + (hon ? "🪷 🤝 ✨" : "⚠️ 💔") + "</text>"
                    })
                };
            },
            onToggle: function (id, st) { st.honest = id === "honest"; }
        },

        // ---------------- VOL I: WITTY FOLK TALES ----------------
        "vol1:01": {
            type: "threshold",
            min: 0, max: 100, step: 5, initialState: { val: 85 },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🧥 Folk Wit Lab 01 · The Prized Pig & Show-Off Shirt", "🧥 Atelier Satire 01 · Lợn Cưới Áo Mới", "🧥 Truyện Cười 01 · Lợn Cưới Áo Mới"),
                    title: tr(lang, "Vanity Amplifier: When Two Boasters Collide at the Village Gate", "Surenchère de Vanité : quand deux vantards se répondent", "Thước Đo Khoe Khoang: Khi Hai Kẻ Sĩ Diện Gặp Nhau Đầu Ngõ"),
                    quiz: tr(lang, {
                        prompt: "Why does the neighbors' exchange (“Since putting on this BRAND-NEW shirt…” and “Seen my WEDDING pig?”) spark instant laughter across generations?",
                        options: [
                            { tag: "Option A · Unnecessary Brag Tag", text: "Both neighbors cram irrelevant luxury details into a simple roadside chat just to advertise status.", ok: true, feedback: "Classic Vietnamese satire: when ego drives speech, ordinary small talk exposes absurd self-obsession." },
                            { tag: "Option B · Strict Timekeeping", text: "Villagers needed the exact sun position before noon.", ok: false, feedback: "Timing was purely an excuse to shout “BRAND-NEW SHIRT” to anyone walking by!" },
                            { tag: "Option C · Polite Greeting", text: "Customs required naming farm livestock during roadside chats.", ok: false, feedback: "Both details were deadpan comic vanity tags mocking flashy bragging." }
                        ]
                    }, {
                        prompt: "Pourquoi les répliques croisées des deux voisins (« Depuis que j'ai mis mon habit neuf… » et « Avez-vous vu mon cochon de noce ? ») déclenchent-elles un tel rire ?",
                        options: [
                            { tag: "Option A · Hors-sujet révélateur", text: "Chacun ajoute dans sa phrase un détail superflu uniquement pour étaler sa propre richesse.", ok: true, feedback: "Génie comique du conte : l'orgueil déguise la vantardise en renseignement ordinaire, mais trahit l'obsession de chacun." },
                            { tag: "Option B · Mauvaise mémoire", text: "Ils avaient réellement oublié l'heure du déjeuner.", ok: false, feedback: "L'heure servait de prétexte ; le vrai but était d'exhiber le vêtement et l'animal coûteux !" },
                            { tag: "Option C · Politesse de cour", text: "C'était la salutation officielle du village.", ok: false, feedback: "La satire vise justement l'excès ridicule des vaniteux de village." }
                        ]
                    }, {
                        prompt: "Vì sao hai câu nói 'Từ lúc tôi mặc cái áo mới này...' và 'Bác có thấy con lợn cưới của tôi...' lại bật ra tiếng cười sảng khoái đến vậy?",
                        options: [
                            { tag: "Phương án A · Chen chi tiết khoe của không liên quan", text: "Cả hai đều cố nhét thứ mình tự hào vào một câu hỏi đường rất bình thường để phô trương.", ok: true, feedback: "Nét hóm hỉnh dân gian: cái áo mới chẳng giúp tìm lợn, nhưng thói khoe khoang làm câu đáp đổi hẳn mục đích." },
                            { tag: "Phương án B · Để căn giờ chính xác", text: "Người mặc áo sợ khách qua đường không biết mấy giờ trưa.", ok: false, feedback: "Khoảng thời gian chỉ là cái cớ để anh ta chỉ tay vào chiếc áo mới của mình." },
                            { tag: "Phương án C · Phép xã giao ở làng", text: "Tục lệ hỏi thăm buộc phải kể đủ cả gia súc lẫn quần áo.", ok: false, feedback: "Cả hai chi tiết đều cố tình phóng đại thói hay khoe để châm biếm nhẹ nhàng." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var v = st.val, high = v >= 60;
                return {
                    badge: high ? tr(lang, "😄 Vanity Meter: Maximum Comic Clash!", "😄 Signal d'Orgueil : Surcharge Comique !", "😄 Độ Khoe Khoang: Đụng Độ Đỉnh Điểm!") : tr(lang, "🙂 Modest Chat: Zero Bragging", "🙂 Échange sobre sans fioriture", "🙂 Hỏi Đáp Giản Dị: Không Khoe"),
                    sliderLabel: tr(lang, "Urgency to Show Off", "Besoin d'attirer les regards", "Mức độ muốn khoe của"),
                    sliderPill: v + "%",
                    m1: { label: tr(lang, "Needless Brag Tags", "Mots Superflus", "Chi tiết thừa để khoe"), value: high ? tr(lang, "2 (Coat + Wedding Pig)", "2 (Chemise + Cochon)", "2 (Áo mới + Lợn cưới)") : tr(lang, "0 (Direct)", "0 (Direct)", "0 (Thẳng thắn)"), tone: high ? "is-warn" : "is-good" },
                    m2: { label: tr(lang, "Village Chuckles", "Rire du Village", "Độ bật cười"), value: high ? "100% 😂" : "10%", tone: high ? "is-good" : "is-warn" },
                    brief: high
                        ? tr(lang, "<strong>Satire Mirror:</strong> One man poses by his gate all day dying to mention his brand-new shirt; a passing neighbor yells about his “wedding pig”—two egos shouting past each other.", "<strong>Effet miroir :</strong> « Depuis ce matin que j'ai mis mon habit neuf… » croise « Avez-vous vu mon cochon de noce passer ? » — plus on force l'éloge, plus la vanité saute aux yeux.", "<strong>Gương soi hài hước:</strong> Một người đứng cổng cả buổi chỉ chờ khoe chiếc áo mới; người kia chạy ngang hỏi tìm con lợn cưới — hai cái tôi nói chệch sang nhau.")
                        : tr(lang, "<strong>Plain Speech:</strong> “Seen a lost pig?” “No, sorry!” Direct, modest, and free of awkward status flexing.", "<strong>Sobriété :</strong> « Avez-vous vu un cochon ? — Non, désolé ! » Aucun détail sur l'habit, aucune fanfaronnade : la vie passe paisiblement.", "<strong>Lời ăn tiếng nói mộc mạc:</strong> “Bác có thấy con lợn chạy qua đây không?” — “Tôi không thấy!” Gọn gàng, thẳng thắn, không phô trương."),
                    svg: high
                        ? framedSvg({
                            label: "Show-Off Shirt and Prized Pig golden frame character confrontation",
                            topPill: tr(lang, "😄 Comic Clash · Two Egos Speaking Past Each Other", "😄 Choc Comique · Deux Vanités Croisées", "😄 Đỉnh Điểm Hài Hước · Kẻ Khoe Áo Gặp Người Khoe Lợn"),
                            footerNote: tr(lang, "Ego Signal Level: ", "Pression de Vanité : ", "Mức độ khoe khoang: ") + v + "% — 🐷 + 👕 😂",
                            frames: [
                                { shape: "hexagon", x: 24, y: 54, w: 236, h: 224, src: "/images/books/previews/vol1-story-01.jpg", fx: 27, fy: 34, zoom: 1.10, badge: "🏃‍♂️ + 🐷", caption: tr(lang, "“Seen my WEDDING pig?!”", "« Mon cochon de NOCE ! »", "« Thấy LỢN CƯỚI đâu?! »") },
                                { shape: "hexagon", x: 378, y: 54, w: 238, h: 224, src: "/images/books/previews/vol1-story-01.jpg", fx: 69, fy: 32, zoom: 1.10, badge: "🧥 ✨", caption: tr(lang, "“Since my NEW shirt…”", "« Depuis mon habit NEUF… »", "« Từ lúc mặc ÁO MỚI… »") }
                            ],
                            extraSvg: '<circle cx="319" cy="146" r="38" fill="#fffbeb" stroke="#f59e0b" stroke-width="3"/><text x="319" y="156" text-anchor="middle" font-size="28">💥</text>' +
                                '<rect x="140" y="294" width="360" height="22" rx="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>' +
                                '<rect x="142" y="296" width="' + Math.max(16, Math.round(356 * (v / 100))) + '" height="18" rx="9" fill="#f59e0b"/>'
                        })
                        : framedSvg({
                            label: "Modest neighbor chat without bragging",
                            topPill: tr(lang, "🙂 Modest Dialogue · Simple Question, Direct Answer", "🙂 Dialogue Sobre · Zéro Vanité", "🙂 Lời Đáp Mộc Mạc · Không Phô Trương"),
                            footerNote: tr(lang, "Grounded Humility: ", "Sobriété Naturelle : ", "Giản dị tự nhiên: ") + v + "% — 🙂",
                            frames: [
                                { shape: "rect", x: 54, y: 58, w: 326, h: 228, src: "/images/books/previews/vol1-story-01.jpg", fx: 48, fy: 48, zoom: 1.05, accent: "jade", badge: tr(lang, "🏡 Village Gate", "🏡 Au Portail", "🏡 Đầu Ngõ Làng"), caption: tr(lang, "Original Art · Full Scene", "Scène Originale", "Toàn Cảnh Truyện") }
                            ],
                            extraSvg: '<rect x="404" y="76" width="204" height="192" rx="18" fill="#ffffff" stroke="#0d9488" stroke-width="2"/>' +
                                '<text x="506" y="120" text-anchor="middle" font-size="28">🙂 🤝</text>' +
                                '<text x="506" y="158" text-anchor="middle" fill="#0f766e" font-size="12.5" font-weight="800">' + tr(lang, "No boast needed:", "Parole simple :", "Thẳng thắn:") + "</text>" +
                                '<text x="506" y="182" text-anchor="middle" fill="#132a27" font-size="11.5" font-weight="600">' + tr(lang, "“Seen a lost pig?”", "« Vu un cochon ? »", "“Thấy con lợn nào không?”") + "</text>" +
                                '<text x="506" y="204" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="700">' + tr(lang, "“No, sorry!”", "« Non, désolé ! »", "“Tôi không thấy!”") + "</text>"
                        })
                };
            },
            buttons: function (st, lang) {
                return [
                    { act: "brag", label: tr(lang, "✨ Strut by the Gate!", "✨ Sortir l'Habit Neuf !", "✨ Diện Áo Mới Ra Cổng!"), cls: st.val >= 60 ? "is-active" : "" },
                    { act: "calm", label: tr(lang, "🙂 Speak Modestly", "🙂 Réponse Sobre", "🙂 Đáp Lời Mộc Mạc"), cls: st.val < 60 ? "is-active" : "" }
                ];
            },
            onAction: function (act, st, render) { st.val = act === "brag" ? 90 : 20; render(); }
        },

        "vol1:30": {
            type: "tradeoff",
            defaultIdx: 4,
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🪭 Folk Trade-Off Studio 30 · Bờm & The Rich Man's Offers", "🪭 Atelier Sagesse 30 · Thằng Bờm Và Phú Ông", "🪭 Truyện Cười 30 · Thằng Bờm Có Cái Quạt Mo"),
                    title: tr(lang, "Negotiating the Palm-Leaf Fan: Flashy Promises vs. Practical Sticky Rice", "Négociation du Quạt Mo : Luxe Piégé vs Bonheur Simple (Nắm Xôi)", "Đổi Quạt Mo: Của Lớn Hứa Hẹn hay Nắm Xôi Thật Tay?"),
                    quiz: tr(lang, {
                        prompt: "Why does humble Bờm laugh off 3 water buffaloes, prized carp, and redwood timber—and gladly trade his palm-leaf fan for a warm handful of sticky rice (nắm xôi)?",
                        options: [
                            { tag: "Option A · Practical Joy & Zero Chains", text: "Bờm sees flashy offers carry hidden burdens or empty boasts, whereas warm sticky rice feeds him right away with no strings attached.", ok: true, feedback: "Timeless Vietnamese wit: knowing the difference between inflated status illusions and honest, immediate real value." },
                            { tag: "Option B · Couldn't Count", text: "He didn't realize nine cows were worth more money.", ok: false, feedback: "Notice how Bờm chuckled politely at every single luxury—clearly seeing through the rich man's bluff." },
                            { tag: "Option C · Allergies", text: "He merely disliked seafood and carpentry.", ok: false, feedback: "Each rejection targeted illusory wealth until something tangible and nourishing appeared!" }
                        ]
                    }, {
                        prompt: "Pourquoi le modeste Bờm refuse-t-il 3 buffles, des carpes rares et du bois précieux pour n'accepter qu'une poignée de riz gluant (« nắm xôi ») ?",
                        options: [
                            { tag: "Option A · Clarté d'esprit & Utilité réelle", text: "Il sait que les biens extravagants attirent impôts, entretien ou pièges du riche, alors que le riz chaud apaise sa faim tout de suite sans chaîne.", ok: true, feedback: "Philosophie du peuple : distinguer la valeur d'usage réelle (nắm xôi + quạt mo) du mirage des grandes promesses." },
                            { tag: "Option B · Ignorance des prix", text: "Il ne savait pas compter jusqu'à trois buffles.", ok: false, feedback: "Bờm rit avec finesse à chaque offre précisément parce qu'il perce à jour le marché de dupe !" },
                            { tag: "Option C · Peur de l'eau", text: "Il refusait le poisson uniquement par allergie.", ok: false, feedback: "Son refus du bois, de l'or/écaille et du bétail prouve une logique de liberté joyeuse et de mesure." }
                        ]
                    }, {
                        prompt: "Vì sao Thằng Bờm cười trừ trước ba bò chín trâu, cá mè và gỗ lim, để rồi vui vẻ đổi quạt mo lấy nắm xôi?",
                        options: [
                            { tag: "Phương án A · Thiết thực và không vướng bận", text: "Bờm biết của lớn của Phú Ông hoặc khó mang vác hoặc tiềm ẩn ràng buộc, còn nắm xôi ấm ăn no ngay lúc đó.", ok: true, feedback: "Sự tinh đời bình dị: phân biệt thứ hữu dụng ngay trước mắt với lời hứa lớn mà xa vời." },
                            { tag: "Phương án B · Không biết đếm", text: "Bờm không biết chín con trâu giá trị hơn nắm xôi.", ok: false, feedback: "Tiếng cười của Bờm sau mỗi lời gạ đổi cho thấy Bờm rất tỉnh táo trước mấy món đồ hào nhoáng." },
                            { tag: "Phương án C · Kén ăn", text: "Chỉ vì Bờm không thích ăn cá mè.", ok: false, feedback: "Bờm từ chối cả gỗ lim lẫn đồi mồi chứ không riêng gì cá." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var offers = tr(lang, [
                    { name: "3 Buffaloes & 9 Cows", icon: "🐃", emoji: "Huge herd needing pastures", accept: false, note: "Flashing big numbers looks generous—yet where would carefree Bờm house twelve giant cattle?", freedom: "30% (Upkeep Burden)", joy: "Bờm Chuckles 😄" },
                    { name: "Deep-Pool Prized Carp", icon: "🐟", emoji: "Fish still swimming out of reach", accept: false, note: "Classic trap: praising something still uncaught at the bottom of a deep pond!", freedom: "45% (Uncaught Promise)", joy: "Bờm Chuckles 😄" },
                    { name: "Whole Raft of Timber", icon: "🪵", emoji: "Heavy logs stuck downriver", accept: false, note: "Zero immediate usefulness for a hungry villager walking barefoot in midday heat.", freedom: "25% (Heavy Deadweight)", joy: "Bờm Chuckles 😄" },
                    { name: "Tortoiseshell Comb", icon: "🪞", emoji: "Fragile luxury ornament", accept: false, note: "Pure vanity item that cannot cool the summer sun or fill an empty stomach.", freedom: "50% (Zero Utility)", joy: "Bờm Chuckles 😄" },
                    { name: "Handful of Sticky Rice", icon: "🍙", emoji: "Warm, real nắm xôi right now", accept: true, note: "Tangible, nourishing, debt-free, and honest: Bờm gladly swaps the palm fan with a bright smile!", freedom: "100% (Pure Freedom)", joy: "Deal Struck! 🤝" }
                ], [
                    { name: "3 Buffles & 9 Vaches", icon: "🐃", emoji: "Trois buffles lourds à nourrir", accept: false, note: "Le riche vante son troupeau — mais où Bờm logerait-il neuf bêtes sans perdre sa liberté ?", freedom: "30% (Entretien)", joy: "Bờm rit 😄" },
                    { name: "Carpe du Bassin Profond", icon: "🐟", emoji: "Un poisson encore au fond de l'étang", accept: false, note: "Promesse floue : le poisson nage encore sous l'eau trouble !", freedom: "45% (Incertain)", joy: "Bờm rit 😄" },
                    { name: "Radeau de Bois Lim", icon: "🪵", emoji: "Des troncs trop lourds à traîner", accept: false, note: "Riche en apparence, impossible à ramener seul au village.", freedom: "25% (Fardeau)", joy: "Bờm rit 😄" },
                    { name: "Peigne d'Écaille & Miroir", icon: "🪞", emoji: "Objet fragile inutile sous le soleil", accept: false, note: "Superflu devant la vraie chaleur d'été que l'éventail en gaine de palmier soulage.", freedom: "50% (Fragile)", joy: "Bờm rit 😄" },
                    { name: "Une Poignée de Xôi Chaud", icon: "🍙", emoji: "Riz gluant réel dans la main", accept: true, note: "Concret, savoureux, immédiat, zéro dette ni entretien : marché conclu avec le sourire !", freedom: "100% (Libre)", joy: "Accord ! 🤝" }
                ], [
                    { name: "Ba bò chín trâu", icon: "🐃", emoji: "Cả đàn lớn khó chăm khó giữ", accept: false, note: "Nghe thì lớn lao nhưng Bờm lấy đâu chuồng bãi nuôi chừng ấy trâu bò?", freedom: "30% (Nặng công giữ)", joy: "Bờm cười 😄" },
                    { name: "Ao sâu cá mè", icon: "🐟", emoji: "Cá còn bơi dưới đáy ao sâu", accept: false, note: "Thứ chưa bắt được lên tay thì vẫn chỉ là lời hứa xa.", freedom: "45% (Chưa cầm tay)", joy: "Bờm cười 😄" },
                    { name: "Một bè gỗ lim", icon: "🪵", emoji: "Gỗ nặng nề khó kéo về nhà", accept: false, note: "Đắt giá nhưng không giải quyết cơn đói và cái nắng giữa buổi.", freedom: "25% (Nặng nề)", joy: "Bờm cười 😄" },
                    { name: "Con chim đồi mồi", icon: "🪞", emoji: "Món chơi quý nhưng mong manh", accept: false, note: "Đẹp mắt với Phú Ông, chứ không thiết thực bằng chiếc quạt mo.", freedom: "50% (Ít thiết thực)", joy: "Bờm cười 😄" },
                    { name: "Nắm xôi nóng", icon: "🍙", emoji: "Cầm tay ăn ngay, nhẹ lòng", accept: true, note: "Thật tay, ấm bụng, không nợ nần ràng buộc — thế là Bờm gật đầu cái rụp!", freedom: "100% (Tự tại)", joy: "Chốt đổi! 🤝" }
                ]);
                var cur = offers[st.idx];
                return {
                    badge: cur.accept ? tr(lang, "🍙 Offer #5 Accepted: Genuine Utility Wins!", "🍙 Offre #5 Acceptée : Bonheur Réel !", "🍙 Món #5 Chốt Đổi: Thiết Thực Lên Ngôi!") : tr(lang, "😄 Luxury Bluff Exposed: Keeps Palm Fan", "😄 Offre Rejetée par Sagesse : Quạt Mo Reste !", "😄 Bờm Lắc Đầu: Giữ Quạt Mo"),
                    controlTitle: tr(lang, "Cycle Through Phú Ông's 5 Offers", "Les 5 Offres du Phú Ông", "Xem 5 lần Phú Ông ra giá"),
                    pill: cur.name,
                    choices: offers.map(function (o, i) { return { label: o.icon + " #" + (i + 1), danger: false }; }),
                    m1: { label: tr(lang, "Real Value & Liberty", "Autonomie & Réalité", "Giá trị thật & Tự do"), value: cur.freedom, tone: cur.accept ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Bờm's Answer", "Verdict de Bờm", "Phản ứng của Bờm"), value: cur.joy, tone: cur.accept ? "is-good" : "is-warn" },
                    brief: "<strong>" + esc(cur.name) + ":</strong> " + esc(cur.note),
                    svg: cur.accept
                        ? framedSvg({
                            label: "Thằng Bờm sticky rice joyful exchange",
                            topPill: tr(lang, "🍙 Offer #5 Accepted: Warm Sticky Rice Wins!", "🍙 Offre #5 Acceptée : Poignée de Xôi Chaud !", "🍙 Món #5 Chốt Đổi: Nắm Xôi Thật Tay!"),
                            footerNote: cur.emoji,
                            frames: [
                                { shape: "rect", x: 46, y: 58, w: 356, h: 256, src: "/images/books/previews/vol1-story-30.jpg", fx: 52, fy: 44, zoom: 1.16, accent: "jade", badge: "🪭 ↔ 🍙", caption: tr(lang, "Fair Honest Joy · Deal Struck!", "Accord Joyeux · Vérité Réelle", "Cười Vui Chốt Đổi!") }
                            ],
                            extraSvg: '<rect x="424" y="76" width="184" height="220" rx="18" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>' +
                                '<text x="516" y="130" text-anchor="middle" font-size="38">🍙 🤝 🪭</text>' +
                                '<text x="516" y="176" text-anchor="middle" fill="#065f46" font-size="14" font-weight="800">' + esc(cur.name) + "</text>" +
                                '<text x="516" y="208" text-anchor="middle" fill="#047857" font-size="12" font-weight="700">' + esc(cur.freedom) + "</text>" +
                                '<text x="516" y="252" text-anchor="middle" fill="#b45309" font-size="13" font-weight="800">' + esc(cur.joy) + "</text>"
                        })
                        : framedSvg({
                            label: "Thằng Bờm rejects flashy promises",
                            topPill: cur.name + " · " + cur.joy,
                            footerNote: cur.emoji,
                            frames: [
                                { shape: "circle", x: 30, y: 60, w: 222, h: 222, src: "/images/books/previews/vol1-story-30.jpg", fx: 25, fy: 43, zoom: 1.35, accent: "gold", badge: tr(lang, "Phú Ông Offer", "Offre du Riche", "Phú Ông gạ đổi"), caption: cur.icon + " " + cur.name },
                                { shape: "hexagon", x: 386, y: 60, w: 224, h: 222, src: "/images/books/previews/vol1-story-30.jpg", fx: 78, fy: 36, zoom: 1.36, accent: "jade", badge: tr(lang, "Bờm & Palm Fan", "Bờm & Quạt Mo", "Bờm & Quạt Mo"), caption: "😄 🪭" }
                            ],
                            extraSvg: '<line x1="256" y1="186" x2="380" y2="154" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round"/>' +
                                '<circle cx="318" cy="170" r="24" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5"/><text x="318" y="178" text-anchor="middle" font-size="22">⚖️</text>' +
                                '<text x="318" y="216" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="800">' + esc(cur.freedom) + "</text>"
                        })
                };
            }
        },

        "vol1:39": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🪢 Logic & Accountability Lab 39 · Just Holding the Rope", "🪢 Atelier Logique 39 · Cầm Sợi Dây Thừng", "🪢 Truyện Cười 39 · Cầm Sợi Dây Thừng"),
                    title: tr(lang, "Technical Wordplay vs. Real Accountability: What's at the Other End?", "Sophisme vs Réalité : « Je ne tenais qu'un bout de ficelle ! »", "Ngụy Biện Nửa Sự Thật: Đầu Dây Bên Kia Buộc Con Gì?"),
                    quiz: tr(lang, {
                        prompt: "What universal life lesson sits underneath the sly defendant's courtroom excuse?",
                        options: [
                            { tag: "Option A · Trace Consequences Whole", text: "Framing an action technically while cropping out what is tied to the other end does not erase real responsibility.", ok: true, feedback: "Sharp critical thinking: Vietnamese humor shows how selective framing falls apart the second we trace the full chain." },
                            { tag: "Option B · Clever Loophole Works", text: "If someone only touches the lead rope, no theft occurred.", ok: false, feedback: "The magistrate saw straight past the cropped excuse to the missing buffalo at the other end!" },
                            { tag: "Option C · Pure Accident", text: "He stumbled onto a loose stray cord in darkness.", ok: false, feedback: "His cheeky courtroom defense deliberately cropped out the cow tied to the rope." }
                        ]
                    }, {
                        prompt: "Quelle leçon universelle cache la réponse rusée du voleur devant le tribunal ?",
                        options: [
                            { tag: "Option A · Responsabilité des conséquences", text: "Couper une action de sa conséquence réelle (« je ne tenais qu'une corde » en oubliant le buffle attaché au bout) ne change pas la vérité des faits.", ok: true, feedback: "Exact ! La logique populaire démasque le jeu de mots : tenir la corde d'un buffle volé reste voler le buffle." },
                            { tag: "Option B · Bonne défense juridique", text: "Une corde seule coûte trop peu pour être jugée au tribunal.", ok: false, feedback: "Le juge rit ou voit clair immédiatement : la question porte sur ce qui était attaché au bout de la corde." },
                            { tag: "Option C · Erreur de corde", text: "Il avait confondu le buffle avec une chèvre.", ok: false, feedback: "C'était un alibi rhétorique calculé pour minimiser la faute." }
                        ]
                    }, {
                        prompt: "Câu trả lời khôn lỏi trước công đường trong truyện 'Cầm sợi dây thừng' nhắc chúng ta điều gì?",
                        options: [
                            { tag: "Phương án A · Nhìn trọn chuỗi hệ quả", text: "Chỉ kể một nửa sự thật ('tôi chỉ cầm sợi dây') mà cắt bỏ đầu dây bên kia buộc con trâu không làm mất đi trách nhiệm thật.", ok: true, feedback: "Chuẩn xác: câu hỏi của quan buộc anh ta nối lại phần bị giấu để lộ toàn bộ sự việc." },
                            { tag: "Phương án B · Mẹo cãi thắng kiện", text: "Chỉ cần chạm vào dây chứ không chạm vào trâu thì vô tội.", ok: false, feedback: "Quan tòa nhìn ngay ra lỗ hổng khi hỏi đầu dây kia buộc cái gì." },
                            { tag: "Phương án C · Nhặt nhầm trong đêm", text: "Anh ta vô tình vấp phải dây rơi giữa đường.", ok: false, feedback: "Đây là lời chống chế cố tình tách rời hành động khỏi hậu quả." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var showEnd = st.idx === 1;
                return {
                    badge: showEnd ? tr(lang, "🐃 Full Context: Buffalo Tied at the Other End!", "🐃 Vérité Complète : Le Buffle est au Bout !", "🐃 Toàn Cảnh Sự Thật: Con Trâu Ở Đầu Dây!") : tr(lang, "🪢 Cropped Excuse: 'Merely Holding a Piece of Rope!'", "🪢 Cadrage Sélectif : « Juste une corde… »", "🪢 Cắt Khung Hình: “Tôi chỉ cầm sợi dây!”"),
                    controlTitle: tr(lang, "Inspect the Courtroom Framing", "Tester le Cadrage du Récit", "Soi cách anh ta kể nửa câu chuyện"),
                    pill: showEnd ? tr(lang, "Full Chain", "Chaîne Complète", "Đủ cả hai đầu") : tr(lang, "Cropped Frame", "Moitié Coupée", "Cắt mất một nửa"),
                    choices: [
                        { label: tr(lang, "🪢 Show Cropped Excuse", "🪢 Voir Seulement la Corde", "🪢 Chỉ nhìn sợi dây"), danger: true },
                        { label: tr(lang, "🐃 Trace Full Chain", "🐃 Révéler Toute la Corde", "🐃 Lần sang đầu dây kia") }
                    ],
                    m1: { label: tr(lang, "Wordplay Trick", "Ruse Rhétorique", "Mẹo nói lấp lửng"), value: showEnd ? tr(lang, "Exposed", "Démasquée", "Đã lộ rõ") : tr(lang, "Framing Active", "Active", "Đang che giấu"), tone: showEnd ? "is-good" : "is-warn" },
                    m2: { label: tr(lang, "Reality Verdict", "Verdict du Juge", "Phán quyết"), value: showEnd ? tr(lang, "Accountable", "Coupable (100%)", "Chịu trách nhiệm") : tr(lang, "False Innocence", "Doute Apparent", "Tưởng như vô can"), tone: showEnd ? "is-good" : "is-danger" },
                    brief: showEnd
                        ? tr(lang, "<strong>Full Picture Revealed:</strong> True, his hand touched only hemp fiber—except the neighbor's stolen buffalo walked firmly on the far end!", "<strong>Chaîne complète :</strong> Oui, tu ne tenais qu'un mètre de chanvre… mais à l'autre bout tirait bel et bien le buffle du voisin !", "<strong>Khi nhìn đủ hai đầu dây:</strong> Đúng là tay chỉ cầm đoạn dây gai, nhưng đầu dây kia buộc nguyên con trâu nhà hàng xóm!")
                        : tr(lang, "<strong>Cropped Framing:</strong> Cutting the scene in half makes holding an old scrap of rope look harmless—until you scroll your eyes right.", "<strong>Demi-vérité comique :</strong> Couper l'image à 50% fait presque passer le voleur pour victime d'une ficelle innocente.", "<strong>Nửa khung hình khéo léo:</strong> Cắt mất nửa bên phải thì chuyện cầm sợi dây nghe vô hại lạ thường."),
                    svg: showEnd
                        ? framedSvg({
                            label: "Just holding the rope full context reveals buffalo",
                            topPill: tr(lang, "🐃 Full Chain Revealed: Rope Leads Straight to Buffalo!", "🐃 Chaîne Complète : Le Buffle est Bien Au Bout !", "🐃 Nhìn Đủ Cả Hai Đầu: Con Trâu Buộc Ngay Đầu Dây!"),
                            footerNote: tr(lang, "Un-cropping the scene exposes selective truth wordplay instantly", "Dézoomer le cadre révèle toute la vérité de la situation", "Mở rộng khung hình là lộ rõ ngụy biện nửa sự thật"),
                            frames: [
                                { shape: "rect", x: 26, y: 58, w: 348, h: 254, src: "/images/books/previews/vol1-story-39.jpg", fx: 46, fy: 49, zoom: 1.04, accent: "jade", badge: tr(lang, "Full Frame", "Vue Complète", "Toàn Khung"), caption: tr(lang, "Rope in Hand + Witness", "Main + Corde", "Tay Cầm Dây + Nhân Chứng") },
                                { shape: "hexagon", x: 392, y: 60, w: 222, h: 250, src: "/images/books/previews/vol1-story-39.jpg", fx: 86, fy: 52, zoom: 1.44, accent: "gold", badge: "🐃 Proof!", caption: tr(lang, "Neighbor's Buffalo!", "Buffle du Voisin !", "Con Trâu Hàng Xóm!") }
                            ],
                            extraSvg: '<path d="M 358 186 L 402 186" stroke="#d97706" stroke-width="5" stroke-dasharray="6 4"/>'
                        })
                        : framedSvg({
                            label: "Just holding the rope cropped framing excuse",
                            topPill: tr(lang, "🪢 Cropped Framing: 'Only Touching Hemp Rope!'", "🪢 Cadrage Sélectif : « Juste un bout de corde ! »", "🪢 Cắt Khung Hình: “Tôi Chỉ Cầm Sợi Dây Thôi!”"),
                            footerNote: tr(lang, "Click 'Trace Full Chain' to reveal what sits outside this cropped square!", "Cliquez « Révéler Toute la Corde » pour voir hors cadre !", "Bấm « Lần sang đầu dây kia » để xem phần bị che ngoài khung!"),
                            backdrop: { top: "#fff1f2", bottom: "#fef9e7" },
                            frames: [
                                { shape: "square", x: 42, y: 58, w: 256, h: 256, src: "/images/books/previews/vol1-story-39.jpg", fx: 49, fy: 50, zoom: 1.42, accent: "gold", badge: tr(lang, "Selective Crop", "Cadrage Coupé", "Cắt Cúp Khung"), caption: "🪢 “Just a rope!”" }
                            ],
                            extraSvg: '<rect x="330" y="72" width="270" height="228" rx="18" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="8 5"/>' +
                                '<text x="465" y="158" text-anchor="middle" font-size="38">❓ ✂️ ❓</text>' +
                                '<text x="465" y="198" text-anchor="middle" fill="#be123c" font-size="13.5" font-weight="800">' + tr(lang, "HIDDEN OUT OF FRAME", "CENSURÉ HORS CADRE", "BỊ GIẤU NGOÀI KHUNG") + "</text>" +
                                '<text x="465" y="226" text-anchor="middle" fill="#9f1239" font-size="11.5" font-weight="600">' + tr(lang, "What is tied to the other end?", "Qu'y a-t-il à l'autre bout ?", "Đầu dây bên kia đang buộc gì?") + "</text>"
                        })
                };
            }
        },

        "vol1:41": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🦆 Folk Satire Lab 41 · Selling the Impossible (Buôn Vịt Trời)", "🦆 Atelier Logique 41 · Buôn Vịt Trời", "🦆 Truyện Cười 41 · Buôn Vịt Trời"),
                    title: tr(lang, "Selling Wild Ducks in Mid-Air: Pre-Selling What You Never Caught", "Vendre des Canards Sauvages en Vol : Bulle Spéculative vs Réalité", "Chốt Đơn Trên Mây: Bán Đàn Vịt Đang Bay Giữa Trời"),
                    quiz: tr(lang, {
                        prompt: "In modern Vietnamese speech, what timeless warning does the idiom 'buôn vịt trời' (trading wild sky-ducks) carry from this story?",
                        options: [
                            { tag: "Option A · Don't Sell Uncaught Air", text: "Never pre-sell or gamble family money on hyped assets you do not actually hold in hand.", ok: true, feedback: "Enduring financial wisdom: promising goods flying free across the clouds collapses the instant buyers ask to collect." },
                            { tag: "Option B · Sky Navigation", text: "An ancient calendar method tracking migrating birds.", ok: false, feedback: "The clever rogue pointed up at wild ducks to trick a couple into paying upfront cash." },
                            { tag: "Option C · Fair Barter", text: "Paying wholesale prices at dawn markets.", ok: false, feedback: "It warns directly against speculative hype and empty paper promises." }
                        ]
                    }, {
                        prompt: "Que désigne encore aujourd'hui l'expression vietnamienne « buôn vịt trời » née de ce conte ?",
                        options: [
                            { tag: "Option A · Promettre sans posséder", text: "Spéculer et encaisser de l'argent sur des biens ou projets qui ne sont pas encore réellement saisis en main.", ok: true, feedback: "Exact ! L'humour populaire enseigne la prudence : compter et vendre ce qui vole encore dans les nuages se termine toujours en déroute." },
                            { tag: "Option B · Élevage rapide", text: "Une technique agricole pour élever des canards en montagne.", ok: false, feedback: "Rien d'agricole : le vendeur montra simplement un vol sauvage dans le ciel pour encaisser une avance !" },
                            { tag: "Option C · Export maritime", text: "Le commerce des plumes vers le Sud.", ok: false, feedback: "C'est une métaphore classique sur les ventes fictives." }
                        ]
                    }, {
                        prompt: "Trong tiếng Việt ngày nay, thành ngữ 'buôn vịt trời' bắt nguồn từ truyện này nhắc nhở điều gì?",
                        options: [
                            { tag: "Phương án A · Chớ tin lời bán thứ chưa cầm trong tay", text: "Cảnh giác với những lời rao bán, hứa hẹn sinh lời từ tài sản viển vông chưa hề thuộc quyền sở hữu của người bán.", ok: true, feedback: "Triết lý tỉnh táo: thứ còn bay trên trời thì đến lúc giao hàng sẽ tan biến ngay." },
                            { tag: "Phương án B · Nghề nuôi vịt vùng cao", text: "Kỹ thuật chăn thả vịt tự nhiên.", ok: false, feedback: "Anh ta chỉ tay lên đàn vịt trời bay qua để lừa lấy tiền đặt cọc." },
                            { tag: "Phương án C · Buôn bán đường thủy", text: "Cách tính mùa chim di cư.", ok: false, feedback: "Đây là ẩn dụ kinh điển cho giao dịch ảo." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var reality = st.idx === 1;
                return {
                    badge: reality ? tr(lang, "⚠️ Speculation Bubble Pops: Zero Ducks Caught!", "⚠️ Bulle Éclatée : Zéro Canard en Main !", "⚠️ Lúc Giao Hàng: Không Một Con Vịt!") : tr(lang, "☁️ Hyped Sale: 100 Sky-Ducks Promised!", "☁️ Dans les Nuages : 100 Canards Imaginaires Vendus", "☁️ Lúc Rao Bán: Cả Đàn Đang Bay Trên Mây!"),
                    controlTitle: tr(lang, "Compare Sky Hype vs. Ground Reality", "Comparer la Promesse et la Réalité", "Đối chiếu lời hứa và lúc giao hàng"),
                    pill: reality ? tr(lang, "Delivery Time", "Livraison Réelle", "Lúc nhận hàng") : tr(lang, "Upfront Sale", "Vente en Ligne du Ciel", "Lúc thu tiền"),
                    choices: [
                        { label: tr(lang, "☁️ Point at Clouds & Take Cash", "☁️ Montrer les Nuages & Encaisser", "☁️ Chỉ trời thu tiền trước"), danger: true },
                        { label: tr(lang, "🪵 Delivery Morning", "🪵 Jour de Livraison au Champ", "🪵 Sáng hôm giao hàng") }
                    ],
                    m1: { label: tr(lang, "Real Assets Held", "Biens en Main", "Hàng thật trong tay"), value: "0", tone: "is-danger" },
                    m2: { label: tr(lang, "Bubble Collapse Risk", "Risque d'Écroulement", "Nguy cơ vỡ trận"), value: reality ? "100% 💥" : tr(lang, "95% (Masked)", "95% (Masqué)", "95% (Bị che mắt)"), tone: reality ? "is-danger" : "is-warn" },
                    brief: reality
                        ? tr(lang, "<strong>Delivery Morning:</strong> When trusting buyers ask for their flock, wild ducks are miles over the horizon—only empty sky remains.", "<strong>Réveil brutal :</strong> Quand les acheteurs demandent leurs canards, la volée s'est envolée depuis longtemps — laissant bâtons et ridicule.", "<strong>Thực tế phũ phàng:</strong> Đến lúc cần giao hàng, đàn vịt trời đã bay khuất chân mây — chỉ còn bầu trời trống rỗng.")
                        : tr(lang, "<strong>Paper Promise:</strong> Pointing confidently at wild birds gliding past clouds convinces greedy listeners to pay real silver for thin air.", "<strong>Mirage spéculatif :</strong> « Regardez ce gros vol au-dessus de l'étang, achetez-le à crédit tout de suite ! »", "<strong>Lời hứa mây gió:</strong> Chỉ tay đầy tự tin lên đàn chim đang bay cũng đủ khiến người nhẹ dạ rút tiền thật."),
                    svg: reality
                        ? framedSvg({
                            label: "Selling wild sky ducks delivery morning reality check",
                            topPill: tr(lang, "💨 Delivery Day: Flock Vanished, Angry Buyers!", "💨 Jour J : Ciel Vide & Colère !", "💨 Sáng Giao Hàng: Vịt Bay Mất, Trống Trơn!"),
                            footerNote: tr(lang, "0 Ducks Caught in Basket · Paper Promises Collapse", "0 Canard en Main · L'illusion s'envole", "Giỏ trống không · Lời rao mây gió sụp đổ"),
                            backdrop: { top: "#fff1f2", bottom: "#fef9e7" },
                            frames: [
                                { shape: "square", x: 34, y: 58, w: 266, h: 256, src: "/images/books/previews/vol1-story-41.jpg", fx: 62, fy: 52, zoom: 1.24, accent: "danger", badge: "🪵 Reality Check", caption: tr(lang, "Bamboozled Buyers!", "Acheteurs Furieux", "Chủ Nhà Đòi Vịt!") },
                                { shape: "circle", x: 334, y: 66, w: 264, h: 240, src: "/images/books/previews/vol1-story-41.jpg", fx: 25, fy: 52, zoom: 1.32, badge: "🏃‍♂️💨 Escaping", caption: tr(lang, "Trickster Cornered", "Ruse Démasquée", "Lộ Mánh Buôn Vịt Trời") }
                            ]
                        })
                        : framedSvg({
                            label: "Selling wild sky ducks upfront hype clouds",
                            topPill: tr(lang, "☁️ Upfront Hype: Selling Uncaught Wild Ducks!", "☁️ Mirage Spéculatif : Vente en Vol !", "☁️ Lúc Rao Bán: Chốt Đơn Trên Mây!"),
                            footerNote: tr(lang, "💰 Real cash handed over while 'inventory' flies past clouds!", "💰 Argent encaissé pendant que le bien vole encore !", "💰 Thu tiền thật trong khi 'hàng' còn bay trên trời!"),
                            frames: [
                                { shape: "hexagon", x: 38, y: 58, w: 274, h: 256, src: "/images/books/previews/vol1-story-41.jpg", fx: 82, fy: 15, zoom: 1.54, badge: "🦆 Wild Sky Flock", caption: tr(lang, "Flying Past Clouds", "En Plein Vol", "Đàn Vịt Trên Mây") }
                            ],
                            extraSvg: '<rect x="338" y="72" width="266" height="228" rx="18" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/>' +
                                '<text x="471" y="128" text-anchor="middle" font-size="36">🦆 🦆 ☁️</text>' +
                                '<text x="471" y="172" text-anchor="middle" fill="#b45309" font-size="14" font-weight="800">' + tr(lang, "Real Assets Held: 0", "Biens en Main : 0", "Hàng Thật: 0 Con") + "</text>" +
                                '<text x="471" y="204" text-anchor="middle" fill="#be123c" font-size="12" font-weight="700">' + tr(lang, "95% Bubble Collapse Risk!", "95% Risque de Bulle !", "95% Nguy Cơ Vỡ Trận!") + "</text>" +
                                '<text x="471" y="246" text-anchor="middle" font-size="22">💰 ➡ 💨</text>'
                        })
                };
            }
        },

        "kitchen:01": {
            type: "threshold",
            min: 65, max: 100, step: 1, initialState: { val: 88 },
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🍜 Culinary Physics Atlas 01 · Phở Bò Hà Nội", "🍜 Atlas Culinaire 01 · Phở Bò de Hanoï", "🍜 Sa Bàn Bếp 01 · Phở Bò Hà Nội"),
                    title: tr(lang, "Bone Broth Clarity: Why Bare Simmer Beats Rapid Boil", "Clarté du Bouillon : Mijotage Doux vs Ébullition", "Bí Quyết Nước Dùng Trong Vắt Như Hổ Phách"),
                    quiz: tr(lang, {
                        prompt: "Why does Hanoi Phở forbid rapid boiling with a snapped-shut lid?",
                        options: [
                            { tag: "Option A · Emulsified Fat Clouds Broth", text: "Rapid churning droplets emulsify marrow fat into murky brown turbidity instead of amber clarity.", ok: true, feedback: "Exact: after the 15-minute blanch, steady 85–90°C bare simmering uncovers pure marrow sweetness." },
                            { tag: "Option B · Cinnamon Evaporates", text: "Whole spices vanish unless trapped under high steam pressure.", ok: false, feedback: "Charred ginger and star anise infuse cleanly in gentle simmering broth." },
                            { tag: "Option C · Noodles Melt Inside", text: "Rice noodles cook directly in the bone pot.", ok: false, feedback: "Bánh phở are always scalded separately right before ladling boiling-hot clear stock." }
                        ]
                    }, {
                        prompt: "Pourquoi le phở traditionnel d'Hanoï interdit-il l'ébullition forte à couvert ?",
                        options: [
                            { tag: "Option A · Émulsion des graisses", text: "L'ébullition agitée émulsionne la graisse de moelle et trouble le bouillon au lieu de le garder limpide.", ok: true, feedback: "Exact ! Après le blanchiment, un doux frémissement entre 85 et 90 °C préserve la limpidité ambrée." },
                            { tag: "Option B · Pression trop faible", text: "Sans couvercle fermé, la cannelle perd tout arôme.", ok: false, feedback: "Les épices grillées infusent parfaitement à feu doux découvert." },
                            { tag: "Option C · Cuisson des nouilles", text: "Les nouilles de riz cuisent dans la marmite d'os.", ok: false, feedback: "Les nouilles sont blanchies séparément avant de verser le bouillon clair." }
                        ]
                    }, {
                        prompt: "Vì sao nước dùng Phở Bò Hà Nội kiêng đun sôi sùng sục và đậy vung kín?",
                        options: [
                            { tag: "Phương án A · Chống đục do nhũ hóa mỡ", text: "Sóng sôi mạnh đánh tan váng mỡ hòa lẫn vào nước dùng khiến nước đục ngầu, mất độ trong hổ phách.", ok: true, feedback: "Chuẩn xác: sau khi chần xương 15 phút, giữ lửa liu riu mở vung 85–90°C giữ vị ngọt thanh và nước trong vắt." },
                            { tag: "Phương án B · Mất mùi hồi quế", text: "Không đậy vung thì thảo quả bay hết mùi.", ok: false, feedback: "Gừng hành nướng đã tiết hương đậm ngay ở lửa liu riu." },
                            { tag: "Phương án C · Sợi phở bị nát", text: "Sợi phở được ninh chung với xương bò 6 tiếng.", ok: false, feedback: "Bánh phở chỉ được chần riêng lúc chan tô ăn ngay." }
                        ]
                    })
                };
            },
            buttons: function (st, lang) {
                return [
                    { act: "simmer", label: tr(lang, "✨ 88°C Bare Simmer", "✨ 88 °C Frémissement", "✨ 88°C Liu Riu"), cls: st.val >= 80 && st.val <= 92 ? "is-active" : "" },
                    { act: "boil", label: tr(lang, "🫧 100°C Rolling Boil", "🫧 100 °C Ébullition", "🫧 100°C Sôi Mạnh"), cls: st.val >= 95 ? "is-action" : "" }
                ];
            },
            onAction: function (act, st, render, stopAnim) {
                stopAnim();
                st.val = act === "simmer" ? 88 : 100;
                render();
            },
            compute: function (st, lang) {
                var temp = st.val;
                var zone = temp < 80 ? "under" : (temp <= 92 ? "golden" : "boil");
                var clarity = zone === "golden" ? "98% Amber Clear" : (zone === "under" ? "Under-Extracted" : "Cloudy Emulsified");
                var badge = zone === "golden"
                    ? tr(lang, "✨ Sweet Bare Simmer (" + temp + "°C): Crystal Marrow Clarity", "✨ Frémissement Idéal (" + temp + " °C) : Limpide", "✨ Lửa Liu Riu Chuẩn (" + temp + "°C): Nước Trong Hổ Phách")
                    : (zone === "under"
                        ? tr(lang, "🌡️ Too Cool (" + temp + "°C): Marrow Flavor Stays Locked", "🌡️ Trop Froid (" + temp + " °C) : Extraction Faible", "🌡️ Chưa Đủ Nhiệt (" + temp + "°C): Chưa Ra Hết Ngọt Xương")
                        : tr(lang, "🫧 Rolling Boil (" + temp + "°C): Fat Churning Clouds Broth!", "🫧 Grosse Ébullition (" + temp + " °C) : Bouillon Trouble !", "🫧 Sôi Sùng Sục (" + temp + "°C): Nhũ Hóa Mỡ Gây Đục Nước!"));
                var brothColor = zone === "golden" ? "#eab308" : (zone === "under" ? "#fde047" : "#a16207");
                var potWave = zone === "boil" ? "M 185 162 Q 245 144 310 162 T 435 162" : "M 185 164 Q 245 160 310 164 T 435 164";
                var bubbles = zone === "boil"
                    ? '<circle cx="240" cy="186" r="6" fill="#fef9c3"/><circle cx="290" cy="176" r="8" fill="#fef9c3"/><circle cx="345" cy="188" r="7" fill="#fef9c3"/><circle cx="385" cy="172" r="5" fill="#fef9c3"/>'
                    : (zone === "golden"
                        ? '<circle cx="255" cy="172" r="2.5" fill="#fef9c3" opacity="0.8"/><circle cx="340" cy="170" r="2.5" fill="#fef9c3" opacity="0.8"/>'
                        : '');
                return {
                    badge: badge,
                    sliderLabel: tr(lang, "Simmer Pot Temperature", "Température du Bouillon", "Nhiệt độ nồi nước dùng"),
                    sliderPill: temp + " °C",
                    m1: { label: tr(lang, "Broth Clarity", "Clarté", "Độ trong nước dùng"), value: clarity, tone: zone === "golden" ? "is-good" : (zone === "boil" ? "is-danger" : "is-warn") },
                    m2: { label: tr(lang, "Flavor Balance", "Extraction", "Ngọt xương & gia vị"), value: zone === "golden" ? "Pure Sweet Marrow" : (zone === "under" ? "Flat / Thin" : "Greasy & Cloudy"), tone: zone === "golden" ? "is-good" : "is-warn" },
                    brief: zone === "golden"
                        ? tr(lang, "<strong>85–90°C Open-Lid Bare Simmer:</strong> Only gentle pinhead ripples rise to the surface. Collagen melts cleanly while marrow stays crystal gold.", "<strong>85–90 °C à découvert :</strong> De minuscules bulles affleurent sans troubler la graisse — pureté dorée garantie.", "<strong>85–90°C mở vung liu riu:</strong> Chỉ lăn tăn bọt tăm, tủy xương tiết ngọt mà nước vẫn giữ màu hổ phách trong veo.")
                        : tr(lang, "<strong>Adjust toward 85–90°C:</strong> Under 80°C barely extracts bone collagen; boiling above 95°C traps fat droplets into brown cloudiness.", "<strong>Réglez vers 85–90 °C :</strong> En dessous l'os ne donne pas tout son parfum ; au-dessus le bouillon se trouble.", "<strong>Điều chỉnh về 85–90°C:</strong> Dưới 80°C không ra hết ngọt xương; sôi mạnh trên 95°C làm mỡ đánh tan gây đục."),
                    svg: '<svg viewBox="0 0 620 340" role="img" aria-label="Pho simmering temperature clarity cross section">' +
                        '<defs><linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient></defs>' +
                        '<rect width="620" height="340" rx="16" fill="url(#pk-sky)"/>' +
                        '<rect x="175" y="136" width="270" height="128" rx="16" fill="#334155" stroke="#94a3b8" stroke-width="3"/>' +
                        '<rect x="185" y="156" width="250" height="98" rx="10" fill="' + brothColor + '" opacity="' + (zone === "boil" ? "0.75" : "0.92") + '"/>' +
                        '<path d="' + potWave + '" fill="none" stroke="#fef9c3" stroke-width="3"/>' +
                        bubbles +
                        '<ellipse cx="262" cy="224" rx="34" ry="15" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/><ellipse cx="352" cy="226" rx="30" ry="13" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>' +
                        '<circle cx="310" cy="220" r="12" fill="#92400e"/><text x="310" y="224" text-anchor="middle" fill="#fef3c7" font-size="10">★</text>' +
                        '<path d="M 225 282 L 395 282" stroke="#f97316" stroke-width="6" stroke-linecap="round" opacity="' + (zone === "boil" ? "1" : "0.45") + '"/>' +
                        '<rect x="44" y="42" width="150" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
                        '<text x="119" y="66" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800">' + temp + '°C</text>' +
                        '<text x="119" y="86" text-anchor="middle" fill="#64748b" font-size="11">' + tr(lang, "Open-Lid Pot", "Sans Couvercle", "Mở Vung") + '</text>' +
                        '<rect x="426" y="42" width="160" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
                        '<text x="506" y="66" text-anchor="middle" fill="' + (zone === "golden" ? "#0d9488" : "#be123c") + '" font-size="12.5" font-weight="800">' + clarity + '</text>' +
                        '<text x="506" y="86" text-anchor="middle" fill="#64748b" font-size="11">' + tr(lang, "Hanoi Target: 88°C", "Cible : 88 °C", "Chuẩn: 85–90°C") + '</text>' +
                        '</svg>'
                };
            }
        },

        "proverbs:01": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function (lang) {
                return {
                    kicker: tr(lang, "🎋 Ca Dao Prosody Lab 01 · Công Cha Nghĩa Mẹ", "🎋 Atlas Poétique 01 · Công Cha Nghĩa Mẹ", "🎋 Sa Bàn Ca Dao 01 · Công Cha Nghĩa Mẹ"),
                    title: tr(lang, "Lục Bát (6–8) Meter: Classical Rhyme vs. Southern Folk Rhyme", "Mètre Lục Bát (6–8) : Rime Classique vs Variante du Sud", "Cấu Trúc Gieo Vần Lục Bát: Vần Chuẩn 6–6 & Vần Lưng 6–4"),
                    quiz: tr(lang, {
                        prompt: "In strict Vietnamese lục bát (6–8) meter, how do the two lines link their chime?",
                        options: [
                            { tag: "Option A · 6th-Syllable Level Rhyme", text: "The 6th syllable of line one rhymes on a level bằng tone with the 6th syllable of line two.", ok: true, feedback: "Exact: e.g., Sơn ↔ nguồn (vần thông) or tranh ↔ đành, then line two's 8th syllable launches the next couplet." },
                            { tag: "Option B · Strict 10-Syllable Rhyming", text: "Every line contains 10 syllables with identical end rhymes.", ok: false, feedback: "Lục bát strictly alternates a 6-syllable line (lục) and an 8-syllable line (bát)." },
                            { tag: "Option C · Pure Prose Without Tone Rules", text: "Syllable tones do not matter in oral ca dao.", ok: false, feedback: "Tone alternation (bằng–trắc) creates the gentle cradle-hammock melody." }
                        ]
                    }, {
                        prompt: "Dans la versification lục bát (6–8), comment s'enchaînent les deux vers ?",
                        options: [
                            { tag: "Option A · Rime à la 6e syllabe", text: "La 6e syllabe du vers de 6 pieds rime sur un ton plat (bằng) avec la 6e syllabe du vers de 8 pieds.", ok: true, feedback: "Exact ! Par exemple Sơn ↔ nguồn ou tranh ↔ đành — le rythme imite le balancement d'un hamac." },
                            { tag: "Option B · Alexandrins", text: "Chaque vers compte douze syllabes sans règle tonale.", ok: false, feedback: "Le lục bát alterne strictement 6 puis 8 syllabes." },
                            { tag: "Option C · Sans tons", text: "Les six tons ne jouent aucun rôle dans les ca dao.", ok: false, feedback: "La mélodie tonale permet la mémorisation orale millénaire." }
                        ]
                    }, {
                        prompt: "Trong thể thơ Lục Bát truyền thống, chữ thứ 6 của câu sáu thường gieo vần với chữ nào ở câu tám?",
                        options: [
                            { tag: "Phương án A · Chữ thứ 6 (thanh bằng)", text: "Chữ thứ 6 câu lục vần với chữ thứ 6 câu bát (hoặc vần lưng 6–4 ở dị bản dân gian), đều mang thanh bằng.", ok: true, feedback: "Chuẩn xác: như 'Sơn ↔ nguồn', 'tranh ↔ đành' tạo nhịp đưa võng êm ái dễ thuộc qua bao thế hệ." },
                            { tag: "Phương án B · Chữ đầu câu bát", text: "Chữ cuối câu lục luôn vần với chữ thứ nhất câu bát.", ok: false, feedback: "Quy luật lục bát neo ở chữ thứ 6 (hoặc vần lưng chữ 4) chứ không phải chữ thứ 1." },
                            { tag: "Phương án C · Không cần vần", text: "Ca dao đọc tự do như văn xuôi.", ok: false, feedback: "Chính hệ vần điệu 6–8 giúp người dân truyền khẩu nguyên vẹn suốt nhiều thế kỷ." }
                        ]
                    })
                };
            },
            compute: function (st, lang) {
                var southern = st.idx === 1;
                return {
                    badge: southern ? tr(lang, "🌾 1897 Saigon Variant (6–4 Inner Rhyme): ôi ↔ trời", "🌾 Variante du Sud (1897) : rime intérieure 6–4", "🌾 Dị Bản Nam Bộ 1897 (Vần Lưng 6–4): ôi ↔ trời") : tr(lang, "⛰️ Classical Lục Bát (6–6 Chime): Thái Sơn ↔ nguồn", "⛰️ Lục Bát Classique (6–6) : Thái Sơn ↔ nguồn", "⛰️ Lục Bát Chuẩn (Vần 6–6): Thái Sơn ↔ nguồn"),
                    controlTitle: tr(lang, "Inspect Oral Lục Bát Meter", "Comparer Deux Cadences Lục Bát", "Soi nhịp gieo vần qua hai dị bản"),
                    pill: southern ? "1897 Của (6–4)" : "Classic (6–6)",
                    choices: [
                        { label: tr(lang, "⛰️ Classical (Sơn ↔ Nguồn)", "⛰️ Classique (Sơn ↔ Nguồn)", "⛰️ Bản Chuẩn (Sơn ↔ Nguồn)") },
                        { label: tr(lang, "🌾 Southern 1897 (Ôi ↔ Trời)", "🌾 Sud 1897 (Ôi ↔ Trời)", "🌾 Nam Bộ 1897 (Ôi ↔ Trời)") }
                    ],
                    m1: { label: tr(lang, "Rhyme Bridge", "Lien de Rime", "Cầu nối vần"), value: southern ? "Beat 6 → Beat 4 (Vần Lưng)" : "Beat 6 → Beat 6 (Vần Thông)", tone: "is-good" },
                    m2: { label: tr(lang, "Voice Register", "Registre", "Sắc thái vùng miền"), value: southern ? "Saigon Dialect (trượng, ngãi)" : "Pan-Vietnamese Standard", tone: "is-warn" },
                    brief: southern
                        ? tr(lang, "<strong>Huỳnh Tịnh Paulus Của (1897):</strong> Southern singers used warm dialect words (<em>ôi, trượng, ngãi</em>) and chimed early at Beat 4 (<em>ôi ↔ trời</em>) to match delta lullaby breath.", "<strong>Saïgon 1897 :</strong> Les variantes chantées du Sud emploient <em>ôi, trượng, ngãi</em> et riment dès la 4e syllabe.", "<strong>Câu hát góp 1897:</strong> Giọng Nam mộc mạc (<em>trượng, ôi, ngãi</em>) gieo vần lưng ngay chữ thứ 4 câu bát rất thuận hơi ru.")
                        : tr(lang, "<strong>National Classic (6–6 Near-Rhyme):</strong> <em>Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra</em> pairs Mount Tai with an unbroken spring.", "<strong>Classique national (6–6) :</strong> Le Mont Tai face à la source éternelle — rime douce à la 6e syllabe.", "<strong>Khuôn vàng thước ngọc 6–8:</strong> Cặp vần <em>Sơn ↔ nguồn</em> kết nối công cha vững chãi và nghĩa mẹ tuôn chảy không ngừng."),
                    svg: '<svg viewBox="0 0 620 340" role="img" aria-label="Luc bat six-eight rhyme diagram">' +
                        '<rect width="620" height="340" rx="16" fill="#0f172a"/>' +
                        '<text x="310" y="42" text-anchor="middle" fill="#f3dfad" font-size="14" font-weight="800">' + (southern ? "Công cha trượng lắm cha ÔI (6) · Ngãi mẹ bằng TRỜI chín tháng cưu mang (8)" : "Công cha như núi Thái SƠN (6) · Nghĩa mẹ như nước trong NGUỒN chảy ra (8)") + '</text>' +
                        '<rect x="65" y="76" width="490" height="62" rx="12" fill="#1e293b" stroke="#d9b05b" stroke-width="1.8"/>' +
                        '<text x="310" y="102" text-anchor="middle" fill="#cbd5e1" font-size="12">LINE 1 · LỤC (6 Syllables · Ends on Beat 6)</text>' +
                        '<text x="310" y="126" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="700">' + (southern ? "Công [1] cha [2] trượng [3] lắm [4] cha [5]  [ÔI 6]" : "Công [1] cha [2] như [3] núi [4] Thái [5]  [SƠN 6]") + '</text>' +
                        '<rect x="40" y="198" width="540" height="68" rx="12" fill="#1e293b" stroke="#0d9488" stroke-width="1.8"/>' +
                        '<text x="310" y="224" text-anchor="middle" fill="#99f6e4" font-size="12">LINE 2 · BÁT (8 Syllables · ' + (southern ? "Chimes at Beat 4" : "Chimes at Beat 6") + ')</text>' +
                        '<text x="310" y="250" text-anchor="middle" fill="#f8fafc" font-size="15.5" font-weight="700">' + (southern ? "Ngãi [1] mẹ [2] bằng [3]  [TRỜI 4]  chín [5] tháng [6] cưu [7] mang [8]" : "Nghĩa [1] mẹ [2] như [3] nước [4] trong [5]  [NGUỒN 6]  chảy [7] ra [8]") + '</text>' +
                        '<path d="' + (southern ? "M 450 138 C 450 172, 260 166, 260 198" : "M 450 138 L 415 198") + '" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 4"/>' +
                        '<circle cx="450" cy="138" r="6" fill="#f59e0b"/><circle cx="' + (southern ? "260" : "415") + '" cy="198" r="6" fill="#f59e0b"/>' +
                        '<text x="310" y="305" text-anchor="middle" fill="#cbd5e1" font-size="12">' + tr(lang, "Bằng (level) tone anchor keeps oral verse intact across centuries", "La rime sur ton plat fixe la mémoire orale", "Vần thanh bằng giúp truyền khẩu nguyên vẹn nhiều thế kỷ") + '</text>' +
                        '</svg>'
                };
            }
        }
    };

    // ------------------------------------------------------------------
    // BOOTSTRAPPER & ZERO-CLS TAB MOUNT (BELOW TITLE, ABOVE STICKY .va-dock)
    // ------------------------------------------------------------------
    function atlasName(lang) {
        return tr(lang, "Story Atlas", "Atlas des récits", "Atlas truyện");
    }

    function mountAtlasToggle(ctx, card) {
        var controls = ctx.shell.querySelector(".va-listening-controls") || ctx.shell.querySelector(".va-toolbar");
        if (!controls) return;

        var toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "va-btn is-active";
        toggle.textContent = "🗺️ Atlas";
        toggle.title = ctx.lang === "vi" ? "Mở hoặc thu gọn Atlas" : card.classList.contains("wia-learning")
            ? (ctx.lang === "fr" ? "Atlas d’apprentissage" : "Learning Atlas") : atlasName(ctx.lang);
        toggle.setAttribute("aria-controls", card.id);
        toggle.setAttribute("aria-expanded", "true");
        function setOpen(open, shouldScroll) {
            card.hidden = !open;
            toggle.classList.toggle("is-active", open);
            toggle.setAttribute("aria-expanded", String(open));
            if (open && shouldScroll) card.scrollIntoView({ block: "start" });
            if (!open) ctx.shell.dispatchEvent(new Event("va:atlas-stop"));
        }
        toggle.addEventListener("click", function () {
            setOpen(card.hidden, true);
        });
        controls.append(toggle);
        var head = card.querySelector(".wia-head");
        if (head && !head.querySelector(".wia-head-close")) {
            var closeBtn = document.createElement("button");
            closeBtn.type = "button";
            closeBtn.className = "wia-head-close";
            closeBtn.textContent = ctx.lang === "vi" ? "✕ Thu gọn" : ctx.lang === "fr" ? "✕ Masquer" : "✕ Hide";
            closeBtn.setAttribute("aria-label", ctx.lang === "vi" ? "Thu gọn Atlas" : ctx.lang === "fr" ? "Masquer l’atlas" : "Hide Atlas");
            closeBtn.title = closeBtn.getAttribute("aria-label");
            closeBtn.setAttribute("aria-controls", card.id);
            closeBtn.addEventListener("click", function () {
                setOpen(false, false);
            });
            head.append(closeBtn);
        }
        var caption = ctx.shell.querySelector(".va-lac-caption");
        if (caption) {
            var hasGamify = Boolean(controls.querySelector("[data-va-gamify]"));
            caption.dataset.atlasWelcome = hasGamify ? {
                en: "Tap ▶ or a sentence to listen, tap 🎮 Play for puzzles or 🗺️ Atlas to explore scenes with Little Lạc!",
                fr: "Touchez Lecture ou une phrase pour écouter, 🎮 Jouer pour les mini-jeux ou 🗺️ Atlas pour explorer.",
                vi: "Chạm Phát hoặc một câu để nghe, chạm 🎮 Chơi Game để giải đố hoặc 🗺️ Atlas để khám phá truyện."
            }[ctx.lang || "en"] : {
                en: "Tap ▶ or a sentence to listen, tap 🗺️ to show or hide atlas, enjoy your journey with Little Lạc!",
                fr: "Touchez Lecture ou une phrase pour écouter. 🗺️ Atlas affiche ou masque l’atlas.",
                vi: "Chạm Phát hoặc một câu để nghe. Chạm 🗺️ Atlas để mở hoặc thu gọn."
            }[ctx.lang || "en"];
            caption.textContent = caption.dataset.atlasWelcome;
        }

    }

    function placeDemoAtlas(ctx, card) {
        var shell = ctx.shell;
        card.lang = ctx.lang;
        var companion = shell.querySelector(".va-lac-companion");
        var dock = shell.querySelector(".va-dock");
        var anchor = companion && companion.parentElement !== dock ? companion.parentElement : dock;
        anchor = anchor || shell.querySelector(".va-story-pane");
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(card, anchor);
        } else {
            shell.appendChild(card);
        }


        var data = document.querySelector("[data-demo-atlas-preview]");
        if (!data) return;
        var isLesson = card.classList.contains("wia-learning");
        var copy = {
            en: [isLesson ? "Listen to a word, choose its meaning, then try the line aloud. The full book includes a Learning Atlas in every lesson."
                : "Listen to the story, then use the Atlas to look again at a scene or choice. The full book includes an Atlas in every chapter.", "Explore the book"],
            fr: [isLesson ? "Écoutez le mot, retrouvez son sens, puis dites la phrase à voix haute. Un atlas accompagne chaque leçon du livre."
                : "Écoutez le récit, puis ouvrez l’atlas pour revenir sur une scène ou un choix. Un atlas accompagne chaque chapitre du livre.", "Découvrir le livre"],
            vi: [isLesson ? "Nghe một từ, chọn nghĩa rồi nói thử cả câu. Trong sách, bài nào cũng có Atlas để luyện theo nhịp riêng."
                : "Nghe truyện trước, rồi dùng Atlas để đọc lại một cảnh hay một lựa chọn. Mỗi chương trong sách đều có Atlas đồng hành.", "Xem ấn bản đầy đủ"]
        }[ctx.lang];
        var note = document.createElement("div");
        note.className = "wia-preview-note";
        var text = document.createElement("p");
        text.textContent = copy[0];
        var link = document.createElement("a");
        link.className = "wia-btn";
        link.href = ctx.lang === "vi" ? data.dataset.bookUrl.replace(/^\/(?:fr\/)?books\//, "/vi/books/") : data.dataset.bookUrl;
        link.textContent = copy[1] + " →";
        note.append(text, link);
        card.append(note);
        if (ctx.lang === "vi") {
            shell.querySelectorAll('nav a[href^="/demo/"]').forEach(function (anchor) {
                var url = new URL(anchor.href);
                url.searchParams.set("lang", "vi");
                anchor.href = url.pathname + url.search + url.hash;
            });
        }
    }

    function finishDemoAtlas(ctx, card) {
        window.WavesAtlasGuide(card, ctx);
        mountAtlasToggle(ctx, card);
        if (window.location.hash === "#" + card.id) card.scrollIntoView({ block: "start" });
    }

    function resolveStoryArtSrc(ctx) {
        if (!ctx || !ctx.vol || !ctx.lesson) return "";
        if (ctx.vol === "vol1") return "/images/books/previews/vol1-story-" + ctx.lesson + ".jpg";
        if (ctx.vol === "vol2") return "/images/books/previews/vol2-myth-" + ctx.lesson + ".jpg";
        if (ctx.vol === "vol3") return "/images/books/previews/vol3-heroes-" + ctx.lesson + ".jpg";
        if (ctx.vol === "tet") return "/images/books/previews/tet-story-" + ctx.lesson + ".jpg";
        return "";
    }

    function formatScenePill(rawTitle) {
        var clean = String(rawTitle || "").replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+/g, " ").trim();
        if (clean.length <= 48) return clean;
        return clean.slice(0, 45).replace(/\s+\S*$/, "") + "…";
    }

    function buildStep1ArtSpec(ctx, meta) {
        var artUrl = resolveStoryArtSrc(ctx);
        if (!artUrl || !window.WavesAtlasComponents || typeof window.WavesAtlasComponents.framedScene !== "function") {
            return null;
        }
        var h1 = ctx.shell && ctx.shell.querySelector(".va-hero h1");
        var sub = ctx.shell && ctx.shell.querySelector(".va-meta");
        var storyTitle = h1 ? h1.textContent.trim() : meta.title;
        var storyLead = sub ? sub.textContent.trim() : "";
        return {
            badge: tr(ctx.lang, "🖼️ Step 1 · Original Art", "🖼️ Étape 1 · Illustration Originale", "🖼️ Bước 1 · Tranh Màu Gốc"),
            btnLabel: tr(ctx.lang, "🖼️ Step 1 · Full Scene", "🖼️ Étape 1 · Scène complète", "🖼️ Bước 1 · Tranh gốc"),
            svg: window.WavesAtlasComponents.framedScene({
                label: storyTitle + " — Full Original Illustration",
                topPill: formatScenePill(storyTitle),
                footerNote: "",
                sceneHeight: 464,
                frames: [
                    { shape: "rect", x: 20, y: 50, w: 600, h: 400, src: artUrl, fx: 50, fy: 50, zoom: 1.0, aspectRatio: 1.5, accent: "gold" }
                ]
            }),
            brief: storyLead
                ? "<strong>" + esc(storyTitle) + "</strong> — " + esc(storyLead) + tr(ctx.lang,
                    " Enjoy the full illustrated scene first with Little Lạc, then step through the interactive controls above.",
                    " Admirez d’abord la scène complète avec Little Lạc, puis explorez les étapes suivantes ci-dessus.",
                    " Cùng Little Lạc ngắm trọn bức tranh màu gốc trước, rồi chạm các bước phía trên để khám phá.")
                : "<strong>" + esc(storyTitle) + "</strong> — " + tr(ctx.lang,
                    "Take in the complete illustration with Little Lạc, then explore the next interactive steps above.",
                    "Découvrez la scène complète avec Little Lạc puis parcourez les étapes suivantes ci-dessus.",
                    "Ngắm trọn tranh gốc cùng Little Lạc trước khi khám phá các bước tương tác phía trên.")
        };
    }

    function initAtlasStudio() {
        var learning = window.location.pathname.match(/^\/demo\/(learn-vietnamese|apprendre-le-vietnamien)(?:-\d+)?\//);
        if (learning && window.WavesLearningAtlas) {
            var shell = document.querySelector(".va-shell[data-va-lesson]");
            var lang = demoLang(learning[1] === "apprendre-le-vietnamien");
            var lessonCard = shell && window.WavesLearningAtlas.build(shell, lang);
            if (!lessonCard) return;
            var lesson = { shell: shell, lang: lang };
            placeDemoAtlas(lesson, lessonCard);
            finishDemoAtlas(lesson, lessonCard);
            return;
        }
        var ctx = detectContext();
        if (!ctx) return;
        if (document.getElementById("wia-war-room")) return;

        var spec = STORY_REGISTRY[ctx.key];
        var meta = spec.meta(ctx.lang);
        ctx.guide = spec.guide;
        var labels = getUiLabels(ctx.vol, ctx.lang);

        var card = document.createElement("section");
        card.id = "wia-war-room";
        card.className = "wia-card";
        card.setAttribute("data-wia-vol", ctx.vol);
        card.setAttribute("aria-label", meta.title);

        card.innerHTML =
            '<div class="wia-head">' +
            '<div class="wia-head-copy"><p class="wia-kicker">' + esc(meta.kicker) + '</p><h2 class="wia-title">' + esc(meta.title) + "</h2></div>" +
            "</div>" +
            '<div class="wia-body">' +
            '<div class="wia-panel" data-wia-panel="sim"><div class="wia-sim-grid"><div class="wia-stage"><span class="wia-stage-badge"></span><div class="wia-svg-host"></div></div><div class="wia-hud"></div></div></div>' +
            '<div class="wia-panel" data-wia-panel="quiz" hidden><div class="wia-quiz-box"><p class="wia-quiz-prompt"></p><div class="wia-quiz-opts"></div><p class="wia-quiz-feedback" role="status" hidden></p></div></div>' +
            "</div>" +
            '<div class="wia-tabs" role="tablist" aria-label="' + (ctx.lang === "vi" ? "Chế độ Atlas" : ctx.lang === "fr" ? "Modes de l’atlas" : "Interactive modes") + '">' +
            '<button type="button" class="wia-tab is-active" role="tab" aria-selected="true" data-wia-tab="sim">' + esc(meta.simLabel || labels.tabSim) + "</button>" +
            '<button type="button" class="wia-tab" role="tab" aria-selected="false" data-wia-tab="quiz">' + esc(meta.quizLabel || labels.tabQuiz) + "</button>" +
            "</div>" +
            '<div class="wia-foot"><span><strong>' + esc((meta.footer || {}).title || labels.footPrefix) + "</strong></span><span>" + esc((meta.footer || {}).note || labels.footNote) + "</span></div>";

        placeDemoAtlas(ctx, card);

        // Compact dynamic height across Tabs (no awkward blank bottom void on Quiz tab)
        var tabBtns = Array.from(card.querySelectorAll("[data-wia-tab]"));
        var panels = Array.from(card.querySelectorAll("[data-wia-panel]"));
        tabBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var target = btn.getAttribute("data-wia-tab");
                tabBtns.forEach(function (b) {
                    var on = b === btn;
                    b.classList.toggle("is-active", on);
                    b.setAttribute("aria-selected", on ? "true" : "false");
                });
                panels.forEach(function (p) {
                    p.hidden = p.getAttribute("data-wia-panel") !== target;
                });
            });
        });

        // Unified single-frame flow: Step 1 = Full Original Art, Steps 2+ = Deep Interactive Lab
        var stageHost = card.querySelector(".wia-svg-host");
        var badgeEl = card.querySelector(".wia-stage-badge");
        var hudEl = card.querySelector(".wia-hud");
        var step1 = buildStep1ArtSpec(ctx, meta);

        if (spec.type === "threshold") mountThresholdEngine(stageHost, hudEl, badgeEl, ctx.lang, spec, step1);
        else if (spec.type === "stage_map") mountStageMapEngine(stageHost, hudEl, badgeEl, ctx.lang, spec, step1);
        else if (spec.type === "tradeoff") mountTradeoffEngine(stageHost, hudEl, badgeEl, ctx.lang, spec, step1);

        // Render Wisdom/Dilemma tab
        var qPrompt = card.querySelector(".wia-quiz-prompt");
        var qOpts = card.querySelector(".wia-quiz-opts");
        var qFeedback = card.querySelector(".wia-quiz-feedback");
        qPrompt.textContent = meta.quiz.prompt;
        meta.quiz.options.forEach(function (opt) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "wia-quiz-opt";
            var strong = document.createElement("strong");
            strong.textContent = opt.tag;
            var span = document.createElement("span");
            span.textContent = opt.text;
            b.appendChild(strong);
            if (opt.text) b.appendChild(span);
            b.addEventListener("click", function () {
                Array.from(qOpts.children).forEach(function (el) { el.classList.remove("is-right", "is-wrong"); });
                b.classList.add(opt.ok ? "is-right" : "is-wrong");
                qFeedback.hidden = false;
                qFeedback.textContent = (meta.quiz.plainFeedback ? "" : opt.ok ? labels.correctPrefix : labels.wrongPrefix) + opt.feedback;
            });
            qOpts.appendChild(b);
        });

        finishDemoAtlas(ctx, card);
    }

    // The reader builds its toolbar in DOMContentLoaded before this deferred script runs.
    if (document.readyState === "complete") {
        initAtlasStudio();
    } else {
        document.addEventListener("DOMContentLoaded", initAtlasStudio, { once: true });
    }
})();
