(function () {
    "use strict";

    var guides = {
        "vol3:01": ["18_badge_trong_dong_seal", {
            en: "Follow the water around Cổ Loa. Use the moat button to see how each ring fits into the landscape.",
            fr: "Suivez l’eau autour de Cổ Loa. Affichez les douves pour voir comment chaque enceinte s’inscrit dans le paysage.",
            vi: "Theo dòng nước quanh Cổ Loa. Hãy tìm những vòng thành và xem chúng nằm ở đâu so với dòng sông."
        }],
        vol3: ["08_plain_curious_point", {
            en: "Start with one detail in the illustration. What does it help explain about this chapter?",
            fr: "Choisissez d’abord un détail de l’illustration. Que vous aide-t-il à comprendre dans ce chapitre ?",
            vi: "Hãy chọn một chi tiết trên hình. Chi tiết ấy giúp em hiểu thêm điều gì về chương này?"
        }],
        vol2: ["04_emblem_temple_lantern", {
            en: "Follow one detail as the legend unfolds. What does it become by the end?",
            fr: "Suivez un détail au fil de la légende. Que devient-il à la fin ?",
            vi: "Chọn một chi tiết để theo dõi qua các cảnh. Đến cuối truyện, chi tiết ấy đã đổi khác thế nào?"
        }],
        vol1: ["14_culture_non_la", {
            en: "Listen for the line that changes the story. Then see what happens when a character makes a different choice.",
            fr: "Repérez la réplique qui fait basculer le récit. Puis voyez ce qui se passe quand un personnage fait un autre choix.",
            vi: "Tìm câu nói làm câu chuyện đổi hướng. Em nhận ra điều gì khi đọc lại cảnh ấy?"
        }],
        poetry: ["16_culture_lotus_reading", {
            en: "Choose one image from the poem and read the line aloud. What feeling does the image leave behind?",
            fr: "Choisissez une image du poème et lisez le vers à voix haute. Quelle impression vous reste-t-il ?",
            vi: "Chọn một hình ảnh trong bài thơ rồi đọc câu ấy thành tiếng. Hình ảnh đó để lại cảm giác gì?"
        }],
        learning: ["07_plain_singing", {
            en: "Listen once for the sound, then again to say the phrase back at your own pace.",
            fr: "Écoutez une fois pour entendre les sons, puis une deuxième fois pour répéter à votre rythme.",
            vi: "Nghe một lần cho quen tai. Nghe thêm lần nữa rồi nói theo nhịp của mình nhé."
        }],
        kitchen: ["15_culture_pho_bowl", {
            en: "Check your ingredients, then follow one step at a time. You can go back whenever you need a second look.",
            fr: "Vérifiez vos ingrédients, puis avancez une étape à la fois. Vous pouvez revenir en arrière à tout moment.",
            vi: "Soạn nguyên liệu trước rồi làm từng bước. Cần xem lại bước nào, mình quay lại bước ấy nhé."
        }]
    };

    var expressions = {
        point: "08_plain_curious_point",
        think: "09_plain_thinking_quiz",
        discover: "10_plain_eureka",
        encourage: "12_plain_encouraging",
        read: "16_culture_lotus_reading",
        music: "17_culture_dan_tranh",
        light: "19_plain_radiant_halo",
        cheer: "20_plain_cheering_jump",
        laugh: "22_plain_laughing_bright",
        lead: "23_plain_pointing_go",
        sing: "07_plain_singing",
        water: "02_emblem_halong_lotus",
        cook: "15_culture_pho_bowl"
    };

    // Each Atlas can override these defaults through its own guide configuration.
    var themeExpressions = {
        vol1: { explore: "laugh", correct: "discover" },
        vol2: { explore: "light", correct: "discover" },
        vol3: { explore: "point", correct: "discover" },
        poetry: { explore: "music", correct: "light" },
        learning: { explore: "lead", correct: "cheer" },
        kitchen: { explore: "cook" }
    };

    var storyExpressions = {
        "vol1:01": { welcome: "laugh", explore: "think" },
        "vol1:30": { welcome: "think", explore: "point" },
        "vol1:39": { welcome: "point", explore: "think" },
        "vol1:41": { welcome: "laugh", explore: "discover" },
        "vol2:01": { welcome: "light", explore: "lead" },
        "vol2:02": { welcome: "water", explore: "lead" },
        "vol2:05": { welcome: "cook", explore: "discover" },
        "vol2:25": { welcome: "read", explore: "light" },
        "vol3:01": { explore: "point" },
        "vol3:07": { welcome: "water", explore: "point" },
        "vol3:14": { welcome: "think", explore: "lead" },
        "vol3:26": { welcome: "lead", explore: "point" }
    };

    var reflection = {
        en: "Pick the answer that best fits what you saw. Then read the explanation to see what you caught.",
        fr: "Choisissez la réponse qui correspond le mieux à ce que vous avez observé, puis lisez l’explication.",
        vi: "Chọn câu trả lời hợp nhất với điều vừa quan sát, rồi đọc lời giải để xem mình đã nhận ra gì."
    };

    window.WavesAtlasGuide = function (card, ctx) {
        var head = card.querySelector(".wia-head");
        var theme = ctx.vol;
        if (card.classList.contains("wia-learning")) theme = "learning";
        else if (card.querySelector(".wia-kitchen-content")) theme = "kitchen";
        var guide = guides[ctx.key] || guides[theme];
        if (!head || !guide) return;

        var lang = ctx.lang || "en";
        var poses = Object.assign(
            { welcome: guide[0], explore: "point", quiz: "think",
                correct: "discover", retry: "encourage", reveal: "read", listen: "sing" },
            themeExpressions[theme], storyExpressions[ctx.key], ctx.guide
        );
        var note = document.createElement("div");
        note.className = "wia-guide";
        note.lang = lang;
        var icon = document.createElement("img");
        icon.alt = "Little Lạc";
        icon.width = 42;
        icon.height = 42;
        function showPose(moment) {
            var pose = expressions[poses[moment]] || poses[moment];
            var source = "/images/mascot/" + pose + ".svg";
            if (icon.getAttribute("src") !== source) icon.src = source;
        }
        showPose("welcome");
        var text = document.createElement("p");
        var line = document.createElement("span");
        line.setAttribute("aria-live", "polite");
        line.textContent = guide[1][lang];
        text.append(line);
        note.append(icon, text);
        var stage = card.querySelector(".wia-sim-grid > .wia-stage");
        var tabs = head.querySelector(".wia-tabs");
        var visual;
        if (stage && tabs && ctx.vol === "vol3") {
            card.classList.add("wia-map-wide");
            var toolbar = document.createElement("div");
            toolbar.className = "wia-map-toolbar";
            card.querySelector(".wia-body").after(toolbar);
            toolbar.append(tabs);
            stage.after(note);
        } else if (stage) {
            visual = document.createElement("div");
            visual.className = "wia-visual-column";
            stage.before(visual);
            visual.append(stage, note);
        } else {
            head.after(note);
        }

        card.querySelectorAll("[data-wia-tab]").forEach(function (tab) {
            tab.addEventListener("click", function () {
                var quiz = tab.dataset.wiaTab === "quiz";
                if (visual) {
                    if (quiz) head.after(note);
                    else visual.append(note);
                }
                if (tab.closest(".wia-map-toolbar")) {
                    if (quiz) card.querySelector("[data-wia-panel=quiz]").prepend(note);
                    else stage.after(note);
                }
                showPose(quiz ? "quiz" : "welcome");
                line.textContent = quiz ? reflection[lang] : guide[1][lang];
                if (tab.closest(".wia-map-toolbar")) {
                    var panel = card.querySelector("[data-wia-panel]:not([hidden])");
                    if (panel) {
                        panel.tabIndex = -1;
                        panel.focus({ preventScroll: true });
                        panel.scrollIntoView({ block: "start" });
                    }
                }
            });
        });

        // Handlers on the controls update visual and answer state before this event bubbles.
        card.addEventListener("click", function (event) {
            var target = event.target.closest("button");
            if (!target) return;
            if (target.matches(".wia-quiz-opt")) {
                if (target.classList.contains("is-right")) showPose("correct");
                else if (target.classList.contains("is-wrong") && target.getAttribute("aria-disabled") !== "true") {
                    showPose("retry");
                }
                return;
            }
            if (target.matches("[data-listen]")) showPose("listen");
            else if (target.matches("[data-reveal]")) showPose("reveal");
            else if (target.matches("[data-wia-stage], [data-wia-act], [data-wia-tog], [data-wia-idx], [data-wia-detail], [data-next], [data-kitchen-prev], [data-kitchen-next], .wia-kitchen-options button")) {
                showPose("explore");
            }
        });

        card.addEventListener("change", function (event) {
            if (event.target.matches(".wia-hud input[type=range], .wia-kitchen-method select")) {
                showPose("explore");
            }
        });
    };
})();
