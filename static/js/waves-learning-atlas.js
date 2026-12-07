(function () {
    "use strict";

    // Three listening anchors, a model line from the lesson, and a small speaking task.
    const lessons = {
        "01": [[1, 2, 3], 1, "Say khoe của slowly. Listen for the hỏi tone on của, then echo the line.", "Dites khoe của lentement. Écoutez le ton de của, puis répétez la phrase."],
        "14": [[2, 6, 10], 3, "Echo lắc đầu as you shake your head. The gesture can help you remember the words.", "Dites lắc đầu en secouant la tête. Le geste peut vous aider à retenir les mots."],
        "23": [[5, 7, 10], 6, "Say tượng trưng cho bầu trời in two parts, then join them in one breath.", "Dites tượng trưng cho bầu trời en deux groupes, puis reliez-les d’un seul souffle."],
        "25": [[2, 5, 7], 5, "Try ngựa sắt. Then echo áo giáp sắt and notice how the shared word sounds in both phrases.", "Essayez ngựa sắt. Puis répétez áo giáp sắt et écoutez le mot qui revient dans les deux groupes."],
    };

    const vietnamese = {
        "01": [["trang phục vừa có", "vật nuôi còn gọi là heo", "phô ra cho người khác biết mình có của"], "Nói chậm cụm khoe của. Nghe thanh hỏi ở chữ của, rồi nhắc lại cả câu."],
        "14": [["quạt làm từ bẹ lá cọ", "đưa đầu sang hai bên để tỏ ý không", "một phần cơm nếp vo gọn trong tay"], "Thử nói lắc đầu khi làm động tác ấy, rồi nhắc lại cả câu."],
        "23": [["gạo dẻo thường dùng để đồ xôi", "thứ lá thường dùng để gói bánh chưng", "dùng một hình ảnh để gợi một ý nghĩa khác"], "Nói tượng trưng cho bầu trời thành hai nhịp, rồi nói liền một lần."],
        "25": [["không lên tiếng", "kim loại dùng để rèn", "lớn lên nhanh đến mức lạ thường"], "Nghe chữ sắt trong ngựa sắt và áo giáp sắt, rồi thử đọc cả câu."]
    };

    const labels = {
        vi: {
            kicker: "Atlas học tiếng Việt · Cùng Bé Lạc",
            title: "Nghe, chọn nghĩa, nói",
            listen: "▶ Nghe từ", replay: "▶ Nghe câu", reveal: "Xem đáp án", next: "Từ tiếp theo →",
            tryLine: "Thử nói một câu →", again: "Làm lại", pick: "Cụm từ vừa nghe có nghĩa gì?",
            retry: "Thử chọn cách giải nghĩa khác hoặc nghe lại nhé.", speak: "Đến lượt bạn nói",
            step: (n) => `Từ ${n} trong 3`,
            match: (picked, word) => `${picked ? "Đúng rồi!" : "Đây là đáp án."} ${word.vi} nghĩa là ${word.gloss}.`
        },
        en: {
            kicker: "Learning Atlas · With Little Lạc",
            title: "Listen, find it, say it",
            listen: "▶ Listen", replay: "▶ Hear the line", reveal: "Show me", next: "Next word →",
            tryLine: "Try a line →", again: "Start again", pick: "Which meaning matches what you heard?",
            retry: "Try another choice, or listen once more.", speak: "Your turn to speak",
            step: (n) => `Word ${n} of 3`,
            match: (picked, word) => `${picked ? "You heard it!" : "Here it is."} ${word.vi} means “${word.gloss}”.`
        },
        fr: {
            kicker: "Atlas d’apprentissage · Avec Little Lạc",
            title: "Écoutez, devinez, répétez",
            listen: "▶ Écouter", replay: "▶ Écouter la phrase", reveal: "Voir la réponse", next: "Mot suivant →",
            tryLine: "À vous de parler →", again: "Recommencer", pick: "Quel sens correspond à ce que vous entendez ?",
            retry: "Essayez une autre réponse ou écoutez de nouveau.", speak: "À vous de parler",
            step: (n) => `Mot ${n} sur 3`,
            match: (picked, word) => `${picked ? "Bien entendu !" : "Le voici."} ${word.vi} signifie « ${word.gloss} ».`
        }
    };

    function readCue(shell, id, vocab) {
        const cue = shell.querySelector(`[data-va-cue="${id}"]`);
        const vi = cue?.querySelector(vocab ? ".va-vocab-vi" : ".va-vi")?.textContent.trim();
        const gloss = cue?.querySelector(vocab ? ".va-vocab-en" : ".va-en")?.textContent.trim();
        return vi && gloss ? { id, vi, gloss } : null;
    }

    function build(shell, lang) {
        const spec = lessons[shell.dataset.vaLesson];
        if (!spec) return null;
        const [vocab, model, tipEn, tipFr] = spec;
        const words = vocab.map((number) => readCue(shell, "v" + number, true));
        const line = readCue(shell, "s" + model, false);
        if (!line || words.some((word) => !word)) return null;
        const viCopy = vietnamese[shell.dataset.vaLesson];
        if (lang === "vi") words.forEach((word, i) => { word.gloss = viCopy[0][i]; });
        const ui = labels[lang];
        const artUrl = `/images/books/previews/vol3-lesson-${String(shell.dataset.vaLesson).padStart(2, "0")}.jpg`;
        const rawTitle = shell.querySelector(".va-hero h1")?.textContent.replace(/\s+/g, " ").trim() || ui.title;
        const heroTitle = rawTitle.replace(/\s*\([^)]*\)\s*$/, "").trim();
        const pillTitle = heroTitle.length > 48 ? heroTitle.slice(0, 45).replace(/\s+\S*$/, "") + "…" : heroTitle;
        const stageBadge = lang === "vi" ? "🖼️ Tranh Minh Họa · Nghe & Ghép Nghĩa" : lang === "fr" ? "🖼️ Scène du Récit · Écouter & Associer" : "🖼️ Story Scene · Listen & Match";
        let index = 0;

        const card = document.createElement("section");
        card.id = "wia-war-room";
        card.className = "wia-card wia-learning";
        card.setAttribute("aria-labelledby", "wia-learning-title");
        card.innerHTML = `
            <header class="wia-head">
                <img class="wia-learning-emblem" src="/images/mascot/01_emblem_trong_dong.svg" alt="" width="48" height="48">
                <div class="wia-head-copy">
                    <p class="wia-kicker"></p>
                    <h2 class="wia-title" id="wia-learning-title"></h2>
                </div>
            </header>
            <div class="wia-body wia-learning-body">
                <div class="wia-stage">
                    <span class="wia-stage-badge">${stageBadge}</span>
                    <div class="wia-svg-host"></div>
                </div>
                <p class="wia-kicker" data-step tabindex="-1"></p>
                <p data-prompt></p>
                <div class="wia-learning-actions">
                    <button type="button" class="wia-btn is-active" data-listen></button>
                    <button type="button" class="wia-btn" data-reveal></button>
                </div>
                <div class="wia-quiz-opts" data-options></div>
                <p class="wia-learning-feedback" role="status"></p>
                <div data-model hidden>
                    <p class="wia-learning-phrase" lang="vi"></p>
                    <p class="wia-learning-gloss"></p>
                </div>
                <button type="button" class="wia-btn" data-next hidden></button>
            </div>`;
        const find = (selector) => card.querySelector(selector);
        const svgHost = find(".wia-svg-host");
        if (window.WavesAtlasComponents && typeof window.WavesAtlasComponents.framedScene === "function") {
            svgHost.innerHTML = window.WavesAtlasComponents.framedScene({
                label: heroTitle,
                topPill: pillTitle,
                footerNote: "",
                sceneHeight: 464,
                frames: [
                    { shape: "rect", x: 20, y: 50, w: 600, h: 400, src: artUrl, fx: 50, fy: 50, zoom: 1.0, aspectRatio: 1.5, accent: "gold" }
                ]
            });
        } else {
            svgHost.innerHTML = `<figure class="wia-learning-art-wrap"><img class="wia-learning-art" src="${artUrl}" alt=""></figure>`;
        }
        find(".wia-head .wia-kicker").textContent = ui.kicker;
        find(".wia-title").textContent = ui.title;
        const step = find("[data-step]");
        const prompt = find("[data-prompt]");
        const listen = find("[data-listen]");
        const reveal = find("[data-reveal]");
        const options = find("[data-options]");
        const feedback = find("[role=status]");
        const modelBox = find("[data-model]");
        const next = find("[data-next]");
        reveal.textContent = ui.reveal;
        find(".wia-learning-phrase").textContent = line.vi;
        find(".wia-learning-gloss").textContent = lang === "vi" ? "" : line.gloss;

        function answer(picked) {
            feedback.textContent = ui.match(picked, words[index]);
            feedback.dataset.state = "match";
            options.querySelectorAll("button").forEach((option) => {
                option.setAttribute("aria-disabled", "true");
                if (option.textContent === words[index].gloss) option.classList.add("is-right");
            });
            next.hidden = false;
            next.textContent = index < words.length - 1 ? ui.next : ui.tryLine;
            if (document.activeElement === reveal) next.focus();
            reveal.hidden = true;
        }

        function render() {
            const speaking = index === words.length;
            step.textContent = speaking ? ui.speak : ui.step(index + 1);
            prompt.textContent = speaking ? (lang === "vi" ? viCopy[1] : lang === "fr" ? tipFr : tipEn) : ui.pick;
            listen.textContent = speaking ? ui.replay : ui.listen;
            reveal.hidden = speaking;
            next.hidden = !speaking;
            next.textContent = ui.again;
            modelBox.hidden = !speaking;
            feedback.textContent = "";
            delete feedback.dataset.state;
            options.replaceChildren();
            if (speaking) return;

            // Vary answer positions between lessons without reordering on retries.
            const order = words.slice();
            const rotate = Number(shell.dataset.vaLesson) % words.length;
            order.push(...order.splice(0, rotate));
            order.forEach((word) => {
                const choice = document.createElement("button");
                choice.type = "button";
                choice.className = "wia-quiz-opt";
                choice.textContent = word.gloss;
                choice.addEventListener("click", () => {
                    if (!next.hidden) return;
                    if (word === words[index]) {
                        answer(true);
                    } else {
                        choice.classList.add("is-wrong");
                        feedback.textContent = ui.retry;
                        feedback.dataset.state = "retry";
                    }
                });
                options.append(choice);
            });
        }

        listen.addEventListener("click", () => {
            const cue = words[index] || line;
            shell.dispatchEvent(new CustomEvent("va:atlas-listen", { detail: cue.id }));
        });
        reveal.addEventListener("click", () => answer(false));
        next.addEventListener("click", () => {
            shell.dispatchEvent(new Event("va:atlas-stop"));
            index = index === words.length ? 0 : index + 1;
            render();
            step.focus();
        });
        render();
        return card;
    }

    window.WavesLearningAtlas = { hasLesson: (unit) => Boolean(lessons[unit]), build };
})();
