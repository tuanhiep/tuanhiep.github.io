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

    window.WavesAtlasComponents = Object.freeze({ routeMap, consequenceStrip, comparison, rangeControl });
}());
