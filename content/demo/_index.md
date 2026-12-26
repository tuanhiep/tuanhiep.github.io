---
title: "Vietnamese Waves™ — Free Audio Companion Demos"
description: "Try 36 free bilingual Vietnamese-English & French-Vietnamese folktales, sacred myths, historical epics, and beginner lessons with Northern & Southern Vietnamese audio, interactive Atlas, and puzzle games."
cleanHub: true
ShowToc: false
outputs:
  - HTML
robotsNoIndex: false
---

<style>
.demo-toolbar {
display: flex;
flex-direction: column;
align-items: stretch;
gap: 0.7rem;
margin: 0 0 1.25rem;
padding: 0.9rem 1rem;
border: 1px solid var(--border);
border-radius: 14px;
background: var(--entry);
}
.demo-lang-tabs {
display: flex;
flex-wrap: wrap;
gap: 0.45rem;
}
.demo-tab {
appearance: none;
border: 1px solid var(--border);
background: var(--theme);
color: var(--primary);
border-radius: 999px;
padding: 0.4rem 0.85rem;
font: inherit;
font-size: 0.85rem;
font-weight: 600;
cursor: pointer;
transition: all 0.14s ease;
}
.demo-tab:hover {
border-color: #b45309;
color: #b45309;
}
.demo-tab.is-active {
background: #1e293b;
border-color: #1e293b;
color: #ffffff;
}
:root[data-theme="dark"] .demo-tab.is-active {
background: #f59e0b;
border-color: #f59e0b;
color: #0f172a;
}
.demo-search-wrap {
position: relative;
width: 100%;
max-width: 100%;
flex: 0 0 auto;
}
.demo-search {
width: 100%;
box-sizing: border-box;
height: 38px;
padding: 0.4rem 2.1rem 0.4rem 0.85rem;
border: 1px solid var(--border);
border-radius: 999px;
background: var(--theme);
color: var(--primary);
font: inherit;
font-size: 0.88rem;
outline: none;
transition: border-color 0.14s ease, box-shadow 0.14s ease;
}
.demo-search:focus {
border-color: #b45309;
box-shadow: 0 0 0 3px rgba(180, 83, 9, 0.14);
}
.demo-clear {
position: absolute;
right: 8px;
top: 50%;
transform: translateY(-50%);
border: 0;
background: transparent;
color: var(--secondary);
font-size: 0.95rem;
cursor: pointer;
padding: 0.15rem 0.35rem;
line-height: 1;
}
.demo-clear[hidden] { display: none; }
.demo-section-head {
display: flex;
align-items: baseline;
justify-content: space-between;
flex-wrap: wrap;
gap: 0.4rem;
margin: 1.5rem 0 0.75rem;
padding-bottom: 0.4rem;
border-bottom: 2px solid var(--border);
}
.demo-section-head h2 {
margin: 0;
font-size: 1.2rem;
color: var(--primary);
}
.demo-section-head span {
font-size: 0.82rem;
color: var(--secondary);
font-weight: 600;
}
.demo-group-grid {
display: grid;
gap: 1.05rem;
}
.demo-empty {
padding: 1.6rem 1.2rem;
text-align: center;
border: 1px dashed var(--border);
border-radius: 14px;
color: var(--secondary);
margin: 1rem 0;
}
.demo-empty[hidden] { display: none; }
.demo-lang-group[hidden],
.va-book-promo[hidden] { display: none !important; }
.demo-nl-wrap .va-nl-row {
display: flex;
flex-wrap: nowrap;
gap: 0;
padding: 3px;
border: 1px solid var(--border);
border-radius: 10px;
background: var(--theme);
}
.demo-nl-wrap .va-nl-row:focus-within {
border-color: #b45309;
box-shadow: 0 0 0 3px rgba(180, 83, 9, 0.14);
}
.demo-nl-wrap .va-nl-input {
flex: 1 1 auto;
min-width: 0;
border: 0;
background: transparent;
box-shadow: none;
outline: none;
min-height: 38px;
}
.demo-nl-wrap .va-nl-submit {
flex: 0 0 148px;
width: 148px;
min-height: 38px;
border-radius: 7px;
white-space: nowrap;
}
@media (max-width: 600px) {
.demo-search-wrap { max-width: 100%; flex-basis: 100%; }
.demo-nl-wrap .va-nl-row { flex-direction: column; padding: 0; border: 0; background: transparent; gap: 0.4rem; }
.demo-nl-wrap .va-nl-input { width: 100%; border: 1px solid var(--border); background: var(--theme); }
.demo-nl-wrap .va-nl-submit { width: 100%; flex: 0 0 auto; }
}
</style>
<div class="va-shell" id="demo-catalog">
<header class="va-hero">
<p class="va-kicker"><span aria-hidden="true">🪷</span> Interactive Synced Bilingual Audio · Northern &amp; Southern Vietnamese</p>
<h1>Try 36 Curated Bilingual Chapters Free</h1>
<p class="va-vi-subtitle">Experience sentence-synced Northern &amp; Southern Vietnamese narration (0.75×–1.15×), interactive Cultural Story Atlases, and 3 Gamify games (Picture Lego, Order Sentences &amp; Word Hunt) before unlocking each complete collector edition.</p>
<div class="va-group" style="margin-top:0.9rem;">
<a class="va-btn" href="https://www.youtube.com/@VietnameseWaves" target="_blank" rel="noopener" style="text-decoration:none;">📺 Watch Video Stories on @VietnameseWaves</a>
<a class="va-btn" href="/books/" style="text-decoration:none;">🪷 Browse All Editions</a>
</div>
</header>
<div class="demo-toolbar" role="region" aria-label="Filter and search book demos">
<div class="demo-lang-tabs" role="group" aria-label="Language edition filter">
<button type="button" class="demo-tab is-active" data-demo-lang="all" aria-pressed="true">🪷 All Books (9)</button>
<button type="button" class="demo-tab" data-demo-lang="en" aria-pressed="false">🇬🇧 English &amp; Tiếng Việt (5)</button>
<button type="button" class="demo-tab" data-demo-lang="fr" aria-pressed="false">🇫🇷 Français &amp; Tiếng Việt (4)</button>
</div>
<div class="demo-search-wrap">
<input type="search" id="demo-search-input" class="demo-search" placeholder="Search book or story title (e.g. Tết, Bom, Myths)..." aria-label="Search book or story title" autocomplete="off" />
<button type="button" id="demo-search-clear" class="demo-clear" aria-label="Clear search" hidden>✕</button>
</div>
</div>
<p id="demo-empty" class="demo-empty" hidden>No matching books or stories found. Try another keyword or switch back to <strong>All Books (9)</strong>.</p>
<section class="demo-lang-group" data-group-lang="en" aria-label="English and Vietnamese Demos">
<div class="demo-section-head">
<h2>🇬🇧 English &amp; Tiếng Việt</h2>
<span data-group-count="en">5 books · 20 free chapters</span>
</div>
<div class="demo-group-grid">
<section class="va-book-promo" data-book-lang="en" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/learn-vietnamese-stories.jpg" alt="Learn Vietnamese Through Timeless Stories cover" loading="lazy">
<div><strong>Learn Vietnamese Through Timeless Stories</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Learn Vietnamese Audio Companion · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/books/learn-vietnamese/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLOR1tbt6SRuI" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.com/dp/B0HTKD3MQK" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Unlock Full Book on Amazon →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/learn-vietnamese/" style="text-decoration:none;">🎧 #01 · Lesson 1: The Prized Pig &amp; The...</a>
<a class="va-btn" href="/demo/learn-vietnamese-14/" style="text-decoration:none;">🎧 #14 · Lesson 14: Bờm And The Rich Man...</a>
<a class="va-btn" href="/demo/learn-vietnamese-23/" style="text-decoration:none;">🎧 #23 · Lesson 23: The Earth Cake and t...</a>
<a class="va-btn" href="/demo/learn-vietnamese-25/" style="text-decoration:none;">🎧 #25 · Lesson 25: The Iron Hero of Phù...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="en" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-folk-tales-treasury.jpg" alt="The Complete Vietnamese Folk Tales &amp; Witty Parables cover" loading="lazy">
<div><strong>The Complete Vietnamese Folk Tales &amp; Witty Parables</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Vol. I Folk Tales Audio Companion · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/books/vietnamese-folk-tales/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLbiJMqQoSja0" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.com/dp/B0HMSF6P9V" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Unlock Full Book on Amazon →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/folk-tales/" style="text-decoration:none;">🎧 #01 · The Prized Pig And The Show-Off...</a>
<a class="va-btn" href="/demo/folk-tales-30/" style="text-decoration:none;">🎧 #30 · Bờm And The Rich Man (Thằng Bờm...</a>
<a class="va-btn" href="/demo/folk-tales-39/" style="text-decoration:none;">🎧 #39 · Just Holding The Rope (Cầm Sợi...</a>
<a class="va-btn" href="/demo/folk-tales-41/" style="text-decoration:none;">🎧 #41 · Selling The Impossible (Buôn Vị...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="en" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-myths-and-legends.jpg" alt="Vietnamese Myths &amp; Sacred Legends cover" loading="lazy">
<div><strong>Vietnamese Myths &amp; Sacred Legends</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Vol. II Sacred Myths Audio Companion · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/books/vietnamese-myths/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLJhiyS5zNcm4" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.com/dp/B0HSGS48CS" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Unlock Full Book on Amazon →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/myths/" style="text-decoration:none;">🎧 #01 · The Giant Who Lifted the Sky (T...</a>
<a class="va-btn" href="/demo/myths-02/" style="text-decoration:none;">🎧 #02 · The Dragon Lord and the Mountai...</a>
<a class="va-btn" href="/demo/myths-05/" style="text-decoration:none;">🎧 #05 · The Earth Cake and the Heaven C...</a>
<a class="va-btn" href="/demo/myths-25/" style="text-decoration:none;">🎧 #25 · The Golden Slipper and the Rive...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="en" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-heroes-epics.jpg" alt="Vietnamese Heroes &amp; Historical Epics cover" loading="lazy">
<div><strong>Vietnamese Heroes &amp; Historical Epics</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Vol. III Historical Epics Audio Companion · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/books/vietnamese-heroes/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/@VietnameseWaves" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.com/dp/B0HX17RCFZ" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Unlock Full Book on Amazon →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/heroes/" style="text-decoration:none;">🎧 #01 · The Spiral Citadel of Cổ Loa (V...</a>
<a class="va-btn" href="/demo/heroes-07/" style="text-decoration:none;">🎧 #07 · Iron Stakes Beneath the Tide (N...</a>
<a class="va-btn" href="/demo/heroes-14/" style="text-decoration:none;">🎧 #14 · The Sage Commander &amp; the Call a...</a>
<a class="va-btn" href="/demo/heroes-26/" style="text-decoration:none;">🎧 #26 · Red Tunics &amp; Lightning Dawn (Vu...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="en" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/tet-stories-traditions.jpg" alt="Tết Stories &amp; Traditions cover" loading="lazy">
<div><strong>Tết Stories &amp; Traditions</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Tết Stories &amp; Traditions (Audio EN + VI) · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/books/tet-stories/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/@VietnameseWaves" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://tuanhiep.github.io/books/tet-stories/" style="text-decoration:none;">🏮 Explore Tết Stories &amp; Full Shelf →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/tet/" style="text-decoration:none;">🎧 #01 · Don’t Touch That Broom! (Chổi M...</a>
<a class="va-btn" href="/demo/tet-03/" style="text-decoration:none;">🎧 #03 · Pink Peach North, Golden Aprico...</a>
<a class="va-btn" href="/demo/tet-05/" style="text-decoration:none;">🎧 #05 · The Football-Shaped Bánh Chưng...</a>
<a class="va-btn" href="/demo/tet-14/" style="text-decoration:none;">🎧 #14 · Why Vietnam Celebrates the Cat!...</a>
</div>
</section>
</div>
</section>
<section class="demo-lang-group" data-group-lang="fr" aria-label="French and Vietnamese Demos">
<div class="demo-section-head">
<h2>🇫🇷 Français &amp; Tiếng Việt</h2>
<span data-group-count="fr">4 books · 16 free chapters</span>
</div>
<div class="demo-group-grid">
<section class="va-book-promo" data-book-lang="fr" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-folk-tales-treasury-fr.jpg" alt="Trésor des Contes Populaires du Vietnam cover" loading="lazy">
<div><strong>Trésor des Contes Populaires du Vietnam</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Volume 1 Contes Populaires (Audio FR + VI) · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/fr/books/vietnamese-folk-tales/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLbiJMqQoSja0" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.fr/dp/B0HV5JQ7ZZ" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Commander sur Amazon.fr →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/contes-vietnamiens/" style="text-decoration:none;">🎧 #01 · Le Cochon de noce et l&#x27;Habit ne...</a>
<a class="va-btn" href="/demo/contes-vietnamiens-30/" style="text-decoration:none;">🎧 #30 · Bờm et le Riche Propriétaire (T...</a>
<a class="va-btn" href="/demo/contes-vietnamiens-39/" style="text-decoration:none;">🎧 #39 · Je Ne Tenais Que la Corde (Cầm...</a>
<a class="va-btn" href="/demo/contes-vietnamiens-41/" style="text-decoration:none;">🎧 #41 · Commerce de Canards Sauvages (B...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="fr" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-myths-and-legends-fr.jpg" alt="Mythes &amp; Légendes Sacrées du Vietnam cover" loading="lazy">
<div><strong>Mythes &amp; Légendes Sacrées du Vietnam</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Volume 2 Mythes Sacrés (Audio FR + VI) · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/fr/books/vietnamese-myths/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLJhiyS5zNcm4" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.fr/dp/B0HWF7TKXJ" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Commander sur Amazon.fr →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/mythes-vietnamiens/" style="text-decoration:none;">🎧 #01 · Le Géant qui souleva le Ciel (T...</a>
<a class="va-btn" href="/demo/mythes-vietnamiens-02/" style="text-decoration:none;">🎧 #02 · Le Seigneur Dragon et la Fée de...</a>
<a class="va-btn" href="/demo/mythes-vietnamiens-05/" style="text-decoration:none;">🎧 #05 · Le Gâteau de la Terre et le Gât...</a>
<a class="va-btn" href="/demo/mythes-vietnamiens-25/" style="text-decoration:none;">🎧 #25 · Le Soulier d&#x27;Or et le Goujon du...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="fr" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/learn-vietnamese-stories-fr.jpg" alt="Apprendre le Vietnamien par les Contes cover" loading="lazy">
<div><strong>Apprendre le Vietnamien par les Contes</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Méthode Franco-Vietnamienne Audio · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/fr/books/learn-vietnamese/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/playlist?list=PLOR1tbt6SRuI" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://www.amazon.fr/dp/B0HVK3YYYS" target="_blank" rel="noopener" style="text-decoration:none;">🔓 Commander sur Amazon.fr →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/apprendre-le-vietnamien/" style="text-decoration:none;">🎧 #01 · Leçon 1 : Le Cochon de Noce et...</a>
<a class="va-btn" href="/demo/apprendre-le-vietnamien-14/" style="text-decoration:none;">🎧 #14 · Leçon 14 : Bờm et le Riche Nota...</a>
<a class="va-btn" href="/demo/apprendre-le-vietnamien-23/" style="text-decoration:none;">🎧 #23 · Leçon 23 : Le Gâteau de la Terr...</a>
<a class="va-btn" href="/demo/apprendre-le-vietnamien-25/" style="text-decoration:none;">🎧 #25 · Leçon 25 : Le Héros de Fer de P...</a>
</div>
</section>
<section class="va-book-promo" data-book-lang="fr" style="margin:0;flex-direction:column;align-items:stretch;">
<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;">
<div class="va-book-promo-info">
<img src="/images/books/vietnamese-heroes-epics-fr.jpg" alt="Héros &amp; Épopées Historiques du Vietnam cover" loading="lazy">
<div><strong>Héros &amp; Épopées Historiques du Vietnam</strong><br><span style="font-size:0.86rem;color:var(--secondary);">Vietnamese Waves™ · Volume 3 Épopées Historiques (Audio FR + VI) · 4 Free Interactive Chapters</span></div>
</div>
<div class="va-group">
<a class="va-btn" href="/fr/books/vietnamese-heroes/" style="text-decoration:none;">📖 About This Book</a>
<a class="va-btn" href="https://www.youtube.com/@VietnameseWaves" target="_blank" rel="noopener" style="text-decoration:none;">📺 Video Playlist</a>
<a class="va-btn" href="https://tuanhiep.github.io/fr/books/vietnamese-heroes/#book-vol3-fr-waitlist" style="text-decoration:none;">🔔 Coming Soon · Waitlist →</a>
</div>
</div>
<div class="va-group" style="padding-top:0.4rem;border-top:1px solid var(--border);">
<a class="va-btn is-active" href="/demo/heros-vietnamiens/" style="text-decoration:none;">🎧 #01 · La Citadelle en spirale de Cổ L...</a>
<a class="va-btn" href="/demo/heros-vietnamiens-07/" style="text-decoration:none;">🎧 #07 · Des pieux de fer sous la marée...</a>
<a class="va-btn" href="/demo/heros-vietnamiens-14/" style="text-decoration:none;">🎧 #14 · Le Commandant Sage et le Cri de...</a>
<a class="va-btn" href="/demo/heros-vietnamiens-26/" style="text-decoration:none;">🎧 #26 · Tunique pourpre et aube fulgura...</a>
</div>
</section>
</div>
</section>
<div class="demo-nl-wrap" style="margin-top:1.75rem;">
<section class="va-newsletter va-newsletter-vw" aria-labelledby="nl-title-demo-index">
<div class="va-nl-copy">
<p class="va-nl-kicker">🪷 Vietnamese Waves™ Reader Circle</p>
<h3 id="nl-title-demo-index" class="va-nl-title">Get New Free Bilingual Audio Stories</h3>
<p class="va-nl-desc">Receive new narrated folktales, seasonal Kindle free-promotion alerts, and upcoming Tết 2027 release updates.</p>
</div>
<form class="va-nl-form" action="https://buttondown.com/api/emails/embed-subscribe/vietnamesewaves" method="post" target="_blank" aria-labelledby="nl-title-demo-index">
<input type="hidden" name="embed" value="1">
<input type="hidden" name="tag" value="vietnamese-waves">
<label for="nl-email-demo-index" class="va-nl-label">Your email address</label>
<div class="va-nl-row">
<input id="nl-email-demo-index" class="va-nl-input" type="email" name="email" autocomplete="email" inputmode="email" placeholder="reader@example.com" required>
<button type="submit" class="va-nl-submit">Join Free Circle</button>
</div>
<p class="va-nl-note">No spam · Double opt-in · Unsubscribe anytime.</p>
</form>
</section>
</div>
<nav class="va-pager" aria-label="Site Navigation">
<a href="/books/">🪷 All Books</a>
<a href="https://www.youtube.com/@VietnameseWaves" target="_blank" rel="noopener">📺 @VietnameseWaves</a>
<a href="/">← Home</a>
</nav>
</div>
<script>
(function () {
var tabs = document.querySelectorAll("[data-demo-lang]");
var input = document.getElementById("demo-search-input");
var clearBtn = document.getElementById("demo-search-clear");
var groups = document.querySelectorAll(".demo-lang-group");
var emptyEl = document.getElementById("demo-empty");
var activeLang = "all";
function norm(s) {
return String(s || "")
.toLowerCase()
.normalize("NFD")
.replace(/[\u0300-\u036f]/g, "")
.replace(/đ/g, "d");
}
function applyFilters() {
var q = norm(input.value.trim());
clearBtn.hidden = !q;
var totalShown = 0;
groups.forEach(function (g) {
var gLang = g.dataset.groupLang;
var langMatch = (activeLang === "all" || activeLang === gLang);
var shownInGroup = 0;
g.querySelectorAll(".va-book-promo").forEach(function (card) {
var text = norm(card.textContent);
var ok = langMatch && (!q || text.indexOf(q) !== -1);
card.hidden = !ok;
if (ok) shownInGroup++;
});
var cntEl = g.querySelector("[data-group-count]");
if (cntEl) {
cntEl.textContent = shownInGroup + (shownInGroup === 1 ? " book · 4 free chapters" : " books · " + (shownInGroup * 4) + " free chapters");
}
g.hidden = !langMatch || shownInGroup === 0;
totalShown += shownInGroup;
});
emptyEl.hidden = totalShown > 0;
}
tabs.forEach(function (btn) {
btn.addEventListener("click", function () {
activeLang = btn.dataset.demoLang;
tabs.forEach(function (t) {
var on = t === btn;
t.classList.toggle("is-active", on);
t.setAttribute("aria-pressed", on ? "true" : "false");
});
applyFilters();
});
});
input.addEventListener("input", applyFilters);
clearBtn.addEventListener("click", function () {
input.value = "";
input.focus();
applyFilters();
});
})();
</script>
