// Small SVG chart helpers, no libraries. Each returns an SVG string.
// Colours: navy #14315c, red #c8402a, teal #1f7a6d, amber #d98a1f, grey #8a94a6.

const NAVY = '#14315c';
const RED = '#c8402a';
const TEAL = '#1f7a6d';
const AMBER = '#d98a1f';
const GREY = '#8a94a6';

function fmt(n) {
  return n.toLocaleString('en-US');
}

// A vertical bar chart. values: numbers; labels: strings under the bars;
// highlight: index of the bar drawn in red, the rest in navy.
export function barChart(values, labels, { height = 220, highlight = -1, unit = '' } = {}) {
  const w = 560;
  const h = height;
  const padL = 46;
  const padB = 26;
  const padT = 14;
  const max = Math.max(...values) * 1.08;
  const plotW = w - padL - 8;
  const plotH = h - padT - padB;
  const bw = plotW / values.length;
  let bars = '';
  values.forEach((v, i) => {
    const bh = (v / max) * plotH;
    const x = padL + i * bw + bw * 0.16;
    const y = padT + plotH - bh;
    const fill = i === highlight ? RED : NAVY;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}"/>`;
    bars += `<text x="${(x + bw * 0.34).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#33415c">${fmt(v)}${unit}</text>`;
    bars += `<text x="${(x + bw * 0.34).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5a6b84">${labels[i]}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH - f * plotH;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 8}" y2="${y.toFixed(1)}" stroke="#e3e8ef" stroke-width="1"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="bar chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

// A line chart with dots and value labels.
export function lineChart(values, labels, { height = 220, unit = '', min = null } = {}) {
  const w = 560;
  const h = height;
  const padL = 46;
  const padB = 26;
  const padT = 16;
  const lo = min === null ? Math.min(...values) * 0.92 : min;
  const hi = Math.max(...values) * 1.04;
  const plotW = w - padL - 14;
  const plotH = h - padT - padB;
  const px = (i) => padL + (i / (values.length - 1)) * plotW;
  const py = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH - f * plotH;
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 14}" y2="${y.toFixed(1)}" stroke="#e3e8ef" stroke-width="1"/>`;
  }).join('');
  const pts = values.map((v, i) => `${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${px(i).toFixed(1)}" cy="${py(v).toFixed(1)}" r="4" fill="${RED}"/>` +
    `<text x="${px(i).toFixed(1)}" y="${(py(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#33415c">${fmt(v)}${unit}</text>` +
    `<text x="${px(i).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5a6b84">${labels[i]}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="line chart" style="width:100%;height:auto;display:block">${grid}<polyline points="${pts}" fill="none" stroke="${NAVY}" stroke-width="2.5"/>${dots}</svg>`;
}

// Two series of grouped bars (e.g. exports and imports per year).
export function groupedBars(a, b, labels, { height = 220, aLabel = 'A', bLabel = 'B' } = {}) {
  const w = 560;
  const h = height;
  const padL = 46;
  const padB = 26;
  const padT = 26;
  const max = Math.max(...a, ...b) * 1.1;
  const plotW = w - padL - 8;
  const plotH = h - padT - padB;
  const gw = plotW / a.length;
  const bw = gw * 0.34;
  let bars = '';
  a.forEach((v, i) => {
    const x0 = padL + i * gw;
    const ha = (v / max) * plotH;
    const hb = (b[i] / max) * plotH;
    bars += `<rect x="${(x0 + gw * 0.12).toFixed(1)}" y="${(padT + plotH - ha).toFixed(1)}" width="${bw.toFixed(1)}" height="${ha.toFixed(1)}" rx="2" fill="${NAVY}"/>`;
    bars += `<rect x="${(x0 + gw * 0.12 + bw + 2).toFixed(1)}" y="${(padT + plotH - hb).toFixed(1)}" width="${bw.toFixed(1)}" height="${hb.toFixed(1)}" rx="2" fill="${TEAL}"/>`;
    bars += `<text x="${(x0 + gw * 0.5).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5a6b84">${labels[i]}</text>`;
  });
  const legend = `<g font-size="12" fill="#33415c"><rect x="${padL}" y="4" width="12" height="12" fill="${NAVY}"/><text x="${padL + 17}" y="14">${aLabel}</text><rect x="${padL + 110}" y="4" width="12" height="12" fill="${TEAL}"/><text x="${padL + 127}" y="14">${bLabel}</text></g>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="grouped bar chart" style="width:100%;height:auto;display:block">${legend}${bars}</svg>`;
}

// A donut chart. segments: [{name, value, color}]. Returns svg + legend html.
export function donut(segments, { size = 200 } = {}) {
  const r = 80;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  let rings = '';
  for (const s of segments) {
    const len = (s.value / total) * c;
    rings += `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${s.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 100 100)"/>`;
    offset += len;
  }
  const legend = segments.map((s) =>
    `<li><span class="swatch" style="background:${s.color}"></span>${s.name} — <strong>${s.value}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="donut chart">${rings}<text x="100" y="96" text-anchor="middle" font-size="15" font-weight="700" fill="#14315c">100%</text><text x="100" y="116" text-anchor="middle" font-size="11" fill="#5a6b84">of GDP</text></svg><ul class="legend">${legend}</ul></div>`;
}

export const COLORS = { NAVY, RED, TEAL, AMBER, GREY };
