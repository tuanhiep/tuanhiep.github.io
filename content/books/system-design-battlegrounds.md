---
title: "System Design Battlegrounds — The Staff+ Architect's Playbook"
url: "/books/system-design-battlegrounds/"
date: 2026-12-25
summary: "Twelve adversarial Socratic battlegrounds grounded in sixteen audited production postmortems and thirty-four 300-DPI vector diagrams—spanning exchange order books, double-entry payment ledgers, flash sales, non-blocking PostgreSQL queues, H3 dispatch, LLM serving GQA math, multi-region quotas, and billion-scale DiskANN vector search."
description: "Heavyweight 204-page Staff+ and Principal engineering monograph covering 12 high-throughput distributed architectures, 16 audited postmortems, 34 deterministic 300-DPI vector diagrams, compiled C++20/SQL/Lua proofs, and 3 AM failure autopsies."
keywords:
  - "System Design Battlegrounds"
  - "Staff Engineer system design book"
  - "Principal Architect playbook"
  - "PostgreSQL SKIP LOCKED queue"
  - "Double-entry payment ledger DEFERRABLE trigger"
  - "LLM serving backpressure GQA vLLM DistServe"
  - "DiskANN vector search RRF"
  - "Technocrat Press"
layout: "about"
hideMeta: true
ShowToc: false
bookSchema: true
pageLang: "en"
bookSubtitle: "The Staff+ Architect's Playbook for High-Throughput Distributed Engines"
images:
  - "/images/books/system-design-battlegrounds.jpg"
faqItems:
  - q: "Who is System Design Battlegrounds written for?"
    a: "It is engineered for Senior, Staff, and Principal software engineers, system architects, and technical leads preparing for high-bar design reviews or operating high-throughput production systems—not beginners learning basic web CRUD."
  - q: "How is this different from introductory box-and-arrow system design books?"
    a: "Every battleground uses an adversarial Socratic dialogue between Challenger and Architect anchored in sixteen audited production postmortems (Knight Capital, NASDAQ, TSB Bank, Ticketmaster, GitHub, AWS S3, Slack, Discord, OpenAI, Google Cloud, Cloudflare, Meta), thirty-four deterministic 300-DPI architecture diagrams, compiled C++20 structs, PostgreSQL DEFERRABLE triggers, cluster-safe Lua scripts, executable capacity math, and primary paper references."
  - q: "Are there free technical articles I can read before buying?"
    a: "Yes. Foundational deep dives across Stock Exchange matching, Global Payment Gateways, Flash-Sale admission control, PostgreSQL queues, and Hybrid Reactive thread starvation are published openly under /posts/system-design/ and /principal/."
  - q: "What formats and pricing are planned?"
    a: "A heavyweight 204-page 6 x 9 inch Paperback monograph with printed spine ($44.99 USD) and non-exclusive Kindle Edition ($24.99 USD) on Amazon KDP. Join the Technocrat Press Dispatch below for the direct Amazon link the moment KDP review completes."
---

<section class="book-showcase-hero">
<div>
<img src="/images/books/system-design-battlegrounds.jpg" alt="Cover of System Design Battlegrounds by Tuan-Hiep TRAN" class="book-showcase-cover" />
</div>
<div>
<p class="about-kicker"><span aria-hidden="true">🏛️</span> Technocrat Press · First Edition Flagship Monograph</p>
<h1>System Design Battlegrounds</h1>
<p class="about-lede">The Staff+ Architect's Playbook for High-Throughput Distributed Engines. Twelve adversarial <strong>Socratic Battles</strong> grounded in <strong>16 audited production postmortems</strong> and <strong>34 deterministic 300-DPI vector diagrams</strong>—dissecting microsecond order books, double-entry ledgers, flash sales, non-blocking PostgreSQL queues, H3 dispatch, FastCDC storage, WebSocket meshes, LLM GQA serving, multi-region rate limiters, and billion-scale DiskANN vector search—plus three field appendices.</p>
<p class="book-specs" style="margin-top: 0.75rem;">204 Pages · 12 Battlegrounds + 3 Field Appendices · 16 Audited Postmortems · 34 Vector Diagrams · 6 × 9" Paperback ($44.99) &amp; Kindle ($24.99) · <strong>Coming Soon · Amazon KDP</strong></p>
<div class="about-actions" aria-label="Book Actions">
<a href="#tp-notify" class="book-cta-primary">🔔 Get Amazon Release Alert</a>
<a href="#architecture-plates">📐 Inspect Interactive Plates</a>
<a href="/posts/system-design/">⚡ Read Free System Design Essays</a>
<a href="/books/">← Full Books Catalog</a>
</div>
</div>
</section>

<section class="about-section">
<h2><span aria-hidden="true">⚖️</span> Stop Drawing Boxes. Start Defending Physical Limits.</h2>
<div class="about-grid">
<article class="atlas-sd" style="border-top-width: 3px;">
<h3>Executable Capacity Physics</h3>
<p>Every hardware, memory, VRAM, and latency bound—from <code>64 B</code> cache lines and <code>20.41 ms</code> pool collapse to Llama-3-70B <code>320 KiB/tok</code> GQA budgets and <code>5.588 TiB</code> vector cliffs—is derived programmatically.</p>
</article>
<article class="atlas-arch" style="border-top-width: 3px;">
<h3>Verified Production Mechanics</h3>
<p>Compiled C++20 structs (<code>static_assert(sizeof == 64)</code>), PostgreSQL <code>DEFERRABLE</code> triggers &amp; <code>SKIP LOCKED</code> partial indexes, slot-safe Redis Cluster Lua, Rust <code>singleflight</code> coalescing, and guarded SSE abort code.</p>
</article>
<article class="atlas-sov" style="border-top-width: 3px;">
<h3>16 Audited Postmortems</h3>
<p>Grounded directly in SEC Releases, FCA/PRA notices, Senate records, and primary engineering blogs from Knight Capital, NASDAQ, TSB Bank, Ticketmaster, GitHub, AWS, Dropbox, Slack, Discord, OpenAI, Google Cloud, Cloudflare, and Meta.</p>
</article>
</div>
</section>

<section class="about-section">
<h2><span aria-hidden="true">🗺️</span> Inside the Twelve Battlegrounds &amp; Three Field Appendices</h2>
<div class="about-grid">
<article>
<span class="book-badge">Chapters 1–4 · Finance, Clearing &amp; Contention</span>
<h3>Low-Latency Trading, Money &amp; Flash Sales</h3>
<p><strong>01.</strong> Microsecond Order Book, 64B Cache Lines &amp; LMAX Disruptor · <strong>02.</strong> Dual-Axis Stockbroker, OUCH/FIX &amp; NSCC Clearing · <strong>03.</strong> Payment Gateway, Atomic Takeover, <code>DEFERRABLE</code> Ledgers &amp; T+1 Reconciliation · <strong>04.</strong> Flash-Sale Waiting Room &amp; Slot-Safe Lua Leases.</p>
</article>
<article>
<span class="book-badge">Chapters 5–8 · Queues, Spatial, Storage &amp; Mesh</span>
<h3>Databases, Geometry, Exabytes &amp; Sockets</h3>
<p><strong>05.</strong> Non-Blocking PostgreSQL Queues (<code>SKIP LOCKED</code> + HOT MVCC + Fencing) · <strong>06.</strong> Ride-Sharing Dispatch &amp; Uber H3 (<code>gridDisk</code> + 64-Bit Bitwise Masking) · <strong>07.</strong> FastCDC &amp; 1 GiB SMR Volume Packing · <strong>08.</strong> 10M-Socket WebSocket Mesh, RFC 8446/8470 &amp; Rust Coalescing.</p>
</article>
<article>
<span class="book-badge">Chapters 9–12 + Appendices A–C</span>
<h3>LLM Infra, Quotas, Vector Search &amp; 3 AM Triage</h3>
<p><strong>09.</strong> LLM Serving, Llama-3-70B GQA VRAM, vLLM, DistServe &amp; SSE Hygiene · <strong>10.</strong> Multi-Region GCRA Rate Limiting, Gradient2 &amp; CoDel · <strong>11.</strong> Hybrid Celebrity Fan-Out, DiskANN &amp; BM25+Dense RRF · <strong>12.</strong> Staff+ 45-Min Rubric · <strong>App. A–C.</strong> Hardware Constants, Hybrid Reactive / Java 21 Autopsy &amp; Cold-Boot DAG Playbooks.</p>
</article>
</div>
</section>

<section class="about-section" id="architecture-plates">
<h2><span aria-hidden="true">📐</span> Sample Architecture Plates from the Edition (8 of 34)</h2>
<p class="books-intro">Every plate is rendered as true deterministic vector geometry (zero AI-garbled text). Displayed large for comfortable reading — <strong>click any diagram</strong> to open the <strong>Vector Diagram Inspector</strong> with stepped zoom (<code>50% → 300%</code>) and natural scroll, just like Technocrat Visual.</p>

<style>
.sdb-plate-stack {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 1.25rem;
}
.sdb-plate-card {
  margin: 0;
  border: 1px solid var(--border, #d8dee9);
  border-radius: 12px;
  background: var(--entry, #ffffff);
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}
.sdb-plate-card:hover {
  border-color: #7a1c1f;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.1);
  transform: translateY(-2px);
}
.sdb-plate-trigger {
  appearance: none;
  display: block;
  width: 100%;
  padding: 0.75rem;
  margin: 0;
  border: 0;
  background: #ffffff;
  cursor: zoom-in;
  position: relative;
}
.sdb-plate-trigger img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}
.sdb-plate-zoom-hint {
  position: absolute;
  top: 1.15rem;
  right: 1.15rem;
  background: rgba(27, 36, 48, 0.84);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  pointer-events: none;
  opacity: 0.88;
}
.sdb-plate-card:hover .sdb-plate-zoom-hint {
  background: #7a1c1f;
  opacity: 1;
}
.sdb-plate-cap {
  padding: 0.8rem 1.05rem;
  border-top: 1px solid var(--border, #e2e8f0);
  background: var(--code-bg, #faf8f4);
  font-size: 0.9rem;
  color: var(--secondary, #475569);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.sdb-plate-cap strong {
  color: var(--primary, #111827);
  font-size: 0.96rem;
}

/* Exact Technocrat Visual <dialog class="tp-lightbox"> stepped-zoom modal */
dialog.tp-lightbox {
  max-width: 96vw;
  width: min(96vw, 1600px);
  max-height: 92vh;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  padding: 0.85rem 1rem;
  background: #FAF8F4;
  box-shadow: 0 24px 64px rgba(11, 16, 26, 0.45);
  flex-direction: column;
  margin: auto;
}
dialog[open].tp-lightbox {
  display: flex;
}
dialog.tp-lightbox::backdrop {
  background: rgba(11, 16, 26, 0.82);
  backdrop-filter: blur(5px);
}
.tp-lb-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.55rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.tp-lb-title {
  color: #111827;
  font-size: 0.92rem;
  font-weight: 700;
}
.tp-lb-controls {
  display: flex;
  gap: 0.35rem;
  align-items: center;
  flex-wrap: wrap;
}
.tp-chip {
  appearance: none;
  border: 1px solid #cbd5e1;
  background: #FFFFFF;
  color: #1f2937;
  border-radius: 999px;
  padding: 0.28rem 0.68rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  line-height: 1.25;
  transition: all 0.14s ease;
}
.tp-chip:hover {
  border-color: #12355b;
  color: #12355b;
}
.tp-chip[aria-pressed="true"] {
  background: #12355b;
  border-color: #12355b;
  color: #FFFFFF;
}
.tp-btn-lb {
  appearance: none;
  border: 1px solid #cbd5e1;
  background: #FFFFFF;
  color: #111827;
  border-radius: 8px;
  padding: 0.28rem 0.68rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  line-height: 1.25;
}
.tp-btn-lb:hover {
  border-color: #7a1c1f;
  color: #7a1c1f;
}
.tp-lightbox-canvas {
  overflow: auto;
  flex: 1;
  background: #FFFFFF;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0.75rem;
  text-align: center;
}
.tp-lightbox-canvas img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  display: block;
  margin-inline: auto;
  transition: width 0.15s ease;
}
.tp-lightbox-canvas.is-manual img {
  max-width: none;
  max-height: none;
}
</style>

<div class="sdb-plate-stack">
  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="0" aria-label="Zoom Figure 1.3 LMAX Disruptor Pipeline">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-disruptor-pipeline.svg" alt="Figure 1.3 LMAX Disruptor Ring Buffer and Pinned Matching Core" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 1.3 · LMAX Disruptor Ring Buffer &amp; Pinned Matching Core</strong><span>Eliminating kernel interrupts, heap GC, and MESI false sharing along the wire-to-wire path.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="1" aria-label="Zoom Figure 1.2 64-Byte Order Struct">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-order-cache-line.svg" alt="Figure 1.2 64-Byte Cache-Line Layout of C++20 Order Struct" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 1.2 · 64-Byte Cache-Line Layout (C++20 Order Struct)</strong><span>Compiled <code>static_assert(sizeof == 64)</code> with O(1) <code>parent_level*</code> empty-level unlink.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="2" aria-label="Zoom Figure 3.2 Idempotency State Machine">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-idempotency-state-machine.svg" alt="Figure 3.2 Validate-Lock-Commit Idempotency State Machine" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 3.2 · Validate-Lock-Commit Idempotency &amp; Crash Takeover</strong><span>Atomic expired-lock takeover, HTTP 422 hash check, and mandatory external acquirer lookup.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="3" aria-label="Zoom Figure 4.3 Edge Waiting Room Sequence">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-waiting-room-sequence.svg" alt="Figure 4.3 Edge Waiting Room and Admission Token Sequence" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 4.3 · Edge Waiting Room &amp; Deterministic Admission Sequence</strong><span>Absorbing 3.5B spikes at the edge and dripping 840 admits/sec safely into Postgres.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="4" aria-label="Zoom Figure 6.2 Geohash vs Uber H3">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-h3-vs-geohash.svg" alt="Figure 6.2 Geohash Boundary Cliff vs Uber H3 Hexagonal k-Ring" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 6.2 · Geohash Boundary Cliff vs. Uber H3 Hexagonal k-Ring</strong><span>Why ride-sharing dispatch rejects square prefix seams for equidistant hexagonal rings.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="5" aria-label="Zoom Figure 9.2 DistServe and PagedAttention">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-distserve-paged-attention.svg" alt="Figure 9.2 DistServe Prefill-Decode Disaggregation and PagedAttention" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 9.2 · DistServe PD Disaggregation &amp; PagedAttention KV Virtualization</strong><span>Isolating TTFT from TPOT with exact Llama-3-70B 320 KiB/token GQA math.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="6" aria-label="Zoom Figure 10.2 Gradient2 and CoDel">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-gradient2-codel.svg" alt="Figure 10.2 Netflix Gradient2 Adaptive Concurrency and CoDel LIFO" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 10.2 · Netflix Gradient2 Adaptive Concurrency &amp; CoDel LIFO</strong><span>Breaking metastable retry amplification via RTT knee tracking and 10% retry budgets.</span></figcaption>
  </figure>

  <figure class="sdb-plate-card">
    <button type="button" class="sdb-plate-trigger" data-zoom-idx="7" aria-label="Zoom Figure 11.2 Vector Memory Wall and DiskANN">
      <span class="sdb-plate-zoom-hint">Click to zoom</span>
      <img src="/images/books/previews/sdb-vector-memory-wall.svg" alt="Figure 11.2 Billion-Scale Vector Memory Wall and DiskANN Two-Stage Rerank" loading="lazy" />
    </button>
    <figcaption class="sdb-plate-cap"><strong>Figure 11.2 · Billion-Scale Vector Memory Wall &amp; DiskANN Rerank</strong><span>Compressing 5.588 TiB FP32 into 59.6 GiB PQ64 RAM + co-located NVMe rerank &amp; BM25 RRF.</span></figcaption>
  </figure>
</div>

<dialog id="svg-lightbox" class="tp-lightbox" aria-label="Vector Diagram Inspector">
  <div class="tp-lb-head">
    <strong class="tp-lb-title" id="lb-title">Vector Diagram Inspector (Esc to close)</strong>
    <div class="tp-lb-controls">
      <button type="button" class="tp-btn-lb" id="lb-prev" aria-label="Previous diagram">← Prev</button>
      <button type="button" class="tp-btn-lb" id="lb-next" aria-label="Next diagram">Next →</button>
      <button type="button" class="tp-chip" data-lb-zoom="50" aria-pressed="false">50%</button>
      <button type="button" class="tp-chip" data-lb-zoom="75" aria-pressed="false">75%</button>
      <button type="button" class="tp-chip" data-lb-zoom="fit" aria-pressed="true">Fit (100%)</button>
      <button type="button" class="tp-chip" data-lb-zoom="150" aria-pressed="false">150%</button>
      <button type="button" class="tp-chip" data-lb-zoom="220" aria-pressed="false">220%</button>
      <button type="button" class="tp-chip" data-lb-zoom="300" aria-pressed="false">300%</button>
      <button type="button" id="close-lightbox" class="tp-btn-lb" style="margin-left:0.3rem;">✕ Close</button>
    </div>
  </div>
  <div class="tp-lightbox-canvas" id="lightbox-canvas">
    <img id="lightbox-img" src="" alt="Zoomed Vector Diagram" />
  </div>
</dialog>

<script>
(function () {
  var plates = [
    { src: "/images/books/previews/sdb-disruptor-pipeline.svg", title: "Figure 1.3 · LMAX Disruptor Ring Buffer & Pinned Matching Core (1/8)" },
    { src: "/images/books/previews/sdb-order-cache-line.svg", title: "Figure 1.2 · 64-Byte Cache-Line Layout — C++20 Order Struct (2/8)" },
    { src: "/images/books/previews/sdb-idempotency-state-machine.svg", title: "Figure 3.2 · Validate-Lock-Commit Idempotency & Crash Takeover (3/8)" },
    { src: "/images/books/previews/sdb-waiting-room-sequence.svg", title: "Figure 4.3 · Edge Waiting Room & Deterministic Admission Sequence (4/8)" },
    { src: "/images/books/previews/sdb-h3-vs-geohash.svg", title: "Figure 6.2 · Geohash Boundary Cliff vs. Uber H3 Hexagonal k-Ring (5/8)" },
    { src: "/images/books/previews/sdb-distserve-paged-attention.svg", title: "Figure 9.2 · DistServe PD Disaggregation & PagedAttention KV (6/8)" },
    { src: "/images/books/previews/sdb-gradient2-codel.svg", title: "Figure 10.2 · Netflix Gradient2 Adaptive Concurrency & CoDel LIFO (7/8)" },
    { src: "/images/books/previews/sdb-vector-memory-wall.svg", title: "Figure 11.2 · Billion-Scale Vector Memory Wall & DiskANN Rerank (8/8)" }
  ];

  var dlg = document.getElementById("svg-lightbox");
  var cv = document.getElementById("lightbox-canvas");
  var img = document.getElementById("lightbox-img");
  var titleEl = document.getElementById("lb-title");
  var cls = document.getElementById("close-lightbox");
  var prevBtn = document.getElementById("lb-prev");
  var nextBtn = document.getElementById("lb-next");
  var baseFitW = 0;
  var curIdx = 0;
  var zoomModes = ["50", "75", "fit", "150", "220", "300"];
  var curZoom = "fit";

  if (!dlg || !img) return;

  function setZ(m) {
    curZoom = String(m);
    if (m === "fit") {
      cv.classList.remove("is-manual");
      img.style.width = "";
      baseFitW = Math.round(img.getBoundingClientRect().width) || baseFitW || 960;
    } else {
      if (!baseFitW) baseFitW = Math.round(img.getBoundingClientRect().width) || 960;
      cv.classList.add("is-manual");
      img.style.width = Math.max(240, Math.round((baseFitW * Number(m)) / 100)) + "px";
    }
    dlg.querySelectorAll("[data-lb-zoom]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lbZoom) === String(m) ? "true" : "false");
    });
  }

  function showPlate(nextIdx) {
    curIdx = (nextIdx + plates.length) % plates.length;
    var p = plates[curIdx];
    baseFitW = 0;
    titleEl.textContent = p.title + " — Esc to close";
    img.src = p.src;
    img.alt = p.title;
    setZ("fit");
    if (cv) { cv.scrollTop = 0; cv.scrollLeft = 0; }
    requestAnimationFrame(function () {
      baseFitW = Math.round(img.getBoundingClientRect().width) || baseFitW || 960;
    });
  }

  dlg.querySelectorAll("[data-lb-zoom]").forEach(function (b) {
    b.addEventListener("click", function () { setZ(b.dataset.lbZoom); });
  });

  document.querySelectorAll("[data-zoom-idx]").forEach(function (el) {
    el.addEventListener("click", function () {
      showPlate(parseInt(el.dataset.zoomIdx, 10));
      if (!dlg.open) dlg.showModal();
      requestAnimationFrame(function () {
        baseFitW = Math.round(img.getBoundingClientRect().width) || baseFitW || 960;
      });
    });
  });

  prevBtn.addEventListener("click", function () { showPlate(curIdx - 1); });
  nextBtn.addEventListener("click", function () { showPlate(curIdx + 1); });
  cls.addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  document.addEventListener("keydown", function (e) {
    if (!dlg.open) return;
    if (e.key === "ArrowLeft") showPlate(curIdx - 1);
    else if (e.key === "ArrowRight") showPlate(curIdx + 1);
    else if (e.key === "+" || e.key === "=") {
      var i = zoomModes.indexOf(curZoom);
      if (i < zoomModes.length - 1) setZ(zoomModes[i + 1]);
    } else if (e.key === "-") {
      var j = zoomModes.indexOf(curZoom);
      if (j > 0) setZ(zoomModes[j - 1]);
    } else if (e.key === "0") {
      setZ("fit");
    }
  });
})();
</script>
</section>

<div id="tp-notify">
{{< newsletter uid="sdb-page" tag="technocrat-press" variant="tp" kicker="🏛️ Technocrat Press Dispatch" title="Get the Live Amazon Link & Upcoming Series 4 Essays" desc="Receive one concise note when System Design Battlegrounds goes live on Amazon KDP, plus upcoming deep dives on LLM backpressure, distributed systems, and sovereign AI governance." emailLabel="Work or personal email" placeholder="architect@company.com" button="Notify Me on Launch" note="Zero spam · Unsubscribe anytime." >}}
</div>

{{< tp-contact lang="en" uid="sdb-contact" subject="System Design Battlegrounds — Publishing, Speaking or Technical Inquiry" >}}

<section class="about-section">
<h2><span aria-hidden="true">❓</span> Frequently Asked Questions</h2>
<div class="about-grid">
<article>
<h3>Is this suitable for Staff/Principal interview prep?</h3>
<p>Yes. Every chapter closes with adversarial interviewer pressure injections and concrete L7 response spines, plus a 45-minute spoken pacing script and two-week mastery drill in Chapter 12.</p>
</article>
<article>
<h3>Why is it not in Kindle Unlimited?</h3>
<p>Technocrat Press technical monographs are published non-exclusively so we can preserve open companion essays, architecture plates, and future team/PDF editions without 90-day lock-in.</p>
</article>
<article>
<h3>What comes next on the Technocrat Press shelf?</h3>
<p><a href="/books/l7-systems-architecture/"><em>L7 Systems Architecture</em></a> (distributed invariants), <a href="/books/vietnam-decoded/"><em>Vietnam Decoded</em></a> (macro &amp; institutional guide for global investors), <a href="/books/sovereign-cloud-governance/"><em>Sovereign Cloud &amp; AI Governance</em></a>, and <a href="/books/financial-forensics/"><em>Financial Forensics</em></a> (Dual Due Diligence).</p>
</article>
</div>
</section>
