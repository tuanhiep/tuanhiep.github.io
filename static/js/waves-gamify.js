/* Reusable Gamify Engine for Vietnamese Waves Demo & Companion Vault
 * Games:
 *  1) Algorithmic Lego Picture Mosaic Puzzle (zero-quota from original color artwork)
 *  2) Story Passage Sentence Ordering (5-10 sentences,Guided Numbers ON / Hard Mode Numbers OFF)
 */
(function () {
    "use strict";

    var CHEER_POOL = {
        en: [
            "Every small piece placed with patience reveals the whole picture!",
            "Vietnamese wisdom shines brightest when curiosity meets joy.",
            "Hoan hô! One thoughtful step at a time builds real mastery.",
            "Little Lạc is cheering for your bright mind and gentle persistence!"
        ],
        fr: [
            "Chaque pièce posée avec patience révèle la beauté du tableau entier !",
            "La sagesse vietnamienne rayonne quand la curiosité s’unit à la joie.",
            "Hoan hô ! Un pas attentif après l’autre mène à la maîtrise.",
            "Little Lạc applaudit votre esprit vif et votre belle persévérance !"
        ],
        vi: [
            "Từng mảnh ghép nhỏ xếp bằng sự kiên nhẫn sẽ mở ra cả bức tranh rạng rỡ!",
            "Trí tuệ dân gian tỏa sáng khi lòng ham học gặp niềm vui.",
            "Hoan hô! Mỗi bước vững vàng hôm nay làm nên nền tảng mai sau.",
            "Bé Lạc tung hoa chúc mừng sự tinh anh và bền bỉ của bạn!"
        ]
    };

    var STORY_ART_MAP = {
        "vol1:01": {
            art: "/images/books/previews/vol1-story-01.jpg",
            lesson: {
                en: "True charm shines through warmth and humility—let good deeds speak louder than any new shirt!",
                fr: "Le vrai charme vient de la simplicité et de la bienveillance, bien plus que d'un habit neuf !",
                vi: "Cái duyên bền lâu đến từ sự khiêm nhường và chân thành, chẳng cần phô trương áo mới hay lợn cưới!"
            }
        },
        "vol1:30": {
            art: "/images/books/previews/vol1-story-30.jpg",
            lesson: {
                en: "Like cheerful Bờm, wise hearts choose honest nourishment and freedom over heavy vanity traps.",
                fr: "Comme le joyeux Bờm, la sagesse préfère l'utilité réelle et la liberté aux promesses clinquantes.",
                vi: "Như Thằng Bờm cười vang với nắm xôi, sự tỉnh táo luôn chọn giá trị thật và lòng tự tại."
            }
        },
        "vol1:39": {
            art: "/images/books/previews/vol1-story-39.jpg",
            lesson: {
                en: "Look beyond cropped excuses—every choice stays connected to what waits at the other end of the rope!",
                fr: "Voyez toujours au-delà des demi-vérités : chaque acte reste lié à ce qui suit au bout de la corde.",
                vi: "Nhìn thấu trọn vẹn hai đầu sợi dây: trách nhiệm và sự thật không thể cắt xén nửa vời."
            }
        },
        "vol1:41": {
            art: "/images/books/previews/vol1-story-41.jpg",
            lesson: {
                en: "Grounded wisdom builds on what is real in hand rather than chasing flocks still flying through clouds.",
                fr: "La prudence bâtit sur ce que l'on tient vraiment, jamais sur des promesses qui volent dans les nuages.",
                vi: "Khôn ngoan là vững tay trên giá trị thật, chớ đánh cược vào đàn vịt còn bay giữa tầng mây."
            }
        },
        "vol2:01": {
            art: "/images/books/previews/vol2-myth-01.jpg",
            lesson: {
                en: "Bold effort clears breathing space—just as Thần Trụ Trời lifted the sky so mountains and rivers could bloom.",
                fr: "L'effort courageux ouvre l'horizon, comme Thần Trụ Trời élevant le ciel pour faire éclore monts et fleuves.",
                vi: "Ý chí lớn mở ra bầu trời cao rộng, như Thần Trụ Trời khai sơn lập địa cho non sông thành hình."
            }
        },
        "vol2:02": {
            art: "/images/books/previews/vol2-myth-02.jpg",
            lesson: {
                en: "From peaks to seas, Đồng Bào kinship reminds us our differences grow stronger through mutual care.",
                fr: "Des monts aux mers, l'esprit Đồng Bào unit nos différences dans l'entraide fraternelle.",
                vi: "Từ non cao đến biển rộng, hai tiếng Đồng Bào nhắc ta dù muôn phương vẫn chung một cội nguồn."
            }
        },
        "vol2:05": {
            art: "/images/books/previews/vol2-myth-05.jpg",
            lesson: {
                en: "Humility, gratitude, and everyday rice grains carry deeper majesty than the rarest royal jewel.",
                fr: "La gratitude envers la terre nourricière et le riz quotidien dépasse l'éclat de tous les joyaux.",
                vi: "Hạt gạo quê hương kết tinh lòng hiếu thảo quý giá hơn muôn vàn sơn hào hải vị."
            }
        },
        "vol2:25": {
            art: "/images/books/previews/vol2-myth-25.jpg",
            lesson: {
                en: "Quiet kindness and unstained integrity outlast every storm until truth blossoms anew like a golden thị fruit.",
                fr: "La bonté patiente et le cœur pur traversent chaque épreuve jusqu'à l'éclosion sereine de la vérité.",
                vi: "Lòng hiền hậu và sự bền bỉ lặng thầm luôn tìm được đường về, tỏa hương như quả thị vàng."
            }
        },
        "vol3:01": {
            art: "/images/books/previews/vol3-heroes-01.jpg",
            lesson: {
                en: "Cổ Loa teaches timeless strategy: weave local earth, water, and discipline together—yet never silence honest counsel.",
                fr: "Cổ Loa montre que l'ingéniosité multiplie les forces, à condition de toujours écouter les conseillers fidèles.",
                vi: "Thành Cổ Loa nhắc bài học nghìn năm: trí tuệ dựng thành cao hào sâu, nhưng sự tỉnh táo mới giữ vững cơ đồ."
            }
        },
        "vol3:07": {
            art: "/images/books/previews/vol3-heroes-07.jpg",
            lesson: {
                en: "Victory belongs to those who read the tides of time calmly and turn nature itself into a shield for peace.",
                fr: "La victoire sourit à ceux qui lisent patiemment le rythme des marées pour protéger leur foyer.",
                vi: "Thấu hiểu quy luật thủy triều và kiên định lòng dân giúp lấy ít thắng nhiều trên sông Bạch Đằng."
            }
        },
        "vol3:14": {
            art: "/images/books/previews/vol3-heroes-14.jpg",
            lesson: {
                en: "Before any battle begins, unity among generals, soldiers, and ordinary households is already half the triumph.",
                fr: "Avant même la bataille, l'union fraternelle des chefs et du peuple assure déjà la victoire.",
                vi: "Trên dưới một lòng, anh em hòa thuận chính là thành lũy vững chắc nhất bảo vệ non sông."
            }
        },
        "vol3:26": {
            art: "/images/books/previews/vol3-heroes-act2.jpg",
            lesson: {
                en: "Emperor Quang Trung matched lightning courage with deep reverence for learning and native culture.",
                fr: "L'empereur Quang Trung unissait une vitesse foudroyante à un profond respect pour l'éducation et le savoir.",
                vi: "Khí phách thần tốc đi cùng tấm lòng trọng hiền tài và mở mang chữ Nôm làm rạng danh nước Việt."
            }
        },
        "learn:01": {
            art: "/images/books/previews/vol3-lesson-01.jpg",
            lesson: {
                en: "Notice how Vietnamese folk humor uses playful exaggeration—every new phrase brings music and laughter!",
                fr: "Admirez la finesse de l'humour vietnamien : chaque nouveau mot porte un sourire et un rythme musical !",
                vi: "Học tiếng Việt qua chuyện cười dân gian giúp nhớ thanh điệu tự nhiên và vui vẻ hơn mỗi ngày!"
            }
        },
        "learn:14": {
            art: "/images/books/previews/vol3-lesson-14.jpg",
            lesson: {
                en: "Simple words like 'nắm xôi' and 'quạt mo' carry centuries of warmth, rhythm, and joyful folk philosophy!",
                fr: "Des mots simples comme « nắm xôi » ou « quạt mo » portent des siècles de sagesse joyeuse et chantante !",
                vi: "Những từ mộc mạc như 'nắm xôi', 'quạt mo' chứa trọn cả kho tàng triết lý an nhiên của ông cha!"
            }
        },
        "learn:23": {
            art: "/images/books/previews/vol2-myth-05.jpg",
            lesson: {
                en: "Mastering 'tròn' and 'vuông' connects Vietnamese tones directly to cultural harmony between Sky and Earth.",
                fr: "Maîtriser « tròn » et « vuông » relie directement les tons vietnamiens à l'harmonie entre Ciel et Terre.",
                vi: "Thuộc câu 'trời tròn đất vuông' là chạm vào hồn cốt ngôn ngữ và đạo hiếu nghìn đời của người Việt!"
            }
        },
        "learn:25": {
            art: "/images/books/previews/vol3-lesson-25.jpg",
            lesson: {
                en: "Like young Thánh Gióng growing tall in courage, every phrase you practice strengthens your voice!",
                fr: "Comme le jeune Thánh Gióng grandissant par courage, chaque phrase pratiquée renforce votre voix !",
                vi: "Như cậu bé làng Gióng vươn vai lớn dậy, từng câu tiếng Việt luyện đều đặn sẽ giúp bạn tiến bộ vượt bậc!"
            }
        },
        "kitchen:01": {
            art: "/images/books/vietnamese-kitchen-stories.jpg",
            isPortraitCover: true,
            lesson: {
                en: "Clear Hanoi phở broth begins with patience: blanch the bones clean first, then keep an open pot at a gentle 85–90°C bare simmer!",
                fr: "Un bouillon de phở limpide naît de la patience : blanchir les os d'abord, puis laisser frémir doucement à découvert entre 85 et 90 °C.",
                vi: "Nước dùng phở Hà Nội trong vắt như hổ phách đến từ sự kiên nhẫn: chần sạch xương rồi mở vung giữ lửa liu riu 85–90°C!"
            }
        },
        "proverbs:01": {
            art: "/images/books/vietnamese-proverbs-cadao.jpg",
            isPortraitCover: true,
            lesson: {
                en: "Six-eight lục bát verses act like a portable family library—carrying filial love and daily wisdom effortlessly across generations.",
                fr: "Les couplets lục bát (6–8) forment une bibliothèque orale portative qui transmet tendresse familiale et sagesse à travers les âges.",
                vi: "Nhịp thơ lục bát sáu-tám như thư viện bỏ túi của người Việt, chở nặng nghĩa tình cha mẹ và đạo lý làm người qua bao đời."
            }
        }
    };

    var UI_STRINGS = {
        en: {
            btnPlay: "🎮 Play",
            btnTitle: "Play story games (Picture Lego & Sentence Order)",
            hideBtn: "✕ Hide",
            hideAria: "Hide Play",
            kicker: "🎮 Interactive Story Studio · Learn Through Play",
            title: "Play & Remember the Story",
            tabLego: "🧩 Picture Lego",
            tabSeq: "📜 Order Sentences",
            legoLead: "Slide or click any two picture blocks to swap them back into the original story illustration.",
            grid3: "3×3 Gentle",
            grid4: "4×3 Challenge",
            peek: "👁️ Peek Art",
            peekHide: "🙈 Hide Art",
            reshuffle: "🔀 Shuffle",
            moves: "Moves",
            blocks: "Placed",
            seqLead: "Arrange the scrambled sentences from the story back into their natural flow.",
            seqGuided: "🔢 Clue Numbers: ON",
            seqHard: "🙈 Hard Mode: Numbers OFF",
            seqNewSlice: "🔀 New Excerpt",
            seqCheck: "✅ Check Order",
            seqUp: "Move sentence up",
            seqDown: "Move sentence down",
            seqProgress: function (ok, total) { return ok + " of " + total + " sentences in the right spot!"; },
            seqNeedFix: "Keep going — green slots are locked right; adjust the amber ones!",
            winHeadline: "Hoan Hô! Picture Complete!",
            seqWinHeadline: "Hoan Hô! Story Sequence Mastered!",
            nextToSeq: "Try Game 2: Order Sentences →",
            nextToLego: "Try Game 1: Picture Lego →",
            playAgain: "↻ Play Again",
            tileLabel: function (pos, total, selected) {
                return "Puzzle block " + (pos + 1) + " of " + total + (selected ? " (selected for swap)" : "");
            },
            footLeft: "Vietnamese Waves™ Gamify · Learn Through Play",
            footRight: "Complete either puzzle to unlock Little Lạc's Hoan Hô celebration!"
        },
        fr: {
            btnPlay: "🎮 Jouer",
            btnTitle: "Mini-jeux du récit (Puzzle Lego & Ordre des phrases)",
            hideBtn: "✕ Masquer",
            hideAria: "Masquer les jeux",
            kicker: "🎮 Atelier Ludique · Jeux du Récit",
            title: "Jouer & Retenir l’Histoire",
            tabLego: "🧩 Lego d’Image",
            tabSeq: "📜 Ordre des Phrases",
            legoLead: "Cliquez sur deux blocs ou glissez-les pour reconstituer l’illustration originale en couleurs.",
            grid3: "3×3 Doux",
            grid4: "4×3 Défi",
            peek: "👁️ Aperçu",
            peekHide: "🙈 Masquer",
            reshuffle: "🔀 Mélanger",
            moves: "Coups",
            blocks: "Bien placés",
            seqLead: "Remettez ces phrases du récit dans leur ordre narratif d’origine.",
            seqGuided: "🔢 Numéros d’aide : OUI",
            seqHard: "🙈 Mode Difficile : SANS Numéros",
            seqNewSlice: "🔀 Autre Extrait",
            seqCheck: "✅ Vérifier l’Ordre",
            seqUp: "Monter la phrase",
            seqDown: "Descendre la phrase",
            seqProgress: function (ok, total) { return ok + " sur " + total + " phrases bien placées !"; },
            seqNeedFix: "Continuez — les cartes vertes sont justes ; ajustez celles en ambre !",
            winHeadline: "Hoan Hô ! Tableau Reconstitué !",
            seqWinHeadline: "Hoan Hô ! Récit Reconstitué dans l’Ordre !",
            nextToSeq: "Jeu 2 : Ordre des Phrases →",
            nextToLego: "Jeu 1 : Lego d’Image →",
            playAgain: "↻ Rejouer",
            tileLabel: function (pos, total, selected) {
                return "Bloc " + (pos + 1) + " sur " + total + (selected ? " (sélectionné)" : "");
            },
            footLeft: "Vietnamese Waves™ Gamify · Apprendre en Jouant",
            footRight: "Terminez un jeu pour fêter la victoire avec Little Lạc !"
        },
        vi: {
            btnPlay: "🎮 Chơi Game",
            btnTitle: "Chơi trò chơi từ truyện (Ghép tranh Lego & Xếp câu)",
            hideBtn: "✕ Thu gọn",
            hideAria: "Thu gọn trò chơi",
            kicker: "🎮 Góc Vui Học · Trò Chơi Tương Tác",
            title: "Ghép Tranh & Xếp Mạch Truyện",
            tabLego: "🧩 Ghép Tranh Lego",
            tabSeq: "📜 Xếp Thứ Tự Câu",
            legoLead: "Chạm chọn hai mảnh ghép bất kỳ (hoặc kéo thả) để đưa bức tranh màu gốc trở về nguyên vẹn.",
            grid3: "3×3 Nhẹ nhàng",
            grid4: "4×3 Thử thách",
            peek: "👁️ Xem mẫu",
            peekHide: "🙈 Ẩn mẫu",
            reshuffle: "🔀 Xáo lại",
            moves: "Lượt đổi",
            blocks: "Đúng vị trí",
            seqLead: "Sắp xếp lại các câu trích từ truyện cho đúng mạch diễn biến ban đầu.",
            seqGuided: "🔢 Hiện số thứ tự: BẬT",
            seqHard: "🙈 Độ khó cao: ẨN số thứ tự",
            seqNewSlice: "🔀 Đổi đoạn khác",
            seqCheck: "✅ Kiểm tra thứ tự",
            seqUp: "Đưa câu lên trên",
            seqDown: "Đưa câu xuống dưới",
            seqProgress: function (ok, total) { return "Đã đúng " + ok + " / " + total + " câu!"; },
            seqNeedFix: "Gần xong rồi — các câu viền xanh đã đúng chỗ, hãy đảo lại các câu viền vàng!",
            winHeadline: "Hoan Hô! Bức Tranh Đã Liền Mạch!",
            seqWinHeadline: "Hoan Hô! Đã Xếp Đúng Mạch Truyện!",
            nextToSeq: "Sang Game 2: Xếp Câu →",
            nextToLego: "Về Game 1: Ghép Tranh Lego →",
            playAgain: "↻ Chơi lại",
            tileLabel: function (pos, total, selected) {
                return "Mảnh ghép " + (pos + 1) + "/" + total + (selected ? " (đang chọn)" : "");
            },
            footLeft: "Vietnamese Waves™ Gamify · Học Mà Chơi",
            footRight: "Hoàn thành trò chơi để cùng Bé Lạc tung hoa chúc mừng!"
        }
    };

    function esc(s) {
        return String(s || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    var VAULT_BOOK_LESSONS = {
        vol1: {
            en: "Vietnamese folk humor mirrors everyday choices with warmth, wit, and grounded common sense!",
            fr: "L’humour populaire vietnamien reflète nos choix quotidiens avec finesse, chaleur et bon sens !",
            vi: "Tiếng cười dân gian gửi gắm sự hóm hỉnh, tinh tế và triết lý sống sâu sắc của ông cha!"
        },
        vol2: {
            en: "Sacred legends preserve the courage, gratitude, and natural harmony woven into Vietnamese roots.",
            fr: "Les légendes sacrées préservent le courage, la gratitude et l’harmonie inscrits dans les racines du Vietnam.",
            vi: "Truyền thuyết nguồn cội giữ gìn lòng nhân hậu, nghĩa đồng bào và hồn thiêng non sông nước Việt."
        },
        learn: {
            en: "Every sentence you practice out loud tunes your ear deeper into Vietnam's living melody and 6 tones!",
            fr: "Chaque phrase pratiquée à voix haute accorde votre oreille à la mélodie vivante des 6 tons vietnamiens !",
            vi: "Mỗi câu thực hành đều đặn giúp bạn làm chủ thanh điệu và nhịp nói tiếng Việt tự nhiên hơn!"
        },
        vol3: {
            en: "Vietnamese history proves how unity, strategic foresight, and calm courage protect peace across generations.",
            fr: "L’histoire vietnamienne montre comment l’union, la stratégie et le courage serein protègent la paix.",
            vi: "Trang sử hào hùng nhắc ta sức mạnh của lòng dân đồng thuận, trí tuệ và khí phách quật cường!"
        },
        kitchen: {
            en: "Every traditional dish blends patience, family warmth, and balanced flavors across generations!",
            fr: "Chaque plat traditionnel unit patience, chaleur familiale et harmonie des saveurs à travers le temps !",
            vi: "Mỗi món ăn truyền thống là câu chuyện về sự khéo léo, gia phong và hương vị ấm áp quây quần!"
        },
        proverbs: {
            en: "Vietnamese proverbs and ca dao carry centuries of rhythm, poetry, and timeless family wisdom.",
            fr: "Proverbes et ca dao transmettent des siècles de rythme poétique et de sagesse familiale.",
            vi: "Tục ngữ và ca dao cô đọng bao kinh nghiệm ứng xử, tình quê hương và nét đẹp ngôn từ Việt!"
        }
    };

    function detectDemoSpec(doc) {
        var d = doc || document;
        var loc = (d.defaultView && d.defaultView.location) ? d.defaultView.location : window.location;
        var path = (loc.pathname || "").toLowerCase();
        var search = loc.search || "";
        var shell = d.querySelector(".va-shell");
        if (!shell) return null;

        var rawLesson = shell.getAttribute("data-va-lesson") || "01";
        var lesson = String(rawLesson).padStart(2, "0");
        var lessonNum = parseInt(lesson, 10) || 1;
        var isViQuery = new URLSearchParams(search).get("lang") === "vi";
        var isFr = /^\/(?:fr\/)?demo\/(?:contes-vietnamiens|mythes-vietnamiens|heros-vietnamiens|apprendre-le-vietnamien)/.test(path) ||
            /^\/(?:vtf|vmf|vhf|vaf|fr)\b/.test(path) ||
            (d.documentElement && d.documentElement.lang === "fr");
        var lang = isViQuery ? "vi" : (isFr ? "fr" : "en");

        var key = null;
        var vol = null;
        var isLearning = false;
        var artUrl = null;
        var isAspectWide = true;

        // 1) Public Demo pages (blog)
        if (/^\/demo\/(?:learn-vietnamese|apprendre-le-vietnamien)/.test(path)) {
            key = "learn:" + lesson; vol = "learn"; isLearning = true;
        } else if (/^\/demo\/(?:folk-tales|contes-vietnamiens)/.test(path)) {
            key = "vol1:" + lesson; vol = "vol1";
        } else if (/^\/demo\/(?:myths|mythes-vietnamiens)/.test(path)) {
            key = "vol2:" + lesson; vol = "vol2";
        } else if (/^\/demo\/(?:heroes|heros-vietnamiens)/.test(path)) {
            key = "vol3:" + lesson; vol = "vol3";
        } else if (/^\/demo\/kitchen-stories/.test(path)) {
            key = "kitchen:" + lesson; vol = "kitchen"; isAspectWide = false;
        } else if (/^\/demo\/proverbs-cadao/.test(path)) {
            key = "proverbs:" + lesson; vol = "proverbs"; isAspectWide = false;
        } else if (/^\/vtf?\//.test(path)) {
            key = "vol1:" + lesson; vol = "vol1";
            artUrl = "/images/story-art/vol1/" + lesson + ".jpg";
        } else if (/^\/vmf?\//.test(path)) {
            key = "vol2:" + lesson; vol = "vol2";
            artUrl = "/images/story-art/vol2/" + lesson + ".jpg";
        } else if (/^\/vaf?\//.test(path)) {
            key = "learn:" + lesson; vol = "learn"; isLearning = true;
            artUrl = "/images/story-art/learn/" + lesson + ".jpg";
        } else if (/^\/vhf?\//.test(path)) {
            key = "vol3:" + lesson; vol = "vol3";
            artUrl = "/images/story-art/vol3/" + lesson + ".jpg";
        } else if (/^\/vk\//.test(path)) {
            key = "kitchen:" + lesson; vol = "kitchen";
            artUrl = "/images/books/vietnamese-kitchen-stories.jpg";
            isAspectWide = false;
        } else if (/^\/vp\//.test(path)) {
            key = "proverbs:" + lesson; vol = "proverbs";
            artUrl = "/images/books/vietnamese-proverbs-cadao.jpg";
            isAspectWide = false;
        }

        if (!key || !vol) return null;

        var reg = STORY_ART_MAP[key];
        if (/^\/demo\//.test(path)) {
            if (!reg) return null;
            artUrl = reg.art;
        }
        var heroEl = shell.querySelector(".va-hero h1");
        var chapterTitle = heroEl ? heroEl.textContent.replace(/\s+/g, " ").trim() : "";

        return {
            shell: shell,
            key: key,
            vol: vol,
            lang: lang,
            isLearning: isLearning,
            chapterTitle: chapterTitle,
            spec: {
                art: artUrl,
                isPortraitCover: (reg && typeof reg.isPortraitCover === "boolean") ? reg.isPortraitCover : !isAspectWide,
                lesson: reg ? reg.lesson : null
            }
        };
    }

    function shuffleNonSolved(length, rng) {
        var r = rng || Math.random;
        var arr = [];
        var i;
        for (i = 0; i < length; i++) arr.push(i);
        if (length < 2) return arr;
        var tries = 0;
        do {
            for (i = arr.length - 1; i > 0; i--) {
                var j = Math.floor(r() * (i + 1));
                var tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
            var fixed = 0;
            for (i = 0; i < arr.length; i++) if (arr[i] === i) fixed++;
            tries++;
            if (fixed <= Math.floor(length / 3) && !isSolvedOrder(arr)) break;
        } while (tries < 20);
        if (isSolvedOrder(arr)) {
            var swapTmp = arr[0];
            arr[0] = arr[arr.length - 1];
            arr[arr.length - 1] = swapTmp;
        }
        return arr;
    }

    function isSolvedOrder(arr) {
        for (var i = 0; i < arr.length; i++) {
            if (arr[i] !== i) return false;
        }
        return arr.length > 0;
    }

    function extractPassage(shell, lang, isLearning, sliceOffset) {
        if (!shell) return { items: [], totalSlices: 1, sliceIdx: 0 };

        var rawItems = [];
        if (isLearning) {
            var rows = Array.from(shell.querySelectorAll(".va-transcript .va-row"));
            rawItems = rows.map(function (row, idx) {
                var viEl = row.querySelector(".va-vi");
                var enEl = row.querySelector(".va-en");
                var viText = viEl ? viEl.textContent.trim() : "";
                var glossText = enEl ? enEl.textContent.trim() : "";
                return viText ? { id: idx, primary: viText, gloss: glossText } : null;
            }).filter(Boolean);
        } else {
            var panes = Array.from(shell.querySelectorAll(".va-story-pane"));
            var wantedTrack = lang === "vi" ? "vi" : (lang === "fr" ? "fr" : "en");
            var targetPane = panes.find(function (pane) {
                return pane.querySelector('.va-para .va-sent[data-va-track="' + wantedTrack + '"]');
            }) || panes[0];
            if (targetPane) {
                var sentNodes = Array.from(targetPane.querySelectorAll(".va-para .va-sent[data-va-cue]"));
                sentNodes.forEach(function (node) {
                    var cue = node.getAttribute("data-va-cue") || "";
                    if (/_title$/.test(cue)) return;
                    var text = node.textContent.replace(/\s+/g, " ").trim();
                    if (!text) return;
                    if (rawItems.length && rawItems[rawItems.length - 1].primary.length < 24) {
                        rawItems[rawItems.length - 1].primary += " " + text;
                    } else if (text.length < 18 && rawItems.length) {
                        rawItems[rawItems.length - 1].primary += " " + text;
                    } else {
                        rawItems.push({ id: rawItems.length, primary: text, gloss: "" });
                    }
                });
                if (!rawItems.length) {
                    Array.from(targetPane.querySelectorAll(".va-para, p")).forEach(function (p) {
                        var t = p.textContent.replace(/\s+/g, " ").trim();
                        if (t) rawItems.push({ id: rawItems.length, primary: t, gloss: "" });
                    });
                }
            }
        }

        if (rawItems.length <= 7) {
            return {
                items: rawItems.map(function (it, idx) { return { origIdx: idx, primary: it.primary, gloss: it.gloss }; }),
                totalSlices: 1,
                sliceIdx: 0
            };
        }

        var winSize = Math.min(6, rawItems.length);
        var slices = [];
        for (var start = 0; start + winSize <= rawItems.length; start += winSize) {
            slices.push(rawItems.slice(start, start + winSize));
        }
        if (!slices.length) slices.push(rawItems.slice(0, winSize));
        var idx = Math.abs(sliceOffset || 0) % slices.length;
        return {
            items: slices[idx].map(function (it, i) { return { origIdx: i, primary: it.primary, gloss: it.gloss }; }),
            totalSlices: slices.length,
            sliceIdx: idx
        };
    }

    function pickCelebrationLesson(key, lang, rng, ctxMeta) {
        var entry = STORY_ART_MAP[key];
        var l = (lang === "fr" || lang === "vi") ? lang : "en";
        var richMap = (typeof window !== "undefined" && window.WAVES_GAMIFY_LESSONS) ? window.WAVES_GAMIFY_LESSONS : null;
        var mainMsg = (entry && entry.lesson && entry.lesson[l]) ||
            (richMap && richMap[key] && richMap[key][l]) ||
            "";
        if (!mainMsg && key) {
            var vol = key.split(":")[0];
            var volLesson = (VAULT_BOOK_LESSONS[vol] && VAULT_BOOK_LESSONS[vol][l]) || VAULT_BOOK_LESSONS.vol1[l];
            var chTitle = ctxMeta && ctxMeta.chapterTitle ? "«" + ctxMeta.chapterTitle + "» — " : "";
            mainMsg = chTitle + volLesson;
        }
        var pool = CHEER_POOL[l] || CHEER_POOL.en;
        var r = rng || Math.random;
        var bonus = pool[Math.floor(r() * pool.length)];
        return {
            storyLesson: mainMsg,
            encouragement: bonus
        };
    }

    function hasUnitGame(kind, unit) {
        var k = String(kind || "").replace(/f$/, "").toLowerCase();
        var num = parseInt(unit, 10) || 0;
        if (k === "vt") return num >= 1 && num <= 60;
        if (k === "vm") return num >= 1 && num <= 36;
        if (k === "va") return num >= 1 && num <= 30;
        if (k === "vh") return num >= 1 && num <= 30;
        return false;
    }

    function triggerCompanionCheer(shell, lang, message) {
        if (!shell) return;
        var lacImg = shell.querySelector("#va-lac-img") || shell.querySelector(".va-lac-img");
        var miniImg = shell.querySelector(".va-reader-row button img");
        var lacKicker = shell.querySelector("#va-lac-kicker") || shell.querySelector(".va-lac-kicker");
        var lacCaption = shell.querySelector("#va-lac-caption") || shell.querySelector(".va-lac-caption");
        var cheerSrc = "/images/mascot/20_plain_cheering_jump.svg";
        if (lacImg) lacImg.setAttribute("src", cheerSrc);
        if (miniImg) miniImg.setAttribute("src", cheerSrc);
        if (lacKicker) {
            lacKicker.textContent = lang === "vi" ? "🎉 HOAN HÔ! CHIẾN THẮNG!" : lang === "fr" ? "🎉 HOAN HÔ ! BRAVO !" : "🎉 HOAN HÔ CHEER!";
        }
        if (lacCaption && message) {
            lacCaption.textContent = message;
        }
    }

    function placeGamifyCard(shell, card) {
        var atlas = shell.querySelector("#wia-war-room");
        if (atlas && atlas.parentNode) {
            atlas.parentNode.insertBefore(card, atlas);
            return;
        }
        var companion = shell.querySelector(".va-lac-companion");
        var dock = shell.querySelector(".va-dock");
        var anchor = companion && companion.parentElement !== dock ? companion.parentElement : dock;
        anchor = anchor || shell.querySelector(".va-story-pane");
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(card, anchor);
        else shell.appendChild(card);
    }

    function mount(doc) {
        var d = doc || document;
        var ctx = detectDemoSpec(d);
        if (!ctx) return null;
        if (d.getElementById("wia-gamify-room")) return d.getElementById("wia-gamify-room");

        var shell = ctx.shell;
        var lang = ctx.lang;
        var ui = UI_STRINGS[lang] || UI_STRINGS.en;
        var controls = shell.querySelector(".va-listening-controls") || shell.querySelector(".va-toolbar");
        if (!controls) return null;

        var btn = d.createElement("button");
        btn.type = "button";
        btn.className = "va-btn";
        btn.setAttribute("data-va-gamify", "true");
        btn.setAttribute("aria-controls", "wia-gamify-room");
        btn.setAttribute("aria-expanded", "false");
        btn.title = ui.btnTitle;
        btn.textContent = ui.btnPlay;

        var existingAtlasBtn = controls.querySelector('[aria-controls="wia-war-room"]');
        if (existingAtlasBtn) {
            controls.insertBefore(btn, existingAtlasBtn);
        } else {
            controls.appendChild(btn);
        }

        var card = d.createElement("section");
        card.id = "wia-gamify-room";
        card.className = "wia-card wia-gamify";
        card.hidden = true;
        card.lang = lang;
        card.setAttribute("aria-label", ui.title);

        card.innerHTML =
            '<div class="wia-head">' +
            '<div class="wia-head-copy"><p class="wia-kicker">' + esc(ui.kicker) + '</p><h2 class="wia-title">' + esc(ui.title) + "</h2></div>" +
            '<button type="button" class="wia-head-close" data-wgm-close aria-controls="wia-gamify-room" aria-label="' + esc(ui.hideAria) + '" title="' + esc(ui.hideAria) + '">' + esc(ui.hideBtn) + "</button>" +
            "</div>" +
            '<div class="wia-body wgm-body">' +
            '<div class="wia-panel" data-wgm-panel="lego"></div>' +
            '<div class="wia-panel" data-wgm-panel="seq" hidden></div>' +
            "</div>" +
            '<div class="wia-tabs" role="tablist" aria-label="' + esc(ui.title) + '">' +
            '<button type="button" class="wia-tab is-active" role="tab" aria-selected="true" data-wgm-tab="lego">' + esc(ui.tabLego) + "</button>" +
            '<button type="button" class="wia-tab" role="tab" aria-selected="false" data-wgm-tab="seq">' + esc(ui.tabSeq) + "</button>" +
            "</div>" +
            '<div class="wia-foot"><span><strong>' + esc(ui.footLeft) + "</strong></span><span>" + esc(ui.footRight) + "</span></div>";

        placeGamifyCard(shell, card);

        var activeTab = "lego";
        var legoPanel = card.querySelector('[data-wgm-panel="lego"]');
        var seqPanel = card.querySelector('[data-wgm-panel="seq"]');
        var tabs = Array.from(card.querySelectorAll("[data-wgm-tab]"));

        function switchTab(next) {
            activeTab = next;
            tabs.forEach(function (t) {
                var on = t.getAttribute("data-wgm-tab") === activeTab;
                t.classList.toggle("is-active", on);
                t.setAttribute("aria-selected", on ? "true" : "false");
            });
            legoPanel.hidden = activeTab !== "lego";
            seqPanel.hidden = activeTab !== "seq";
        }
        tabs.forEach(function (t) {
            t.addEventListener("click", function () { switchTab(t.getAttribute("data-wgm-tab")); });
        });

        function setGamifyOpen(open, shouldScroll) {
            card.hidden = !open;
            btn.classList.toggle("is-active", open);
            btn.setAttribute("aria-expanded", String(open));
            if (shouldScroll && open && typeof card.scrollIntoView === "function") {
                card.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
        btn.addEventListener("click", function () { setGamifyOpen(card.hidden, true); });
        var closeBtn = card.querySelector("[data-wgm-close]");
        if (closeBtn) {
            closeBtn.addEventListener("click", function () { setGamifyOpen(false, false); });
        }
        if ((window.location.search || "").indexOf("gamify=1") !== -1 || window.location.hash === "#gamify") {
            setGamifyOpen(true, false);
        }

        // -------------------- GAME 1: LEGO PICTURE MOSAIC --------------------
        var legoState = {
            cols: 3,
            rows: 3,
            order: shuffleNonSolved(9),
            selectedSlot: null,
            moves: 0,
            peek: false,
            solved: false,
            winMsg: null
        };

        function resetLego(cols, rows) {
            legoState.cols = cols;
            legoState.rows = rows;
            legoState.order = shuffleNonSolved(cols * rows);
            legoState.selectedSlot = null;
            legoState.moves = 0;
            legoState.solved = false;
            legoState.winMsg = null;
            renderLego();
        }

        function swapLegoSlots(a, b) {
            if (legoState.solved || a === b || a < 0 || b < 0) return;
            var tmp = legoState.order[a];
            legoState.order[a] = legoState.order[b];
            legoState.order[b] = tmp;
            legoState.selectedSlot = null;
            legoState.moves += 1;
            if (isSolvedOrder(legoState.order)) {
                legoState.solved = true;
                legoState.winMsg = pickCelebrationLesson(ctx.key, lang, null, ctx);
                triggerCompanionCheer(shell, lang, legoState.winMsg.storyLesson);
            }
            renderLego();
        }

        function renderLego() {
            var total = legoState.cols * legoState.rows;
            var placed = 0;
            for (var k = 0; k < total; k++) if (legoState.order[k] === k) placed++;

            var tilesHtml = legoState.order.map(function (pieceId, slotIdx) {
                var oc = pieceId % legoState.cols;
                var or = Math.floor(pieceId / legoState.cols);
                var bgX = legoState.cols > 1 ? (oc / (legoState.cols - 1)) * 100 : 0;
                var bgY = legoState.rows > 1 ? (or / (legoState.rows - 1)) * 100 : 0;
                var sel = legoState.selectedSlot === slotIdx;
                var match = pieceId === slotIdx;
                return '<button type="button" class="wgm-tile' +
                    (sel ? " is-selected" : "") +
                    (match && !legoState.solved ? " is-matched" : "") +
                    '" data-slot="' + slotIdx + '" draggable="' + (!legoState.solved ? "true" : "false") + '" ' +
                    'aria-label="' + esc(ui.tileLabel(slotIdx, total, sel)) + '" ' +
                    'aria-pressed="' + (sel ? "true" : "false") + '" ' +
                    'style="background-image:url(\'' + esc(ctx.spec.art) + '\');' +
                    "background-size:" + (legoState.cols * 100) + "% " + (legoState.rows * 100) + "%;" +
                    "background-position:" + bgX.toFixed(3) + "% " + bgY.toFixed(3) + '%;">' +
                    (!legoState.solved ? '<span class="wgm-stud" aria-hidden="true">' + (pieceId + 1) + "</span>" : "") +
                    "</button>";
            }).join("");

            var cheerHtml = legoState.solved && legoState.winMsg
                ? '<div class="wgm-cheer-box" role="status" aria-live="polite">' +
                  '<img class="wgm-cheer-lac" src="/images/mascot/20_plain_cheering_jump.svg" alt="Little Lạc cheering">' +
                  '<div class="wgm-cheer-copy">' +
                  '<p class="wgm-cheer-title">🎉 ' + esc(ui.winHeadline) + "</p>" +
                  '<p class="wgm-cheer-lesson">' + esc(legoState.winMsg.storyLesson) + "</p>" +
                  '<p class="wgm-cheer-spark">✨ ' + esc(legoState.winMsg.encouragement) + "</p>" +
                  '<div class="wia-btn-row">' +
                  '<button type="button" class="wia-btn is-active" data-wgm-action="reshuffle">' + esc(ui.playAgain) + "</button>" +
                  "</div></div></div>"
                : "";

            legoPanel.innerHTML =
                '<div class="wgm-bar">' +
                '<p class="wgm-lead">' + esc(ui.legoLead) + "</p>" +
                '<div class="wgm-controls">' +
                '<button type="button" class="wia-btn' + (legoState.cols === 3 ? " is-active" : "") + '" data-wgm-grid="3x3">' + esc(ui.grid3) + "</button>" +
                '<button type="button" class="wia-btn' + (legoState.cols === 4 ? " is-active" : "") + '" data-wgm-grid="4x3">' + esc(ui.grid4) + "</button>" +
                '<button type="button" class="wia-btn' + (legoState.peek ? " is-active" : "") + '" data-wgm-action="peek">' + esc(legoState.peek ? ui.peekHide : ui.peek) + "</button>" +
                '<button type="button" class="wia-btn" data-wgm-action="reshuffle">' + esc(ui.reshuffle) + "</button>" +
                "</div></div>" +
                '<div class="wgm-stats">' +
                '<span class="wia-pill">' + esc(ui.moves) + ": <strong>" + legoState.moves + "</strong></span>" +
                '<span class="wia-pill">' + esc(ui.blocks) + ": <strong>" + placed + " / " + total + "</strong></span>" +
                "</div>" +
                '<div class="wgm-stage-wrap">' +
                '<div class="wgm-lego-grid' + (legoState.solved ? " is-solved" : "") + (ctx.spec.isPortraitCover ? " is-cover-aspect" : "") + '" style="--wgm-cols:' + legoState.cols + ';--wgm-rows:' + legoState.rows + ';">' +
                tilesHtml +
                "</div>" +
                (legoState.peek ? '<div class="wgm-peek-box"><img src="' + esc(ctx.spec.art) + '" alt="Original story artwork preview"></div>' : "") +
                "</div>" +
                cheerHtml;

            legoPanel.querySelectorAll("[data-wgm-grid]").forEach(function (gBtn) {
                gBtn.addEventListener("click", function () {
                    var mode = gBtn.getAttribute("data-wgm-grid");
                    if (mode === "4x3") resetLego(4, 3);
                    else resetLego(3, 3);
                });
            });
            legoPanel.querySelectorAll("[data-wgm-action]").forEach(function (aBtn) {
                aBtn.addEventListener("click", function () {
                    var act = aBtn.getAttribute("data-wgm-action");
                    if (act === "peek") { legoState.peek = !legoState.peek; renderLego(); }
                    else if (act === "reshuffle") resetLego(legoState.cols, legoState.rows);
                });
            });
            legoPanel.querySelectorAll("[data-wgm-next]").forEach(function (nBtn) {
                nBtn.addEventListener("click", function () { switchTab(nBtn.getAttribute("data-wgm-next")); });
            });

            var dragFrom = null;
            legoPanel.querySelectorAll(".wgm-tile").forEach(function (tile) {
                var slot = Number(tile.getAttribute("data-slot"));
                tile.addEventListener("click", function () {
                    if (legoState.solved) return;
                    if (legoState.selectedSlot === null) {
                        legoState.selectedSlot = slot;
                        renderLego();
                    } else if (legoState.selectedSlot === slot) {
                        legoState.selectedSlot = null;
                        renderLego();
                    } else {
                        swapLegoSlots(legoState.selectedSlot, slot);
                    }
                });
                tile.addEventListener("dragstart", function (e) {
                    dragFrom = slot;
                    if (e.dataTransfer) {
                        e.dataTransfer.effectAllowed = "move";
                        e.dataTransfer.setData("text/plain", String(slot));
                    }
                });
                tile.addEventListener("dragover", function (e) {
                    if (!legoState.solved) e.preventDefault();
                });
                tile.addEventListener("drop", function (e) {
                    e.preventDefault();
                    var src = dragFrom !== null ? dragFrom : Number(e.dataTransfer && e.dataTransfer.getData("text/plain"));
                    dragFrom = null;
                    if (!isNaN(src) && src !== slot) swapLegoSlots(src, slot);
                });
            });
        }

        // -------------------- GAME 2: SENTENCE ORDERING --------------------
        var seqState = {
            sliceIdx: 0,
            hideNumbers: false,
            checked: false,
            solved: false,
            winMsg: null,
            selectedPos: null,
            data: null,
            order: []
        };

        function loadSeqSlice(sliceIdx) {
            var extracted = extractPassage(shell, lang, ctx.isLearning, sliceIdx);
            seqState.sliceIdx = extracted.sliceIdx;
            seqState.data = extracted;
            seqState.order = shuffleNonSolved(extracted.items.length);
            seqState.checked = false;
            seqState.solved = false;
            seqState.winMsg = null;
            seqState.selectedPos = null;
            renderSeq();
        }

        function moveSeqSlot(from, to) {
            if (seqState.solved || from === to || to < 0 || to >= seqState.order.length) return;
            var item = seqState.order.splice(from, 1)[0];
            seqState.order.splice(to, 0, item);
            seqState.selectedPos = null;
            seqState.checked = false;
            renderSeq();
        }

        function swapSeqSlots(a, b) {
            if (seqState.solved || a === b || a < 0 || b < 0) return;
            var tmp = seqState.order[a];
            seqState.order[a] = seqState.order[b];
            seqState.order[b] = tmp;
            seqState.selectedPos = null;
            seqState.checked = false;
            renderSeq();
        }

        function checkSeqOrder() {
            seqState.checked = true;
            if (isSolvedOrder(seqState.order)) {
                seqState.solved = true;
                seqState.winMsg = pickCelebrationLesson(ctx.key, lang, null, ctx);
                triggerCompanionCheer(shell, lang, seqState.winMsg.storyLesson);
            }
            renderSeq();
        }

        function renderSeq() {
            var items = (seqState.data && seqState.data.items) || [];
            var total = items.length;
            var okCount = 0;
            for (var i = 0; i < seqState.order.length; i++) if (seqState.order[i] === i) okCount++;

            var listHtml = seqState.order.map(function (origPos, slotPos) {
                var entry = items[origPos];
                var rightHere = origPos === slotPos;
                var sel = seqState.selectedPos === slotPos;
                var showNum = !seqState.hideNumbers || seqState.solved;
                return '<li class="wgm-seq-item' +
                    (sel ? " is-selected" : "") +
                    (seqState.checked ? (rightHere ? " is-ok" : " is-warn") : "") +
                    '" data-seq-pos="' + slotPos + '" draggable="' + (!seqState.solved ? "true" : "false") + '">' +
                    (showNum ? '<span class="wgm-seq-num">#' + (entry.origIdx + 1) + "</span>" : '<span class="wgm-seq-grip" aria-hidden="true">⋮⋮</span>') +
                    '<button type="button" class="wgm-seq-text" data-seq-pick="' + slotPos + '" aria-pressed="' + (sel ? "true" : "false") + '">' +
                    '<span>' + esc(entry.primary) + "</span>" +
                    (entry.gloss && showNum ? '<small class="wgm-seq-gloss">' + esc(entry.gloss) + "</small>" : "") +
                    "</button>" +
                    '<div class="wgm-seq-arrows">' +
                    '<button type="button" class="wgm-arrow-btn" data-seq-move="-1" data-seq-at="' + slotPos + '" aria-label="' + esc(ui.seqUp) + '"' + (slotPos === 0 || seqState.solved ? " disabled" : "") + ">↑</button>" +
                    '<button type="button" class="wgm-arrow-btn" data-seq-move="1" data-seq-at="' + slotPos + '" aria-label="' + esc(ui.seqDown) + '"' + (slotPos === seqState.order.length - 1 || seqState.solved ? " disabled" : "") + ">↓</button>" +
                    "</div></li>";
            }).join("");

            var statusHtml = seqState.checked && !seqState.solved
                ? '<p class="wgm-seq-status" role="status" aria-live="polite"><strong>' + esc(ui.seqProgress(okCount, total)) + "</strong> " + esc(ui.seqNeedFix) + "</p>"
                : "";

            var cheerHtml = seqState.solved && seqState.winMsg
                ? '<div class="wgm-cheer-box" role="status" aria-live="polite">' +
                  '<img class="wgm-cheer-lac" src="/images/mascot/20_plain_cheering_jump.svg" alt="Little Lạc cheering">' +
                  '<div class="wgm-cheer-copy">' +
                  '<p class="wgm-cheer-title">🎉 ' + esc(ui.seqWinHeadline) + "</p>" +
                  '<p class="wgm-cheer-lesson">' + esc(seqState.winMsg.storyLesson) + "</p>" +
                  '<p class="wgm-cheer-spark">✨ ' + esc(seqState.winMsg.encouragement) + "</p>" +
                  '<div class="wia-btn-row">' +
                  '<button type="button" class="wia-btn is-active" data-wgm-seq="replay">' + esc(ui.playAgain) + "</button>" +
                  "</div></div></div>"
                : "";

            seqPanel.innerHTML =
                '<div class="wgm-bar">' +
                '<p class="wgm-lead">' + esc(ui.seqLead) + "</p>" +
                '<div class="wgm-controls">' +
                '<button type="button" class="wia-btn' + (seqState.hideNumbers ? " is-action" : " is-active") + '" data-wgm-seq="toggle-num" aria-pressed="' + (seqState.hideNumbers ? "true" : "false") + '">' + esc(seqState.hideNumbers ? ui.seqHard : ui.seqGuided) + "</button>" +
                (seqState.data.totalSlices > 1 ? '<button type="button" class="wia-btn" data-wgm-seq="new-slice">' + esc(ui.seqNewSlice) + "</button>" : "") +
                '<button type="button" class="wia-btn is-active" data-wgm-seq="check">' + esc(ui.seqCheck) + "</button>" +
                '<button type="button" class="wia-btn" data-wgm-seq="replay">' + esc(ui.reshuffle) + "</button>" +
                "</div></div>" +
                '<ol class="wgm-seq-list' + (seqState.solved ? " is-solved" : "") + '">' + listHtml + "</ol>" +
                statusHtml +
                cheerHtml;

            seqPanel.querySelectorAll("[data-wgm-seq]").forEach(function (sBtn) {
                sBtn.addEventListener("click", function () {
                    var act = sBtn.getAttribute("data-wgm-seq");
                    if (act === "toggle-num") { seqState.hideNumbers = !seqState.hideNumbers; renderSeq(); }
                    else if (act === "new-slice") loadSeqSlice(seqState.sliceIdx + 1);
                    else if (act === "check") checkSeqOrder();
                    else if (act === "replay") loadSeqSlice(seqState.sliceIdx);
                });
            });
            seqPanel.querySelectorAll("[data-wgm-next]").forEach(function (nBtn) {
                nBtn.addEventListener("click", function () { switchTab(nBtn.getAttribute("data-wgm-next")); });
            });
            seqPanel.querySelectorAll("[data-seq-pick]").forEach(function (pBtn) {
                pBtn.addEventListener("click", function () {
                    if (seqState.solved) return;
                    var pos = Number(pBtn.getAttribute("data-seq-pick"));
                    if (seqState.selectedPos === null) { seqState.selectedPos = pos; renderSeq(); }
                    else if (seqState.selectedPos === pos) { seqState.selectedPos = null; renderSeq(); }
                    else swapSeqSlots(seqState.selectedPos, pos);
                });
            });
            seqPanel.querySelectorAll("[data-seq-move]").forEach(function (mBtn) {
                mBtn.addEventListener("click", function () {
                    var pos = Number(mBtn.getAttribute("data-seq-at"));
                    var delta = Number(mBtn.getAttribute("data-seq-move"));
                    moveSeqSlot(pos, pos + delta);
                });
            });

            var dragPos = null;
            seqPanel.querySelectorAll(".wgm-seq-item").forEach(function (rowEl) {
                var pos = Number(rowEl.getAttribute("data-seq-pos"));
                rowEl.addEventListener("dragstart", function (e) {
                    dragPos = pos;
                    if (e.dataTransfer) {
                        e.dataTransfer.effectAllowed = "move";
                        e.dataTransfer.setData("text/plain", String(pos));
                    }
                });
                rowEl.addEventListener("dragover", function (e) {
                    if (!seqState.solved) e.preventDefault();
                });
                rowEl.addEventListener("drop", function (e) {
                    e.preventDefault();
                    var src = dragPos !== null ? dragPos : Number(e.dataTransfer && e.dataTransfer.getData("text/plain"));
                    dragPos = null;
                    if (!isNaN(src) && src !== pos) swapSeqSlots(src, pos);
                });
            });
        }

        renderLego();
        loadSeqSlice(0);
        return card;
    }

    window.WavesGamify = Object.freeze({
        STORY_ART_MAP: STORY_ART_MAP,
        CHEER_POOL: CHEER_POOL,
        UI_STRINGS: UI_STRINGS,
        detectDemoSpec: detectDemoSpec,
        shuffleNonSolved: shuffleNonSolved,
        isSolvedOrder: isSolvedOrder,
        extractPassage: extractPassage,
        pickCelebrationLesson: pickCelebrationLesson,
        hasUnitGame: hasUnitGame,
        mount: mount
    });

    if (typeof document !== "undefined") {
        if (document.readyState === "complete") {
            mount(document);
        } else {
            document.addEventListener("DOMContentLoaded", function () { mount(document); });
        }
    }
})();
