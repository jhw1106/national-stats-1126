/* Japan in Figures — chart builders.
   Every chart is an inline SVG drawn from DATA, so the page works with
   no network request and no library. All charts carry a text table of
   the same values for screen readers (see app.js). */

function svgEl(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmtNum(v, decimals) {
  return Number(v).toFixed(decimals === undefined ? 1 : decimals);
}

/* Line chart: series is [{year, value}], e.g. population 2015-2024.
   Returns an SVG element sized to its viewBox; CSS scales it. */
function lineChart(series, opts) {
  const o = Object.assign({ width: 640, height: 260, ymin: null, ymax: null,
    yLabel: "", decimals: 1, color: "#b3402e" }, opts || {});
  const padL = 46, padR = 14, padT = 14, padB = 30;
  const w = o.width, h = o.height;
  const vals = series.map(p => p.value);
  let ymin = o.ymin !== null ? o.ymin : Math.min.apply(null, vals);
  let ymax = o.ymax !== null ? o.ymax : Math.max.apply(null, vals);
  if (ymin === ymax) { ymin -= 1; ymax += 1; }
  const span = ymax - ymin;
  ymin -= span * 0.08; ymax += span * 0.08;
  const x = i => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = v => padT + (1 - (v - ymin) / (ymax - ymin)) * (h - padT - padB);

  const svg = svgEl("svg", { viewBox: "0 0 " + w + " " + h, role: "img",
    "aria-label": o.yLabel + " line chart, " + series[0].year + " to " +
      series[series.length - 1].year });
  const grid = [0.25, 0.5, 0.75];
  grid.forEach(f => {
    const gy = padT + f * (h - padT - padB);
    svg.appendChild(svgEl("line", { x1: padL, x2: w - padR, y1: gy, y2: gy,
      stroke: "#e3ddd2", "stroke-width": 1 }));
  });
  // Zero line when the range crosses zero.
  if (ymin < 0 && ymax > 0) {
    svg.appendChild(svgEl("line", { x1: padL, x2: w - padR, y1: y(0), y2: y(0),
      stroke: "#9a8f7d", "stroke-width": 1, "stroke-dasharray": "4 3" }));
  }
  const path = series.map((p, i) => (i === 0 ? "M" : "L") +
    x(i).toFixed(1) + " " + y(p.value).toFixed(1)).join(" ");
  svg.appendChild(svgEl("path", { d: path, fill: "none", stroke: o.color,
    "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
  series.forEach((p, i) => {
    svg.appendChild(svgEl("circle", { cx: x(i), cy: y(p.value), r: 3.6,
      fill: "#fff", stroke: o.color, "stroke-width": 2 }));
    const label = svgEl("text", { x: x(i), y: h - 10, "text-anchor": "middle",
      "font-size": 11, fill: "#6b6257" });
    label.textContent = String(p.year);
    svg.appendChild(label);
    if (i === 0 || i === series.length - 1) {
      const val = svgEl("text", { x: x(i), y: y(p.value) - 9,
        "text-anchor": i === 0 ? "start" : "end", "font-size": 12,
        "font-weight": 700, fill: "#2b2620" });
      val.textContent = fmtNum(p.value, o.decimals);
      svg.appendChild(val);
    }
  });
  return svg;
}

/* Vertical bar chart for series that cross zero (e.g. GDP growth).
   Bars above zero are vermilion, below zero are slate. */
function barChart(series, opts) {
  const o = Object.assign({ width: 640, height: 260, decimals: 1,
    unit: "%", color: "#b3402e", negColor: "#5b6b7a" }, opts || {});
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const w = o.width, h = o.height;
  const vals = series.map(p => p.value);
  let ymin = Math.min(0, Math.min.apply(null, vals));
  let ymax = Math.max(0, Math.max.apply(null, vals));
  const span = ymax - ymin || 1;
  ymin -= span * 0.1; ymax += span * 0.1;
  const slot = (w - padL - padR) / series.length;
  const bw = Math.min(44, slot * 0.58);
  const x = i => padL + i * slot + (slot - bw) / 2;
  const y = v => padT + (1 - (v - ymin) / (ymax - ymin)) * (h - padT - padB);
  const svg = svgEl("svg", { viewBox: "0 0 " + w + " " + h, role: "img",
    "aria-label": "bar chart, " + series[0].year + " to " +
      series[series.length - 1].year });
  svg.appendChild(svgEl("line", { x1: padL, x2: w - padR, y1: y(0), y2: y(0),
    stroke: "#9a8f7d", "stroke-width": 1 }));
  series.forEach((p, i) => {
    const top = Math.min(y(0), y(p.value));
    const ht = Math.abs(y(p.value) - y(0));
    svg.appendChild(svgEl("rect", { x: x(i), y: top, width: bw, height: ht,
      rx: 3, fill: p.value < 0 ? o.negColor : o.color }));
    const val = svgEl("text", { x: x(i) + bw / 2,
      y: p.value < 0 ? y(p.value) + 16 : top - 6, "text-anchor": "middle",
      "font-size": 12, "font-weight": 700, fill: "#2b2620" });
    val.textContent = (p.value > 0 ? "+" : "") + fmtNum(p.value, o.decimals) + o.unit;
    svg.appendChild(val);
    const label = svgEl("text", { x: x(i) + bw / 2, y: h - 10,
      "text-anchor": "middle", "font-size": 11, fill: "#6b6257" });
    label.textContent = String(p.year);
    svg.appendChild(label);
  });
  return svg;
}

/* Horizontal bars, e.g. age structure or prefecture populations.
   items: [{label, value, display}], max is the scale maximum. */
function hbarChart(items, opts) {
  const o = Object.assign({ width: 640, rowH: 34, decimals: 1, unit: "%",
    color: "#b3402e", secondColor: "#2e4a62" }, opts || {});
  const padL = 96, padR = 64, padT = 6;
  const h = padT + items.length * o.rowH + 8;
  const max = Math.max.apply(null, items.map(i => i.value)) * 1.08;
  const svg = svgEl("svg", { viewBox: "0 0 " + o.width + " " + h, role: "img",
    "aria-label": "horizontal bar chart" });
  items.forEach((item, i) => {
    const y = padT + i * o.rowH;
    const bw = (item.value / max) * (o.width - padL - padR);
    const label = svgEl("text", { x: padL - 10, y: y + 19,
      "text-anchor": "end", "font-size": 13, fill: "#2b2620" });
    label.textContent = item.label;
    svg.appendChild(label);
    svg.appendChild(svgEl("rect", { x: padL, y: y + 5, width: Math.max(bw, 2),
      height: 18, rx: 3, fill: item.color || (i % 2 ? o.secondColor : o.color) }));
    const val = svgEl("text", { x: padL + bw + 8, y: y + 19,
      "font-size": 13, "font-weight": 700, fill: "#2b2620" });
    val.textContent = item.display || (fmtNum(item.value, o.decimals) + o.unit);
    svg.appendChild(val);
  });
  return svg;
}

/* Grouped bars: two series side by side per year (exports vs imports). */
function groupedBarChart(seriesA, seriesB, opts) {
  const o = Object.assign({ width: 640, height: 260, decimals: 0,
    labelA: "Exports", labelB: "Imports" }, opts || {});
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const w = o.width, h = o.height;
  const all = seriesA.concat(seriesB).map(p => p.value);
  const ymax = Math.max.apply(null, all) * 1.12;
  const slot = (w - padL - padR) / seriesA.length;
  const bw = Math.min(30, slot * 0.32);
  const y = v => padT + (1 - v / ymax) * (h - padT - padB);
  const svg = svgEl("svg", { viewBox: "0 0 " + w + " " + h, role: "img",
    "aria-label": o.labelA + " versus " + o.labelB + " bar chart" });
  svg.appendChild(svgEl("line", { x1: padL, x2: w - padR, y1: h - padB, y2: h - padB,
    stroke: "#9a8f7d", "stroke-width": 1 }));
  seriesA.forEach((p, i) => {
    const cx = padL + i * slot + slot / 2;
    svg.appendChild(svgEl("rect", { x: cx - bw - 2, y: y(p.value), width: bw,
      height: h - padB - y(p.value), rx: 3, fill: "#b3402e" }));
    svg.appendChild(svgEl("rect", { x: cx + 2, y: y(seriesB[i].value), width: bw,
      height: h - padB - y(seriesB[i].value), rx: 3, fill: "#2e4a62" }));
    const label = svgEl("text", { x: cx, y: h - 10, "text-anchor": "middle",
      "font-size": 11, fill: "#6b6257" });
    label.textContent = String(p.year);
    svg.appendChild(label);
  });
  return svg;
}
