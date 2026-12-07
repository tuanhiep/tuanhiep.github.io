/* Reusable, parameter-driven illustrations and controls for Waves Atlas. */
(function () {
    "use strict";

    function escapeText(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[char]));
    }

    function labeledSvg(label, content) {
        return '<svg class="wia-svg" viewBox="0 0 640 330" role="img" aria-label="' +
            escapeText(label) + '">' + content + "</svg>";
    }

    // A conceptual route, with no implied geographic coordinates or scale.
    function routeMap({ label, caption, terrain, points, active }) {
        const xs = [108, 320, 532];
        const ys = [180, 142, 184];
        const markers = points.map((point, index) => {
            const x = xs[index], y = ys[index], chosen = index === active;
            return '<g><circle cx="' + x + '" cy="' + y + '" r="' + (chosen ? 38 : 29) +
                '" fill="#f8f3dc" stroke="' + (chosen ? "#d9a444" : "#91a69d") +
                '" stroke-width="' + (chosen ? 4 : 2) + '"/><text x="' + x + '" y="' + (y + 9) +
                '" text-anchor="middle" font-size="24">' + escapeText(point.icon) +
                '</text><rect x="' + (x - 89) + '" y="239" width="178" height="35" rx="17" fill="#182e39"/>' +
                '<text x="' + x + '" y="262" text-anchor="middle" fill="#fff6df" font-size="16" font-weight="700">' +
                escapeText(point.label) + "</text></g>";
        }).join("");
        return labeledSvg(label,
            '<rect width="640" height="330" fill="' + escapeText(terrain.sky) + '"/>' +
            '<circle cx="521" cy="71" r="35" fill="#f4cf83" opacity=".8"/>' +
            '<path d="' + escapeText(terrain.outline) + '" fill="' + escapeText(terrain.land) + '"/>' +
            '<path d="M0 224 Q132 179 235 224 T480 223 T640 212 M0 262 Q105 224 224 263 T451 264 T640 248" fill="none" stroke="#b2c8b8" opacity=".42" stroke-width="2"/>' +
            '<path d="M108 180 Q210 108 320 142 T532 184" stroke="#fff5da" stroke-width="4" stroke-dasharray="6 8" fill="none"/>' +
            markers + '<text x="620" y="309" text-anchor="end" font-size="13" fill="#fff4df">' +
            escapeText(caption) + "</text>");
    }

    // A causal strip pairs concrete visual cues with the highlighted scene.
    function consequenceStrip({ label, caption, points, active }) {
        const cards = points.map((point, index) => {
            const x = 22 + index * 204, center = x + 94, chosen = index === active;
            return '<g><rect x="' + x + '" y="62" width="188" height="187" rx="20" fill="' +
                (chosen ? "#fff8e2" : "#f0f8f1") + '" stroke="' + (chosen ? "#b47726" : "#a0bfb0") +
                '" stroke-width="' + (chosen ? 3 : 1.5) + '"/><text x="' + center +
                '" y="151" text-anchor="middle" font-size="' + (chosen ? 47 : 35) + '">' +
                escapeText(point.icon) + '</text><text x="' + center +
                '" y="201" text-anchor="middle" font-size="17" font-weight="700" fill="#194e43">' +
                escapeText(point.label) + "</text></g>";
        }).join("");
        return labeledSvg(label, '<rect width="640" height="330" fill="#e0efe8"/>' + cards +
            '<path d="M211 154h12m192 0h12" stroke="#4c786a" stroke-width="2" stroke-linecap="round"/>' +
            '<text x="620" y="295" text-anchor="end" font-size="13" fill="#355b52">' +
            escapeText(caption) + "</text>");
    }

    // Both panels use the same drawing scale; art is internal SVG markup.
    function comparison({ label, left, right, drawingViewBox }) {
        const surfaces = [left, right].map((panel, index) => {
            const x = 14 + index * 310;
            return '<g><rect x="' + x + '" y="24" width="302" height="276" rx="15" fill="#f8fbf7" stroke="#92b0a1"/>' +
                '<text x="' + (x + 151) + '" y="57" text-anchor="middle" font-size="17" font-weight="700" fill="#194e43">' +
                escapeText(panel.label) + '</text><svg x="' + (x + 4) + '" y="66" width="294" height="225" viewBox="' +
                escapeText(drawingViewBox) + '" preserveAspectRatio="xMidYMid meet">' + panel.art + "</svg></g>";
        }).join("");
        return labeledSvg(label, '<rect width="640" height="330" fill="#e0efe8"/>' + surfaces);
    }

    // Keep the native input mounted while its scene redraws so drag and focus survive.
    function rangeControl(host, { id, min, max, step }, onInput) {
        const container = document.createElement("div");
        container.className = "wia-control-group";
        const row = document.createElement("div");
        row.className = "wia-label-row";
        const label = document.createElement("label");
        label.htmlFor = id;
        const valueText = document.createElement("span");
        valueText.className = "wia-val-pill";
        row.append(label, valueText);
        const input = document.createElement("input");
        input.type = "range";
        input.id = id;
        input.className = "wia-range";
        Object.assign(input, { min, max, step });
        input.addEventListener("input", () => onInput(Number(input.value)));
        container.append(row, input);
        host.append(container);
        return {
            input,
            update(value, name, description) {
                input.value = value;
                label.textContent = name;
                valueText.textContent = description;
                input.setAttribute("aria-valuetext", description);
            }
        };
    }

    let clipSeq = 0;

    function roundedPolyPath(pts, radius) {
        if (!pts.length) return "";
        const out = [];
        for (let i = 0; i < pts.length; i++) {
            const p0 = pts[(i - 1 + pts.length) % pts.length];
            const p1 = pts[i];
            const p2 = pts[(i + 1) % pts.length];
            const v1x = p0[0] - p1[0], v1y = p0[1] - p1[1];
            const v2x = p2[0] - p1[0], v2y = p2[1] - p1[1];
            const d1 = Math.hypot(v1x, v1y) || 1;
            const d2 = Math.hypot(v2x, v2y) || 1;
            const r = Math.min(radius, d1 * 0.36, d2 * 0.36);
            const a = [p1[0] + (v1x / d1) * r, p1[1] + (v1y / d1) * r];
            const b = [p1[0] + (v2x / d2) * r, p1[1] + (v2y / d2) * r];
            out.push((i === 0 ? "M" : "L") + a[0].toFixed(1) + " " + a[1].toFixed(1) +
                " Q" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1));
        }
        return out.join(" ") + " Z";
    }

    function shapeGeometry(shape, w, h, inset) {
        const p = inset || 0;
        const cx = w / 2, cy = h / 2;
        if (shape === "circle") {
            const r = Math.max(12, Math.min(w, h) / 2 - p);
            return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '"/>';
        }
        if (shape === "square") {
            const s = Math.max(24, Math.min(w, h) - p * 2);
            const sx = (w - s) / 2, sy = (h - s) / 2;
            return '<rect x="' + sx.toFixed(1) + '" y="' + sy.toFixed(1) + '" width="' + s.toFixed(1) +
                '" height="' + s.toFixed(1) + '" rx="' + Math.max(8, 18 - p * 0.4).toFixed(1) + '"/>';
        }
        if (shape === "hexagon") {
            const rx = Math.max(20, w / 2 - p);
            const ry = Math.max(20, h / 2 - p);
            const pts = [];
            for (let k = 0; k < 6; k++) {
                const ang = (Math.PI / 180) * (-90 + k * 60);
                pts.push([cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)]);
            }
            return '<path d="' + roundedPolyPath(pts, 14) + '"/>';
        }
        if (shape === "triangle") {
            const pts = [
                [cx, p + 2],
                [w - p - 2, h - p - 2],
                [p + 2, h - p - 2]
            ];
            return '<path d="' + roundedPolyPath(pts, 16) + '"/>';
        }
        return '<rect x="' + p + '" y="' + p + '" width="' + Math.max(20, w - p * 2) +
            '" height="' + Math.max(20, h - p * 2) + '" rx="' + Math.max(8, 16 - p * 0.35).toFixed(1) + '"/>';
    }

    function computeImagePlacement(w, h, fx, fy, zoom, ratio) {
        const imgRatio = ratio || 1.5;
        const z = Math.max(1, Math.min(1.65, zoom || 1.15));
        const baseH = Math.max(h, w / imgRatio);
        const baseW = baseH * imgRatio;
        const drawW = baseW * z;
        const drawH = baseH * z;
        const rawX = w / 2 - ((fx == null ? 50 : fx) / 100) * drawW;
        const rawY = h / 2 - ((fy == null ? 50 : fy) / 100) * drawH;
        return {
            x: Math.min(0, Math.max(w - drawW, rawX)),
            y: Math.min(0, Math.max(h - drawH, rawY)),
            width: drawW,
            height: drawH
        };
    }

    function renderGoldenFrame(frame, gradId) {
        const w = frame.w || 220, h = frame.h || 200;
        const x = frame.x || 0, y = frame.y || 0;
        const shape = frame.shape || "rect";
        const id = "wia-gf-" + (++clipSeq);
        const pos = computeImagePlacement(w, h, frame.fx, frame.fy, frame.zoom, frame.aspectRatio);
        const outer = shapeGeometry(shape, w, h, 4);
        const inner = shapeGeometry(shape, w, h, 9);
        const rimStroke = frame.accent === "danger" ? "#e11d48" : frame.accent === "jade" ? "#059669" : "url(#" + gradId + ")";
        const veil = frame.dimmed
            ? '<rect width="' + w + '" height="' + h + '" fill="rgba(254, 249, 231, 0.32)"/>'
            : "";
        const badgePill = frame.badge
            ? '<g transform="translate(' + (w / 2) + ', 14)"><rect x="-82" y="-12" width="164" height="24" rx="12" fill="#134e4a" stroke="#f59e0b" stroke-width="1.4"/><text y="4" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="800">' + escapeText(frame.badge) + "</text></g>"
            : "";
        const bottomTag = frame.caption
            ? '<g transform="translate(' + (w / 2) + ', ' + (h - 14) + ')"><rect x="-98" y="-13" width="196" height="26" rx="13" fill="rgba(19, 42, 39, 0.88)" stroke="#fcd34d" stroke-width="1.3"/><text y="4" text-anchor="middle" fill="#fffbeb" font-size="11" font-weight="700">' + escapeText(frame.caption) + "</text></g>"
            : "";
        const shapeEl = function (geom, attrs) {
            return geom.replace(/(\/>)$/, " " + attrs + "$1");
        };
        return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' +
            '<defs><clipPath id="' + id + '" clipPathUnits="userSpaceOnUse">' + outer + "</clipPath></defs>" +
            '<g clip-path="url(#' + id + ')">' +
            '<rect width="' + w + '" height="' + h + '" fill="#fef8e8"/>' +
            '<image href="' + escapeText(frame.src) + '" x="' + pos.x.toFixed(1) + '" y="' + pos.y.toFixed(1) +
            '" width="' + pos.width.toFixed(1) + '" height="' + pos.height.toFixed(1) + '" preserveAspectRatio="none"/>' +
            veil + "</g>" +
            shapeEl(outer, 'fill="none" stroke="rgba(120, 53, 15, 0.22)" stroke-width="8"') +
            shapeEl(outer, 'fill="none" stroke="' + rimStroke + '" stroke-width="4.5" stroke-linejoin="round"') +
            shapeEl(inner, 'fill="none" stroke="#fef3c7" stroke-width="1.3" opacity="0.9"') +
            badgePill + bottomTag + "</svg>";
    }

    // Golden-framed original color illustration composer paired with symbols & explanatory text.
    function framedScene({ label, topPill, footerNote, backdrop, frames, extraSvg, sceneHeight }) {
        const gid = "wiaGoldGrad" + (++clipSeq);
        const vh = Math.max(390, Number(sceneHeight) || 390);
        const footY = vh - 44;
        const frameMarkup = (frames || []).map(f => renderGoldenFrame(f, gid)).join("");
        const topMarkup = topPill
            ? '<rect x="120" y="14" width="400" height="30" rx="15" fill="#134e4a" stroke="#f59e0b" stroke-width="1.5"/>' +
              '<text x="320" y="34" text-anchor="middle" fill="#fef3c7" font-size="12" font-weight="800">' + escapeText(topPill) + "</text>"
            : "";
        const footMarkup = footerNote
            ? '<rect x="36" y="' + footY + '" width="568" height="32" rx="16" fill="rgba(255,255,255,0.92)" stroke="#d97706" stroke-width="1.3"/>' +
              '<text x="320" y="' + (footY + 21) + '" text-anchor="middle" fill="#0f5c52" font-size="12" font-weight="800">' + escapeText(footerNote) + "</text>"
            : "";
        return '<svg class="wia-svg" viewBox="0 0 640 ' + vh + '" role="img" aria-label="' + escapeText(label) + '">' +
            '<defs>' +
            '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="48%" stop-color="#fde68a"/><stop offset="100%" stop-color="#b45309"/></linearGradient>' +
            '<linearGradient id="' + gid + 'Bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + escapeText((backdrop || {}).top || "#f1f9f4") + '"/><stop offset="100%" stop-color="' + escapeText((backdrop || {}).bottom || "#fef9e7") + '"/></linearGradient>' +
            '</defs>' +
            '<rect width="640" height="' + vh + '" fill="url(#' + gid + 'Bg)"/>' +
            '<circle cx="52" cy="48" r="24" fill="#fde68a" opacity="0.28"/><circle cx="592" cy="' + (vh - 60) + '" r="32" fill="#99f6e4" opacity="0.32"/>' +
            frameMarkup + (extraSvg || "") + topMarkup + footMarkup +
            "</svg>";
    }

    window.WavesAtlasComponents = Object.freeze({ routeMap, consequenceStrip, comparison, framedScene, rangeControl });
}());
