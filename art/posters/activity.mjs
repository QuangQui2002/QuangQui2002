// A year of contributions drawn as a sound wave, one bar per week.
import { readFileSync } from 'node:fs';
import { C, measure, r1, svg, text } from '../lib.mjs';

const W = 846;
const H = 252;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function activity() {
  const { total, weeks } = JSON.parse(readFileSync(new URL('../activity.json', import.meta.url)));
  const x0 = 34;
  const step = (W - 2 * x0) / weeks.length;
  const bw = step * 0.62;
  const mid = 146;
  const peak = Math.max(1, ...weeks.map((w) => w.count));

  let bars = '';
  let labels = '';
  let month = null;
  let lastLabel = -99;
  weeks.forEach((w, i) => {
    const x = x0 + i * step;
    const h = w.count ? 9 + Math.sqrt(w.count / peak) * 52 : bw / 2;
    bars += `<rect x="${r1(x)}" y="${r1(mid - h)}" width="${r1(bw)}" height="${r1(h * 2)}" rx="${r1(bw / 2)}"/>`;
    const m = Number(w.start.slice(5, 7)) - 1;
    if (m !== month && x - lastLabel > 44 && x < W - 60) {
      if (month !== null || i === 0) labels += text(MONTHS[m], { x, y: 230, size: 15, font: 'bold', fill: C.ink });
      lastLabel = x;
    }
    month = m;
  });

  const count = String(total);
  return svg({
    w: W,
    h: H,
    bg: C.yellow,
    title: `${total} contributions on GitHub in the last year, week by week`,
    defs: `<g id="b">${bars}</g><clipPath id="played"><rect class="p" x="-${W}" width="${W}" height="${H}"/></clipPath>`,
    css: `.p{transform:translateX(${W}px);animation:p 16s linear infinite}@keyframes p{0%{transform:translateX(${x0 - 4}px)}92%,100%{transform:translateX(${W - x0 + 2}px)}}
.h{animation:p 16s linear infinite,f 16s linear infinite}@keyframes f{0%,92%{opacity:1}95%,100%{opacity:0}}`,
    body: `
${text(count, { x: x0, y: 58, size: 38, font: 'display', fill: C.ink })}
${text('contributions in the last year', { x: x0 + measure(count, { size: 38, font: 'display' }) + 12, y: 57, size: 20, font: 'bold', fill: C.ink })}
<use href="#b" fill="${C.ink}" fill-opacity=".82"/>
<g clip-path="url(#played)"><use href="#b" fill="${C.ultra}"/></g>
<g class="h"><path d="M0 78V214" stroke="${C.tomato}" stroke-width="3.5" stroke-linecap="round"/><circle cy="78" r="6.5" fill="${C.tomato}"/></g>
${labels}`,
  });
}
