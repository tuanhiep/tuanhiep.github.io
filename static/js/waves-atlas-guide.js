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

    var reflection = {
        en: "Pick the answer that best fits what you saw. Then read the explanation to see what you caught.",
        fr: "Choisissez la réponse qui correspond le mieux à ce que vous avez observé, puis lisez l’explication.",
        vi: "Chọn câu trả lời hợp nhất với điều vừa quan sát, rồi đọc lời giải để xem mình đã nhận ra gì."
    };

    window.WavesAtlasGuide = function (card, ctx) {
        var head = card.querySelector(".wia-head");
        var guide = guides[ctx.key] || guides[ctx.vol]
            || (card.classList.contains("wia-learning") ? guides.learning : null)
            || (card.querySelector(".wia-kitchen-content") ? guides.kitchen : null);
        if (!head || !guide) return;

        var lang = ctx.lang || "en";
        var note = document.createElement("div");
        note.className = "wia-guide";
        note.lang = lang;
        var icon = document.createElement("img");
        icon.alt = "";
        icon.width = 42;
        icon.height = 42;
        icon.src = "/images/mascot/" + guide[0] + ".svg";
        var text = document.createElement("p");
        var name = document.createElement("strong");
        name.textContent = "Little Lạc";
        var line = document.createElement("span");
        line.setAttribute("aria-live", "polite");
        line.textContent = guide[1][lang];
        text.append(name, line);
        note.append(icon, text);
        var stage = card.querySelector(".wia-sim-grid > .wia-stage");
        var visual;
        if (stage) {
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
                icon.src = "/images/mascot/" + (quiz ? "09_plain_thinking_quiz" : guide[0]) + ".svg";
                line.textContent = quiz ? reflection[lang] : guide[1][lang];
            });
        });
    };
})();
