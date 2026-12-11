// One video goes in, waits for the clock, then lands on every Page.
import { C, caption, shade, svg } from '../lib.mjs';

const W = 846;
const H = 320;
const CLOCK = [214, 160];
const PAGES = [62, 160, 258];

const clip = (cls, style = '') =>
  `<g class="${cls}" style="${style}"><rect x="-27" y="-19" width="54" height="38" rx="8" fill="${C.ink}"/><path d="M-7 -10L11 0L-7 10z" fill="${C.sand}"/></g>`;

function draw(phone) {
  const lane = (y) => `M${CLOCK[0]} ${CLOCK[1]}C${CLOCK[0] + 90} ${CLOCK[1]} ${CLOCK[0] + 70} ${y} 372 ${y}`;

  const pages = PAGES.map(
    (y, i) => `<g transform="translate(398 ${y})">
<rect x="-36" y="-38" width="72" height="76" rx="14" fill="${C.paper}"/>
<rect x="-24" y="-26" width="48" height="30" rx="5" fill="${shade(C.haze, 0.35)}"/><rect x="-24" y="12" width="48" height="5" rx="2.5" fill="${shade(C.haze, 0.35)}"/><rect x="-24" y="22" width="30" height="5" rx="2.5" fill="${shade(C.haze, 0.35)}"/>
<g class="v" style="animation-name:v${i}"><rect x="-24" y="-26" width="48" height="30" rx="5" fill="${C.ink}"/><path d="M-5 -19L9 -11L-5 -3z" fill="${C.sand}"/>
<circle cx="32" cy="-34" r="14" fill="${C.blue}"/><path d="M26 -34l4.5 4.5 8-8.5" fill="none" stroke="${C.paper}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>`,
  ).join('\n');

  const frames = PAGES.map((_, i) => {
    const go = 40 + i * 11;
    return `@keyframes g${i}{0%,${go}%{offset-distance:0%;opacity:0}${go + 1}%{opacity:1}${go + 9}%{offset-distance:100%;opacity:1}${go + 10}%,100%{offset-distance:100%;opacity:0}}
@keyframes v${i}{0%,${go + 8}%{opacity:0;transform:scale(.6)}${go + 12}%,94%{opacity:1;transform:none}98%,100%{opacity:0;transform:none}}`;
  }).join('\n');

  const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M0 -44V-${i % 3 ? 39 : 35}" transform="rotate(${i * 30})"/>`).join('');

  return svg({
    w: phone ? 415 : W,
    h: phone ? 394 : H,
    bg: C.slate,
    title: 'Auto Fanpage: queue a video once and publish it to many Facebook Pages on schedule. Next.js, NestJS, PostgreSQL, Redis, BullMQ.',
    css: `.q{animation:q 8s ease-in-out infinite}@keyframes q{0%{transform:translateX(0)}22%,100%{transform:translateX(62px)}}
.i{animation:i 8s ease-in infinite}@keyframes i{0%{transform:none;opacity:1}22%{transform:translateX(110px) scale(.5);opacity:1}24%,100%{transform:translateX(110px) scale(.4);opacity:0}}
.m{animation:m 8s cubic-bezier(.5,0,.3,1) infinite}@keyframes m{0%,24%{transform:rotate(-60deg)}40%{transform:rotate(0)}51%{transform:rotate(120deg)}62%,90%{transform:rotate(240deg)}100%{transform:rotate(300deg)}}
.g{offset-rotate:0deg;opacity:0;animation:8s ease-in-out infinite}.v{animation:8s ease-out infinite}
${frames}`,
    body: `<g${phone ? ' transform="translate(16 2) scale(.76)"' : ''}>
<g fill="none" stroke="${C.paper}" stroke-opacity=".55" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"><path d="M-30 160H${CLOCK[0]}"/>${PAGES.map((y) => `<path d="${lane(y)}"/>`).join('')}</g>
<g transform="translate(-20 160)"><g class="q">${clip('', '')}</g></g>
<g transform="translate(42 160)"><g class="q">${clip('', '')}</g></g>
<g transform="translate(104 160)">${clip('i')}</g>
${PAGES.map((y, i) => clip('g', `offset-path:path('${lane(y)}');animation-name:g${i}`)).join('\n')}
<g transform="translate(${CLOCK.join(' ')})"><circle r="54" fill="${C.ink}"/><circle r="48" fill="${C.paper}"/><g stroke="${C.ink}" stroke-width="3" stroke-linecap="round">${ticks}</g>
<path d="M0 0L18 10" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><g class="m"><path d="M0 6V-32" stroke="${C.clay}" stroke-width="5" stroke-linecap="round"/></g><circle r="5.5" fill="${C.ink}"/></g>
${pages}</g>
${caption({
  ...(phone ? { x: 28, y: 276 } : { x: 478, y: 136, size: 39, body: 20, small: 15.5 }),
  title: 'Auto Fanpage',
  lines: ['Queue a video once. It goes out', 'to every Facebook Page on time.'],
  stack: 'Next.js, NestJS, PostgreSQL, Redis, BullMQ',
  fill: C.paper,
  soft: C.sand,
})}`,
  });
}

export default () => ({ 'auto-fanpage': draw(false), 'auto-fanpage-phone': draw(true) });
