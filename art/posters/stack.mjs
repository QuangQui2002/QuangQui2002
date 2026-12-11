// "Full-stack", literally: five slabs that come apart and snap back together.
import { C, r1, shade, svg, text } from '../lib.mjs';

const W = 846;
const H = 452;
const LAYERS = [
  { name: 'Interface', tech: 'Vue, TypeScript, Tailwind, Bootstrap', color: C.sand },
  { name: 'Desktop', tech: 'Electron, Tauri, Rust', color: C.haze },
  { name: 'API', tech: 'Node.js, Express, NestJS', color: C.clay },
  { name: 'Data', tech: 'MySQL, PostgreSQL, Supabase, Redis', color: C.moss },
  { name: 'Hosting', tech: 'Linux VPS, Nginx, PM2, Docker', color: C.steel },
];

// Flat drawings on a 100x100 square, projected onto the top of each slab
const grid = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const marks = [
  `<rect x="14" y="14" width="72" height="12" rx="3"/><rect x="14" y="34" width="26" height="52" rx="3"/><rect x="48" y="34" width="38" height="22" rx="3"/><rect x="48" y="64" width="38" height="22" rx="3"/>`,
  `<rect x="18" y="18" width="29" height="29" rx="3"/><rect x="53" y="18" width="29" height="29" rx="3"/><rect x="18" y="53" width="29" height="29" rx="3"/><rect x="53" y="53" width="29" height="29" rx="3"/>`,
  `<path d="M40 20q-13 0-13 13v7q0 10-9 10q9 0 9 10v7q0 13 13 13M60 20q13 0 13 13v7q0 10 9 10q-9 0-9 10v7q0 13-13 13" fill="none" stroke="${C.ink}" stroke-width="8"/>`,
  grid(4, (i) => `<rect x="14" y="${14 + i * 19.5}" width="20" height="13" rx="3"/><rect x="40" y="${14 + i * 19.5}" width="46" height="13" rx="3"/>`),
  grid(3, (i) => `<rect x="14" y="${16 + i * 25}" width="72" height="18" rx="4"/><circle cx="76" cy="${25 + i * 25}" r="4" fill="${C.sand}" class="led" style="animation-delay:-${r1(i * 0.5)}s"/>`),
];

export default function stack() {
  const cx = 190;
  const top = 92;
  const gap = 64;
  const [hw, hh, t] = [134, 67, 20];
  const mid = 2;

  const slabs = LAYERS.map((l, i) => {
    const y = top + i * gap;
    const shift = (mid - i) * (gap - t); // distance to travel when the stack closes
    return `<g transform="translate(${cx} ${y})"><g class="s" style="--d:${shift}px">
<path d="M-${hw} 0L0 ${hh}V${hh + t}L-${hw} ${t}z" fill="${shade(l.color, -0.38)}"/><path d="M${hw} 0L0 ${hh}V${hh + t}L${hw} ${t}z" fill="${shade(l.color, -0.2)}"/>
<path d="M0 -${hh}L${hw} 0L0 ${hh}L-${hw} 0z" fill="${l.color}"/>
<g transform="matrix(${hw / 100} ${hh / 100} -${hw / 100} ${hh / 100} 0 -${hh})" fill="${C.ink}">${marks[i]}</g></g></g>`;
  })
    .reverse()
    .join('\n');

  const labels = LAYERS.map((l, i) => {
    const y = top + i * gap + 8;
    return `<path class="n" d="M${cx + hw + 10} ${y}H392" stroke="${l.color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 8"/>
${text(l.name, { x: 408, y: y - 5, size: 16, font: 'bold', fill: l.color })}
${text(l.tech, { x: 408, y: y + 20, size: 20.5, font: 'bold', fill: C.paper })}`;
  }).join('\n');

  return svg({
    w: W,
    h: H,
    bg: C.ink,
    title: `The stack. ${LAYERS.map((l) => `${l.name}: ${l.tech}`).join('. ')}.`,
    css: `.s{animation:s 9s cubic-bezier(.6,0,.2,1) infinite}@keyframes s{0%,52%{transform:none}64%,80%{transform:translateY(var(--d))}92%,100%{transform:none}}
.n{animation:n 9s linear infinite}@keyframes n{0%,52%{opacity:1}57%,86%{opacity:0}92%,100%{opacity:1}}
.led{animation:e 1.5s steps(1) infinite}@keyframes e{0%{opacity:1}50%{opacity:.15}}`,
    body: `${slabs}\n${labels}`,
  });
}
