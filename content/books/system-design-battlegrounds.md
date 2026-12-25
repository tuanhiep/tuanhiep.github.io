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
<h2><span aria-hidden="true">📐</span> Interactive Architecture Plates from the Edition (8 of 34)</h2>
<p class="books-intro">Every diagram in the 6 × 9" print edition and Kindle EPUB 3 is rendered deterministically at 300 DPI — zero AI-garbled labels. Switch plates below, <strong>zoom in/out up to 300%</strong>, <strong>drag to pan</strong>, or open <strong>Fullscreen Inspector</strong>.</p>

<style>
.sdb-viewer-shell {
  margin-top: 1.1rem;
  border: 1px solid var(--border, #d8dee9);
  border-radius: 14px;
  background: var(--entry, #ffffff);
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
}
.sdb-plate-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  padding: 0.85rem 1rem;
  background: var(--code-bg, #f8fafc);
  border-bottom: 1px solid var(--border, #e2e8f0);
}
.sdb-plate-tab {
  appearance: none;
  border: 1px solid var(--border, #cbd5e1);
  background: var(--entry, #ffffff);
  color: var(--primary, #1e293b);
  border-radius: 999px;
  padding: 0.36rem 0.78rem;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}
.sdb-plate-tab:hover {
  border-color: #7a1c1f;
  color: #7a1c1f;
}
.sdb-plate-tab.is-active {
  background: #7a1c1f;
  border-color: #7a1c1f;
  color: #ffffff;
}
.sdb-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--border, #e2e8f0);
  background: var(--entry, #ffffff);
}
.sdb-toolbar-meta {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}
.sdb-toolbar-title {
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--primary, #0f172a);
}
.sdb-toolbar-sub {
  font-size: 0.82rem;
  color: var(--secondary, #475569);
}
.sdb-zoom-controls {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
}
.sdb-btn {
  appearance: none;
  border: 1px solid var(--border, #cbd5e1);
  background: var(--code-bg, #f8fafc);
  color: var(--primary, #1e293b);
  border-radius: 8px;
  padding: 0.34rem 0.66rem;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  line-height: 1.2;
}
.sdb-btn:hover {
  border-color: #12355b;
  background: #eff6ff;
  color: #12355b;
}
.sdb-btn-primary {
  background: #12355b;
  border-color: #12355b;
  color: #ffffff;
}
.sdb-btn-primary:hover {
  background: #0d2744;
  color: #ffffff;
}
.sdb-zoom-readout {
  min-width: 48px;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--secondary, #475569);
}
.sdb-stage-viewport {
  position: relative;
  width: 100%;
  min-height: 420px;
  max-height: 74vh;
  overflow: hidden;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.sdb-stage-viewport.is-dragging {
  cursor: grabbing;
}
.sdb-stage-img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  transform-origin: center center;
  transition: transform 0.12s ease-out;
  pointer-events: none;
  padding: 0.65rem;
  box-sizing: border-box;
}
.sdb-stage-viewport.is-dragging .sdb-stage-img {
  transition: none;
}
.sdb-stage-hint {
  padding: 0.52rem 1rem;
  font-size: 0.78rem;
  color: var(--secondary, #64748b);
  background: var(--code-bg, #f8fafc);
  border-top: 1px solid var(--border, #e2e8f0);
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}
/* Fullscreen Lightbox */
.sdb-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(15, 23, 42, 0.92);
  backdrop-filter: blur(6px);
  display: none;
  flex-direction: column;
}
.sdb-lightbox.is-open {
  display: flex;
}
.sdb-lb-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  background: rgba(15, 23, 42, 0.95);
  color: #f8fafc;
  border-bottom: 1px solid rgba(148, 163, 184, 0.25);
  flex-wrap: wrap;
}
.sdb-lb-bar .sdb-btn {
  background: rgba(30, 41, 59, 0.9);
  color: #f8fafc;
  border-color: rgba(148, 163, 184, 0.35);
}
.sdb-lb-bar .sdb-btn:hover {
  background: #334155;
  color: #ffffff;
}
.sdb-lb-bar .sdb-zoom-readout {
  color: #e2e8f0;
}
.sdb-lb-viewport {
  flex: 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  user-select: none;
  touch-action: none;
  padding: 1rem;
}
.sdb-lb-viewport.is-dragging {
  cursor: grabbing;
}
.sdb-lb-img {
  max-width: 94vw;
  max-height: 84vh;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  transform-origin: center center;
  transition: transform 0.1s ease-out;
  pointer-events: none;
}
.sdb-lb-viewport.is-dragging .sdb-lb-img {
  transition: none;
}
@media (max-width: 640px) {
  .sdb-stage-viewport { min-height: 240px; }
}
</style>

<div class="sdb-viewer-shell" id="sdbPlateViewer">
  <div class="sdb-plate-tabs" role="tablist" aria-label="Architecture plates">
    <button type="button" class="sdb-plate-tab is-active" data-idx="0">Fig 1.3 · LMAX Disruptor</button>
    <button type="button" class="sdb-plate-tab" data-idx="1">Fig 1.2 · 64B Order Struct</button>
    <button type="button" class="sdb-plate-tab" data-idx="2">Fig 3.2 · Idempotency</button>
    <button type="button" class="sdb-plate-tab" data-idx="3">Fig 4.3 · Waiting Room</button>
    <button type="button" class="sdb-plate-tab" data-idx="4">Fig 6.2 · H3 vs Geohash</button>
    <button type="button" class="sdb-plate-tab" data-idx="5">Fig 9.2 · DistServe &amp; KV</button>
    <button type="button" class="sdb-plate-tab" data-idx="6">Fig 10.2 · Gradient2 &amp; CoDel</button>
    <button type="button" class="sdb-plate-tab" data-idx="7">Fig 11.2 · DiskANN Memory Wall</button>
  </div>

  <div class="sdb-toolbar">
    <div class="sdb-toolbar-meta">
      <span class="sdb-toolbar-title" id="sdbTitle">Figure 1.3 · LMAX Disruptor Ring Buffer &amp; Pinned Matching Core</span>
      <span class="sdb-toolbar-sub" id="sdbDesc">Eliminating kernel interrupts, heap GC, and MESI false sharing along the wire-to-wire matching path.</span>
    </div>
    <div class="sdb-zoom-controls">
      <button type="button" class="sdb-btn" id="sdbPrev" aria-label="Previous plate">← Prev</button>
      <button type="button" class="sdb-btn" id="sdbNext" aria-label="Next plate">Next →</button>
      <button type="button" class="sdb-btn" id="sdbZoomOut" aria-label="Zoom out">−</button>
      <span class="sdb-zoom-readout" id="sdbZoomVal">100%</span>
      <button type="button" class="sdb-btn" id="sdbZoomIn" aria-label="Zoom in">+</button>
      <button type="button" class="sdb-btn" id="sdbReset" aria-label="Reset zoom">Reset</button>
      <button type="button" class="sdb-btn sdb-btn-primary" id="sdbFullscreen">⛶ Fullscreen</button>
    </div>
  </div>

  <div class="sdb-stage-viewport" id="sdbViewport" title="Double-click to zoom · Drag to pan when zoomed">
    <img id="sdbImg" class="sdb-stage-img" src="/images/books/previews/sdb-disruptor-pipeline.png" alt="Figure 1.3 LMAX Disruptor Ring Buffer and Pinned Matching Core" />
  </div>

  <div class="sdb-stage-hint">
    <span>Tip: Click <strong>+ / −</strong> or <strong>double-click</strong> to zoom up to 300%; drag to pan; click <strong>⛶ Fullscreen</strong> for wheel zoom &amp; full-bleed inspection.</span>
    <span id="sdbCounter">Plate 1 / 8 (34 total inside the 204-page edition)</span>
  </div>
</div>

<div class="sdb-lightbox" id="sdbLightbox" role="dialog" aria-modal="true" aria-label="Fullscreen Architecture Plate Inspector">
  <div class="sdb-lb-bar">
    <div>
      <strong id="sdbLbTitle">Figure 1.3</strong>
      <span id="sdbLbSub" style="margin-left:0.65rem;font-size:0.84rem;color:#cbd5e1;"></span>
    </div>
    <div class="sdb-zoom-controls">
      <button type="button" class="sdb-btn" id="sdbLbPrev">← Prev</button>
      <button type="button" class="sdb-btn" id="sdbLbNext">Next →</button>
      <button type="button" class="sdb-btn" id="sdbLbZoomOut">−</button>
      <span class="sdb-zoom-readout" id="sdbLbZoomVal">100%</span>
      <button type="button" class="sdb-btn" id="sdbLbZoomIn">+</button>
      <button type="button" class="sdb-btn" id="sdbLbReset">100%</button>
      <button type="button" class="sdb-btn" id="sdbLbClose">✕ Close (Esc)</button>
    </div>
  </div>
  <div class="sdb-lb-viewport" id="sdbLbViewport">
    <img id="sdbLbImg" class="sdb-lb-img" src="/images/books/previews/sdb-disruptor-pipeline.png" alt="Fullscreen architecture diagram" />
  </div>
</div>

<script>
(function () {
  var plates = [
    {
      src: "/images/books/previews/sdb-disruptor-pipeline.png",
      title: "Figure 1.3 · LMAX Disruptor Ring Buffer & Pinned Matching Core",
      desc: "Eliminating kernel interrupts, heap GC, and MESI false sharing along the wire-to-wire matching path."
    },
    {
      src: "/images/books/previews/sdb-order-cache-line.png",
      title: "Figure 1.2 · 64-Byte Cache-Line Layout of C++20 Order Struct",
      desc: "Compiled static_assert(sizeof(Order) == 64) geometry with O(1) parent_level* empty-level unlink."
    },
    {
      src: "/images/books/previews/sdb-idempotency-state-machine.png",
      title: "Figure 3.2 · Validate-Lock-Commit Idempotency & Crash Takeover",
      desc: "Atomic expired-lock takeover, payload-hash verification (HTTP 422), and mandatory external acquirer lookup."
    },
    {
      src: "/images/books/previews/sdb-waiting-room-sequence.png",
      title: "Figure 4.3 · Edge Waiting Room & Deterministic Admission Sequence",
      desc: "Decoupling 3.5B Eras-Tour-scale hits from a 1,200 TPS relational ledger via 840 admits/sec HMAC queue tokens."
    },
    {
      src: "/images/books/previews/sdb-h3-vs-geohash.png",
      title: "Figure 6.2 · Geohash Boundary Cliff vs. Uber H3 Hexagonal k-Ring",
      desc: "Why ride-sharing dispatch rejects square prefix seams in favor of equidistant hexagonal k-rings."
    },
    {
      src: "/images/books/previews/sdb-distserve-paged-attention.png",
      title: "Figure 9.2 · DistServe PD Disaggregation & PagedAttention KV Virtualization",
      desc: "Isolating compute-bound TTFT from bandwidth-bound TPOT with Llama-3-70B 320 KiB/token GQA math."
    },
    {
      src: "/images/books/previews/sdb-gradient2-codel.png",
      title: "Figure 10.2 · Netflix Gradient2 Adaptive Concurrency & CoDel LIFO",
      desc: "Preventing queueing knee collapse and metastable retry amplification via 10% retry budgets."
    },
    {
      src: "/images/books/previews/sdb-vector-memory-wall.png",
      title: "Figure 11.2 · Billion-Scale Vector Memory Wall & DiskANN Two-Stage Rerank",
      desc: "Compressing 5.588 TiB raw FP32 vectors into 59.6 GiB PQ64 RAM + co-located NVMe rerank and BM25 RRF."
    }
  ];

  var idx = 0;
  var inlineState = { scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0 };
  var lbState = { scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0 };

  var tabs = document.querySelectorAll(".sdb-plate-tab");
  var img = document.getElementById("sdbImg");
  var vp = document.getElementById("sdbViewport");
  var titleEl = document.getElementById("sdbTitle");
  var descEl = document.getElementById("sdbDesc");
  var counterEl = document.getElementById("sdbCounter");
  var zoomVal = document.getElementById("sdbZoomVal");

  var lb = document.getElementById("sdbLightbox");
  var lbVp = document.getElementById("sdbLbViewport");
  var lbImg = document.getElementById("sdbLbImg");
  var lbTitle = document.getElementById("sdbLbTitle");
  var lbSub = document.getElementById("sdbLbSub");
  var lbZoomVal = document.getElementById("sdbLbZoomVal");

  function applyTransform(el, st, readout) {
    el.style.transform = "translate(" + st.tx + "px, " + st.ty + "px) scale(" + st.scale + ")";
    readout.textContent = Math.round(st.scale * 100) + "%";
  }
  function resetState(el, st, readout) {
    st.scale = 1; st.tx = 0; st.ty = 0;
    applyTransform(el, st, readout);
  }
  function setZoom(el, st, readout, nextScale) {
    st.scale = Math.max(0.6, Math.min(3.2, nextScale));
    if (st.scale <= 1.01) { st.tx = 0; st.ty = 0; }
    applyTransform(el, st, readout);
  }
  function selectPlate(newIdx) {
    idx = (newIdx + plates.length) % plates.length;
    var p = plates[idx];
    img.src = p.src; img.alt = p.title;
    lbImg.src = p.src; lbImg.alt = p.title;
    titleEl.textContent = p.title;
    descEl.textContent = p.desc;
    lbTitle.textContent = p.title;
    lbSub.textContent = p.desc;
    counterEl.textContent = "Plate " + (idx + 1) + " / " + plates.length + " (34 total inside the 204-page edition)";
    tabs.forEach(function (t, i) { t.classList.toggle("is-active", i === idx); });
    resetState(img, inlineState, zoomVal);
    resetState(lbImg, lbState, lbZoomVal);
  }

  function bindPanZoom(viewport, targetImg, st, readout, allowPlainWheel) {
    viewport.addEventListener("pointerdown", function (e) {
      if (st.scale <= 1.01) return;
      st.dragging = true;
      st.sx = e.clientX - st.tx;
      st.sy = e.clientY - st.ty;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!st.dragging) return;
      st.tx = e.clientX - st.sx;
      st.ty = e.clientY - st.sy;
      applyTransform(targetImg, st, readout);
    });
    function stopDrag() {
      st.dragging = false;
      viewport.classList.remove("is-dragging");
    }
    viewport.addEventListener("pointerup", stopDrag);
    viewport.addEventListener("pointercancel", stopDrag);
    viewport.addEventListener("dblclick", function () {
      if (st.scale > 1.1) resetState(targetImg, st, readout);
      else setZoom(targetImg, st, readout, 1.8);
    });
    viewport.addEventListener("wheel", function (e) {
      if (!allowPlainWheel && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      var delta = e.deltaY < 0 ? 0.2 : -0.2;
      setZoom(targetImg, st, readout, st.scale + delta);
    }, { passive: false });
  }

  bindPanZoom(vp, img, inlineState, zoomVal, false);
  bindPanZoom(lbVp, lbImg, lbState, lbZoomVal, true);

  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () { selectPlate(parseInt(btn.getAttribute("data-idx"), 10)); });
  });
  document.getElementById("sdbPrev").addEventListener("click", function () { selectPlate(idx - 1); });
  document.getElementById("sdbNext").addEventListener("click", function () { selectPlate(idx + 1); });
  document.getElementById("sdbZoomIn").addEventListener("click", function () { setZoom(img, inlineState, zoomVal, inlineState.scale + 0.25); });
  document.getElementById("sdbZoomOut").addEventListener("click", function () { setZoom(img, inlineState, zoomVal, inlineState.scale - 0.25); });
  document.getElementById("sdbReset").addEventListener("click", function () { resetState(img, inlineState, zoomVal); });

  function openLb() {
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    resetState(lbImg, lbState, lbZoomVal);
  }
  function closeLb() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  document.getElementById("sdbFullscreen").addEventListener("click", openLb);
  document.getElementById("sdbLbClose").addEventListener("click", closeLb);
  document.getElementById("sdbLbPrev").addEventListener("click", function () { selectPlate(idx - 1); });
  document.getElementById("sdbLbNext").addEventListener("click", function () { selectPlate(idx + 1); });
  document.getElementById("sdbLbZoomIn").addEventListener("click", function () { setZoom(lbImg, lbState, lbZoomVal, lbState.scale + 0.25); });
  document.getElementById("sdbLbZoomOut").addEventListener("click", function () { setZoom(lbImg, lbState, lbZoomVal, lbState.scale - 0.25); });
  document.getElementById("sdbLbReset").addEventListener("click", function () { resetState(lbImg, lbState, lbZoomVal); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbVp) closeLb(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") selectPlate(idx - 1);
    else if (e.key === "ArrowRight") selectPlate(idx + 1);
    else if (e.key === "+" || e.key === "=") setZoom(lbImg, lbState, lbZoomVal, lbState.scale + 0.25);
    else if (e.key === "-") setZoom(lbImg, lbState, lbZoomVal, lbState.scale - 0.25);
    else if (e.key === "0") resetState(lbImg, lbState, lbZoomVal);
  });
})();
</script>
</section>

<div id="tp-notify">
{{< newsletter uid="sdb-page" tag="technocrat-press" variant="tp" kicker="🏛️ Technocrat Press Dispatch" title="Get the Live Amazon Link & Upcoming Series 4 Essays" desc="Receive one concise note when System Design Battlegrounds goes live on Amazon KDP, plus upcoming deep dives on LLM backpressure, distributed systems, and sovereign AI governance." emailLabel="Work or personal email" placeholder="architect@company.com" button="Notify Me on Launch" note="Zero spam · Unsubscribe anytime." >}}
</div>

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
