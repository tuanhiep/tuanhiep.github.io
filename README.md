# Tuan Hiep TRAN — Technocrat Press

Engineering publication, technology governance research, and systems architecture showcase built with **Hugo** and **PaperMod**, published at `https://tuanhiep.github.io/`.

## Sections

- **`/posts/system-design/`** — Distributed systems architecture, matching engines, idempotent payment ledgers, and flash-sale admission control.
- **`/posts/principal-craft/`** — Production engineering, enterprise complexity, lock-free PostgreSQL concurrency, distributed autopsies, and reactive/imperative boundaries.
- **`/posts/sovereignty-gov/`** — Bilingual (`EN` / `VI`) practitioner monographs on technology governance, digital sovereignty (EU DORA Art. 28, Vietnam PDPL 91 / Decree 356), BIAN Core Banking, and Sovereign AI, informed by doctoral research frameworks (independent of confidential academic datasets).
- **`/sovera/`** — Clean-room overview of **SOVERA**, an independent, offline-ready Architecture, Digital Sovereignty & Corporate Risk MRI Decision Engine (LTS) separating deterministic verification from optional guardrailed AI synthesis.
- **`/books/` & `/vi/books/vietnam-decoded/`** — *Technocrat Press* sits first across `EN / FR / VI` (`5` engineering, political-economy, governance & forensics monographs, unified `Coming Soon` status until live on KDP), paired with *Vietnamese Waves™* (`5 EN+VI` & `5 FR+VI`). Includes a dedicated Vietnamese preview route (`/vi/books/vietnam-decoded/`) with `8` zoomable VI vector plates and two-way `EN ↔ VI` switching.
- **`/demo/`** — `36` public interactive bilingual audio demos grouped into **`EN+VI (5 books · 20 ch)`** and **`FR+VI (4 books · 16 ch)`** with language tabs, diacritic-insensitive live search, `9`-book Heritage Explorer Certificate dropdown (no `Vol.` prefixes), Little Lạc audio sync, Gamify, and Interactive Atlases. *(Note: `103 MB` of demo MP3s currently live under `static/audio/demo/` as a public funnel — plan migration to a dedicated Cloudflare R2 public bucket before `~200 MB`, keeping paid audio strictly locked inside `waves-vault` private R2.)*
- **Shared Publishing Infrastructure:**
  - `data/tp_books_promo.yaml` + `layouts/partials/post_cta.html` — automatic context-aware companion book card at the bottom of blog posts (flip `status: "live"` + `amazon_url` in one place upon KDP launch).
  - `layouts/partials/tp_contact.html` + `layouts/shortcodes/tp-contact.html` — Base64-obfuscated public contact box (`0` plain email/`mailto:` in `public/`) mounted on `/about/`, `/sovera/`, `/books/`, all `6` Technocrat Press book pages, and track/series hubs.
  - `static/js/seasonal-atmosphere.js` (`v2.2.1`) — pluggable auto-scheduled festival engine synced with `technocrat-vault` and `waves-vault` (`christmas 12-18..12-25` → `new_year 12-26..01-05` double-ring fireworks → `tet` → `mid_autumn`), with `?season=` preview override and a minimal `On / Calm / Off` pill.

## Local Development

```bash
hugo server -D
hugo --gc --minify
```
