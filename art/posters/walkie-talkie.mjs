// A radio calls the roll; the class timetable ticks itself off.
import { C, caption, r1, svg, text } from '../lib.mjs';

const W = 415;
const H = 394;

export default function walkieTalkie() {
  const colors = [C.tomato, C.yellow, C.ultra, C.pink];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const plan = [
    [0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3],
  ];
  const cw = 46;
  const ch = 39;
  const gx = 154;
  const gy = 54;
  const cells = Array.from({ length: 20 }, (_, i) => {
    const [c, r] = [i % 5, Math.floor(i / 5)];
    return `<rect x="${gx + c * cw}" y="${gy + r * ch}" width="${cw - 5}" height="${ch - 5}" rx="7"/>`;
  }).join('');
  const booked = plan
    .map(([c, r], i) => {
      const fill = colors[((c + r) / 2) % 4];
      const mark = fill === C.yellow || fill === C.pink ? C.ink : '#fff';
      const x = gx + c * cw + (cw - 5) / 2;
      const y = gy + r * ch + (ch - 5) / 2;
      return `<rect x="${gx + c * cw}" y="${gy + r * ch}" width="${cw - 5}" height="${ch - 5}" rx="7" fill="${fill}"/>
<g transform="translate(${x} ${y})"><path class="c" style="animation-delay:${r1(i * 0.38 - 4.4)}s" d="M-8 0l6 6 11-12" fill="none" stroke="${mark}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    })
    .join('\n');
  const waves = [0, 1, 2]
    .map((i) => `<path class="w" style="animation-delay:${r1(i * 0.22)}s" d="M${60 + i * 11} ${30 - i * 7}a${20 + i * 11} ${20 + i * 11} 0 0 1 0 ${28 + i * 14}"/>`)
    .join('');

  return svg({
    w: W,
    h: H,
    bg: C.sky,
    title: 'Walkie-Talkie Vietnam: runs a language center, with classes, schedules and attendance. Node.js, Express, EJS, MySQL.',
    css: `.c{animation:c 8s ease-out infinite}@keyframes c{0%{transform:scale(0)}3%{transform:scale(1.35)}5%,88%{transform:none}92%,100%{transform:scale(0)}}
.w{animation:w 1.3s ease-in-out infinite}@keyframes w{0%,100%{opacity:.12}40%{opacity:1}}
.r{animation:r 1.3s ease-in-out infinite}@keyframes r{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(-3deg)}}`,
    body: `
<g fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round">${waves}</g>
<g style="transform-origin:80px 150px" class="r">
<rect x="46" y="30" width="13" height="66" rx="6.5" fill="${C.ink}"/><rect x="92" y="72" width="20" height="18" rx="5" fill="${C.ink}"/>
<rect x="36" y="84" width="88" height="138" rx="18" fill="${C.ink}"/>
<rect x="48" y="97" width="64" height="32" rx="7" fill="${C.yellow}"/>${text('Hello!', { x: 80, y: 119, size: 16.5, font: 'bold', anchor: 'middle', fill: C.ink })}
<g fill="${C.sky}">${Array.from({ length: 15 }, (_, i) => `<circle cx="${56 + (i % 5) * 12}" cy="${146 + Math.floor(i / 5) * 12}" r="3.4"/>`).join('')}</g>
<rect x="56" y="188" width="48" height="18" rx="9" fill="${C.tomato}"/></g>
${days.map((d, i) => text(d, { x: gx + i * cw + (cw - 5) / 2, y: 43, size: 13, font: 'bold', anchor: 'middle', fill: C.ink })).join('')}
<g fill="#fff" fill-opacity=".55">${cells}</g>
${booked}
${caption({
  x: 28,
  y: 276,
  title: 'Walkie-Talkie',
  lines: ['Runs a language center: classes,', 'schedules and attendance.'],
  stack: 'Node.js, Express, EJS, MySQL',
  fill: C.ink,
  soft: '#0B3F8F',
})}`,
  });
}
