// The till prints a receipt while the phin drips. Items and prices are from the app's own demo shop.
import { C, caption, svg, text } from '../lib.mjs';

const W = 415;
const H = 394;
const COFFEE = '#4B3729';
const ITEMS = [
  ['Cà Phê Muối', '30.000'],
  ['Cà Phê Đen', '20.000'],
  ['Cà Phê Sữa', '25.000'],
  ['Sting', '20.000'],
];

export default function soQuan() {
  const L = 44;
  const R = 232;
  const row = (i) => 84 + i * 21;
  const paper = C.paper;
  const receipt = `
<path d="M28 0H248V206${Array.from({ length: 22 }, (_, i) => `l-10 ${i % 2 ? -8 : 8}`).join('')}Z" fill="${paper}"/>
${text('Danny Coffee', { x: 138, y: 45, size: 17, font: 'display', anchor: 'middle', fill: C.ink })}
<path d="M${L} 59H${R}M${L} 157H${R}" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="4 4"/>
${ITEMS.map(
  ([n, p], i) =>
    text(n, { x: L, y: row(i), size: 13.5, fill: C.ink }) + text(`${p} đ`, { x: R, y: row(i), size: 13.5, anchor: 'end', fill: C.ink }),
).join('\n')}
${text('Tổng cộng', { x: L, y: 182, size: 16, font: 'bold', fill: C.ink })}
${text('95.000 đ', { x: R, y: 182, size: 16, font: 'bold', anchor: 'end', fill: C.sage })}`;

  return svg({
    w: W,
    h: H,
    bg: C.sage,
    title: 'Sổ Quán: offline point of sale for cafés and small shops. Electron, Vue 3, TypeScript, SQLite.',
    defs: `<clipPath id="slot"><rect y="24" width="${W}" height="${H}"/></clipPath><clipPath id="glass"><path d="M300 136h72l-7 78a8 8 0 0 1-8 7h-42a8 8 0 0 1-8-7z"/></clipPath>`,
    css: `.r{animation:r 9s -4.5s infinite}@keyframes r{0%{transform:translateY(-196px);opacity:1;animation-timing-function:steps(1)}
4%{transform:translateY(-158px);animation-timing-function:ease-out}8%{transform:translateY(-158px)}
12%,15%{transform:translateY(-130px)}18%,21%{transform:translateY(-109px)}24%,27%{transform:translateY(-88px)}30%,33%{transform:translateY(-67px)}
38%,84%{transform:translateY(0);opacity:1}90%,99%{transform:translateY(14px);opacity:0}100%{transform:translateY(-196px);opacity:0}}
.c{animation:c 1.5s cubic-bezier(.6,0,1,.6) infinite}@keyframes c{0%{transform:translateY(0) scale(.3)}25%{transform:translateY(0)}100%{transform:translateY(52px)}}
.f{animation:f 9s linear -4.5s infinite}@keyframes f{0%{transform:translateY(34px)}84%{transform:none}94%,100%{transform:translateY(34px)}}`,
    body: `
<g clip-path="url(#slot)"><g class="r">${receipt}</g></g>
<rect x="14" y="14" width="248" height="17" rx="8.5" fill="${C.ink}"/>
<g>
<g clip-path="url(#glass)"><rect x="290" y="130" width="90" height="96" fill="${C.paper}" fill-opacity=".22"/><g class="f"><rect x="290" y="166" width="90" height="90" fill="${COFFEE}"/></g><rect x="290" y="202" width="90" height="30" fill="${C.sand}"/></g>
<path d="M300 136h72l-7 78a8 8 0 0 1-8 7h-42a8 8 0 0 1-8-7z" fill="none" stroke="${C.paper}" stroke-width="4" stroke-linejoin="round"/>
<circle class="c" cx="336" cy="128" r="4" fill="${COFFEE}" style="transform-origin:336px 128px"/>
<path d="M290 118h92a3 3 0 0 1 0 8h-92a3 3 0 0 1 0-8z" fill="#C5CBD1"/><path d="M306 72h60v46h-60z" fill="#E1E4E7"/><path d="M302 62h68v12h-68z" fill="#C5CBD1"/><circle cx="336" cy="57" r="6" fill="${C.ink}"/><path d="M316 74v44" stroke="${C.paper}" stroke-width="6"/>
</g>
${caption({
  x: 28,
  y: 276,
  title: 'Sổ Quán',
  lines: ['Point of sale for cafés and', 'small shops, fully offline.'],
  stack: 'Electron, Vue 3, TypeScript, SQLite',
  fill: C.paper,
  soft: C.sand,
})}`,
  });
}
