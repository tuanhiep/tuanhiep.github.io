(function () {
    "use strict";

    function syncRangeCSS(input) {
        if (!input) return;
        input.style.setProperty("--attr-min", input.min || "0");
        input.style.setProperty("--attr-max", input.max || "100");
        input.style.setProperty("--control-value", input.value);
    }

    function detectContext() {
        var shell = document.querySelector(".va-shell");
        if (!shell) return null;
        var path = (window.location.pathname || "").toLowerCase();
        var kickerEl = shell.querySelector(".va-kicker");
        var kickerTxt = kickerEl ? kickerEl.textContent : "";

        // Strict guard: only activate on Volume III (Heroes / Heros / vh / vhf)
        var isVol3Path =
            /^\/(?:fr\/)?demo\/hero/.test(path) ||
            /^\/vhf?\//.test(path);
        var isVol3Kicker = /vol\.\s*iii|volume\s*3|heroes|épopées historiques/i.test(kickerTxt);
        if (!isVol3Path && !isVol3Kicker) return null;

        var rawLesson = shell.getAttribute("data-va-lesson") || "";
        var lesson = rawLesson.padStart(2, "0");
        if (lesson !== "01" && lesson !== "07" && lesson !== "14" && lesson !== "26") {
            return null;
        }

        var isFr =
            /^\/fr\//.test(path) ||
            /^\/demo\/heros-vietnamiens/.test(path) ||
            /^\/vhf\//.test(path) ||
            document.documentElement.lang === "fr";

        return {
            shell: shell,
            lesson: lesson,
            lang: isFr ? "fr" : "en"
        };
    }

    function getUiLabels(lang) {
        if (lang === "fr") {
            return {
                tabSim: "🗺️ Atlas Tactique & Simulateur",
                tabQuiz: "⚖️ Dilemme du Stratège",
                footPrefix: "Atelier Stratégique · Volume 3",
                footNote: "Manipulez les paramètres ci-dessus pour observer pourquoi l'ingénierie et la discipline humaine l'emportent sur le nombre.",
                correctPrefix: "✅ Exact — Loi Stratégique Confirmée : ",
                wrongPrefix: "🔍 Nuance Historique : "
            };
        }
        return {
            tabSim: "🗺️ Battle Atlas & Simulator",
            tabQuiz: "⚖️ Commander's Dilemma",
            footPrefix: "Interactive War-Room · Vol. III",
            footNote: "Adjust terrain, tempo, and discipline controls to test how terrain engineering beats numerical size.",
            correctPrefix: "✅ Confirmed — Strategic Principle: ",
            wrongPrefix: "🔍 Chronicle Reality Check: "
        };
    }

    function getSpec(lesson, lang) {
        var isFr = lang === "fr";

        if (lesson === "01") {
            return {
                kicker: isFr
                    ? "🧭 Atlas Tactique 01 · Cổ Loa (~257–179 av. J.-C.)"
                    : "🧭 Interactive Battle Atlas 01 · Cổ Loa (~257–179 BCE)",
                title: isFr
                    ? "Citadelle en spirale, arbalète de bronze & paradoxe de la vigilance"
                    : "Spiral Earthworks, Repeating Crossbow & The Vigilance Paradox",
                badge: isFr ? "Cổ Loa · Génie Hydraulique & Bronze" : "Cổ Loa · Hydraulics & Bronze Locks",
                quiz: isFr ? {
                    prompt: "Triệu Đà propose une trêve et un mariage princier tandis que des courtisans jugent Cao Lỗ trop sévère en temps de paix. Quelle décision protège Âu Lạc ?",
                    options: [
                        {
                            tag: "Option A · Délégation passive",
                            text: "Congédier Cao Lỗ pour apaiser la cour : les triples douves et les murs d'argile suffisent déjà à dissuader toute attaque.",
                            ok: false,
                            feedback: "Erreur fatale de l'histoire : sans Cao Lỗ ni inspections nocturnes des gâchettes, les sentinelles s'assoupissent et Triệu Đà prend les portes avant même que les arcs ne soient tendus."
                        },
                        {
                            tag: "Option B · Alliance armée vigilante",
                            text: "Maintenir l'architecte Cao Lỗ au contrôle des arsenaux, vérifier chaque détente en bronze et conserver l'exercice des garnisons durant la trêve.",
                            ok: true,
                            feedback: "Loi d'or de Cổ Loa : la technologie (nỏ liên châu) et les remparts ne défendent rien d'eux-mêmes si l'orgueil fait taire l'ingénieur lucide et relâche la garde humaine."
                        },
                        {
                            tag: "Option C · Sortie en rase campagne",
                            text: "Abandonner les remparts circulaires pour charger la cavalerie lourde de Triệu Đà en plaine ouverte.",
                            ok: false,
                            feedback: "Perte d'avantage asymétrique : les douves reliées au Hoàng Giang et les parapets en terre multipliaient la puissance de feu de paysans face aux cavaliers cuirassés."
                        }
                    ]
                } : {
                    prompt: "Triệu Đà offers a silk truce and marriage pact while jealous nobles complain Cao Lỗ drills troops too hard in peacetime. What secures Âu Lạc?",
                    options: [
                        {
                            tag: "Option A · Rely on Past Walls",
                            text: "Dismiss Cao Lỗ to soothe court nobles—three rings of rammed clay and royal crossbows already make Cổ Loa invincible.",
                            ok: false,
                            feedback: "History's warning: without Cao Lỗ checking bronze triggers and night watches, sentries grew drowsy and Triệu Đà breached the outer gates unopposed."
                        },
                        {
                            tag: "Option B · Keep Audit & Vigilance",
                            text: "Retain Cao Lỗ over armory audits, inspect every standardized bronze trigger lock, and hold constant readiness even under truce.",
                            ok: true,
                            feedback: "Core Systems Law: fortifications and superior bronze triggers fail the moment pride silences blunt engineering counsel and relaxes human discipline."
                        },
                        {
                            tag: "Option C · Abandon the Rings",
                            text: "Leave the river moats behind to fight Triệu Đà's heavy cavalry in an open-field duel.",
                            ok: false,
                            feedback: "Surrenders terrain advantage: Cổ Loa's flooded spiral moats and earthworks multiplied modest village levies firing repeating bolts against armored horsemen."
                        }
                    ]
                }
            };
        }

        if (lesson === "07") {
            return {
                kicker: isFr
                    ? "🌊 Atlas Tactique 07 · Estuaire de Bạch Đằng (938)"
                    : "🌊 Interactive Battle Atlas 07 · Bạch Đằng Estuary (938 CE)",
                title: isFr
                    ? "Simulateur de marée lunaire & piège de pieux ferrés de Ngô Quyền"
                    : "Ngô Quyền's Lunar Tide Depth & Iron-Tipped Stakes Simulator",
                badge: isFr ? "Coupe Estuaire · Tirant d'eau vs Marée" : "Estuary Cross-Section · Draft vs. Tide",
                quiz: isFr ? {
                    prompt: "Au printemps 938, le traître Kiều Công Tiễn appelle l'armada des Han du Sud pendant qu'elle s'approche de l'estuaire. Quel est le premier coup stratégique de Ngô Quyền ?",
                    options: [
                        {
                            tag: "Option A · Purger l'arrière d'abord",
                            text: "Marcher d'abord sur Đại La pour éliminer le traître Kiều Công Tiễn et empêcher toute coordination interne, puis fortifier l'estuaire de Bạch Đằng.",
                            ok: true,
                            feedback: "Maîtrise absolue du timing : en supprimant l'espion intérieur avant l'arrivée de Liu Hongcao, Ngô Quyền verrouille ses arrières et impose son champ de bataille marin."
                        },
                        {
                            tag: "Option B · Affronter en haute mer",
                            text: "Lancer les jonques légères viêt en pleine mer ouverte avant que les navires Han ne pénètrent le delta.",
                            ok: false,
                            feedback: "Piège fatal : en eau profonde, les lourds navires de guerre des Han gardent l'avantage du tonnage et ne touchent jamais les pieux cachés de la passe fluviale."
                        },
                        {
                            tag: "Option C · Barrage visible de surface",
                            text: "Construire une digue de bois dépassant de l'eau à marée haute pour bloquer l'entrée de la flotte ennemie.",
                            ok: false,
                            feedback: "Un obstacle visible avertirait l'amiral ennemi dès l'embouchure. Toute la puissance de Bạch Đằng vient de l'invisibilité à marée haute combinée au reflux rapide."
                        }
                    ]
                } : {
                    prompt: "In 938 CE, traitor Kiều Công Tiễn begs Southern Han warships to invade while Liu Hongcao's fleet sails toward Vietnam. What is Ngô Quyền's essential opening move?",
                    options: [
                        {
                            tag: "Option A · Secure Inside First",
                            text: "Strike north immediately to purge traitor Kiều Công Tiễn and eliminate internal betrayal before organizing the Bạch Đằng river trap.",
                            ok: true,
                            feedback: "Zero internal flank exposure: removing the traitor prevented pincer coordination and gave Ngô Quyền undivided control over the estuary clock."
                        },
                        {
                            tag: "Option B · Deep-Sea Duel",
                            text: "Sail Vietnam's shallow river skiffs out into open ocean to meet the giant Han war junks head-on.",
                            ok: false,
                            feedback: "Concedes every asymmetric edge: deep ocean favored tall Han hulls and nullified fixed tidal iron-tipped stakes."
                        },
                        {
                            tag: "Option C · Visible Surface Boom",
                            text: "Erect tall stakes rising permanently above high-tide water so enemy ships halt at the river mouth.",
                            ok: false,
                            feedback: "Visibility destroys deception: Liu Hongcao had to believe the channel was clear at flood tide so the afternoon ebb would impale his deep-keeled hulls."
                        }
                    ]
                }
            };
        }

        if (lesson === "14") {
            return {
                kicker: isFr
                    ? "⚔️ Atlas Tactique 14 · Đại Việt face aux Mongols (1285–1288)"
                    : "⚔️ Interactive Battle Atlas 14 · Đại Việt Asymmetric Defense (1285–1288)",
                title: isFr
                    ? "Consensus de Diên Hồng, terres brûlées logistiques & Bạch Đằng 1288"
                    : "Diên Hồng Consensus, Logistics Attrition & Taking Down Empires Short",
                badge: isFr ? "Théâtre du Fleuve Rouge · Asymétrie" : "Red River Theater · Asymmetric Warfare",
                quiz: isFr ? {
                    prompt: "Toghan avance avec 500 000 soldats et la cavalerie mongole victorieuse d'Eurasie. Pourquoi Trần Hưng Đạo évacue-t-il Thăng Long sans bataille frontale ?",
                    options: [
                        {
                            tag: "Option A · Vider le ravitaillement",
                            text: "Évacuer la cour et vider greniers et villages (« vườn không nhà trống ») pour étirer les lignes d'approvisionnement ennemies sous la chaleur tropicale avant la contre-attaque.",
                            ok: true,
                            feedback: "« Lấy đoản chế trường » (le court discipliné brise le long sur-étiré) : affamée et épuisée, l'armée mongole s'effondre ensuite à Hàm Tử, Chương Dương et Bạch Đằng."
                        },
                        {
                            tag: "Option B · Rempart frontal à Thăng Long",
                            text: "Massifier toute l'armée du Đại Việt devant la capitale dès le premier jour pour un choc chevaleresque décisif.",
                            ok: false,
                            feedback: "Suicide tactique : affronter une armée de siège de 500 000 hommes en terrain fixe aurait broyé la réserve avant que l'usure climatique n'agisse."
                        },
                        {
                            tag: "Option C · Trêve par tribut d'or",
                            text: "Livrer le trésor royal contre une promesse écrite de retrait des forces de Kubilai Khan.",
                            ok: false,
                            feedback: "Comme Hưng Đạo Vương le rappela dans le Hịch Tướng Sĩ, les envahisseurs prenaient l'or et asservissaient le pays ensuite. Seul l'élan uni de Diên Hồng brisait l'invasion."
                        }
                    ]
                } : {
                    prompt: "Prince Toghan advances with 500,000 veteran soldiers from conquered China. Why does Trần Hưng Đạo evacuate the capital Thăng Long instead of holding a siege wall?",
                    options: [
                        {
                            tag: "Option A · Starve Overstretched Lines",
                            text: "Execute an orderly river evacuation and empty village granaries ('vườn không nhà trống') so heat and supply starvation hollow out the Mongol host before counter-strikes.",
                            ok: true,
                            feedback: "Exact asymmetric doctrine ('lấy đoản chế trường'): depriving a vast army of local grain turns size from strength into crippling liability before Hàm Tử and Bạch Đằng."
                        },
                        {
                            tag: "Option B · Last Stand at the Gate",
                            text: "Throw Đại Việt's entire army into one open battle outside Thăng Long before enemy morale fades.",
                            ok: false,
                            feedback: "Plays directly to Mongol steppe strengths—concentrated field shock would spend Đại Việt's agile divisions on day one."
                        },
                        {
                            tag: "Option C · Gold Ransom Appeasement",
                            text: "Open royal treasuries and bribe Toghan's captains to march northward peacefully.",
                            ok: false,
                            feedback: "In Hịch Tướng Sĩ, Quốc Tuấn proved Mongol commanders seized both gold and estates—so the Diên Hồng elders roared 'Đánh!' instead."
                        }
                    ]
                }
            };
        }

        // Chronicle 26
        return {
            kicker: isFr
                ? "⚡ Atlas Tactique 26 · Campagne éclair Têt Kỷ Dậu (1789)"
                : "⚡ Interactive Battle Atlas 26 · Tết Kỷ Dậu Lightning Campaign (1789)",
            title: isFr
                ? "Marche en hamacs à 3 hommes, boucliers de paille mouillée & reconstruction"
                : "3-Man Hammock Blitz, Wet-Straw Shields & Dawn Over Thăng Long",
            badge: isFr ? "Axe Phú Xuân → Thăng Long · 5 Colonnes" : "Phú Xuân → Thăng Long · 5-Prong Blitz",
            quiz: isFr ? {
                prompt: "Le matin même qui suit la libération de Thăng Long, l'armée Qing est en déroute. Quelle priorité révèle l'envergure d'homme d'État de l'Empereur Quang Trung ?",
                options: [
                    {
                        tag: "Option A · Ouvrir les écoles & appeler les lettrés",
                        text: "Émettre le Chiếu Cầu Hiền pour réconcilier tous les lettrés anciens et confier à Nguyễn Thiếp l'institut Sùng Chính afin d'enseigner sciences et civisme en chữ Nôm.",
                        ok: true,
                        feedback: "Grandeur d'État : vaincre par la vitesse militaire sans instruire ni réconcilier la nation laisserait un vide fragile ; le chữ Nôm ouvrit la science à chaque village."
                    },
                    {
                        tag: "Option B · Poursuivre au-delà des frontières",
                        text: "Envahir le territoire Qing profond avec ses colonnes victorieuses pendant des années de guerre continue.",
                        ok: false,
                        feedback: "Quang Trung comprit la limite d'extension et négocia avec finesse une paix honorable tout en reconstruisant fermes, canaux et universités."
                    },
                    {
                        tag: "Option C · Exclure les anciens lettrés",
                        text: "Bannir tous les mandarins érudits ayant servi les anciennes dynasties afin d'imposer le silence.",
                        ok: false,
                        feedback: "L'exact opposé du Chiếu Cầu Hiền : il tendit la main par des lettres manuscrites sincères aux meilleurs esprits comme Ngô Thì Nhậm et La Sơn Phu Tử."
                    }
                ]
            } : {
                prompt: "On the fifth morning of Tết 1789, Sun Shiyi's fleet retreats across broken bridges. What move the very next morning proves Quang Trung was a visionary statesman as well as commander?",
                options: [
                    {
                        tag: "Option A · Education & Talent Edict",
                        text: "Issue Chiếu Cầu Hiền welcoming scholars across former factions and fund Nguyễn Thiếp's Sùng Chính Institute to write science & ethics textbooks in native chữ Nôm.",
                        ok: true,
                        feedback: "Peak statecraft: lightning military victory is only the shield—rebuilding national capacity required open classrooms in everyday Vietnamese speech."
                    },
                    {
                        tag: "Option B · Endless Cross-Border War",
                        text: "March Tây Sơn regiments deep northward across winter mountain passes in perpetual imperial conquest.",
                        ok: false,
                        feedback: "Quang Trung balanced fierce deterrence with pragmatic diplomacy, sparing farmer-soldiers from futile foreign quagmires."
                    },
                    {
                        tag: "Option C · Purge Classical Scholars",
                        text: "Silence all former northern literati to rule purely through military garrison decrees.",
                        ok: false,
                        feedback: "He wrote humble, handwritten letters inviting former rivals and reclusive sages like La Sơn Phu Tử to rebuild governance together."
                    }
                ]
            }
        };
    }

    function buildChronicle01Sim(stageEl, hudEl, badgeEl, lang) {
        var isFr = lang === "fr";
        var state = { vigilance: 88, showCanals: true, volley: false };

        function render() {
            var v = state.vigilance;
            var weak = v < 38;
            var multiplier = (0.4 + (v / 100) * 5.4).toFixed(1) + "×";
            var coverage = Math.round(18 + (v / 100) * 76) + "%";
            var breachRisk = v >= 70 ? (isFr ? "Faible (Bouclier Verrouillé)" : "Low (Locked Shield)") : v >= 38 ? (isFr ? "Élevé (Brèches)" : "Elevated (Gaps)") : (isFr ? "CRITIQUE (Chute Imminente)" : "CRITICAL (Gate Breach)");

            badgeEl.textContent = weak
                ? (isFr ? "⚠️ Alerte : Garnison relâchée !" : "⚠️ Warning: Vigilance Collapsed!")
                : (isFr ? "Cổ Loa · Défense en spirale active" : "Cổ Loa · Spiral Moat Defense Active");

            var canalOpacity = state.showCanals ? "0.9" : "0.14";
            var fireOpacity = v >= 40 ? ((v - 20) / 100).toFixed(2) : "0.08";
            var arrowColor = state.volley ? "#ffe066" : "#d9b05b";
            var intruderStroke = weak ? "#ff5c5c" : "#f59e0b";

            stageEl.innerHTML =
                '<svg class="hba-svg" viewBox="0 0 640 390" role="img" aria-label="Cổ Loa concentric spiral ramparts tactical atlas">' +
                '<defs>' +
                '<radialGradient id="hbaCoLoaBg" cx="50%" cy="50%" r="70%"><stop offset="0%" stop-color="#0f294a"/><stop offset="100%" stop-color="#061121"/></radialGradient>' +
                '</defs>' +
                '<rect width="640" height="390" fill="url(#hbaCoLoaBg)"/>' +
                // Hoàng Giang winding river along bottom
                '<path d="M 0 335 Q 150 305 310 338 T 640 322 L 640 390 L 0 390 Z" fill="#124e66" opacity="0.72"/>' +
                '<text x="48" y="366" fill="#9bd7ec" font-size="12" font-weight="700">Hoàng Giang River</text>' +
                // Concentric moat channels connected to river
                '<g opacity="' + canalOpacity + '">' +
                '<path d="M 320 185 L 320 338 M 205 258 L 160 325 M 435 258 L 480 325" stroke="#38bdf8" stroke-width="5" fill="none" stroke-dasharray="6 4"/>' +
                '<ellipse cx="320" cy="185" rx="228" ry="132" fill="none" stroke="#1e7599" stroke-width="14" opacity="0.65"/>' +
                '<ellipse cx="320" cy="185" rx="154" ry="88" fill="none" stroke="#1e7599" stroke-width="11" opacity="0.72"/>' +
                '<rect x="262" y="148" width="116" height="74" rx="8" fill="none" stroke="#1e7599" stroke-width="9" opacity="0.78"/>' +
                '</g>' +
                // Three Earthwork Rings
                '<ellipse cx="320" cy="185" rx="220" ry="125" fill="none" stroke="#d9b05b" stroke-width="4"/>' +
                '<ellipse cx="320" cy="185" rx="146" ry="82" fill="none" stroke="#e6c373" stroke-width="3.5"/>' +
                '<rect x="268" y="154" width="104" height="62" rx="6" fill="#173257" stroke="#f7de96" stroke-width="3"/>' +
                // Crossbow firing arcs from Outer/Mid Watchtowers
                '<g opacity="' + fireOpacity + '">' +
                '<polygon points="104,170 42,138 42,202" fill="' + arrowColor + '" opacity="0.28"/>' +
                '<polygon points="536,170 598,138 598,202" fill="' + arrowColor + '" opacity="0.28"/>' +
                '<polygon points="320,60 282,12 358,12" fill="' + arrowColor + '" opacity="0.32"/>' +
                '<polygon points="320,308 282,354 358,354" fill="' + arrowColor + '" opacity="0.3"/>' +
                '</g>' +
                // Watchtower markers
                '<circle cx="104" cy="170" r="6" fill="#f7d774"/>' +
                '<circle cx="536" cy="170" r="6" fill="#f7d774"/>' +
                '<circle cx="320" cy="60" r="6" fill="#f7d774"/>' +
                '<circle cx="320" cy="308" r="6" fill="#f7d774"/>' +
                // Volley animation trails
                (state.volley && !weak
                    ? '<g stroke="#fff1a8" stroke-width="2" class="hba-animated-dash"><line x1="320" y1="60" x2="320" y2="14"/><line x1="104" y1="170" x2="45" y2="170"/><line x1="536" y1="170" x2="596" y2="170"/><line x1="320" y1="308" x2="320" y2="352"/></g>'
                    : '') +
                // Intrusion vector when weak vs repelled when vigilant
                '<path d="M 38 118 L 118 158" stroke="' + intruderStroke + '" stroke-width="3" stroke-linecap="round" class="hba-animated-dash"/>' +
                (weak ? '<path d="M 118 158 L 266 184" stroke="#ff5c5c" stroke-width="3.2" stroke-dasharray="5 4"/>' : '') +
                // Clean labels positioned off collision paths
                '<text x="320" y="183" text-anchor="middle" fill="#fff7dd" font-size="12" font-weight="700">' + (isFr ? "DONJON INTÉRIEUR" : "INNER CITADEL") + '</text>' +
                '<text x="320" y="198" text-anchor="middle" fill="#d9b05b" font-size="10.5">Thành Nội · Armurerie</text>' +
                '<text x="320" y="116" text-anchor="middle" fill="#e5d5ad" font-size="11" font-weight="600">Thành Trung (Middle Ring)</text>' +
                '<text x="320" y="79" text-anchor="middle" fill="#f0c96d" font-size="11" font-weight="600">Thành Ngoại · Nỏ Liên Châu</text>' +
                '<text x="488" y="34" fill="#cbd5e1" font-size="10.5">' + (weak ? (isFr ? "⚠ Pénétration nord !" : "⚠ Gate Compromised!") : (isFr ? "🛡 Salves de bronze actives" : "🛡 Bronze Volley Locked")) + '</text>' +
                '</svg>';

            hudEl.innerHTML =
                '<div class="hba-control-group">' +
                '<div class="hba-label-row"><label for="hba-vigilance">' + (isFr ? "Vigilance garnison & audits Cao Lỗ" : "Garrison Vigilance & Trigger Audit") + '</label><span class="hba-val-pill">' + v + '%</span></div>' +
                '<input id="hba-vigilance" class="hba-range" type="range" min="0" max="100" step="2" value="' + v + '" aria-valuetext="' + v + '%">' +
                '</div>' +
                '<div class="hba-btn-row">' +
                '<button type="button" class="hba-btn' + (state.showCanals ? ' is-active' : '') + '" data-act="canals">' + (isFr ? "🌊 Canaux & Douves" : "🌊 Show Water Moats") + '</button>' +
                '<button type="button" class="hba-btn' + (state.volley ? ' is-action' : '') + '" data-act="volley">' + (isFr ? "🏹 Salve Nỏ Liên Châu" : "🏹 Trigger Bolt Volley") + '</button>' +
                '</div>' +
                '<div class="hba-metrics">' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Multiplicateur de Force" : "Force Multiplier") + '</span><span class="hba-metric-val ' + (weak ? 'is-danger' : 'is-good') + '">' + multiplier + '</span></div>' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Couverture Chaussées" : "Causeway Kill-Zone") + '</span><span class="hba-metric-val ' + (weak ? 'is-warn' : 'is-good') + '">' + coverage + '</span></div>' +
                '</div>' +
                '<p class="hba-brief">' + (weak
                    ? (isFr ? "<strong>Effondrement (Cao Lỗ renvoyé) :</strong> les verrous de bronze ne sont plus inspectés, les douves deviennent franchissables à l'aube. Statut : " + breachRisk + "." : "<strong>Collapse State (Cao Lỗ Dismissed):</strong> Bronze trigger latches go unchecked and night sentries drowse—walls alone cannot hold. Risk: " + breachRisk + ".")
                    : (isFr ? "<strong>Système verrouillé :</strong> terre battue + hydraulique du Hoàng Giang + gâchettes standardisées permettent à une modeste garnison de repousser des armées entières. Statut : " + breachRisk + "." : "<strong>Systems Synergy Locked:</strong> Local rammed clay + Hoàng Giang flooded moats + standardized bronze locks let village levies halt imperial columns. Status: " + breachRisk + ".")
                ) + '</p>';

            var rangeEl = hudEl.querySelector("#hba-vigilance");
            syncRangeCSS(rangeEl);
            rangeEl.addEventListener("input", function () {
                state.vigilance = parseInt(rangeEl.value, 10);
                render();
            });
            hudEl.querySelector('[data-act="canals"]').addEventListener("click", function () {
                state.showCanals = !state.showCanals;
                render();
            });
            hudEl.querySelector('[data-act="volley"]').addEventListener("click", function () {
                state.volley = !state.volley;
                if (state.volley && state.vigilance < 50) state.vigilance = 90;
                render();
            });
        }

        render();
    }

    function buildChronicle07Sim(stageEl, hudEl, badgeEl, lang) {
        var isFr = lang === "fr";
        var state = { tidePct: 92, animating: false, timer: null };

        function render() {
            // Physics datum: 0.0m low-tide datum at y=254, scale=28px/m; stakes tip at +0.60m; riverbed at -2.5m (y=324)
            var pct = state.tidePct;
            var STAKE_ELEV_M = 0.60;
            var HAN_DRAFT_M = 2.35;
            var VIET_DRAFT_M = 0.55;
            var SCALE = 28;
            var DATUM_Y = 254;
            var tideMeters = -0.8 + (pct / 100) * 5.0; // -0.8m .. +4.2m
            var waterY = Math.round(DATUM_Y - tideMeters * SCALE); // +4.2m -> 136, -0.8m -> 276
            var stakeTopY = Math.round(DATUM_Y - STAKE_ELEV_M * SCALE); // 237
            var hanDraftPx = Math.round(HAN_DRAFT_M * SCALE); // 66
            var hanKeelY = waterY + hanDraftPx;
            var clearanceM = tideMeters - HAN_DRAFT_M - STAKE_ELEV_M;
            var impaled = clearanceM <= 0;
            var exposedTips = tideMeters <= STAKE_ELEV_M;
            var clearanceStr = (clearanceM >= 0 ? "+" : "") + clearanceM.toFixed(2) + "m";
            var hanHullIntegrity = impaled ? Math.max(12, Math.round(100 + clearanceM * 32)) : 100;

            badgeEl.textContent = impaled
                ? (isFr ? "💥 REFLUX : Les coques Han s'empalent sur les pieux !" : "💥 EBB TRAP SPRUNG: Deep-Draft Hulls Impaled!")
                : (isFr ? "🌊 MARÉE HAUTE : Pieux dissimulés sous " + clearanceStr + " d'eau" : "🌊 HIGH FLOOD TIDE: Stakes Hidden (" + clearanceStr + " Clear)");

            var phaseText = !impaled
                ? (isFr ? "Flot Haut (Appât)" : "High Flood (Lure Window)")
                : !exposedTips
                ? (isFr ? "Jusant Critique (Impact)" : "Turning Ebb (Strike Window)")
                : (isFr ? "Basse-Mer (Destruction)" : "Low Tide (Total Rout)");

            stageEl.innerHTML =
                '<svg class="hba-svg" viewBox="0 0 640 390" role="img" aria-label="Bạch Đằng Estuary tidal depth cross-section simulator">' +
                '<defs>' +
                '<linearGradient id="hbaSkyGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#07162c"/><stop offset="100%" stop-color="#17355c"/></linearGradient>' +
                '<linearGradient id="hbaWaterGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1b7496" stop-opacity="0.72"/><stop offset="100%" stop-color="#08273b" stop-opacity="0.92"/></linearGradient>' +
                '</defs>' +
                '<rect width="640" height="390" fill="url(#hbaSkyGrad)"/>' +
                '<path d="M 0 112 Q 80 56 175 108 L 175 135 L 0 135 Z" fill="#18324c"/>' +
                '<path d="M 470 105 Q 555 50 640 100 L 640 135 L 470 135 Z" fill="#18324c"/>' +
                '<path d="M 0 324 Q 320 318 640 324 L 640 390 L 0 390 Z" fill="#3a2a1e"/>' +
                '<rect x="0" y="336" width="640" height="54" fill="#271b13"/>' +
                // Row of iron-tipped wooden lim stakes embedded in channel (x=175..530)
                '<g>' +
                [180, 230, 280, 330, 380, 430, 480, 530].map(function (sx) {
                    return '<line x1="' + sx + '" y1="334" x2="' + (sx + 8) + '" y2="' + stakeTopY + '" stroke="#7c5631" stroke-width="8" stroke-linecap="round"/>' +
                           '<polygon points="' + (sx + 4) + ',' + (stakeTopY + 10) + ' ' + (sx + 12) + ',' + (stakeTopY + 10) + ' ' + (sx + 9) + ',' + (stakeTopY - 9) + '" fill="#d6dce5"/>';
                }).join("") +
                '</g>' +
                // Light Shallow-Draft Vietnamese Decoy Skiff (Safe Margin Left, draft 0.55m)
                '<g transform="translate(36, ' + (waterY - 22) + ')">' +
                '<path d="M 4 22 Q 48 33 94 20 L 82 32 Q 48 38 14 31 Z" fill="#c98a3b" stroke="#fde68a" stroke-width="1.4"/>' +
                '<line x1="48" y1="22" x2="48" y2="-10" stroke="#e5d3a7" stroke-width="2"/>' +
                '<polygon points="48,-9 76,2 48,12" fill="#dc2626"/>' +
                '<text x="48" y="-17" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">' + (isFr ? "Barque Viêt (0.55m)" : "Viet Skiff (" + VIET_DRAFT_M.toFixed(2) + "m)") + '</text>' +
                '</g>' +
                // Heavy Deep-Draft Southern Han War Junk (Right-Center, over stake field)
                '<g transform="translate(260, ' + (waterY - 26) + ')">' +
                '<path d="M 6 26 L 204 26 L 182 ' + (26 + hanDraftPx) + ' L 28 ' + (26 + hanDraftPx) + ' Z" fill="' + (impaled ? '#7f1d1d' : '#4a3525') + '" stroke="' + (impaled ? '#fca5a5' : '#d9b05b') + '" stroke-width="2"/>' +
                '<rect x="26" y="4" width="158" height="22" rx="3" fill="#5c3f28" stroke="#c89d4c" stroke-width="1.5"/>' +
                '<line x1="104" y1="4" x2="104" y2="-46" stroke="#c9a86b" stroke-width="3.5"/>' +
                '<polygon points="104,-42 162,-28 104,-6" fill="#991b1b" opacity="0.9"/>' +
                '<text x="105" y="-52" text-anchor="middle" fill="' + (impaled ? '#fca5a5' : '#f7de9b') + '" font-size="11" font-weight="700">' + (isFr ? "Jonque Han (2.35m)" : "Han War Junk (2.35m)") + '</text>' +
                '</g>' +
                '<rect x="0" y="' + waterY + '" width="640" height="' + (324 - waterY) + '" fill="url(#hbaWaterGrad)"/>' +
                '<line x1="0" y1="' + waterY + '" x2="640" y2="' + waterY + '" stroke="#7dd3fc" stroke-width="2.5"/>' +
                (impaled
                    ? '<g><circle cx="338" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="14" fill="none" stroke="#ff6b6b" stroke-width="2.5" class="hba-animated-dash"/><circle cx="388" cy="' + Math.min(hanKeelY, stakeTopY) + '" r="18" fill="none" stroke="#ff6b6b" stroke-width="2" class="hba-animated-dash"/><text x="364" y="' + Math.max(46, waterY - 12) + '" text-anchor="middle" fill="#ff8a80" font-size="12.5" font-weight="800">' + (isFr ? "💥 COQUE PERCÉE SUR LES PIEUX !" : "💥 HULL IMPALED ON IRON STAKES!") + '</text></g>'
                    : '') +
                '<text x="18" y="' + Math.max(30, waterY - 8) + '" fill="#bae6fd" font-size="11" font-weight="700">' + (isFr ? "Marée : " : "Tide: ") + (tideMeters >= 0 ? "+" : "") + tideMeters.toFixed(1) + 'm</text>' +
                '<text x="320" y="366" text-anchor="middle" fill="#e7cfa0" font-size="11.5" font-weight="700">' + (isFr ? "Pieux de bois de fer (gỗ lim) · Pointe à +0,6m · Bạch Đằng" : "Iron-Tipped Gỗ Lim Stakes (+0.6m Tips) · Bạch Đằng Estuary Bed") + '</text>' +
                '</svg>';

            hudEl.innerHTML =
                '<div class="hba-control-group">' +
                '<div class="hba-label-row"><label for="hba-tide">' + (isFr ? "Cycle de marée lunaire (Flot → Jusant)" : "Lunar Tide Elevation (Flood → Ebb)") + '</label><span class="hba-val-pill">' + (tideMeters >= 0 ? "+" : "") + tideMeters.toFixed(1) + 'm</span></div>' +
                '<input id="hba-tide" class="hba-range" type="range" min="0" max="100" step="2" value="' + pct + '" aria-valuetext="' + tideMeters.toFixed(1) + 'm">' +
                '</div>' +
                '<div class="hba-btn-row">' +
                '<button type="button" class="hba-btn' + (state.animating ? ' is-action' : ' is-active') + '" data-act="play-tide">' + (state.animating ? (isFr ? "⏸ Pause Marée" : "⏸ Pause Sequence") : (isFr ? "▶ Lancer l'Embuscade (938)" : "▶ Play 938 Tide Ambush")) + '</button>' +
                '<button type="button" class="hba-btn" data-act="preset-high">' + (isFr ? "🌊 Flot (+3.8m)" : "🌊 High Flood") + '</button>' +
                '<button type="button" class="hba-btn" data-act="preset-low">' + (isFr ? "⚡ Reflux (-0.3m)" : "⚡ Kill Ebb") + '</button>' +
                '</div>' +
                '<div class="hba-metrics">' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Marge Sous Coque Han" : "Han Keel Clearance") + '</span><span class="hba-metric-val ' + (impaled ? 'is-danger' : 'is-good') + '">' + (impaled ? clearanceStr + ' (HIT!)' : clearanceStr + ' (Clear)') + '</span></div>' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Intégrité Flotte Han" : "Han Fleet Hulls") + '</span><span class="hba-metric-val ' + (impaled ? 'is-danger' : 'is-good') + '">' + hanHullIntegrity + '%</span></div>' +
                '</div>' +
                '<p class="hba-brief"><strong>' + phaseText + ':</strong> ' + (impaled
                    ? (isFr ? "Sous les +2,95m de marée descendante, le tirant d'eau de 2,35m des jonques Han s'empale directement sur les pieux (+0,6m) tandis que nos barques légères (0,55m) les encerclent." : "Ebbing water drops deep-draft 2.35m Southern Han warships squarely onto hidden +0.60m iron-tipped stakes while Ngô Quyền's shallow 0.55m skiffs reverse upstream to cut off retreat.")
                    : (isFr ? "Sous marée montante (> +3m), toute la ligne de pieux est noyée et invisible. Les barques viêt feignent la fuite pour attirer l'armada au cœur du piège avant le renversement." : "At high flood tide (> +3.0m), every iron-tipped stake lies safely below the enemy keels—Vietnamese decoy skiffs feign flight to draw heavy Han warships over the trap before the afternoon ebb.")
                ) + '</p>';

            var rangeEl = hudEl.querySelector("#hba-tide");
            syncRangeCSS(rangeEl);
            rangeEl.addEventListener("input", function () {
                if (state.timer) {
                    clearInterval(state.timer);
                    state.timer = null;
                    state.animating = false;
                }
                state.tidePct = parseInt(rangeEl.value, 10);
                render();
            });
            hudEl.querySelector('[data-act="preset-high"]').addEventListener("click", function () {
                if (state.timer) { clearInterval(state.timer); state.timer = null; state.animating = false; }
                state.tidePct = 95;
                render();
            });
            hudEl.querySelector('[data-act="preset-low"]').addEventListener("click", function () {
                if (state.timer) { clearInterval(state.timer); state.timer = null; state.animating = false; }
                state.tidePct = 10;
                render();
            });
            hudEl.querySelector('[data-act="play-tide"]').addEventListener("click", function () {
                if (state.animating) {
                    clearInterval(state.timer);
                    state.timer = null;
                    state.animating = false;
                    render();
                    return;
                }
                if (state.tidePct <= 14) state.tidePct = 96;
                state.animating = true;
                render();
                state.timer = setInterval(function () {
                    state.tidePct -= 3;
                    if (state.tidePct <= 8) {
                        state.tidePct = 8;
                        clearInterval(state.timer);
                        state.timer = null;
                        state.animating = false;
                    }
                    render();
                }, 140);
            });
        }

        render();
    }

    function buildChronicle14Sim(stageEl, hudEl, badgeEl, lang) {
        var isFr = lang === "fr";
        var state = { stage: 2, strategy: "asymmetric" }; // stages 1=Dien Hong, 2=1285 Scorched Earth, 3=1288 Bach Dang

        function render() {
            var asym = state.strategy === "asymmetric";
            var st = state.stage;

            var supplyRate = asym ? (st === 1 ? "92%" : st === 2 ? "28% (Exhausted)" : "14% (Cutoff)") : (st === 1 ? "92%" : "86% (Supplied)");
            var survival = asym ? (st === 1 ? "100%" : st === 2 ? "94%" : "91%") : (st === 1 ? "100%" : "24% (Crushed)");

            badgeEl.textContent = asym
                ? (isFr ? "Stratégie : Lấy Đoản Chế Trường (Asymétrie)" : "Doctrine: Lấy Đoản Chế Trường (Asymmetric)")
                : (isFr ? "⚠ Erreur : Choc frontal en champ ouvert" : "⚠ Trap: Direct Open-Field Clash");

            stageEl.innerHTML =
                '<svg class="hba-svg" viewBox="0 0 640 390" role="img" aria-label="Trần Hưng Đạo 1285-1288 Red River strategic campaign atlas">' +
                '<rect width="640" height="390" fill="#071529"/>' +
                // Red River & Bach Dang geography
                '<path d="M 60 64 Q 170 112 224 148 T 365 215 T 540 288" fill="none" stroke="#1e7599" stroke-width="18" stroke-linecap="round"/>' +
                '<path d="M 355 95 Q 425 145 480 218 L 542 288" fill="none" stroke="#1b6787" stroke-width="12" stroke-linecap="round"/>' +
                // Theater Nodes
                '<circle cx="224" cy="148" r="14" fill="' + (st === 1 ? '#f59e0b' : '#1e3a5f') + '" stroke="#f6d57f" stroke-width="2.5"/>' +
                '<text x="224" y="126" text-anchor="middle" fill="#fff5d6" font-size="11.5" font-weight="700">Thăng Long (Diên Hồng)</text>' +
                '<circle cx="355" cy="95" r="11" fill="' + (st >= 1 ? '#d9b05b' : '#1e3a5f') + '" stroke="#f6d57f" stroke-width="2"/>' +
                '<text x="355" y="75" text-anchor="middle" fill="#f2d68a" font-size="11" font-weight="600">Vạn Kiếp / Bình Than</text>' +
                '<circle cx="310" cy="202" r="10" fill="' + (st === 2 ? '#22c55e' : '#1e3a5f') + '" stroke="#86efac" stroke-width="2"/>' +
                '<text x="225" y="232" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="600">Hàm Tử · Chương Dương</text>' +
                '<circle cx="536" cy="286" r="15" fill="' + (st === 3 ? '#ef4444' : '#1e3a5f') + '" stroke="#fca5a5" stroke-width="2.5"/>' +
                '<text x="510" y="324" text-anchor="middle" fill="#fecaca" font-size="11.5" font-weight="700">Bạch Đằng (1288 Trap)</text>' +
                // Force arrows
                (asym
                    ? '<g>' +
                      '<path d="M 110 42 L 210 132" stroke="#f87171" stroke-width="4" class="hba-animated-dash" fill="none"/>' +
                      '<path d="M 232 162 L 302 195" stroke="#4ade80" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/>' +
                      (st >= 2 ? '<path d="M 326 196 L 238 156" stroke="#facc15" stroke-width="3.5" class="hba-animated-dash" fill="none"/>' : '') +
                      (st === 3 ? '<path d="M 380 112 L 520 272" stroke="#f87171" stroke-width="4.5" class="hba-animated-dash" fill="none"/>' : '') +
                      '<text x="44" y="34" fill="#fca5a5" font-size="11" font-weight="700">' + (isFr ? "Colonne Toghan (500 000)" : "Toghan Invasion Columns") + '</text>' +
                      '</g>'
                    : '<g>' +
                      '<line x1="125" y1="54" x2="212" y2="136" stroke="#ef4444" stroke-width="7"/>' +
                      '<line x1="256" y1="168" x2="228" y2="152" stroke="#60a5fa" stroke-width="5"/>' +
                      '<circle cx="224" cy="148" r="24" fill="none" stroke="#ff5c5c" stroke-width="3" class="hba-animated-dash"/>' +
                      '</g>') +
                '</svg>';

            var stageNames = isFr
                ? ["I. Unité & Diên Hồng (1285)", "II. Vườn Không Nhà Trống (1285)", "III. Bạch Đằng & Diễn Hậu (1288–1300)"]
                : ["I. Clan Unity & Diên Hồng (1285)", "II. Empty-Granary Attrition (1285)", "III. Bạch Đằng 1288 Supply Cutoff"];

            hudEl.innerHTML =
                '<div class="hba-control-group">' +
                '<div class="hba-label-row"><label>' + (isFr ? "Phase Stratégique" : "Campaign Phase") + '</label><span class="hba-val-pill">' + stageNames[st - 1] + '</span></div>' +
                '<div class="hba-btn-row">' +
                '<button type="button" class="hba-btn' + (st === 1 ? ' is-active' : '') + '" data-st="1">1 · Diên Hồng</button>' +
                '<button type="button" class="hba-btn' + (st === 2 ? ' is-active' : '') + '" data-st="2">2 · Attrition 1285</button>' +
                '<button type="button" class="hba-btn' + (st === 3 ? ' is-active' : '') + '" data-st="3">3 · Bạch Đằng 1288</button>' +
                '</div>' +
                '</div>' +
                '<div class="hba-control-group">' +
                '<div class="hba-label-row"><label>' + (isFr ? "Posture de Commandement" : "Command Doctrine") + '</label></div>' +
                '<div class="hba-btn-row">' +
                '<button type="button" class="hba-btn' + (asym ? ' is-active' : '') + '" data-strat="asymmetric">' + (isFr ? "🌿 Asymétrie (Retrait & Piège)" : "🌿 Asymmetric Attrition (Historical)") + '</button>' +
                '<button type="button" class="hba-btn' + (!asym ? ' is-action' : '') + '" data-strat="direct">' + (isFr ? "⚔ Choc Frontal Direct" : "⚔ Direct Pitch Battle") + '</button>' +
                '</div>' +
                '</div>' +
                '<div class="hba-metrics">' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Logistique Envahisseur" : "Invader Supply Line") + '</span><span class="hba-metric-val ' + (asym ? 'is-good' : 'is-danger') + '">' + supplyRate + '</span></div>' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Réserve Đại Việt Intacte" : "Đại Việt Army Intact") + '</span><span class="hba-metric-val ' + (asym ? 'is-good' : 'is-danger') + '">' + survival + '</span></div>' +
                '</div>' +
                '<p class="hba-brief">' + (asym
                    ? (st === 1
                        ? (isFr ? "<strong>Réconciliation & Consensus :</strong> En lavant les épaules de Trần Quang Khải puis en réunissant les anciens à Diên Hồng (« Đánh! »), la cour soude le pays avant même la première flèche." : "<strong>Unity Before Fire:</strong> Bathing rival Trần Quang Khải melts decades of suspicion, then Diên Hồng village elders roar 'Đánh!' to back royal defense with popular mandate.")
                        : st === 2
                        ? (isFr ? "<strong>Terres vides & chaleur :</strong> Thăng Long évacuée et les greniers cachés, les 500 000 hommes s'épuisent en pleine canicule avant d'être brisés à Hàm Tử et Chương Dương." : "<strong>Vườn Không Nhà Trống:</strong> Deprived of rice stores under tropical heat, Toghan's massive columns hollow out—allowing lethal counterattacks at Hàm Tử & Chương Dương.")
                        : (isFr ? "<strong>Estuaire d'Omar (1288) :</strong> Trần Hưng Đạo coupe la flotte d'approvisionnement dans le goulot à marée basse de Bạch Đằng (400 navires pris en un jour)." : "<strong>1288 Logistics Kill:</strong> Targeting Admiral Omar's supply convoy over spring-tide iron stakes seizes 400 ships in one afternoon and forces final peace."))
                    : (isFr ? "<strong>Erreur de symétrie :</strong> Affronter frontalement la cavalerie eurasienne en plaine ouverte gaspille nos forces agiles alors que le temps, la chaleur et le fleuve jouent pour nous." : "<strong>Fatal Symmetry:</strong> Meeting Eurasian shock cavalry head-on at fixed walls lets Toghan concentrate 500,000 troops while his supply trains stay safe.")
                ) + '</p>';

            hudEl.querySelectorAll("[data-st]").forEach(function (b) {
                b.addEventListener("click", function () {
                    state.stage = parseInt(b.getAttribute("data-st"), 10);
                    render();
                });
            });
            hudEl.querySelectorAll("[data-strat]").forEach(function (b) {
                b.addEventListener("click", function () {
                    state.strategy = b.getAttribute("data-strat");
                    render();
                });
            });
        }

        render();
    }

    function buildChronicle26Sim(stageEl, hudEl, badgeEl, lang) {
        var isFr = lang === "fr";
        var state = { step: 5, hammocks: true, wetShields: true };

        function render() {
            var ham = state.hammocks;
            var s = state.step;
            var tempo = ham ? (isFr ? "85 km / jour" : "85 km / day") : (isFr ? "28 km / jour" : "28 km / day");
            var readiness = ham ? (isFr ? "95% Fraîche" : "95% Fresh") : (isFr ? "41% Épuisée" : "41% Exhausted");
            var surprise = ham && s >= 4 ? (isFr ? "96% (Choc au Têt)" : "96% (Holiday Shock)") : (isFr ? "22% (Alerté)" : "22% (Alerted)");

            badgeEl.textContent = ham
                ? (isFr ? "⚡ Marche en hamacs · 5 Colonnes Fulgurantes" : "⚡ 3-Man Rotating Hammocks · 5 Columns")
                : (isFr ? "⚠ Marche classique · Ennemi retranché" : "⚠ Standard March · Tempo Lost");

            var nodes = isFr ? [
                { x: 90, y: 315, lbl: "Phú Xuân (25 Nov L)" },
                { x: 185, y: 248, lbl: "Nghệ An · Thọ Hạc" },
                { x: 300, y: 185, lbl: "Tam Điệp (30 Têt)" },
                { x: 430, y: 122, lbl: "Hà Hồi (3e Nuit)" },
                { x: 545, y: 68, lbl: "Ngọc Hồi & Đống Đa (5e)" }
            ] : [
                { x: 90, y: 315, lbl: "Phú Xuân (25 Nov L)" },
                { x: 185, y: 248, lbl: "Nghệ An · Thọ Hạc" },
                { x: 300, y: 185, lbl: "Tam Điệp (30 Tết)" },
                { x: 430, y: 122, lbl: "Hà Hồi (3rd Night)" },
                { x: 545, y: 68, lbl: "Ngọc Hồi & Đống Đa (5th)" }
            ];

            var activePts = nodes.slice(0, s).map(function (n) { return n.x + "," + n.y; }).join(" ");

            stageEl.innerHTML =
                '<svg class="hba-svg" viewBox="0 0 640 390" role="img" aria-label="Quang Trung 1789 five-column winter campaign route map">' +
                '<rect width="640" height="390" fill="#071326"/>' +
                // Mountain range spine & coastal gulf feel
                '<path d="M 30 350 Q 120 260 245 190 T 520 55" fill="none" stroke="#1c3556" stroke-width="26" stroke-linecap="round"/>' +
                // Active surge line
                '<polyline points="' + activePts + '" fill="none" stroke="' + (ham ? '#ef4444' : '#94a3b8') + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' + (ham ? ' class="hba-animated-dash"' : '') + '/>' +
                // Five prongs fanning onto Hanoi when step >= 4
                (s >= 4
                    ? '<g stroke="#f59e0b" stroke-width="2.5" fill="none" opacity="0.9">' +
                      '<path d="M 300 185 Q 410 188 532 82"/>' +
                      '<path d="M 300 185 Q 370 112 522 68"/>' +
                      '<path d="M 430 122 L 545 68"/>' +
                      '<path d="M 430 122 Q 492 50 548 56"/>' +
                      '<path d="M 455 152 Q 558 145 552 80"/>' +
                      '</g>'
                    : '') +
                // Route milestones
                nodes.map(function (n, idx) {
                    var on = (idx + 1) <= s;
                    return '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + (idx === 4 && s === 5 ? 11 : 8) + '" fill="' + (on ? '#f6d57f' : '#1e3a5f') + '" stroke="' + (on ? '#ef4444' : '#64748b') + '" stroke-width="2.5"/>' +
                           '<text x="' + (n.x + (idx >= 3 ? -86 : 14)) + '" y="' + (n.y + (idx >= 3 ? -12 : 18)) + '" fill="' + (on ? '#fff6db' : '#94a3b8') + '" font-size="11" font-weight="700">' + n.lbl + '</text>';
                }).join("") +
                // Wet-straw rolling shield icon box bottom-right
                '<rect x="334" y="255" width="286" height="106" rx="10" fill="rgba(12,30,58,0.9)" stroke="#d9b05b" stroke-width="1.5"/>' +
                '<text x="350" y="278" fill="#f7de9b" font-size="11.5" font-weight="700">' + (isFr ? "🛡 Tactique Ngọc Hồi (5e matin)" : "🛡 Ngọc Hồi Shield Module (5th Dawn)") + '</text>' +
                '<rect x="352" y="294" width="44" height="38" rx="4" fill="' + (state.wetShields ? '#785a28' : '#334155') + '" stroke="' + (state.wetShields ? '#60a5fa' : '#f87171') + '" stroke-width="2"/>' +
                '<path d="M 408 308 L 510 308" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 3"/>' +
                '<text x="408" y="328" fill="#cbd5e1" font-size="10.5">' + (state.wetShields ? (isFr ? "Paille mouillée : absorbe tirs !" : "Wet straw absorbs musket fire!") : (isFr ? "Assaut exposé sans bouclier !" : "Exposed charge to cannon fire!")) + '</text>' +
                '</svg>';

            hudEl.innerHTML =
                '<div class="hba-control-group">' +
                '<div class="hba-label-row"><label for="hba-qt-step">' + (isFr ? "Chronologie de Campagne (Étape " + s + "/5)" : "Campaign Progression (Stage " + s + "/5)") + '</label><span class="hba-val-pill">' + nodes[s - 1].lbl + '</span></div>' +
                '<input id="hba-qt-step" class="hba-range" type="range" min="1" max="5" step="1" value="' + s + '" aria-valuetext="Stage ' + s + ' of 5">' +
                '</div>' +
                '<div class="hba-btn-row">' +
                '<button type="button" class="hba-btn' + (ham ? ' is-active' : '') + '" data-act="hammocks">' + (ham ? (isFr ? "✓ Hamacs à 3 hommes (Actif)" : "✓ 3-Man Hammocks (On)") : (isFr ? "Marche à pied ordinaire" : "Standard Foot March")) + '</button>' +
                '<button type="button" class="hba-btn' + (state.wetShields ? ' is-active' : '') + '" data-act="shields">' + (state.wetShields ? (isFr ? "🛡 Boucliers de paille humide" : "🛡 Wet-Straw Shields (On)") : (isFr ? "Sans boucliers humides" : "No Rolling Shields")) + '</button>' +
                '</div>' +
                '<div class="hba-metrics">' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Vitesse d'Avance" : "March Speed") + '</span><span class="hba-metric-val ' + (ham ? 'is-good' : 'is-warn') + '">' + tempo + '</span></div>' +
                '<div class="hba-metric"><span class="hba-metric-label">' + (isFr ? "Effet de Surprise" : "Surprise Window") + '</span><span class="hba-metric-val ' + (ham ? 'is-good' : 'is-danger') + '">' + surprise + '</span></div>' +
                '</div>' +
                '<p class="hba-brief">' + (ham
                    ? (isFr ? "<strong>Logistique éclair :</strong> 2 soldats portent un collègue en hamac et alternent sans jamais stopper — 100 000 recrues fraîches arrivent à Tam Điệp dès la veille du Têt (préparation : " + readiness + ")." : "<strong>Rotating Hammock Innovation:</strong> 2 carriers sling 1 resting soldier in bamboo pole shifts without halting—delivering 100,000 fresh fighters (" + readiness + ") days ahead of Sun Shiyi's holiday expectations.")
                    : (isFr ? "<strong>Tempo perdu :</strong> sans hamacs rotatifs ni boucliers de paille mouillée, la troupe arrive épuisée (" + readiness + ") devant des forteresses prévenues." : "<strong>Broken Operational Tempo:</strong> Conventional single-file winter marches arrive exhausted (" + readiness + ") while Sun Shiyi's outposts close all river approaches.")
                ) + '</p>';

            var rangeEl = hudEl.querySelector("#hba-qt-step");
            syncRangeCSS(rangeEl);
            rangeEl.addEventListener("input", function () {
                state.step = parseInt(rangeEl.value, 10);
                render();
            });
            hudEl.querySelector('[data-act="hammocks"]').addEventListener("click", function () {
                state.hammocks = !state.hammocks;
                render();
            });
            hudEl.querySelector('[data-act="shields"]').addEventListener("click", function () {
                state.wetShields = !state.wetShields;
                render();
            });
        }

        render();
    }

    function initBattleAtlas() {
        var ctx = detectContext();
        if (!ctx) return;
        if (document.getElementById("hba-war-room")) return;

        var labels = getUiLabels(ctx.lang);
        var spec = getSpec(ctx.lesson, ctx.lang);

        var card = document.createElement("section");
        card.id = "hba-war-room";
        card.className = "hba-card";
        card.setAttribute("aria-label", spec.title);

        card.innerHTML =
            '<div class="hba-head">' +
            '<div class="hba-head-copy">' +
            '<p class="hba-kicker">' + spec.kicker + '</p>' +
            '<h2 class="hba-title">' + spec.title + '</h2>' +
            '</div>' +
            '<div class="hba-tabs" role="tablist" aria-label="War room modes">' +
            '<button type="button" class="hba-tab is-active" role="tab" aria-selected="true" data-hba-tab="sim">' + labels.tabSim + '</button>' +
            '<button type="button" class="hba-tab" role="tab" aria-selected="false" data-hba-tab="quiz">' + labels.tabQuiz + '</button>' +
            '</div>' +
            '</div>' +
            '<div class="hba-body">' +
            '<div class="hba-panel" data-hba-panel="sim">' +
            '<div class="hba-sim-grid">' +
            '<div class="hba-stage"><span class="hba-stage-badge"></span><div class="hba-svg-host"></div></div>' +
            '<div class="hba-hud"></div>' +
            '</div>' +
            '</div>' +
            '<div class="hba-panel is-hidden" data-hba-panel="quiz">' +
            '<div class="hba-quiz-box">' +
            '<p class="hba-quiz-prompt"></p>' +
            '<div class="hba-quiz-opts"></div>' +
            '<p class="hba-quiz-feedback" hidden></p>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '<div class="hba-foot"><span><strong>' + labels.footPrefix + '</strong></span><span>' + labels.footNote + '</span></div>';

        // Mount cleanly ABOVE sticky Little Lạc + Audio dock (.va-dock) so scrolling never covers the Battle Atlas
        var mountAnchor = ctx.shell.querySelector(".va-dock") || ctx.shell.querySelector(".va-story-pane");
        if (mountAnchor && mountAnchor.parentNode) {
            mountAnchor.parentNode.insertBefore(card, mountAnchor);
        } else {
            ctx.shell.appendChild(card);
        }

        // Tabs behavior (zero-CLS locked height via grid stack + inert)
        var tabBtns = Array.from(card.querySelectorAll("[data-hba-tab]"));
        var panels = Array.from(card.querySelectorAll("[data-hba-panel]"));
        panels.forEach(function (p) {
            p.inert = p.classList.contains("is-hidden");
        });
        tabBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var target = btn.getAttribute("data-hba-tab");
                tabBtns.forEach(function (b) {
                    var on = b === btn;
                    b.classList.toggle("is-active", on);
                    b.setAttribute("aria-selected", on ? "true" : "false");
                });
                panels.forEach(function (p) {
                    var isMatch = p.getAttribute("data-hba-panel") === target;
                    p.classList.toggle("is-hidden", !isMatch);
                    p.inert = !isMatch;
                });
            });
        });

        // Build simulator
        var svgHost = card.querySelector(".hba-svg-host");
        var badgeEl = card.querySelector(".hba-stage-badge");
        var hudEl = card.querySelector(".hba-hud");

        if (ctx.lesson === "01") buildChronicle01Sim(svgHost, hudEl, badgeEl, ctx.lang);
        else if (ctx.lesson === "07") buildChronicle07Sim(svgHost, hudEl, badgeEl, ctx.lang);
        else if (ctx.lesson === "14") buildChronicle14Sim(svgHost, hudEl, badgeEl, ctx.lang);
        else if (ctx.lesson === "26") buildChronicle26Sim(svgHost, hudEl, badgeEl, ctx.lang);

        // Build Commander's Dilemma quiz
        var qPrompt = card.querySelector(".hba-quiz-prompt");
        var qOpts = card.querySelector(".hba-quiz-opts");
        var qFeedback = card.querySelector(".hba-quiz-feedback");
        qPrompt.textContent = spec.quiz.prompt;
        spec.quiz.options.forEach(function (opt) {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "hba-quiz-opt";
            var strong = document.createElement("strong");
            strong.textContent = opt.tag;
            var span = document.createElement("span");
            span.textContent = opt.text;
            b.appendChild(strong);
            b.appendChild(span);
            b.addEventListener("click", function () {
                Array.from(qOpts.children).forEach(function (el) {
                    el.classList.remove("is-right", "is-wrong");
                });
                b.classList.add(opt.ok ? "is-right" : "is-wrong");
                qFeedback.hidden = false;
                qFeedback.textContent = (opt.ok ? labels.correctPrefix : labels.wrongPrefix) + opt.feedback;
            });
            qOpts.appendChild(b);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initBattleAtlas);
    } else {
        initBattleAtlas();
    }
})();
