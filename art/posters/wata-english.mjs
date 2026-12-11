// Levels A1 to C2 as a constellation; lessons orbit each level like planets.
import { C, caption, r1, rng, svg, text } from '../lib.mjs';

const W = 846;
const H = 340;
const LEVELS = [
  ['A1', 452, 268, 24],
  ['A2', 520, 158, 26],
  ['B1', 610, 232, 28],
  ['B2', 668, 102, 30],
  ['C1', 760, 196, 32],
  ['C2', 782, 66, 34],
];

function draw(phone) {
  const rand = rng(2002);
  let sky = '';
  for (let i = 0; i < 90; i++) {
    const [x, y, r] = [r1(rand() * W), r1(rand() * H), r1(0.7 + rand() * 1.5)];
    if (phone ? y > 225 : x < 420 && y > 140) continue; // keep the text clear
    sky += `<circle cx="${x}" cy="${y}" r="${r}" class="t" style="animation-delay:-${r1(rand() * 5)}s"/>`;
  }

  const links = LEVELS.slice(1)
    .map(([, x, y], i) => {
      const [, px, py] = LEVELS[i];
      const len = Math.ceil(Math.hypot(x - px, y - py));
      return `<path d="M${px} ${py}L${x} ${y}" stroke-dasharray="${len}" class="l" style="--n:${len};animation-delay:${r1(i * 0.9 - 5)}s"/>`;
    })
    .join('');

  const colors = [C.haze, C.blush, C.clay, C.haze, C.blush, C.clay];
  const stars = LEVELS.map(([name, x, y, r], i) => {
    const orbit = r + 15;
    const tilt = -28 + i * 11;
    const ry = r1(orbit * 0.42);
    const ring = `offset-path:path('M-${orbit} 0A${orbit} ${ry} 0 0 1 ${orbit} 0A${orbit} ${ry} 0 0 1 -${orbit} 0');animation-duration:${6 + i}s`;
    return `<g transform="translate(${x} ${y})">
<g transform="rotate(${tilt})"><ellipse rx="${orbit}" ry="${ry}" fill="none" stroke="${C.paper}" stroke-opacity=".4" stroke-width="1.6"/>
<circle r="5.5" fill="${colors[i]}" class="o" style="${ring}"/><circle r="3.2" fill="${C.paper}" class="o" style="${ring};animation-delay:-${(6 + i) / 2}s"/></g>
<circle r="${r1(r * 0.72)}" fill="${C.sand}" class="p" style="animation-delay:${r1(i * 0.9 - 5)}s"/>
${text(name, { y: r * 0.22, size: r * 0.66, font: 'bold', anchor: 'middle', fill: C.navy })}
</g>`;
  }).join('\n');

  return svg({
    w: phone ? 415 : W,
    h: phone ? 394 : H,
    bg: C.navy,
    title: 'Wata English: learn English from A1 to C2 on a map of the stars. Vue 3, TypeScript, Express, Prisma, MySQL.',
    css: `.t{fill:${C.paper};animation:t 4s ease-in-out infinite alternate}@keyframes t{from{opacity:.15}to{opacity:.9}}
.l{animation:l 9s ease-in-out infinite}@keyframes l{0%{stroke-dashoffset:var(--n)}10%,86%{stroke-dashoffset:0;opacity:1}96%,100%{stroke-dashoffset:0;opacity:0}}
.o{offset-rotate:0deg;offset-distance:12%;animation:o 6s linear infinite}@keyframes o{from{offset-distance:0%}to{offset-distance:100%}}
.p{animation:p 9s ease-out infinite}@keyframes p{0%{transform:scale(1)}4%{transform:scale(1.32)}12%,100%{transform:scale(1)}}`,
    body: `${sky}
<g${phone ? ' transform="translate(-305 2) scale(.8)"' : ''}><g stroke="${C.paper}" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round" fill="none">${links}</g>
${stars}</g>
${caption({
  ...(phone ? { x: 28, y: 276 } : { x: 34, y: 196, size: 46, body: 20, small: 15.5 }),
  title: 'Wata English',
  lines: ['Learn English from A1 to C2', 'on a map of the stars.'],
  stack: 'Vue 3, TypeScript, Express, Prisma, MySQL',
  fill: C.paper,
  soft: C.sand,
})}`,
  });
}

export default () => ({ 'wata-english': draw(false), 'wata-english-phone': draw(true) });
