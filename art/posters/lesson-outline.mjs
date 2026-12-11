// A photographed page gets scanned; questions and answers pop out of it.
import { C, caption, r1, shade, svg, text } from '../lib.mjs';

const W = 415;
const H = 394;

export default function lessonOutline() {
  const widths = [104, 88, 110, 64, 98, 106, 72, 92];
  const lines = widths
    .map((w, i) => `<rect x="20" y="${26 + i * 19}" width="${w}" height="7" rx="3.5" fill="${[0, 4].includes(i) ? C.ink : shade(C.blush, -0.1)}"/>`)
    .join('');
  const card = (y, i, letter, color, mark, w1, w2) => `<g transform="translate(212 ${y})"><g class="a" style="animation-name:a${i}">
<rect width="176" height="56" rx="14" fill="${C.paper}"/><rect x="10" y="10" width="36" height="36" rx="10" fill="${color}"/>${text(letter, { x: 28, y: 35.5, size: 21, font: 'display', anchor: 'middle', fill: mark })}
<rect x="58" y="18" width="${w1}" height="7" rx="3.5" fill="${C.ink}"/><rect x="58" y="33" width="${w2}" height="7" rx="3.5" fill="${shade(C.blush, -0.1)}"/></g></g>`;
  const frames = [0, 1, 2]
    .map((i) => {
      const t = 14 + i * 13;
      return `@keyframes a${i}{0%,${t}%{transform:translateX(-130px) scale(.3);opacity:0}${t + 7}%,90%{transform:none;opacity:1}96%,100%{transform:none;opacity:0}}`;
    })
    .join('');

  return svg({
    w: W,
    h: H,
    bg: C.blush,
    title: 'Lesson Outline: turns photos of study notes into a searchable question bank. Vue 3, Express, Supabase, Tesseract.js.',
    css: `.b{animation:b 8s ease-in-out -4.4s infinite}@keyframes b{0%{transform:translateY(0)}48%{transform:translateY(176px)}52%{opacity:1}56%,94%{transform:translateY(176px);opacity:0}95%{transform:translateY(0);opacity:0}100%{opacity:1}}
.a{animation:8s cubic-bezier(.3,1.4,.5,1) -4.4s infinite}${frames}`,
    defs: `<linearGradient id="g" x2="0" y2="1"><stop stop-color="${C.blue}" stop-opacity="0"/><stop offset="1" stop-color="${C.blue}" stop-opacity=".38"/></linearGradient><clipPath id="pg"><rect width="146" height="186" rx="10"/></clipPath>`,
    body: `
<g transform="translate(38 30) scale(.93) rotate(-6 73 93)">
<rect x="9" y="10" width="146" height="186" rx="10" fill="${shade(C.blush, -0.2)}"/><rect width="146" height="186" rx="10" fill="${C.paper}"/>${lines}
<g clip-path="url(#pg)"><g class="b"><rect y="-50" width="146" height="50" fill="url(#g)"/><rect y="-3" width="146" height="5" fill="${C.blue}"/></g></g>
<path d="M-10 18V-10H18M128 -10H156V18M156 168V196H128M18 196H-10V168" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
${card(28, 0, 'Q', C.blue, C.paper, 96, 62)}
${card(94, 1, 'A', C.sand, C.ink, 74, 100)}
${card(160, 2, 'Q', C.blue, C.paper, 102, 48)}
${caption({
  x: 28,
  y: 276,
  title: 'Lesson Outline',
  lines: ['Turns photos of study notes into', 'a searchable question bank.'],
  stack: 'Vue 3, Express, Supabase, Tesseract.js',
  fill: C.ink,
  soft: shade(C.blush, -0.58),
})}`,
  });
}
