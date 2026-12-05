(function () {
    "use strict";

    var openingPoses = {
        "vol3:01": "18_badge_trong_dong_seal",
        vol3: "08_plain_curious_point",
        vol2: "04_emblem_temple_lantern",
        vol1: "14_culture_non_la",
        poetry: "16_culture_lotus_reading",
        learning: "07_plain_singing",
        kitchen: "15_culture_pho_bowl"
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

    window.WavesAtlasGuide = function (card, ctx) {
        var head = card.querySelector(".wia-head");
        var theme = ctx.vol;
        if (card.classList.contains("wia-learning")) theme = "learning";
        else if (card.querySelector(".wia-kitchen-content")) theme = "kitchen";
        var openingPose = openingPoses[ctx.key] || openingPoses[theme];
        if (!head || !openingPose) return;

        var poses = Object.assign(
            { welcome: openingPose, explore: "point", quiz: "think",
                correct: "discover", retry: "encourage", reveal: "read", listen: "sing" },
            themeExpressions[theme], storyExpressions[ctx.key], ctx.guide
        );
        var icon = document.createElement("img");
        icon.className = "wia-guide-icon";
        icon.alt = "Little Lạc";
        icon.width = 32;
        icon.height = 32;
        function showPose(moment) {
            var pose = expressions[poses[moment]] || poses[moment];
            var source = "/images/mascot/" + pose + ".svg";
            if (icon.getAttribute("src") !== source) icon.src = source;
        }
        showPose("welcome");
        var hud = card.querySelector(".wia-hud");
        var task = card.querySelector(".wia-learning [data-prompt], .wia-kitchen-step p");
        var question = card.querySelector(".wia-quiz-prompt");
        var quizOpen = false;

        function placeIcon() {
            var host = quizOpen ? question : hud ? hud.querySelector(".wia-brief") : task;
            if (!host || icon.parentElement === host) return;
            if (icon.parentElement) icon.parentElement.classList.remove("wia-narrated");
            host.classList.add("wia-narrated");
            host.prepend(icon);
        }

        placeIcon();
        var observed = hud || task;
        if (observed) {
            new MutationObserver(placeIcon).observe(observed, { childList: true, subtree: Boolean(hud) });
        }

        var stage = card.querySelector(".wia-sim-grid > .wia-stage");
        var tabs = head.querySelector(".wia-tabs");
        var hasVisualModes = stage && tabs;
        if (hasVisualModes) {
            card.classList.add("wia-map-wide");
            var toolbar = document.createElement("div");
            toolbar.className = "wia-map-toolbar";
            card.querySelector(".wia-body").after(toolbar);
            toolbar.append(tabs);

        }

        card.querySelectorAll("[data-wia-tab]").forEach(function (tab) {
            tab.addEventListener("click", function () {
                quizOpen = tab.dataset.wiaTab === "quiz";
                showPose(quizOpen ? "quiz" : "welcome");
                placeIcon();
                if (hasVisualModes) {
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
