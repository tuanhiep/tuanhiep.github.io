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

    function getUiLabels(vol, lang) {
        var fr = lang === "fr";
        if (vol === "vol1") {
            return {
                tabSim: fr ? "🎭 Atelier de Logique" : "🎭 Wit & Logic Lab",
                tabQuiz: fr ? "⚖️ Morale & Finesse" : "⚖️ Wisdom Check",
                footPrefix: fr ? "Atelier Interactif · Vol. I Contes" : "Interactive Wit Lab · Vol. I",
                footNote: fr ? "Testez chaque choix pour voir comment l'humour populaire révèle le bon sens." : "Experiment with choices to see how Vietnamese folk wit exposes vanity and sharp logic.",
                correctPrefix: fr ? "✅ Juste — Sagesse Populaire : " : "✅ Spot-On — Folk Wisdom: ",
                wrongPrefix: fr ? "🔍 Regard Critique : " : "🔍 Tale Check: "
            };
        }
        if (vol === "vol2") {
            return {
                tabSim: fr ? "🌌 Studio Mythique" : "🌌 Myth & Cosmos Studio",
                tabQuiz: fr ? "⚖️ Sens Sacré" : "⚖️ Cultural Meaning",
                footPrefix: fr ? "Atelier Culturel · Vol. II Mythes" : "Interactive Myth Studio · Vol. II",
                footNote: fr ? "Explorez les forces originelles, symboles et choix qui façonnent la culture vietnamienne." : "Explore the origin myths, sacred symbols, and enduring cultural values of Vietnam.",
                correctPrefix: fr ? "✅ Exact — Héritage Confirmé : " : "✅ Confirmed — Heritage Principle: ",
                wrongPrefix: fr ? "🔍 Détail du Mythe : " : "🔍 Myth Reality Check: "
            };
        }
        return {
            tabSim: fr ? "🗺️ Atlas Tactique & Simulateur" : "🗺️ Battle Atlas & Simulator",
            tabQuiz: fr ? "⚖️ Dilemme du Stratège" : "⚖️ Commander's Dilemma",
            footPrefix: fr ? "Atelier Stratégique · Vol. III" : "Interactive War-Room · Vol. III",
            footNote: fr ? "Manipulez terrain, tempo et discipline pour observer comment la stratégie bat le nombre." : "Adjust terrain, tempo, and discipline controls to test how terrain engineering beats numerical size.",
            correctPrefix: fr ? "✅ Exact — Loi Stratégique Confirmée : " : "✅ Confirmed — Strategic Principle: ",
            wrongPrefix: fr ? "🔍 Nuance Historique : " : "🔍 Chronicle Reality Check: "
        };
    }

    // ------------------------------------------------------------------
    // REUSABLE PRIMITIVE 1: Slider + Presets + Dynamic Cross-Section SVG
    // Used by Vol III 01, Vol III 07, Vol II 01, Vol I 01
    // ------------------------------------------------------------------
    function mountThresholdEngine(stageEl, hudEl, badgeEl, lang, cfg) {
        var state = Object.assign({}, cfg.initialState, { animating: false, timer: null });

        function stopAnim() {
            if (state.timer) {
                clearInterval(state.timer);
                state.timer = null;
            }
            state.animating = false;
        }

        function render() {
            var out = cfg.compute(state, lang);
            badgeEl.textContent = out.badge;
            stageEl.innerHTML = out.svg;

            var btnsHtml = cfg.buttons
                ? '<div class="wia-btn-row">' +
                  cfg.buttons(state, lang).map(function (b) {
                      return '<button type="button" class="wia-btn ' + (b.cls || "") + '" data-wia-act="' + esc(b.act) + '">' + esc(b.label) + "</button>";
                  }).join("") +
                  "</div>"
                : '<div class="wia-btn-row"></div>';

            hudEl.innerHTML =
                '<div class="wia-control-group">' +
                '<div class="wia-label-row"><label for="wia-thresh-range">' + esc(out.sliderLabel) + '</label><span class="wia-val-pill">' + esc(out.sliderPill) + "</span></div>" +
                '<input id="wia-thresh-range" class="wia-range" type="range" min="' + cfg.min + '" max="' + cfg.max + '" step="' + cfg.step + '" value="' + state.val + '" aria-valuetext="' + esc(out.sliderPill) + '">' +
                "</div>" +
                btnsHtml +
                renderMetricsHtml(out.m1, out.m2) +
                '<p class="wia-brief">' + out.brief + "</p>";

            var rangeEl = hudEl.querySelector("#wia-thresh-range");
            syncRangeCSS(rangeEl);
            rangeEl.addEventListener("input", function () {
                stopAnim();
                state.val = parseInt(rangeEl.value, 10);
                render();
            });

            hudEl.querySelectorAll("[data-wia-act]").forEach(function (btn) {
                btn.addEventListener("click", function () {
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
    function mountStageMapEngine(stageEl, hudEl, badgeEl, lang, cfg) {
        var state = Object.assign({}, cfg.initialState);

        function render() {
            var out = cfg.compute(state, lang);
            badgeEl.textContent = out.badge;
            stageEl.innerHTML = out.svg;

            var topControlHtml = "";
            if (cfg.useSlider) {
                topControlHtml =
                    '<div class="wia-control-group">' +
                    '<div class="wia-label-row"><label for="wia-map-range">' + esc(out.stageLabel) + '</label><span class="wia-val-pill">' + esc(out.stagePill) + "</span></div>" +
                    '<input id="wia-map-range" class="wia-range" type="range" min="1" max="' + cfg.maxStage + '" step="1" value="' + state.stage + '" aria-valuetext="' + esc(out.stagePill) + '">' +
                    "</div>";
            } else {
                topControlHtml =
                    '<div class="wia-control-group">' +
                    '<div class="wia-label-row"><label>' + esc(out.stageLabel) + '</label><span class="wia-val-pill">' + esc(out.stagePill) + "</span></div>" +
                    '<div class="wia-btn-row" style="min-height:auto;">' +
                    out.stageButtons.map(function (b) {
                        return '<button type="button" class="wia-btn' + (b.active ? " is-active" : "") + '" data-wia-stage="' + b.id + '">' + esc(b.label) + "</button>";
                    }).join("") +
                    "</div>" +
                    "</div>";
            }

            var togglesHtml =
                '<div class="wia-btn-row">' +
                out.toggles.map(function (t) {
                    return '<button type="button" class="wia-btn ' + (t.cls || "") + '" data-wia-tog="' + esc(t.id) + '">' + esc(t.label) + "</button>";
                }).join("") +
                "</div>";

            hudEl.innerHTML = topControlHtml + togglesHtml + renderMetricsHtml(out.m1, out.m2) + '<p class="wia-brief">' + out.brief + "</p>";

            var rangeEl = hudEl.querySelector("#wia-map-range");
            if (rangeEl) {
                syncRangeCSS(rangeEl);
                rangeEl.addEventListener("input", function () {
                    state.stage = parseInt(rangeEl.value, 10);
                    render();
                });
            }
            hudEl.querySelectorAll("[data-wia-stage]").forEach(function (b) {
                b.addEventListener("click", function () {
                    state.stage = parseInt(b.getAttribute("data-wia-stage"), 10);
                    render();
                });
            });
            hudEl.querySelectorAll("[data-wia-tog]").forEach(function (b) {
                b.addEventListener("click", function () {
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
    function mountTradeoffEngine(stageEl, hudEl, badgeEl, lang, cfg) {
        var state = { idx: cfg.defaultIdx || 0, detailMode: false };

        function render() {
            var out = cfg.compute(state, lang);
            badgeEl.textContent = out.badge;
            stageEl.innerHTML = out.svg;

            hudEl.innerHTML =
                '<div class="wia-control-group">' +
                '<div class="wia-label-row"><label>' + esc(out.controlTitle) + '</label><span class="wia-val-pill">' + esc(out.pill) + "</span></div>" +
                "</div>" +
                '<div class="wia-btn-row">' +
                out.choices.map(function (c, i) {
                    return '<button type="button" class="wia-btn' + (state.idx === i ? (c.danger ? " is-action" : " is-active") : "") + '" data-wia-idx="' + i + '">' + esc(c.label) + "</button>";
                }).join("") +
                (out.extraToggle ? '<button type="button" class="wia-btn' + (state.detailMode ? " is-active" : "") + '" data-wia-detail="1">' + esc(out.extraToggle) + "</button>" : "") +
                "</div>" +
                renderMetricsHtml(out.m1, out.m2) +
                '<p class="wia-brief">' + out.brief + "</p>";

            hudEl.querySelectorAll("[data-wia-idx]").forEach(function (b) {
                b.addEventListener("click", function () {
                    var hadFocus = document.activeElement === b;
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
        // ---------------- VOL III: HISTORICAL EPICS ----------------
        "vol3:01": {
            type: "threshold",
            min: 0, max: 100, step: 2, initialState: { val: 88, showCanals: true, volley: false },
            meta: function (fr) {
                return {
                    kicker: fr ? "🧭 Atlas Tactique 01 · Cổ Loa (~257⁠–⁠179 av. J.⁠-⁠C.)" : "🧭 Interactive Battle Atlas 01 · Cổ Loa (~257⁠–⁠179 BCE)",
                    title: fr ? "Citadelle en spirale, arbalète de bronze & paradoxe de la vigilance" : "Spiral Earthworks, Repeating Crossbow & The Vigilance Paradox",
                    quiz: fr ? {
                        prompt: "Triệu Đà propose une trêve et un mariage princier tandis que des courtisans jugent Cao Lỗ trop sévère en temps de paix. Quelle décision protège Âu Lạc ?",
                        options: [
                            { tag: "Option A · Délégation passive", text: "Congédier Cao Lỗ pour apaiser la cour : les triples douves et les murs d'argile suffisent déjà à dissuader toute attaque.", ok: false, feedback: "Erreur fatale : sans Cao Lỗ ni inspections nocturnes, les sentinelles s'assoupissent et Triệu Đà prend les portes avant que les arcs ne soient tendus." },
                            { tag: "Option B · Alliance armée vigilante", text: "Maintenir Cao Lỗ au contrôle des arsenaux, vérifier chaque détente en bronze et garder les garnisons prêtes durant la trêve.", ok: true, feedback: "Loi d'or de Cổ Loa : technologie et remparts ne défendent rien d'eux-mêmes si l'orgueil fait taire l'ingénieur lucide et relâche la garde humaine." },
                            { tag: "Option C · Sortie en rase campagne", text: "Abandonner les remparts circulaires pour charger la cavalerie lourde de Triệu Đà en plaine ouverte.", ok: false, feedback: "Perte d'avantage asymétrique : les douves du Hoàng Giang et les parapets multipliaient la puissance de feu de paysans face aux cavaliers." }
                        ]
                    } : {
                        prompt: "Triệu Đà offers a silk truce and marriage pact while jealous nobles complain Cao Lỗ drills troops too hard in peacetime. What secures Âu Lạc?",
                        options: [
                            { tag: "Option A · Rely on Past Walls", text: "Dismiss Cao Lỗ to soothe court nobles—three rings of rammed clay and royal crossbows already make Cổ Loa invincible.", ok: false, feedback: "History's warning: without Cao Lỗ checking bronze triggers and night watches, sentries grew drowsy and Triệu Đà breached the gates unopposed." },
                            { tag: "Option B · Keep Audit & Vigilance", text: "Retain Cao Lỗ over armory audits, inspect every standardized bronze trigger lock, and hold constant readiness even under truce.", ok: true, feedback: "Core Systems Law: fortifications and superior bronze triggers fail the moment pride silences blunt engineering counsel and relaxes human discipline." },
                            { tag: "Option C · Abandon the Rings", text: "Leave the river moats behind to fight Triệu Đà's heavy cavalry in an open-field duel.", ok: false, feedback: "Surrenders terrain advantage: Cổ Loa's flooded spiral moats and earthworks multiplied village levies firing repeating bolts against armored horsemen." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", v = st.val, weak = v < 38;
                var mul = (0.4 + (v / 100) * 5.4).toFixed(1) + "×";
                var cov = Math.round(18 + (v / 100) * 76) + "%";
                var canalOpacity = st.showCanals ? "0.9" : "0.14";
                var fireOpacity = v >= 40 ? ((v - 20) / 100).toFixed(2) : "0.08";
                var arrowColor = st.volley ? "#ffe066" : "#d9b05b";
                var intrStroke = weak ? "#ff5c5c" : "#f59e0b";
                return {
                    badge: weak ? (fr ? "⚠ Alerte : Garnison relâchée !" : "⚠ Warning: Vigilance Collapsed!") : (fr ? "Cổ Loa · Défense en spirale active" : "Cổ Loa · Spiral Moat Defense Active"),
                    sliderLabel: fr ? "Vigilance garnison & audits Cao Lỗ" : "Garrison Vigilance & Trigger Audit",
                    sliderPill: v + "%",
                    m1: { label: fr ? "Multiplicateur de Force" : "Force Multiplier", value: mul, tone: weak ? "is-danger" : "is-good" },
                    m2: { label: fr ? "Couverture Chaussées" : "Causeway Kill-Zone", value: cov, tone: weak ? "is-warn" : "is-good" },
                    brief: weak
                        ? (fr ? "<strong>Effondrement (Cao Lỗ renvoyé) :</strong> les verrous de bronze ne sont plus inspectés, les douves deviennent franchissables à l'aube." : "<strong>Collapse State (Cao Lỗ Dismissed):</strong> Bronze trigger latches go unchecked and night sentries drowse—walls alone cannot hold.")
                        : (fr ? "<strong>Système verrouillé :</strong> terre battue + hydraulique du Hoàng Giang + gâchettes standardisées permettent à une modeste garnison de repousser des armées entières." : "<strong>Systems Synergy Locked:</strong> Local rammed clay + Hoàng Giang flooded moats + standardized bronze locks let village levies halt imperial columns."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Cổ Loa concentric spiral ramparts tactical atlas"><rect width="640" height="390" fill="#07162b"/>' +
                        '<path d="M 0 335 Q 150 305 310 338 T 640 322 L 640 390 L 0 390 Z" fill="#124e66" opacity="0.72"/><text x="48" y="366" fill="#9bd7ec" font-size="12" font-weight="700">Hoàng Giang River</text>' +
                        '<g opacity="' + canalOpacity + '"><path d="M 320 185 L 320 338 M 205 258 L 160 325 M 435 258 L 480 325" stroke="#38bdf8" stroke-width="5" fill="none" stroke-dasharray="6 4"/><ellipse cx="320" cy="185" rx="228" ry="132" fill="none" stroke="#1e7599" stroke-width="14" opacity="0.65"/><ellipse cx="320" cy="185" rx="154" ry="88" fill="none" stroke="#1e7599" stroke-width="11" opacity="0.72"/><rect x="262" y="148" width="116" height="74" rx="8" fill="none" stroke="#1e7599" stroke-width="9" opacity="0.78"/></g>' +
                        '<ellipse cx="320" cy="185" rx="220" ry="125" fill="none" stroke="#d9b05b" stroke-width="4"/><ellipse cx="320" cy="185" rx="146" ry="82" fill="none" stroke="#e6c373" stroke-width="3.5"/><rect x="268" y="154" width="104" height="62" rx="6" fill="#173257" stroke="#f7de96" stroke-width="3"/>' +
                        '<g opacity="' + fireOpacity + '"><polygon points="104,170 42,138 42,202" fill="' + arrowColor + '" opacity="0.28"/><polygon points="536,170 598,138 598,202" fill="' + arrowColor + '" opacity="0.28"/><polygon points="320,60 282,12 358,12" fill="' + arrowColor + '" opacity="0.32"/><polygon points="320,308 282,354 358,354" fill="' + arrowColor + '" opacity="0.3"/></g>' +
                        '<circle cx="104" cy="170" r="6" fill="#f7d774"/><circle cx="536" cy="170" r="6" fill="#f7d774"/><circle cx="320" cy="60" r="6" fill="#f7d774"/><circle cx="320" cy="308" r="6" fill="#f7d774"/>' +
                        (st.volley && !weak ? '<g stroke="#fff1a8" stroke-width="2" class="wia-animated-dash"><line x1="320" y1="60" x2="320" y2="14"/><line x1="104" y1="170" x2="45" y2="170"/><line x1="536" y1="170" x2="596" y2="170"/><line x1="320" y1="308" x2="320" y2="352"/></g>' : "") +
                        '<path d="M 38 118 L 118 158" stroke="' + intrStroke + '" stroke-width="3" stroke-linecap="round" class="wia-animated-dash"/>' +
                        (weak ? '<path d="M 118 158 L 266 184" stroke="#ff5c5c" stroke-width="3.2" stroke-dasharray="5 4"/>' : "") +
                        '<text x="320" y="183" text-anchor="middle" fill="#fff7dd" font-size="12" font-weight="700">' + (fr ? "DONJON INTÉRIEUR" : "INNER CITADEL") + '</text>' +
                        '<text x="320" y="198" text-anchor="middle" fill="#d9b05b" font-size="10.5">Thành Nội · Nỏ Liên Châu</text>' +
                        '<text x="320" y="116" text-anchor="middle" fill="#e5d5ad" font-size="11" font-weight="600">Thành Trung</text>' +
                        '<text x="320" y="79" text-anchor="middle" fill="#f0c96d" font-size="11" font-weight="600">Thành Ngoại</text>' +
                        '<text x="488" y="34" fill="#cbd5e1" font-size="10.5">' + (weak ? (fr ? "⚠ Pénétration nord !" : "⚠ Gate Compromised!") : (fr ? "🛡 Salves actives" : "🛡 Bronze Volley Locked")) + '</text></svg>'
                };
            },
            buttons: function (st, lang) {
                var fr = lang === "fr";
                return [
                    { act: "canals", label: fr ? "🌊 Canaux & Douves" : "🌊 Show Water Moats", cls: st.showCanals ? "is-active" : "" },
                    { act: "volley", label: fr ? "🏹 Salve Nỏ Liên Châu" : "🏹 Trigger Bolt Volley", cls: st.volley ? "is-action" : "" }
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
            meta: function (fr) {
                return {
                    kicker: fr ? "🌊 Atlas Tactique 07 · Estuaire de Bạch Đằng (938)" : "🌊 Interactive Battle Atlas 07 · Bạch Đằng Estuary (938 CE)",
                    title: fr ? "Simulateur de marée lunaire & piège de pieux ferrés de Ngô Quyền" : "Ngô Quyền's Lunar Tide Depth & Iron-Tipped Stakes Simulator",
                    quiz: fr ? {
                        prompt: "Au printemps 938, le traître Kiều Công Tiễn appelle l'armada des Han du Sud pendant qu'elle s'approche de l'estuaire. Quel est le premier coup stratégique de Ngô Quyền ?",
                        options: [
                            { tag: "Option A · Purger l'arrière d'abord", text: "Marcher d'abord sur Đại La pour éliminer Kiều Công Tiễn et empêcher toute coordination interne, puis fortifier l'estuaire de Bạch Đằng.", ok: true, feedback: "Maîtrise du timing : en supprimant l'espion intérieur avant l'arrivée de Liu Hongcao, Ngô Quyền verrouille ses arrières et impose son champ marin." },
                            { tag: "Option B · Affronter en haute mer", text: "Lancer les jonques légères viêt en pleine mer ouverte avant que les navires Han ne pénètrent le delta.", ok: false, feedback: "Piège fatal : en eau profonde, les lourds navires des Han gardent l'avantage du tonnage et évitent tous les pieux." },
                            { tag: "Option C · Barrage visible de surface", text: "Construire une digue dépassant de l'eau à marée haute pour bloquer l'entrée de la flotte ennemie.", ok: false, feedback: "Un obstacle visible avertirait l'ennemi ; la force de Bạch Đằng vient de l'invisibilité à marée haute suivie du reflux rapide." }
                        ]
                    } : {
                        prompt: "In 938 CE, traitor Kiều Công Tiễn begs Southern Han warships to invade while Liu Hongcao sails toward Vietnam. What is Ngô Quyền's essential opening move?",
                        options: [
                            { tag: "Option A · Secure Inside First", text: "Strike north immediately to purge traitor Kiều Công Tiễn before organizing the Bạch Đằng tidal stake trap.", ok: true, feedback: "Zero flank exposure: eliminating the inside traitor prevented pincer coordination and gave Ngô Quyền full command of the estuary clock." },
                            { tag: "Option B · Deep-Sea Duel", text: "Sail Vietnam's shallow river skiffs into open ocean to fight towering Han war junks head-on.", ok: false, feedback: "Deep water concedes every asymmetric advantage and leaves iron-tipped river stakes unused." },
                            { tag: "Option C · Visible Surface Boom", text: "Plant tall stakes protruding permanently above high water to halt the enemy fleet outside the channel.", ok: false, feedback: "Visibility ruins deception: Liu Hongcao had to believe the river clear at flood tide so the afternoon ebb would impale his keels." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", pct = st.val;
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
                        ? (fr ? "💥 REFLUX : Les coques Han s'empalent sur les pieux !" : "💥 EBB TRAP SPRUNG: Deep-Draft Hulls Impaled!")
                        : (fr ? "🌊 MARÉE HAUTE : Pieux dissimulés (" + clrStr + ")" : "🌊 HIGH FLOOD TIDE: Stakes Hidden (" + clrStr + " Clear)"),
                    sliderLabel: fr ? "Cycle de marée lunaire (Flot → Jusant)" : "Lunar Tide Elevation (Flood → Ebb)",
                    sliderPill: (tide >= 0 ? "+" : "") + tide.toFixed(1) + "m",
                    m1: { label: fr ? "Marge Sous Coque Han" : "Han Keel Clearance", value: impaled ? clrStr + " (HIT!)" : clrStr + " (Clear)", tone: impaled ? "is-danger" : "is-good" },
                    m2: { label: fr ? "Intégrité Flotte Han" : "Han Fleet Hulls", value: hull + "%", tone: impaled ? "is-danger" : "is-good" },
                    brief: (impaled
                        ? "<strong>" + (exposed ? (fr ? "Basse-Mer" : "Low Tide Rout") : (fr ? "Jusant Critique" : "Turning Ebb Strike")) + ":</strong> " +
                          (fr ? "Sous +2,95m, les lourdes jonques Han (2,35m) s'empalent sur les pieux (+0,6m) tandis que nos barques (0,55m) les encerclent." : "Ebbing water drops deep-draft 2.35m Han war junks directly onto hidden +0.60m iron stakes while shallow 0.55m skiffs reverse upstream.")
                        : "<strong>" + (fr ? "Flot Haut (Appât)" : "High Flood (Lure Window)") + ":</strong> " +
                          (fr ? "Pieux invisibles sous la marée montante ; nos barques légères attirent la flotte ennemie vers l'amont." : "At high flood tide (> +3.0m), stakes lie invisible below enemy keels—Vietnamese decoy skiffs lure the heavy fleet upstream before afternoon ebb.")),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Bạch Đằng tidal depth cross-section simulator">' +
                        '<defs><linearGradient id="wiaSky07" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#07162c"/><stop offset="100%" stop-color="#17355c"/></linearGradient>' +
                        '<linearGradient id="wiaWat07" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b7496" stop-opacity="0.72"/><stop offset="100%" stop-color="#08273b" stop-opacity="0.92"/></linearGradient></defs>' +
                        '<rect width="640" height="390" fill="url(#wiaSky07)"/><path d="M 0 112 Q 80 56 175 108 L 175 135 L 0 135 Z" fill="#18324c"/><path d="M 470 105 Q 555 50 640 100 L 640 135 L 470 135 Z" fill="#18324c"/>' +
                        '<path d="M 0 324 Q 320 318 640 324 L 640 390 L 0 390 Z" fill="#3a2a1e"/><rect x="0" y="336" width="640" height="54" fill="#271b13"/>' +
                        "<g>" + [180, 230, 280, 330, 380, 430, 480, 530].map(function (sx) {
                            return '<line x1="' + sx + '" y1="334" x2="' + (sx + 8) + '" y2="' + stakeTopY + '" stroke="#7c5631" stroke-width="8" stroke-linecap="round"/><polygon points="' + (sx + 4) + "," + (stakeTopY + 10) + " " + (sx + 12) + "," + (stakeTopY + 10) + " " + (sx + 9) + "," + (stakeTopY - 9) + '" fill="#d6dce5"/>';
                        }).join("") + "</g>" +
                        '<g transform="translate(36, ' + (waterY - 22) + ')"><path d="M 4 22 Q 48 33 94 20 L 82 32 Q 48 38 14 31 Z" fill="#c98a3b" stroke="#fde68a" stroke-width="1.4"/><line x1="48" y1="22" x2="48" y2="-10" stroke="#e5d3a7" stroke-width="2"/><polygon points="48,-9 76,2 48,12" fill="#dc2626"/><text x="48" y="-17" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">' + (fr ? "Barque Viêt (0.55m)" : "Viet Skiff (0.55m)") + "</text></g>" +
                        '<g transform="translate(260, ' + (waterY - 26) + ')"><path d="M 6 26 L 204 26 L 182 ' + (26 + hanDraftPx) + " L 28 " + (26 + hanDraftPx) + ' Z" fill="' + (impaled ? "#7f1d1d" : "#4a3525") + '" stroke="' + (impaled ? "#fca5a5" : "#d9b05b") + '" stroke-width="2"/><rect x="26" y="4" width="158" height="22" rx="3" fill="#5c3f28" stroke="#c89d4c" stroke-width="1.5"/><line x1="104" y1="4" x2="104" y2="-46" stroke="#c9a86b" stroke-width="3.5"/><polygon points="104,-42 162,-28 104,-6" fill="#991b1b" opacity="0.9"/><text x="105" y="-52" text-anchor="middle" fill="' + (impaled ? "#fca5a5" : "#f7de9b") + '" font-size="11" font-weight="700">' + (fr ? "Jonque Han (2.35m)" : "Han War Junk (2.35m)") + "</text></g>" +
                        '<rect x="0" y="' + waterY + '" width="640" height="' + (324 - waterY) + '" fill="url(#wiaWat07)"/><line x1="0" y1="' + waterY + '" x2="640" y2="' + waterY + '" stroke="#7dd3fc" stroke-width="2.5"/>' +
                        (impaled ? '<g><circle cx="338" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="14" fill="none" stroke="#ff6b6b" stroke-width="2.5" class="wia-animated-dash"/><circle cx="388" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="18" fill="none" stroke="#ff6b6b" stroke-width="2" class="wia-animated-dash"/><text x="364" y="' + Math.max(46, waterY - 12) + '" text-anchor="middle" fill="#ff8a80" font-size="12.5" font-weight="800">' + (fr ? "💥 COQUE PERCÉE SUR LES PIEUX !" : "💥 HULL IMPALED ON IRON STAKES!") + "</text></g>" : "") +
                        '<text x="18" y="' + Math.max(30, waterY - 8) + '" fill="#bae6fd" font-size="11" font-weight="700">' + (fr ? "Marée : " : "Tide: ") + (tide >= 0 ? "+" : "") + tide.toFixed(1) + 'm</text>' +
                        '<text x="320" y="366" text-anchor="middle" fill="#e7cfa0" font-size="11.5" font-weight="700">' + (fr ? "Pieux de bois de fer (gỗ lim) · Pointe à +0,6m · Bạch Đằng" : "Iron-Tipped Gỗ Lim Stakes (+0.6m Tips) · Bạch Đằng Estuary Bed") + "</text></svg>"
                };
            },
            buttons: function (st, lang) {
                var fr = lang === "fr";
                return [
                    { act: "play", label: st.animating ? (fr ? "⏸ Pause Marée" : "⏸ Pause Sequence") : (fr ? "▶ Lancer l'Embuscade (938)" : "▶ Play 938 Tide Ambush"), cls: st.animating ? "is-action" : "is-active" },
                    { act: "high", label: fr ? "🌊 Flot (+3.8m)" : "🌊 High Flood" },
                    { act: "low", label: fr ? "⚡ Reflux (-0.3m)" : "⚡ Kill Ebb" }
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
            meta: function (fr) {
                return {
                    kicker: fr ? "⚔ Atlas Tactique 14 · Đại Việt face aux Mongols (1285–1288)" : "⚔ Interactive Battle Atlas 14 · Đại Việt Asymmetric Defense (1285–1288)",
                    title: fr ? "Consensus de Diên Hồng, terres brûlées logistiques & Bạch Đằng 1288" : "Diên Hồng Consensus, Logistics Attrition & Taking Down Empires Short",
                    quiz: fr ? {
                        prompt: "Toghan avance avec 500 000 soldats et la cavalerie mongole victorieuse. Pourquoi Trần Hưng Đạo évacue-t-il Thăng Long sans bataille frontale ?",
                        options: [
                            { tag: "Option A · Vider le ravitaillement", text: "Évacuer la cour et vider greniers et villages (« vườn không nhà trống ») pour étirer la logistique ennemie sous la chaleur tropicale.", ok: true, feedback: "« Lấy đoản chế trường » : affamée et épuisée, l'armée mongole s'effondre ensuite à Hàm Tử, Chương Dương et Bạch Đằng." },
                            { tag: "Option B · Rempart frontal à Thăng Long", text: "Massifier toute l'armée devant la capitale dès le premier jour pour un choc décisif.", ok: false, feedback: "Suicide tactique face à 500 000 hommes aguerris en terrain fixe." },
                            { tag: "Option C · Tribut d'or", text: "Livrer le trésor royal contre une promesse écrite de retrait.", ok: false, feedback: "Hưng Đạo Vương rappela que les envahisseurs prenaient l'or et asservissaient le pays ensuite : Diên Hồng répondit « Đánh! »" }
                        ]
                    } : {
                        prompt: "Prince Toghan advances with 500,000 veteran soldiers. Why does Trần Hưng Đạo evacuate Thăng Long instead of fighting a siege at the capital gates?",
                        options: [
                            { tag: "Option A · Starve Overstretched Lines", text: "Evacuate by river and empty village granaries ('vườn không nhà trống') so heat and supply starvation hollow out the Mongol host.", ok: true, feedback: "Exact asymmetric doctrine ('lấy đoản chế trường'): starving a huge army turns size into weakness before Hàm Tử and Bạch Đằng." },
                            { tag: "Option B · Last Stand at Gate", text: "Throw Đại Việt's entire army into one open battle outside Thăng Long before morale dips.", ok: false, feedback: "Plays directly into Mongol cavalry shock against concentrated defenders." },
                            { tag: "Option C · Gold Ransom", text: "Open royal treasuries and bribe Toghan's commanders to withdraw.", ok: false, feedback: "In Hịch Tướng Sĩ, Quốc Tuấn proved surrender forfeited both gold and freedom—so Diên Hồng elders roared 'Đánh!'" }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", asym = st.mode === "asymmetric", s = st.stage;
                var names = fr ? ["I. Unité & Diên Hồng", "II. Vườn Không Nhà Trống", "III. Bạch Đằng 1288"] : ["I. Diên Hồng Unity", "II. Empty-Granary Attrition", "III. Bạch Đằng 1288"];
                var sup = asym ? (s === 1 ? "92%" : s === 2 ? "28% (Exhausted)" : "14% (Cutoff)") : (s === 1 ? "92%" : "86% (Supplied)");
                var surv = asym ? (s === 1 ? "100%" : s === 2 ? "94%" : "91%") : (s === 1 ? "100%" : "24% (Crushed)");
                return {
                    badge: asym ? (fr ? "Stratégie : Lấy Đoản Chế Trường (Asymétrie)" : "Doctrine: Lấy Đoản Chế Trường (Asymmetric)") : (fr ? "⚠ Erreur : Choc frontal direct" : "⚠ Trap: Direct Open-Field Clash"),
                    stageLabel: fr ? "Phase Stratégique" : "Campaign Phase",
                    stagePill: names[s - 1],
                    stageButtons: [
                        { id: 1, label: "1 · Diên Hồng", active: s === 1 },
                        { id: 2, label: "2 · Attrition 1285", active: s === 2 },
                        { id: 3, label: "3 · Bạch Đằng 1288", active: s === 3 }
                    ],
                    toggles: [
                        { id: "asymmetric", label: fr ? "🌿 Asymétrie (Historique)" : "🌿 Asymmetric Attrition", cls: asym ? "is-active" : "" },
                        { id: "direct", label: fr ? "⚔ Choc Frontal" : "⚔ Direct Pitch Battle", cls: !asym ? "is-action" : "" }
                    ],
                    m1: { label: fr ? "Logistique Envahisseur" : "Invader Supply Line", value: sup, tone: asym ? "is-good" : "is-danger" },
                    m2: { label: fr ? "Réserve Đại Việt" : "Đại Việt Army Intact", value: surv, tone: asym ? "is-good" : "is-danger" },
                    brief: asym
                        ? (s === 1 ? (fr ? "<strong>Unité avant l'orage :</strong> En réconciliant Trần Quang Khải puis avec le cri de Diên Hồng (« Đánh! »), la nation fait bloc." : "<strong>Unity Before Fire:</strong> Bathing Trần Quang Khải melts royal rivalry, and Diên Hồng elders roar 'Đánh!' to unite the realm.")
                            : s === 2 ? (fr ? "<strong>Terres vides & chaleur :</strong> Thăng Long évacuée et les greniers cachés, l'armée de Toghan s'épuise avant Hàm Tử et Chương Dương." : "<strong>Vườn Không Nhà Trống:</strong> Deprived of rice under tropical heat, Toghan's huge force hollows out before counter-strikes at Hàm Tử & Chương Dương.")
                            : (fr ? "<strong>Estuaire d'Omar (1288) :</strong> Couper la flotte d'approvisionnement dans le goulot à marée basse détruit 400 navires en un jour." : "<strong>1288 Logistics Kill:</strong> Intercepting Omar's supply fleet over spring-tide iron stakes seizes 400 ships in one day."))
                        : (fr ? "<strong>Erreur de symétrie :</strong> Affronter la cavalerie mongole en champ ouvert gaspille nos forces agiles alors que le temps joue pour nous." : "<strong>Fatal Symmetry:</strong> Meeting Eurasian shock cavalry head-on lets Toghan's massive columns crush defenders while supplies stay untouched."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Trần Hưng Đạo Red River strategic campaign atlas"><rect width="640" height="390" fill="#071529"/>' +
                        '<path d="M 60 64 Q 170 112 224 148 T 365 215 T 540 288" fill="none" stroke="#1e7599" stroke-width="18" stroke-linecap="round"/><path d="M 355 95 Q 425 145 480 218 L 542 288" fill="none" stroke="#1b6787" stroke-width="12" stroke-linecap="round"/>' +
                        '<circle cx="224" cy="148" r="14" fill="' + (s === 1 ? "#f59e0b" : "#1e3a5f") + '" stroke="#f6d57f" stroke-width="2.5"/><text x="224" y="126" text-anchor="middle" fill="#fff5d6" font-size="11.5" font-weight="700">Thăng Long (Diên Hồng)</text>' +
                        '<circle cx="355" cy="95" r="11" fill="' + (s >= 1 ? "#d9b05b" : "#1e3a5f") + '" stroke="#f6d57f" stroke-width="2"/><text x="355" y="75" text-anchor="middle" fill="#f2d68a" font-size="11" font-weight="600">Vạn Kiếp · Bình Than</text>' +
                        '<circle cx="310" cy="202" r="10" fill="' + (s === 2 ? "#22c55e" : "#1e3a5f") + '" stroke="#86efac" stroke-width="2"/><text x="225" y="232" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="600">Hàm Tử · Chương Dương</text>' +
                        '<circle cx="536" cy="286" r="15" fill="' + (s === 3 ? "#ef4444" : "#1e3a5f") + '" stroke="#fca5a5" stroke-width="2.5"/><text x="510" y="324" text-anchor="middle" fill="#fecaca" font-size="11.5" font-weight="700">Bạch Đằng (1288 Trap)</text>' +
                        (asym
                            ? '<g><path d="M 110 42 L 210 132" stroke="#f87171" stroke-width="4" class="wia-animated-dash" fill="none"/><path d="M 232 162 L 302 195" stroke="#4ade80" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>' +
                              (s >= 2 ? '<path d="M 326 196 L 238 156" stroke="#facc15" stroke-width="3.5" class="wia-animated-dash" fill="none"/>' : "") +
                              (s === 3 ? '<path d="M 380 112 L 520 272" stroke="#f87171" stroke-width="4.5" class="wia-animated-dash" fill="none"/>' : "") +
                              '<text x="44" y="34" fill="#fca5a5" font-size="11" font-weight="700">' + (fr ? "Colonne Toghan (500 000)" : "Toghan Invasion Columns") + "</text></g>"
                            : '<g><line x1="125" y1="54" x2="212" y2="136" stroke="#ef4444" stroke-width="7"/><line x1="256" y1="168" x2="228" y2="152" stroke="#60a5fa" stroke-width="5"/><circle cx="224" cy="148" r="24" fill="none" stroke="#ff5c5c" stroke-width="3" class="wia-animated-dash"/></g>') +
                        "</svg>"
                };
            },
            onToggle: function (id, st) { st.mode = id; }
        },

        "vol3:26": {
            type: "stage_map",
            useSlider: true, maxStage: 5, initialState: { stage: 5, hammocks: true, shields: true },
            meta: function (fr) {
                return {
                    kicker: fr ? "⚡ Atlas Tactique 26 · Campagne éclair Têt Kỷ Dậu (1789)" : "⚡ Interactive Battle Atlas 26 · Tết Kỷ Dậu Lightning Campaign (1789)",
                    title: fr ? "Marche en hamacs à 3 hommes, boucliers de paille mouillée & reconstruction" : "3-Man Hammock Blitz, Wet-Straw Shields & Dawn Over Thăng Long",
                    quiz: fr ? {
                        prompt: "Le matin même qui suit la libération de Thăng Long, l'armée Qing est en déroute. Quelle priorité révèle l'envergure d'homme d'État de Quang Trung ?",
                        options: [
                            { tag: "Option A · Ouvrir les écoles & appeler les lettrés", text: "Émettre le Chiếu Cầu Hiền pour réconcilier les lettrés et fonder l'institut Sùng Chính en chữ Nôm.", ok: true, feedback: "Grandeur d'État : vaincre sans éduquer la nation laisserait un vide fragile ; le chữ Nôm ouvrit la science à chaque village." },
                            { tag: "Option B · Poursuivre au-delà des frontières", text: "Envahir le territoire Qing profond pendant des années de guerre.", ok: false, feedback: "Quang Trung négocia une paix honorable tout en reconstruisant les fermes et les écoles." },
                            { tag: "Option C · Exclure les lettrés", text: "Bannir tous les mandarins ayant servi les anciennes dynasties.", ok: false, feedback: "À l'opposé du Chiếu Cầu Hiền : il écrivit de sa main aux plus grands esprits comme La Sơn Phu Tử." }
                        ]
                    } : {
                        prompt: "On the fifth morning of Tết 1789, Sun Shiyi's army retreats. What immediate decision proves Quang Trung's stature as a statesman?",
                        options: [
                            { tag: "Option A · Education & Talent Edict", text: "Issue Chiếu Cầu Hiền welcoming scholars across factions and fund Nguyễn Thiếp's Sùng Chính Institute in native chữ Nôm.", ok: true, feedback: "Peak statecraft: lightning victory is only the shield—rebuilding national capacity required open classrooms in living Vietnamese speech." },
                            { tag: "Option B · Endless Cross-Border War", text: "Chase broken garrisons deep across winter border passes for years of conquest.", ok: false, feedback: "Quang Trung paired fierce deterrence with pragmatic diplomacy to spare villagers endless war." },
                            { tag: "Option C · Purge Classical Scholars", text: "Silence former northern scholars to govern strictly by military decree.", ok: false, feedback: "He sent humble handwritten letters inviting former critics like La Sơn Phu Tử to rebuild civic learning." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", ham = st.hammocks, s = st.stage;
                var nodes = fr
                    ? [{ x: 90, y: 315, l: "Phú Xuân (25 Nov L)" }, { x: 185, y: 248, l: "Nghệ An · Thọ Hạc" }, { x: 300, y: 185, l: "Tam Điệp (30 Têt)" }, { x: 430, y: 122, l: "Hà Hồi (3e Nuit)" }, { x: 545, y: 68, l: "Ngọc Hồi & Đống Đa (5e)" }]
                    : [{ x: 90, y: 315, l: "Phú Xuân (25 Nov L)" }, { x: 185, y: 248, l: "Nghệ An · Thọ Hạc" }, { x: 300, y: 185, l: "Tam Điệp (30 Tết)" }, { x: 430, y: 122, l: "Hà Hồi (3rd Night)" }, { x: 545, y: 68, l: "Ngọc Hồi & Đống Đa (5th)" }];
                var pts = nodes.slice(0, s).map(function (n) { return n.x + "," + n.y; }).join(" ");
                var tempo = ham ? (fr ? "85 km / jour" : "85 km / day") : (fr ? "28 km / jour" : "28 km / day");
                var ready = ham ? (fr ? "95% Fraîche" : "95% Fresh") : (fr ? "41% Épuisée" : "41% Exhausted");
                var surp = ham && s >= 4 ? (fr ? "96% (Choc au Têt)" : "96% (Holiday Shock)") : (fr ? "22% (Alerté)" : "22% (Alerted)");
                return {
                    badge: ham ? (fr ? "⚡ Marche en hamacs · 5 Colonnes Fulgurantes" : "⚡ 3-Man Rotating Hammocks · 5 Columns") : (fr ? "⚠ Marche classique · Ennemi retranché" : "⚠ Standard March · Tempo Lost"),
                    stageLabel: fr ? "Chronologie (Étape " + s + "/5)" : "Campaign Progression (" + s + "/5)",
                    stagePill: nodes[s - 1].l,
                    toggles: [
                        { id: "hammocks", label: ham ? (fr ? "✓ Hamacs à 3 hommes (On)" : "✓ 3-Man Hammocks (On)") : (fr ? "Marche classique" : "Standard Foot March"), cls: ham ? "is-active" : "" },
                        { id: "shields", label: st.shields ? (fr ? "🛡 Paille humide (On)" : "🛡 Wet-Straw Shields (On)") : (fr ? "Sans boucliers" : "No Rolling Shields"), cls: st.shields ? "is-active" : "" }
                    ],
                    m1: { label: fr ? "Vitesse d'Avance" : "March Speed", value: tempo, tone: ham ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Effet de Surprise" : "Surprise Window", value: surp, tone: ham ? "is-good" : "is-danger" },
                    brief: ham
                        ? (fr ? "<strong>Logistique éclair :</strong> 2 soldats portent le 3e en hamac et alternent sans pause — 100 000 soldats frais arrivent à Tam Điệp dès le 30 Têt (" + ready + ")." : "<strong>Rotating Hammock Innovation:</strong> 2 carriers sling 1 resting soldier in continuous shifts—delivering 100,000 fresh fighters (" + ready + ") before Sun Shiyi ends Tết feasts.")
                        : (fr ? "<strong>Tempo perdu :</strong> sans hamacs rotatifs ni boucliers humides, la troupe arrive épuisée (" + ready + ") devant des forts prévenus." : "<strong>Broken Tempo:</strong> Conventional winter marches arrive exhausted (" + ready + ") while enemy garrisons seal every road."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Quang Trung 1789 five-column winter campaign map"><rect width="640" height="390" fill="#071326"/>' +
                        '<path d="M 30 350 Q 120 260 245 190 T 520 55" fill="none" stroke="#1c3556" stroke-width="26" stroke-linecap="round"/>' +
                        '<polyline points="' + pts + '" fill="none" stroke="' + (ham ? "#ef4444" : "#94a3b8") + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' + (ham ? ' class="wia-animated-dash"' : "") + "/>" +
                        (s >= 4 ? '<g stroke="#f59e0b" stroke-width="2.5" fill="none" opacity="0.9"><path d="M 300 185 Q 410 188 532 82"/><path d="M 300 185 Q 370 112 522 68"/><path d="M 430 122 L 545 68"/><path d="M 430 122 Q 492 50 548 56"/><path d="M 455 152 Q 558 145 552 80"/></g>' : "") +
                        nodes.map(function (n, idx) {
                            var on = idx + 1 <= s;
                            return '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (idx === 4 && s === 5 ? 11 : 8) + '" fill="' + (on ? "#f6d57f" : "#1e3a5f") + '" stroke="' + (on ? "#ef4444" : "#64748b") + '" stroke-width="2.5"/><text x="' + (n.x + (idx >= 3 ? -86 : 14)) + '" y="' + (n.y + (idx >= 3 ? -12 : 18)) + '" fill="' + (on ? "#fff6db" : "#94a3b8") + '" font-size="11" font-weight="700">' + n.l + "</text>";
                        }).join("") +
                        '<rect x="334" y="255" width="286" height="106" rx="10" fill="rgba(12,30,58,0.9)" stroke="#d9b05b" stroke-width="1.5"/>' +
                        '<text x="350" y="278" fill="#f7de9b" font-size="11.5" font-weight="700">' + (fr ? "🛡 Tactique Ngọc Hồi (5e matin)" : "🛡 Ngọc Hồi Shield Module (5th Dawn)") + "</text>" +
                        '<rect x="352" y="294" width="44" height="38" rx="4" fill="' + (st.shields ? "#785a28" : "#334155") + '" stroke="' + (st.shields ? "#60a5fa" : "#f87171") + '" stroke-width="2"/>' +
                        '<path d="M 408 308 L 510 308" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 3"/>' +
                        '<text x="408" y="328" fill="#cbd5e1" font-size="10.5">' + (st.shields ? (fr ? "Paille mouillée : absorbe tirs !" : "Wet straw absorbs musket fire!") : (fr ? "Assaut exposé sans bouclier !" : "Exposed charge to cannon fire!")) + "</text></svg>"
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
            meta: function (fr) {
                return {
                    kicker: fr ? "🌌 Studio Mythique 01 · Thần Trụ Trời" : "🌌 Interactive Myth Studio 01 · Thần Trụ Trời",
                    title: fr ? "Le Pilier du Ciel : séparation cosmos, montagnes & vallées" : "Sky-Lifting Titan: Horizon Clearance & Sculpting Rivers/Peaks",
                    quiz: fr ? {
                        prompt: "Une fois la voûte céleste solidifiée en hauteur, pourquoi Thần Trụ Trời détruit-il son immense pilier central ?",
                        options: [
                            { tag: "Option A · Sculpteur du paysage", text: "Pour répandre pierres et argile en montagnes, îles et plaines fertiles, laissant la lumière circuler sur un monde vivant.", ok: true, feedback: "Origine cosmogonique : la déconstruction du pilier explique la diversité du relief vietnamien (montagnes, îles d'Hạ Long, vallées fluviales)." },
                            { tag: "Option B · Colère contre le vent", text: "Par peur que les oiseaux ne nichent au sommet de la colonne.", ok: false, feedback: "Le géant voulait précisément créer un espace accueillant pour les vents, les rivières et toute vie sur terre." },
                            { tag: "Option C · Oubli d'architecture", text: "Parce que le pilier s'était effondré sous la pluie.", ok: false, feedback: "Le mythe raconte qu'il dispersa volontairement la colonne devenue inutile une fois le ciel stabilisé." }
                        ]
                    } : {
                        prompt: "Once the sky dome hardened high above, why did Thần Trụ Trời smash down his towering central stone pillar?",
                        options: [
                            { tag: "Option A · Sculpting the Landscape", text: "To scatter its clay and boulders across the flat earth—forming mountains, karst islands, river valleys, and fertile basins.", ok: true, feedback: "Vietnamese cosmogony: dismantling the scaffold turns raw construction into living geography (rivers, peaks, and island bays)." },
                            { tag: "Option B · Fear of Rising Tides", text: "Because ocean currents washed away the muddy pillar base overnight.", ok: false, feedback: "The giant intentionally broke the pillar once sky and earth could stand independently." },
                            { tag: "Option C · Punishment of Spirits", text: "To trap noisy thunder spirits underground.", ok: false, feedback: "His goal from the first breath was opening light, wind, and breathable horizon for living creatures." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", p = st.val;
                var skyY = Math.round(230 - (p / 100) * 165); // 230 down to 65
                var sunOp = (p / 100).toFixed(2);
                var carved = p >= 72;
                return {
                    badge: carved ? (fr ? "☀️ Ciel Soulevé · Monts & Fleuves Sculptés" : "☀️ Sky Cleared · Peaks & Rivers Carved") : (fr ? "🌫️ Brume Écrasante · Élévation en cours" : "🌫️ Heavy Mist Ceiling · Hoisting Sky"),
                    sliderLabel: fr ? "Hauteur du Pilier Céleste (Cột Chống Trời)" : "Sky Pillar Elevation (Cột Chống Trời)",
                    sliderPill: Math.round(p * 1.2) + " km",
                    m1: { label: fr ? "Clarté & Circulation" : "Sun & Wind Flow", value: p + "%", tone: p >= 65 ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Relief Terrestre" : "Terrain Formed", value: carved ? (fr ? "Monts & Fleuves" : "Peaks & Valleys") : (fr ? "Argile Brute" : "Crushed Clay"), tone: carved ? "is-good" : "is-warn" },
                    brief: carved
                        ? (fr ? "<strong>Espace libéré :</strong> Ciel et Terre étant séparés par la colonne, le géant brise le pilier ; ses éclats deviennent hauts plateaux, rochers karstiques et fleuves chantants." : "<strong>Room to Breathe:</strong> With the dome anchored high, shattering the stone pillar scatters boulders into hills, karst islands, and fertile river valleys.")
                        : (fr ? "<strong>Monde étouffé :</strong> Le ciel bas presse sur la boue froide sans lumière ni vent. Poussez le curseur ou lancez l'élévation pour ouvrir l'horizon." : "<strong>Smothered Void:</strong> Low gray mist crushes the dark clay below. Raise the pillar to separate heaven and earth."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Thần Trụ Trời lifting the sky pillar simulator">' +
                        '<defs><linearGradient id="wiaDawnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + (carved ? "#fef9c3" : "#cbd5e1") + '"/><stop offset="100%" stop-color="' + (carved ? "#d1fae5" : "#94a3b8") + '"/></linearGradient></defs>' +
                        '<rect width="640" height="390" fill="url(#wiaDawnSky)"/>' +
                        '<circle cx="495" cy="' + (skyY + 38) + '" r="34" fill="#f59e0b" opacity="' + sunOp + '"/>' +
                        '<path d="M 0 ' + skyY + ' Q 320 ' + (skyY - 26) + ' 640 ' + skyY + ' L 640 0 L 0 0 Z" fill="#0f766e" opacity="0.88"/>' +
                        '<line x1="0" y1="' + skyY + '" x2="640" y2="' + skyY + '" stroke="#10b981" stroke-width="2.5"/>' +
                        '<rect x="292" y="' + skyY + '" width="56" height="' + (322 - skyY) + '" fill="#a16207" stroke="#fde68a" stroke-width="2"/>' +
                        '<path d="M 0 322 Q 95 ' + (322 - p * 0.6) + ' 175 322 T 465 ' + (322 - p * 0.52) + ' T 640 322 L 640 390 L 0 390 Z" fill="#15803d" stroke="#047857" stroke-width="2"/>' +
                        '<text x="320" y="' + Math.max(28, skyY - 12) + '" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">' + (fr ? "Voûte Céleste" : "Sky Canopy") + "</text>" +
                        '<text x="320" y="362" text-anchor="middle" fill="#fef9c3" font-size="11.5" font-weight="700">' + (carved ? (fr ? "Montagnes, Rivières & Îles de l'Éclat" : "Mountains, Valleys & River Deltas") : (fr ? "Terre d'Argile Primordiale" : "Primordial Clay Earth")) + "</text></svg>"
                };
            },
            buttons: function (st, lang) {
                var fr = lang === "fr";
                return [
                    { act: "lift", label: st.animating ? (fr ? "⏸ Pause" : "⏸ Pause Lift") : (fr ? "▶ Soulever le Ciel" : "▶ Lift the Sky"), cls: st.animating ? "is-action" : "is-active" },
                    { act: "max", label: fr ? "☀️ Sommet Total" : "☀️ Full Horizon" }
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
            meta: function (fr) {
                return {
                    kicker: fr ? "🐉 Studio Mythique 02 · Lạc Long Quân & Âu Cơ" : "🌌 Interactive Myth Studio 02 · Lạc Long Quân & Âu Cơ",
                    title: fr ? "Le Pacte des Cent Œufs : Alliance Monts (50) & Mers (50)" : "The Hundred-Egg Covenant: 50 Highlands & 50 Coastal Seas Alliance",
                    quiz: fr ? {
                        prompt: "Au moment de la séparation entre Lạc Long Quân (Mer) et Âu Cơ (Montagne), quelle règle d'or scelle l'unité des Cent Enfants ?",
                        options: [
                            { tag: "Option A · Entraide mutuelle éternelle", text: "Bien que vivant sur deux milieux distincts, s'appeler et se secourir immédiatement dès qu'un péril menace l'un ou l'autre.", ok: true, feedback: "Âme du mot « Đồng Bào » (même enveloppe) : la diversité géographique devient force complémentaire dès que la solidarité demeure." },
                            { tag: "Option B · Frontière fermée", text: "Interdire tout échange entre les tribus côtières et les hautes terres.", ok: false, feedback: "Au contraire, leur promesse est de ne jamais s'oublier et d'accourir à l'aide mutuelle." },
                            { tag: "Option C · Guerre de succession", text: "Choisir par les armes quel camp régnera seul sur le fleuve Rouge.", ok: false, feedback: "L'accord fut paisible et fonda la dynastie Hùng à Phong Châu." }
                        ]
                    } : {
                        prompt: "When Dragon Lord Lạc Long Quân and Fairy Âu Cơ parted ways with fifty children each, what enduring covenant bound all hundred siblings?",
                        options: [
                            { tag: "Option A · Unbroken Mutual Aid", text: "Spread across both highlands and seas, yet call upon and rush to rescue one another the moment danger threatens.", ok: true, feedback: "Origin of 'Đồng Bào' (children of one sac): geographic diversity multiplies resilience only when shared kinship holds." },
                            { tag: "Option B · Permanent Separation", text: "Seal mountain passes from sea harbors so neither side interferes.", ok: false, feedback: "They parted in balance, explicitly pledging to never forget each other in need." },
                            { tag: "Option C · Contest for Supremacy", text: "Compete by force over who commands the Red River delta alone.", ok: false, feedback: "The eldest rose peacefully as the first Hùng King at Phong Châu while siblings built complementary provinces." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", bal = st.balanced, s = st.stage;
                var highlands = bal ? 50 : 90, sea = bal ? 50 : 10;
                var labels = fr ? ["1 · Les Cent Œufs", "2 · Le Partage 50 & 50", "3 · Serment Đồng Bào"] : ["1 · Hundred Eggs Hatch", "2 · Balanced 50 & 50", "3 · Đồng Bào Mutual Pact"];
                return {
                    badge: bal ? (fr ? "🐉 50 Monts + 50 Mers : Équilibre Souverain" : "🐉 50 Highlands + 50 Seas: Full Reach") : (fr ? "⚠ Déséquilibre : Un flanc reste exposé" : "⚠ Imbalance: Exposed Maritime Flank"),
                    stageLabel: fr ? "Étape du Mythe (" + s + "/3)" : "Origin Stage (" + s + "/3)",
                    stagePill: labels[s - 1],
                    toggles: [
                        { id: "balanced", label: fr ? "⚖ 50 Monts & 50 Mers" : "⚖ 50 Highlands & 50 Seas", cls: bal ? "is-active" : "" },
                        { id: "clump", label: fr ? "⚠ Forcer à l'Intérieur (90/10)" : "⚠ Force All Inland (90/10)", cls: !bal ? "is-action" : "" }
                    ],
                    m1: { label: fr ? "Montagnes ↔ Mers" : "Highlands & Seas Split", value: highlands + " · " + sea, tone: bal ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Résilience Đồng Bào" : "Realm Coverage", value: bal ? "100%" : (fr ? "54% (Déséquilibré)" : "54% (Lopsided)"), tone: bal ? "is-good" : "is-danger" },
                    brief: bal
                        ? (fr ? "<strong>Complémentarité :</strong> Âu Cơ guide les 50 fils des hautes terres (Phong Châu) tandis que Lạc Long Quân veille sur les 50 enfants des mers — unidos dès qu'une crise surgit." : "<strong>Balanced Ecosystem:</strong> Âu Cơ leads 50 sons & daughters through misty Phong Châu highlands while Lạc Long Quân anchors 50 along coasts and estuaries—bound by Đồng Bào aid.")
                        : (fr ? "<strong>Angle mort écologique :</strong> Réunir 90% des tribus en un seul milieu prive le pays des fleuves, pêches et cols stratégiques." : "<strong>Lopsided Concentration:</strong> Crowding 90% into one biome leaves maritime trade routes and coastal mouths undefended."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Lạc Long Quân and Âu Cơ 50 Highlands 50 Seas alliance atlas"><rect width="640" height="390" fill="#ecfdf5"/>' +
                        '<circle cx="540" cy="64" r="32" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>' +
                        '<path d="M 0 185 L 125 88 L 220 155 L 305 110 L 360 225 L 0 225 Z" fill="#15803d" opacity="0.9"/>' +
                        '<path d="M 320 225 Q 480 205 640 225 L 640 390 L 0 390 L 0 225 Z" fill="#0284c7" opacity="0.88"/>' +
                        '<circle cx="170" cy="145" r="' + (bal ? 26 : 38) + '" fill="#a7f3d0" opacity="0.4" stroke="#ffffff" stroke-width="2.5"/><circle cx="475" cy="285" r="' + (bal ? 26 : 14) + '" fill="#bae6fd" opacity="0.4" stroke="#ffffff" stroke-width="2.5"/>' +
                        '<path d="M 190 160 Q 320 195 455 272" stroke="#fde047" stroke-width="' + (s >= 3 && bal ? 4 : 2) + '" fill="none" class="wia-animated-dash"/>' +
                        '<text x="170" y="149" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">⛰️ ' + highlands + (fr ? " Monts" : " Peaks") + "</text>" +
                        '<text x="170" y="196" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="700">Âu Cơ · Phong Châu</text>' +
                        '<text x="475" y="289" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">🌊 ' + sea + (fr ? " Mers" : " Seas") + "</text>" +
                        '<text x="475" y="334" text-anchor="middle" fill="#e0f2fe" font-size="11" font-weight="700">Lạc Long Quân · Biển Đông</text>' +
                        '<text x="275" y="54" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="800">' + (s >= 3 ? (fr ? "Đồng Bào : Un Seul Sang, Deux Royaumes" : "Đồng Bào Pact: Mutual Aid Across Peaks & Waves") : (fr ? "Les Cent Œufs Sacrés · Bọc Trăm Trứng" : "Sacred Hundred Eggs")) + "</text></svg>"
                };
            },
            onToggle: function (id, st) { st.balanced = id === "balanced"; }
        },

        "vol2:05": {
            type: "tradeoff",
            defaultIdx: 1,
            meta: function (fr) {
                return {
                    kicker: fr ? "🎍 Studio Culturel 05 · Sự Tích Bánh Chưng Bánh Dầy" : "🎍 Cultural Architecture Studio 05 · Lang Liêu (Bánh Chưng & Bánh Dầy)",
                    title: fr ? "Géométrie Cosmique : Terres Fécondes vs Mets Exotiques" : "Sacred Food Symbolism: Earth Square & Heaven Circle vs. Rare Luxuries",
                    quiz: fr ? {
                        prompt: "Les vingt autres princes rapportèrent perles, cornes rares et festins coûteux. Pourquoi le Roi Hùng choisit-il les simples gâteaux de riz de Lang Liêu ?",
                        options: [
                            { tag: "Option A · Travail du peuple & Cosmos", text: "Ils unissent le travail quotidien des paysans (riz gluant, haricot mungo) aux formes sacrées de la Terre carrée et du Ciel rond.", ok: true, feedback: "Philosophie royale : un souverain digne honore le grain qui nourrit son peuple et l'harmonie entre Ciel, Terre et Ancêtres." },
                            { tag: "Option B · Prix le plus bas", text: "Parce que le trésor du palais manquait d'argent pour acheter des perles.", ok: false, feedback: "Les autres princes avaient déjà apporté des trésors somptueux ; le roi jugeait sur le cœur et le sens." },
                            { tag: "Option C · Goût sucré", text: "Parce que le gâteau de riz durait plus longtemps que la viande séchée.", ok: false, feedback: "La longévité pratique compte au Têt, mais la décision vint d'abord de la piété filiale et du symbolisme agraire." }
                        ]
                    } : {
                        prompt: "Twenty royal brothers offered rare sea pearls, mountain herbs, and exotic feasts. Why did King Hùng crown poor Prince Lang Liêu's humble rice cakes?",
                        options: [
                            { tag: "Option A · Sacred Grain & Cosmos", text: "They turn ordinary farmers' harvest (sticky rice, mung bean) into living symbols of Square Earth (Bánh Chưng) & Round Heaven (Bánh Dầy).", ok: true, feedback: "Foundational civic value: true kingship honors everyday agricultural labor, filial gratitude, and harmony between Heaven and Earth." },
                            { tag: "Option B · Budget Saving", text: "Because the court treasury wanted cheaper festival banquets.", ok: false, feedback: "Wealthy princes brought limitless luxuries; King Hùng evaluated moral vision rather than price tags." },
                            { tag: "Option C · Shelf Life", text: "Purely because boiled cakes kept longer without salt.", ok: false, feedback: "Practicality helped Tết families, yet the crown was won by uniting humble farmer grain with cosmological reverence." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", choice = st.idx; // 0 = Rare Luxury Banquets, 1 = Square/Circle Sacred Cakes
                var duo = choice === 1;
                return {
                    badge: duo ? (fr ? "🎍 Offrande Choisie : Ciel Rond & Terre Carrée" : "🎍 Crown Winner: Square Earth & Round Sky") : (fr ? "👑 Mets Exotiques : Luxe Sans Racines" : "👑 Exotic Delicacies: Rare Cost, Shallow Roots"),
                    controlTitle: fr ? "Comparer les Offrandes Princières" : "Compare Royal Tết Offerings",
                    pill: duo ? (fr ? "Lang Liêu (Riz & Feuilles)" : "Lang Liêu (Rice Cakes)") : (fr ? "Princes (Mets Rares)" : "Princes (Exotic Luxuries)"),
                    choices: [
                        { label: fr ? "👑 Mets des 20 Princes" : "👑 20 Princes' Luxuries", danger: true },
                        { label: fr ? "🎍 Bánh Chưng & Dầy" : "🎍 Bánh Chưng & Dầy" }
                    ],
                    extraToggle: duo ? (st.detailMode ? (fr ? "🔍 Couches : ON" : "🔍 Layers: ON") : (fr ? "🔍 Couches : OFF" : "🔍 Inspect Layers")) : null,
                    m1: { label: fr ? "Piété & Symbolisme" : "Cosmic Symbolism", value: duo ? "100% (Âm–Dương)" : "15% (Status Only)", tone: duo ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Lien avec le Peuple" : "Farmers' Harvest Link", value: duo ? (fr ? "Perle du Riz" : "Daily Grain Honored") : (fr ? "Éloigné" : "Distant Luxury"), tone: duo ? "is-good" : "is-danger" },
                    brief: duo
                        ? (fr ? "<strong>Sagesse du Têt :</strong> <em>Bánh Chưng</em> carré (Terre riche, feuille verte de dong, riz, haricot, porc) et <em>Bánh Dầy</em> blanc rond (Ciel pur) unissent ciel, terre et paysans." : "<strong>Sacred Geometry:</strong> Square emerald <em>Bánh Chưng</em> (Earth wrapped in dong leaves, sticky rice, mung bean & pork) paired with round white <em>Bánh Dầy</em> (Heaven) crowns Lang Liêu.")
                        : (fr ? "<strong>Illusion de richesse :</strong> Perles et gibiers lointains impressionnent les yeux mais oublient le bol de riz qui fait vivre tout le royaume." : "<strong>Status Illusion:</strong> Sea delicacies dazzle banquet tables yet sever kingship from the humble rice paddies sustaining every village."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Bánh Chưng Earth Square and Bánh Dầy Heaven Circle sacred geometry diagram"><rect width="640" height="390" fill="#eefcf6"/>' +
                        (duo
                            ? '<g><rect x="86" y="94" width="176" height="176" rx="14" fill="#15803d" stroke="#065f46" stroke-width="3"/><line x1="86" y1="182" x2="262" y2="182" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/><line x1="174" y1="94" x2="174" y2="270" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/>' +
                              (st.detailMode ? '<rect x="114" y="122" width="120" height="120" rx="8" fill="#fef3c7"/><rect x="136" y="144" width="76" height="76" rx="5" fill="#facc15"/><rect x="154" y="162" width="40" height="40" rx="4" fill="#b45309"/>' : "") +
                              '<text x="174" y="302" text-anchor="middle" fill="#065f46" font-size="13" font-weight="800">⬛ Bánh Chưng (' + (fr ? "Terre Carrée" : "Square Earth") + ')</text>' +
                              '<text x="174" y="320" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="600">' + (st.detailMode ? (fr ? "Lá Dong → Nếp → Đỗ Xanh → Thịt" : "Dong Leaf → Rice → Bean → Pork") : (fr ? "Émeraude des champs & moissons" : "Emerald Fields & Harvest Bounty")) + '</text>' +
                              '<circle cx="466" cy="182" r="88" fill="#ffffff" stroke="#d97706" stroke-width="3.5"/><circle cx="466" cy="182" r="72" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
                              '<text x="466" y="302" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">⚪ Bánh Dầy (' + (fr ? "Ciel Rond" : "Round Heaven") + ')</text>' +
                              '<text x="466" y="320" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="600">' + (fr ? "Voûte céleste pure · Harmonie" : "Pure Vault of Sky · Harmony") + "</text></g>"
                            : '<g><circle cx="215" cy="180" r="78" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="425" cy="180" r="78" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6 4"/><text x="215" y="185" text-anchor="middle" fill="#92400e" font-size="14" font-weight="700">💎 ' + (fr ? "Perles Rares" : "Rare Gems") + '</text><text x="425" y="185" text-anchor="middle" fill="#92400e" font-size="14" font-weight="700">🦌 ' + (fr ? "Mets Lointains" : "Exotic Meats") + '</text><text x="320" y="306" text-anchor="middle" fill="#b91c1c" font-size="12.5" font-weight="700">' + (fr ? "Impressionne les yeux, mais détaché du peuple" : "Impressive Wealth — Disconnected From Daily Rice") + "</text></g>") +
                        "</svg>"
                };
            }
        },

        "vol2:25": {
            type: "stage_map",
            useSlider: true, maxStage: 4, initialState: { stage: 4, honest: true },
            meta: function (fr) {
                return {
                    kicker: fr ? "👠 Studio Mythique 25 · Truyện Tấm Cám" : "👠 Interactive Myth Studio 25 · The Golden Slipper (Tấm Cám)",
                    title: fr ? "Cycle de Persévérance, Bông Bống Bang & Épreuve du Soulier d'Or" : "Constellation of Resilience: Pond Goby, Fruit Tree & Golden Slipper",
                    quiz: fr ? {
                        prompt: "Dans chaque épreuve du conte, qu'est-ce qui distingue profondément l'attitude de Tấm de celle de Cám ?",
                        options: [
                            { tag: "Option A · Bienveillance constante", text: "Tấm soigne humblement les êtres vivants (goujon, loriot) et persévère dans l'honnêteté tandis que Cám cherche des raccourcis par jalousie.", ok: true, feedback: "Cœur du conte vietnamien : la bonté authentique laisse des alliés vivants et une empreinte irréfutable." },
                            { tag: "Option B · Vengeance calculée", text: "Tấm espionne Cám pour piéger sa sœur au concours de pêche.", ok: false, feedback: "Cám déroba elle-même le panier de Tấm par paresse tandis que Tấm travaillait loyalement." },
                            { tag: "Option C · Or hérité", text: "Tấm achète le soulier d'or auprès d'un marchand du port.", ok: false, feedback: "Sa beauté intérieure et la protection bienveillante révèlent la vraie héritière au test du soulier." }
                        ]
                    } : {
                        prompt: "Through every trial in Tấm Cám, what sharpest contrast separates Tấm's path from Cám's?",
                        options: [
                            { tag: "Option A · Patient Care vs. Envy", text: "Tấm nurtures small living things honestly (feeding the pond goby, tending her work) while Cám steals shortcuts through envy.", ok: true, feedback: "Enduring moral arc: gentle diligence creates allies across cycles, whereas stolen credit crumbles at the final proof." },
                            { tag: "Option B · Clever Sabotage", text: "Tấm secretly sabotaged Cám's bamboo basket at the muddy river.", ok: false, feedback: "In the tale, Cám tricked Tấm into washing her hair and stole Tấm's hard-caught basket." },
                            { tag: "Option C · Bought Fortune", text: "Tấm purchased the golden slipper at a village festival stall.", ok: false, feedback: "Honest gentleness earned quiet protection and revealed truth during the royal slipper test." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", s = st.stage, hon = st.honest;
                var nodes = fr
                    ? [{ x: 105, y: 265, l: "1 · Goujon (Bống)" }, { x: 245, y: 155, l: "2 · Soulier d'Or" }, { x: 395, y: 235, l: "3 · Pêcher & Loriot" }, { x: 530, y: 115, l: "4 · Bétel Royal" }]
                    : [{ x: 105, y: 265, l: "1 · Pond Goby (Bống)" }, { x: 245, y: 155, l: "2 · Golden Slipper" }, { x: 395, y: 235, l: "3 · Oriole & Tree" }, { x: 530, y: 115, l: "4 · Royal Betel" }];
                var pts = nodes.slice(0, s).map(function (n) { return n.x + "," + n.y; }).join(" ");
                return {
                    badge: hon ? (fr ? "🪷 Voie de Tấm : Diligence & Fidélité" : "🪷 Tấm's Path: Gentle Steadfastness") : (fr ? "⚠ Voie d'Envie : Illusions Éphémères" : "⚠ Shortcut Path: Borrowed Credit"),
                    stageLabel: fr ? "Arc Narratif (" + s + "/4)" : "Story Milestone (" + s + "/4)",
                    stagePill: nodes[s - 1].l,
                    toggles: [
                        { id: "honest", label: fr ? "🪷 Persévérance (Tấm)" : "🪷 Diligence (Tấm)", cls: hon ? "is-active" : "" },
                        { id: "shortcut", label: fr ? "⚡ Envieux Raccourcis (Cám)" : "⚡ Stolen Shortcuts (Cám)", cls: !hon ? "is-action" : "" }
                    ],
                    m1: { label: fr ? "Alliés & Mémoire" : "Living Allies", value: hon ? (s * 25) + "%" : "10% (Fragile)", tone: hon ? "is-good" : "is-danger" },
                    m2: { label: fr ? "Épreuve Soulier d'Or" : "Truth Verdict", value: hon ? (fr ? "Ajustement Parfait" : "True Fit Verified") : (fr ? "Échec" : "Ill-Fitting Theft"), tone: hon ? "is-good" : "is-warn" },
                    brief: hon
                        ? (fr ? "<strong>Résilience vivante :</strong> Chaque geste de soin sincère envers le petit poisson et les arbres de la cour survit aux coups du sort." : "<strong>Resilience Through Care:</strong> Quiet kindness—sharing rice with the small pond goby, weaving cleanly, preparing fragrant betel leaves—carries truth across every trial.")
                        : (fr ? "<strong>Vol de panier :</strong> Les trophées pris à autrui s'effondrent au premier test véritable du soulier d'or." : "<strong>Stolen Credit Collapses:</strong> Tricking someone out of a fish basket brings temporary boasting that fails the moment genuine fit is tested."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Tấm Cám constellation of resilience and golden slipper"><rect width="640" height="390" fill="#eefcf6"/>' +
                        '<polyline points="' + pts + '" fill="none" stroke="' + (hon ? "#059669" : "#dc2626") + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"' + (hon ? ' class="wia-animated-dash"' : "") + "/>" +
                        nodes.map(function (n, idx) {
                            var on = idx + 1 <= s;
                            return '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (on ? 12 : 8) + '" fill="' + (on ? (hon ? "#10b981" : "#dc2626") : "#d1fae5") + '" stroke="' + (on ? "#d97706" : "#6ee7b7") + '" stroke-width="2.5"/><text x="' + n.x + '" y="' + (n.y - 20) + '" text-anchor="middle" fill="' + (on ? "#064e3b" : "#6b7280") + '" font-size="11.5" font-weight="700">' + n.l + "</text>";
                        }).join("") +
                        '<text x="320" y="346" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="800">' + (hon ? (fr ? "La bonté authentique demeure à travers chaque épreuve" : "True Character Endures Across Every Transformation") : (fr ? "L'envie ne tient pas face à la vérité" : "Envy & Borrowed Merit Cannot Pass the Final Test")) + "</text></svg>"
                };
            },
            onToggle: function (id, st) { st.honest = id === "honest"; }
        },

        // ---------------- VOL I: WITTY FOLK TALES ----------------
        "vol1:01": {
            type: "threshold",
            min: 0, max: 100, step: 5, initialState: { val: 85 },
            meta: function (fr) {
                return {
                    kicker: fr ? "🧥 Atelier Satire 01 · Lợn Cưới Áo Mới" : "🧥 Folk Wit Lab 01 · The Prized Pig & Show-Off Shirt",
                    title: fr ? "Surenchère de Vanité : quand deux vantards se répondent" : "Vanity Amplifier: When Two Boasters Collide at the Village Gate",
                    quiz: fr ? {
                        prompt: "Pourquoi les répliques croisées des deux voisins (« Depuis que j'ai mis mon habit neuf… » et « Avez-vous vu mon cochon de noce ? ») déclenchent-elles un tel rire ?",
                        options: [
                            { tag: "Option A · Hors-sujet révélateur", text: "Chacun ajoute dans sa phrase un détail superflu uniquement pour étaler sa propre richesse.", ok: true, feedback: "Génie comique du conte : l'orgueil déguise la vantardise en renseignement ordinaire, mais trahit l'obsession de chacun." },
                            { tag: "Option B · Mauvaise mémoire", text: "Ils avaient réellement oublié l'heure du déjeuner.", ok: false, feedback: "L'heure servait de prétexte ; le vrai but était d'exhiber le vêtement et l'animal coûteux !" },
                            { tag: "Option C · Politesse de cour", text: "C'était la salutation officielle du village.", ok: false, feedback: "La satire vise justement l'excès ridicule des vaniteux de village." }
                        ]
                    } : {
                        prompt: "Why does the neighbors' exchange (“Since putting on this BRAND-NEW shirt…” and “Seen my WEDDING pig?”) spark instant laughter across generations?",
                        options: [
                            { tag: "Option A · Unnecessary Brag Tag", text: "Both neighbors cram irrelevant luxury details into a simple roadside chat just to advertise status.", ok: true, feedback: "Classic Vietnamese satire: when ego drives speech, ordinary small talk exposes absurd self-obsession." },
                            { tag: "Option B · Strict Timekeeping", text: "Villagers needed the exact sun position before noon.", ok: false, feedback: "Timing was purely an excuse to shout “BRAND-NEW SHIRT” to anyone walking by!" },
                            { tag: "Option C · Polite Greeting", text: "Customs required naming farm livestock during roadside chats.", ok: false, feedback: "Both details were deadpan comic vanity tags mocking flashy bragging." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", v = st.val, high = v >= 60;
                return {
                    badge: high ? (fr ? "😄 Signal d'Orgueil : Surcharge Comique !" : "😄 Vanity Meter: Maximum Comic Clash!") : (fr ? "🙂 Échange sobre sans fioriture" : "🙂 Modest Chat: Zero Bragging"),
                    sliderLabel: fr ? "Besoin d'attirer les regards" : "Urgency to Show Off",
                    sliderPill: v + "%",
                    m1: { label: fr ? "Mots Superflus" : "Needless Brag Tags", value: high ? (fr ? "2 (Chemise + Cochon)" : "2 (Coat + Wedding Pig)") : "0 (Direct)", tone: high ? "is-warn" : "is-good" },
                    m2: { label: fr ? "Rire du Village" : "Village Chuckles", value: high ? "100% 😂" : "10%", tone: high ? "is-good" : "is-warn" },
                    brief: high
                        ? (fr ? "<strong>Effet miroir :</strong> « Depuis ce matin que j'ai mis mon habit neuf… » croise « Avez-vous vu mon cochon de noce passer ? » — plus on force l'éloge, plus la vanité saute aux yeux." : "<strong>Satire Mirror:</strong> One man poses by his gate all day dying to mention his brand-new shirt; a passing neighbor yells about his “wedding pig”—two egos shouting past each other.")
                        : (fr ? "<strong>Sobriété :</strong> « Avez-vous vu un cochon ? — Non, désolé ! » Aucun détail sur l'habit, aucune fanfaronnade : la vie passe paisiblement." : "<strong>Plain Speech:</strong> “Seen a lost pig?” “No, sorry!” Direct, modest, and free of awkward status flexing."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Show-Off Shirt and Prized Pig satire meter"><rect width="640" height="390" fill="#f7fcfb"/>' +
                        '<rect x="74" y="95" width="210" height="145" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/><text x="179" y="136" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">' + (fr ? "🙋 L'Homme à la Porte" : "🙋 Man by the Gate") + '</text><text x="179" y="172" text-anchor="middle" fill="#132a27" font-size="11.5" font-weight="600">' + (high ? (fr ? "« Depuis mon HABIT NEUF… »" : "“Since my NEW SHIRT…”") : (fr ? "« Je vous écoute, voisin. »" : "“How can I help, neighbor?”")) + "</text>" +
                        '<rect x="356" y="95" width="210" height="145" rx="14" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/><text x="461" y="136" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">' + (fr ? "🏃 Voisin Pressé" : "🏃 Rushing Neighbor") + '</text><text x="461" y="172" text-anchor="middle" fill="#132a27" font-size="11.5" font-weight="600">' + (high ? (fr ? "« Mon COCHON DE NOCE ! »" : "“Seen my WEDDING PIG?!”") : (fr ? "« Avez-vous vu mon cochon ? »" : "“Seen a stray pig pass by?”")) + "</text>" +
                        '<line x1="284" y1="168" x2="356" y2="168" stroke="' + (high ? "#f59e0b" : "#94a3b8") + '" stroke-width="4" class="' + (high ? "wia-animated-dash" : "") + '"/>' +
                        '<rect x="110" y="285" width="420" height="22" rx="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/><rect x="112" y="287" width="' + Math.max(12, Math.round(416 * (v / 100))) + '" height="18" rx="9" fill="' + (high ? "#f59e0b" : "#0f766e") + '"/>' +
                        '<text x="320" y="338" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="800">' + (high ? (fr ? "Pression de Vanité : " : "Ego Signal Level: ") + v + "% — 😂" : (fr ? "Sobriété Naturelle : " : "Grounded Humility: ") + v + "%") + "</text></svg>"
                };
            },
            buttons: function (st, lang) {
                var fr = lang === "fr";
                return [
                    { act: "brag", label: fr ? "✨ Sortir l'Habit Neuf !" : "✨ Strut by the Gate!", cls: st.val >= 60 ? "is-active" : "" },
                    { act: "calm", label: fr ? "🙂 Réponse Sobre" : "🙂 Speak Modestly", cls: st.val < 60 ? "is-active" : "" }
                ];
            },
            onAction: function (act, st, render) { st.val = act === "brag" ? 90 : 20; render(); }
        },

        "vol1:30": {
            type: "tradeoff",
            defaultIdx: 4,
            meta: function (fr) {
                return {
                    kicker: fr ? "🪭 Atelier Sagesse 30 · Thằng Bờm Và Phú Ông" : "🪭 Folk Trade-Off Studio 30 · Bờm & The Rich Man's Offers",
                    title: fr ? "Négociation du Quạt Mo : Luxe Piégé vs Bonheur Simple (Nắm Xôi)" : "Negotiating the Palm-Leaf Fan: Flashy Promises vs. Practical Sticky Rice",
                    quiz: fr ? {
                        prompt: "Pourquoi le modeste Bờm refuse-t-il 3 buffles, des carpes rares et du bois précieux pour n'accepter qu'une poignée de riz gluant (« nắm xôi ») ?",
                        options: [
                            { tag: "Option A · Clarté d'esprit & Utilité réelle", text: "Il sait que les biens extravagants attirent impôts, entretien ou pièges du riche, alors que le riz chaud apaise sa faim tout de suite sans chaîne.", ok: true, feedback: "Philosophie du peuple : distinguer la valeur d'usage réelle (nắm xôi + quạt mo) du mirage des grandes promesses." },
                            { tag: "Option B · Ignorance des prix", text: "Il ne savait pas compter jusqu'à trois buffles.", ok: false, feedback: "Bờm rit avec finesse à chaque offre précisément parce qu'il perce à jour le marché de dupe !" },
                            { tag: "Option C · Peur de l'eau", text: "Il refusait le poisson uniquement par allergie.", ok: false, feedback: "Son refus du bois, de l'or/écaille et du bétail prouve une logique de liberté joyeuse et de mesure." }
                        ]
                    } : {
                        prompt: "Why does humble Bờm laugh off 3 water buffaloes, prized carp, and redwood timber—and gladly trade his palm-leaf fan for a warm handful of sticky rice (nắm xôi)?",
                        options: [
                            { tag: "Option A · Practical Joy & Zero Chains", text: "Bờm sees flashy offers carry hidden burdens or empty boasts, whereas warm sticky rice feeds him right away with no strings attached.", ok: true, feedback: "Timeless Vietnamese wit: knowing the difference between inflated status illusions and honest, immediate real value." },
                            { tag: "Option B · Couldn't Count", text: "He didn't realize nine cows were worth more money.", ok: false, feedback: "Notice how Bờm chuckled politely at every single luxury—clearly seeing through the rich man's bluff." },
                            { tag: "Option C · Allergies", text: "He merely disliked seafood and carpentry.", ok: false, feedback: "Each rejection targeted illusory wealth until something tangible and nourishing appeared!" }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr";
                var offers = fr ? [
                    { name: "3 Buffles & 9 Vaches", icon: "🐃", emoji: "Trois buffles lourds à nourrir", accept: false, note: "Le riche vante son troupeau — mais où Bờm logerait-il neuf bêtes sans perdre sa liberté ?", freedom: "30% (Entretien)", joy: "Bờm rit 😄" },
                    { name: "Carpe du Bassin Profond", icon: "🐟", emoji: "Un poisson encore au fond de l'étang", accept: false, note: "Promesse floue : le poisson nage encore sous l'eau trouble !", freedom: "45% (Incertain)", joy: "Bờm rit 😄" },
                    { name: "Radeau de Bois Lim", icon: "🪵", emoji: "Des troncs trop lourds à traîner", accept: false, note: "Riche en apparence, impossible à ramener seul au village.", freedom: "25% (Fardeau)", joy: "Bờm rit 😄" },
                    { name: "Peigne d'Écaille & Miroir", icon: "🪞", emoji: "Objet fragile inutile sous le soleil", accept: false, note: "Superflu devant la vraie chaleur d'été que l'éventail en gaine de palmier soulage.", freedom: "50% (Fragile)", joy: "Bờm rit 😄" },
                    { name: "Une Poignée de Xôi Chaud", icon: "🍙", emoji: "Riz gluant réel dans la main", accept: true, note: "Concret, savoureux, immédiat, zéro dette ni entretien : marché conclu avec le sourire !", freedom: "100% (Libre)", joy: "Accord ! 🤝" }
                ] : [
                    { name: "3 Buffaloes & 9 Cows", icon: "🐃", emoji: "Huge herd needing pastures", accept: false, note: "Flashing big numbers looks generous—yet where would carefree Bờm house twelve giant cattle?", freedom: "30% (Upkeep Burden)", joy: "Bờm Chuckles 😄" },
                    { name: "Deep-Pool Prized Carp", icon: "🐟", emoji: "Fish still swimming out of reach", accept: false, note: "Classic trap: praising something still uncaught at the bottom of a deep pond!", freedom: "45% (Uncaught Promise)", joy: "Bờm Chuckles 😄" },
                    { name: "Whole Raft of Timber", icon: "🪵", emoji: "Heavy logs stuck downriver", accept: false, note: "Zero immediate usefulness for a hungry villager walking barefoot in midday heat.", freedom: "25% (Heavy Deadweight)", joy: "Bờm Chuckles 😄" },
                    { name: "Tortoiseshell Comb", icon: "🪞", emoji: "Fragile luxury ornament", accept: false, note: "Pure vanity item that cannot cool the summer sun or fill an empty stomach.", freedom: "50% (Zero Utility)", joy: "Bờm Chuckles 😄" },
                    { name: "Handful of Sticky Rice", icon: "🍙", emoji: "Warm, real nắm xôi right now", accept: true, note: "Tangible, nourishing, debt-free, and honest: Bờm gladly swaps the palm fan with a bright smile!", freedom: "100% (Pure Freedom)", joy: "Deal Struck! 🤝" }
                ];
                var cur = offers[st.idx];
                return {
                    badge: cur.accept ? (fr ? "🍙 Offre #5 Acceptée : Bonheur Réel !" : "🍙 Offer #5 Accepted: Genuine Utility Wins!") : (fr ? "😄 Offre Rejetée par Sagesse : Quạt Mo Reste !" : "😄 Luxury Bluff Exposed: Keeps Palm Fan"),
                    controlTitle: fr ? "Les 5 Offres du Phú Ông" : "Cycle Through Phú Ông's 5 Offers",
                    pill: cur.name,
                    choices: offers.map(function (o, i) { return { label: o.icon + " #" + (i + 1), danger: false }; }),
                    m1: { label: fr ? "Autonomie & Réalité" : "Real Value & Liberty", value: cur.freedom, tone: cur.accept ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Verdict de Bờm" : "Bờm's Answer", value: cur.joy, tone: cur.accept ? "is-good" : "is-warn" },
                    brief: "<strong>" + esc(cur.name) + ":</strong> " + esc(cur.note),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Thằng Bờm negotiation scales diagram"><rect width="640" height="390" fill="#f7fcfb"/>' +
                        '<line x1="140" y1="' + (cur.accept ? 185 : 220) + '" x2="500" y2="' + (cur.accept ? 185 : 150) + '" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>' +
                        '<polygon points="320,185 292,275 348,275" fill="#0f766e" stroke="#115e59" stroke-width="2"/>' +
                        '<rect x="75" y="' + (cur.accept ? 115 : 145) + '" width="150" height="84" rx="12" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/><text x="150" y="' + (cur.accept ? 152 : 182) + '" text-anchor="middle" fill="#0f766e" font-size="22">🪭</text><text x="150" y="' + (cur.accept ? 180 : 210) + '" text-anchor="middle" fill="#132a27" font-size="11.5" font-weight="700">Quạt Mo (Bờm)</text>' +
                        '<rect x="415" y="' + (cur.accept ? 115 : 85) + '" width="165" height="92" rx="12" fill="' + (cur.accept ? "#dcfce7" : "#ffffff") + '" stroke="' + (cur.accept ? "#059669" : "#e11d48") + '" stroke-width="2.5"/><text x="497" y="' + (cur.accept ? 150 : 120) + '" text-anchor="middle" font-size="24">' + cur.icon + '</text><text x="497" y="' + (cur.accept ? 178 : 148) + '" text-anchor="middle" fill="#132a27" font-size="11" font-weight="700">' + esc(cur.name) + "</text>" +
                        '<text x="320" y="330" text-anchor="middle" fill="' + (cur.accept ? "#047857" : "#b45309") + '" font-size="12.5" font-weight="800">' + esc(cur.emoji) + "</text></svg>"
                };
            }
        },

        "vol1:39": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function (fr) {
                return {
                    kicker: fr ? "🪢 Atelier Logique 39 · Cầm Sợi Dây Thừng" : "🪢 Logic & Accountability Lab 39 · Just Holding the Rope",
                    title: fr ? "Sophisme vs Réalité : « Je ne tenais qu'un bout de ficelle ! »" : "Technical Wordplay vs. Real Accountability: What's at the Other End?",
                    quiz: fr ? {
                        prompt: "Quelle leçon universelle cache la réponse rusée du voleur devant le tribunal ?",
                        options: [
                            { tag: "Option A · Responsabilité des conséquences", text: "Couper une action de sa conséquence réelle (« je ne tenais qu'une corde » en oubliant le buffle attaché au bout) ne change pas la vérité des faits.", ok: true, feedback: "Exact ! La logique populaire démasque le jeu de mots : tenir la corde d'un buffle volé reste voler le buffle." },
                            { tag: "Option B · Bonne défense juridique", text: "Une corde seule coûte trop peu pour être jugée au tribunal.", ok: false, feedback: "Le juge rit ou voit clair immédiatement : la question porte sur ce qui était attaché au bout de la corde." },
                            { tag: "Option C · Erreur de corde", text: "Il avait confondu le buffle avec une chèvre.", ok: false, feedback: "C'était un alibi rhétorique calculé pour minimiser la faute." }
                        ]
                    } : {
                        prompt: "What universal life lesson sits underneath the sly defendant's courtroom excuse?",
                        options: [
                            { tag: "Option A · Trace Consequences Whole", text: "Framing an action technically while cropping out what is tied to the other end does not erase real responsibility.", ok: true, feedback: "Sharp critical thinking: Vietnamese humor shows how selective framing falls apart the second we trace the full chain." },
                            { tag: "Option B · Clever Loophole Works", text: "If someone only touches the lead rope, no theft occurred.", ok: false, feedback: "The magistrate saw straight past the cropped excuse to the missing buffalo at the other end!" },
                            { tag: "Option C · Pure Accident", text: "He stumbled onto a loose stray cord in darkness.", ok: false, feedback: "His cheeky courtroom defense deliberately cropped out the cow tied to the rope." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", showEnd = st.idx === 1;
                return {
                    badge: showEnd ? (fr ? "🐃 Vérité Complète : Le Buffle est au Bout !" : "🐃 Full Context: Buffalo Tied at the Other End!") : (fr ? "🪢 Cadrage Sélectif : « Juste une corde… »" : "🪢 Cropped Excuse: 'Merely Holding a Piece of Rope!'"),
                    controlTitle: fr ? "Tester le Cadrage du Récit" : "Inspect the Courtroom Framing",
                    pill: showEnd ? (fr ? "Chaîne Complète" : "Full Chain") : (fr ? "Moitié Coupée" : "Cropped Frame"),
                    choices: [
                        { label: fr ? "🪢 Voir Seulement la Corde" : "🪢 Show Cropped Excuse", danger: true },
                        { label: fr ? "🐃 Révéler Toute la Corde" : "🐃 Trace Full Chain" }
                    ],
                    m1: { label: fr ? "Ruse Rhétorique" : "Wordplay Trick", value: showEnd ? (fr ? "Démasquée" : "Exposed") : (fr ? "Active" : "Framing Active"), tone: showEnd ? "is-good" : "is-warn" },
                    m2: { label: fr ? "Verdict du Juge" : "Reality Verdict", value: showEnd ? (fr ? "Coupable (100%)" : "Accountable") : (fr ? "Doute Apparent" : "False Innocence"), tone: showEnd ? "is-good" : "is-danger" },
                    brief: showEnd
                        ? (fr ? "<strong>Chaîne complète :</strong> Oui, tu ne tenais qu'un mètre de chanvre… mais à l'autre bout tirait bel et bien le buffle du voisin !" : "<strong>Full Picture Revealed:</strong> True, his hand touched only hemp fiber—except the neighbor's stolen buffalo walked firmly on the far end!")
                        : (fr ? "<strong>Demi-vérité comique :</strong> Couper l'image à 50% fait presque passer le voleur pour victime d'une ficelle innocente." : "<strong>Cropped Framing:</strong> Cutting the scene in half makes holding an old scrap of rope look harmless—until you scroll your eyes right."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Just holding the rope cropped truth vs full chain"><rect width="640" height="390" fill="#f7fcfb"/>' +
                        '<circle cx="135" cy="185" r="32" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/><text x="135" y="192" text-anchor="middle" font-size="24">🙋</text><text x="135" y="242" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="800">' + (fr ? "L'Accusé" : "Defendant") + "</text>" +
                        '<path d="M 168 185 Q 290 218 465 185" fill="none" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>' +
                        (showEnd
                            ? '<circle cx="500" cy="185" r="46" fill="#dcfce7" stroke="#059669" stroke-width="3"/><text x="500" y="196" text-anchor="middle" font-size="34">🐃</text><text x="500" y="255" text-anchor="middle" fill="#047857" font-size="12" font-weight="800">' + (fr ? "Buffle du Voisin !" : "Neighbor's Buffalo!") + "</text>"
                            : '<rect x="340" y="70" width="245" height="225" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/><text x="462" y="180" text-anchor="middle" fill="#be123c" font-size="13" font-weight="800">❓ ' + (fr ? "CENSURÉ PAR L'EXCUSE" : "HIDDEN OUT OF FRAME") + "</text>") +
                        "</svg>"
                };
            }
        },

        "vol1:41": {
            type: "tradeoff",
            defaultIdx: 0,
            meta: function (fr) {
                return {
                    kicker: fr ? "🦆 Atelier Logique 41 · Buôn Vịt Trời" : "🦆 Folk Satire Lab 41 · Selling the Impossible (Buôn Vịt Trời)",
                    title: fr ? "Vendre des Canards Sauvages en Vol : Bulle Spéculative vs Réalité" : "Selling Wild Ducks in Mid-Air: Pre-Selling What You Never Caught",
                    quiz: fr ? {
                        prompt: "Que désigne encore aujourd'hui l'expression vietnamienne « buôn vịt trời » née de ce conte ?",
                        options: [
                            { tag: "Option A · Promettre sans posséder", text: "Spéculer et encaisser de l'argent sur des biens ou projets qui ne sont pas encore réellement saisis en main.", ok: true, feedback: "Exact ! L'humour populaire enseigne la prudence : compter et vendre ce qui vole encore dans les nuages se termine toujours en déroute." },
                            { tag: "Option B · Élevage rapide", text: "Une technique agricole pour élever des canards en montagne.", ok: false, feedback: "Rien d'agricole : le vendeur montra simplement un vol sauvage dans le ciel pour encaisser une avance !" },
                            { tag: "Option C · Export maritime", text: "Le commerce des plumes vers le Sud.", ok: false, feedback: "C'est une métaphore classique sur les ventes fictives." }
                        ]
                    } : {
                        prompt: "In modern Vietnamese speech, what timeless warning does the idiom 'buôn vịt trời' (trading wild sky-ducks) carry from this story?",
                        options: [
                            { tag: "Option A · Don't Sell Uncaught Air", text: "Never pre-sell or gamble family money on hyped assets you do not actually hold in hand.", ok: true, feedback: "Enduring financial wisdom: promising goods flying free across the clouds collapses the instant buyers ask to collect." },
                            { tag: "Option B · Sky Navigation", text: "An ancient calendar method tracking migrating birds.", ok: false, feedback: "The clever rogue pointed up at wild ducks to trick a couple into paying upfront cash." },
                            { tag: "Option C · Fair Barter", text: "Paying wholesale prices at dawn markets.", ok: false, feedback: "It warns directly against speculative hype and empty paper promises." }
                        ]
                    }
                };
            },
            compute: function (st, lang) {
                var fr = lang === "fr", reality = st.idx === 1;
                return {
                    badge: reality ? (fr ? "⚠️ Bulle Éclatée : Zéro Canard en Main !" : "⚠️ Speculation Bubble Pops: Zero Ducks Caught!") : (fr ? "☁️ Dans les Nuages : 100 Canards Imaginaires Vendus" : "☁️ Hyped Sale: 100 Sky-Ducks Promised!"),
                    controlTitle: fr ? "Comparer la Promesse et la Réalité" : "Compare Sky Hype vs. Ground Reality",
                    pill: reality ? (fr ? "Livraison Réelle" : "Delivery Time") : (fr ? "Vente en Ligne du Ciel" : "Upfront Sale"),
                    choices: [
                        { label: fr ? "☁️ Montrer les Nuages & Encaisser" : "☁️ Point at Clouds & Take Cash", danger: true },
                        { label: fr ? "🪵 Jour de Livraison au Champ" : "🪵 Delivery Morning" }
                    ],
                    m1: { label: fr ? "Biens en Main" : "Real Assets Held", value: "0", tone: "is-danger" },
                    m2: { label: fr ? "Risque d'Écroulement" : "Bubble Collapse Risk", value: reality ? "100% 💥" : "95% (Masked)", tone: reality ? "is-danger" : "is-warn" },
                    brief: reality
                        ? (fr ? "<strong>Réveil brutal :</strong> Quand les acheteurs demandent leurs canards, la volée s'est envolée depuis longtemps — laissant bâtons et ridicule." : "<strong>Delivery Morning:</strong> When trusting buyers ask for their flock, wild ducks are miles over the horizon—only empty sky remains.")
                        : (fr ? "<strong>Mirage spéculatif :</strong> « Regardez ce gros vol au-dessus de l'étang, achetez-le à crédit tout de suite ! »" : "<strong>Paper Promise:</strong> Pointing confidently at wild birds gliding past clouds convinces greedy listeners to pay real silver for thin air."),
                    svg: '<svg class="wia-svg" viewBox="0 0 640 390" role="img" aria-label="Selling wild sky ducks bubble risk diagram"><rect width="640" height="390" fill="#effcfc"/>' +
                        '<path d="M 0 290 L 640 290 L 640 390 L 0 390 Z" fill="#ecfdf5"/>' +
                        '<ellipse cx="220" cy="105" rx="90" ry="34" fill="#ffffff" stroke="#99f6e4" stroke-width="2"/><ellipse cx="440" cy="95" rx="100" ry="36" fill="#ffffff" stroke="#99f6e4" stroke-width="2"/>' +
                        (reality
                            ? '<text x="320" y="128" text-anchor="middle" fill="#be123c" font-size="16" font-weight="800">' + (fr ? "💨 ENVOLÉS ! CIEL VIDE !" : "💨 FLOCK GONE! EMPTY CLOUDS!") + "</text>"
                            : '<text x="230" y="108" text-anchor="middle" font-size="24">🦆 🦆 🦆</text><text x="440" y="98" text-anchor="middle" font-size="24">🦆 🦆</text>') +
                        '<line x1="60" y1="290" x2="580" y2="290" stroke="#0d9488" stroke-width="4"/><text x="320" y="335" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">' + (reality ? (fr ? "Panier au sol : 0 canard, 100 regrets" : "Basket on Ground: 0 Ducks, Pure Embarrassment") : (fr ? "💰 Argent encaissé pendant que le bien vole encore !" : "💰 Cash Collected While 'Inventory' Flies Away!")) + "</text></svg>"
                };
            }
        }
    };

    // ------------------------------------------------------------------
    // BOOTSTRAPPER & ZERO-CLS TAB MOUNT (BELOW TITLE, ABOVE STICKY .va-dock)
    // ------------------------------------------------------------------
    function atlasName(lang) {
        return lang === "fr" ? "Atlas des récits" : "Story Atlas";
    }

    function mountAtlasDirectory() {
        if (!/^\/lib\//.test(window.location.pathname)) return;
        var grid = document.querySelector(".va-hub-grid");
        if (!grid) return;

        var sections = { vt: "vol1", vm: "vol2", vh: "vol3" };
        var entries = [];
        grid.querySelectorAll(".va-hub-card[href]").forEach(function (link) {
            var match = link.getAttribute("href").match(/^\/(vt|vm|vh)(f?)\//);
            var number = link.querySelector(".va-hub-num");
            var titles = link.querySelector(".va-hub-titles");
            var title = link.querySelector(".va-hub-en");
            if (!match || !number || !titles || !title) return;
            var key = sections[match[1]] + ":" + number.textContent.trim().padStart(2, "0");
            if (!STORY_REGISTRY[key]) return;

            var lang = match[2] ? "fr" : "en";
            var badge = document.createElement("span");
            badge.className = "wia-library-badge";
            badge.textContent = "🗺️ " + atlasName(lang);
            titles.append(badge);
            entries.push({ href: link.getAttribute("href"), title: title.textContent.trim(), lang: lang });
        });
        if (!entries.length) return;

        var directory = document.createElement("section");
        directory.className = "wia-library";
        directory.setAttribute("aria-labelledby", "wia-library-title");
        var heading = document.createElement("h2");
        heading.id = "wia-library-title";
        heading.textContent = "🗺️ " + atlasName(entries[0].lang);
        var list = document.createElement("ul");
        entries.forEach(function (entry) {
            var item = document.createElement("li");
            var link = document.createElement("a");
            link.href = entry.href + "#wia-war-room";
            link.textContent = entry.title;
            item.append(link);
            list.append(item);
        });
        directory.append(heading, list);
        grid.before(directory);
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
        toggle.addEventListener("click", function () {
            card.hidden = !card.hidden;
            toggle.classList.toggle("is-active", !card.hidden);
            toggle.setAttribute("aria-expanded", String(!card.hidden));
            if (!card.hidden) card.scrollIntoView({ block: "start" });
            else ctx.shell.dispatchEvent(new Event("va:atlas-stop"));
        });
        controls.append(toggle);
        var caption = ctx.shell.querySelector(".va-lac-caption");
        if (caption) {
            var hint = document.createElement("p");
            hint.className = "va-lac-caption va-lac-atlas-hint";
            hint.lang = ctx.lang || "en";
            hint.textContent = {
                en: "Tap 🗺️ Atlas to explore. Tap again to tuck it away.",
                fr: "Touchez 🗺️ Atlas pour l’explorer, puis touchez de nouveau pour le replier.",
                vi: "Chạm 🗺️ Atlas để khám phá. Chạm lần nữa để thu gọn."
            }[hint.lang];
            caption.after(hint);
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

    function initAtlasStudio() {
        mountAtlasDirectory();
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

        var spec = ctx.lang === "vi" && window.WavesDemoAtlasVi(ctx.key) || STORY_REGISTRY[ctx.key];
        var meta = spec.meta(ctx.lang === "fr");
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
            '<div class="wia-tabs" role="tablist" aria-label="' + (ctx.lang === "vi" ? "Chế độ Atlas" : ctx.lang === "fr" ? "Modes de l’atlas" : "Interactive modes") + '">' +
            '<button type="button" class="wia-tab is-active" role="tab" aria-selected="true" data-wia-tab="sim">' + esc(meta.simLabel || labels.tabSim) + "</button>" +
            '<button type="button" class="wia-tab" role="tab" aria-selected="false" data-wia-tab="quiz">' + esc(meta.quizLabel || labels.tabQuiz) + "</button>" +
            "</div>" +
            "</div>" +
            '<div class="wia-body">' +
            '<div class="wia-panel" data-wia-panel="sim"><div class="wia-sim-grid"><div class="wia-stage"><span class="wia-stage-badge"></span><div class="wia-svg-host"></div></div><div class="wia-hud"></div></div></div>' +
            '<div class="wia-panel" data-wia-panel="quiz" hidden><div class="wia-quiz-box"><p class="wia-quiz-prompt"></p><div class="wia-quiz-opts"></div><p class="wia-quiz-feedback" role="status" hidden></p></div></div>' +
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

        // Dispatch reusable primitive engine
        var stageHost = card.querySelector(".wia-svg-host");
        var badgeEl = card.querySelector(".wia-stage-badge");
        var hudEl = card.querySelector(".wia-hud");

        if (spec.type === "threshold") mountThresholdEngine(stageHost, hudEl, badgeEl, ctx.lang, spec);
        else if (spec.type === "stage_map") mountStageMapEngine(stageHost, hudEl, badgeEl, ctx.lang, spec);
        else if (spec.type === "tradeoff") mountTradeoffEngine(stageHost, hudEl, badgeEl, ctx.lang, spec);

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
