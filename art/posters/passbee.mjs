// A padlock that is also a bee. It opens when the last password dot lands.
import { C, caption, r1, shade, svg } from '../lib.mjs';

const W = 415;
const H = 394;

export default function passbee() {
  let comb = '';
  const R = 34;
  for (let row = -1; row < 4; row++) {
    for (let col = -1; col < 8; col++) {
      const cx = col * R * 1.732 + (row % 2 ? R * 0.866 : 0);
      const cy = row * R * 1.5 + 18;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        return `${r1(cx + (R - 3) * Math.cos(a))},${r1(cy + (R - 3) * Math.sin(a))}`;
      }).join(' ');
      comb += `<polygon points="${pts}" class="h" style="animation-delay:-${r1(((col * 7 + row * 13 + 40) % 11) * 0.55)}s"/>`;
    }
  }
  const dots = Array.from({ length: 6 }, (_, i) => `<circle cx="${-50 + i * 20}" r="6" class="d" style="animation-name:d${i}"/>`).join('');
  const dotFrames = Array.from(
    { length: 6 },
    (_, i) => `@keyframes d${i}{0%,${8 + i * 6}%{transform:scale(0)}${10 + i * 6}%,84%{transform:scale(1)}88%,100%{transform:scale(0)}}`,
  ).join('');

  return svg({
    w: W,
    h: H,
    bg: C.honey,
    title: 'PassBee: locks any Windows app behind a password. Tauri 2, Rust, Vue 3.',
    css: `.h{fill:${shade(C.honey, -0.07)};animation:h 6s ease-in-out infinite alternate}@keyframes h{from{opacity:.25}to{opacity:1}}
.d{animation:6s ease-out -3.6s infinite}${dotFrames}
.k{animation:k 6s cubic-bezier(.3,1.5,.5,1) -3.6s infinite}@keyframes k{0%,48%{transform:none}54%,84%{transform:translateY(-17px)}90%,100%{transform:none}}
.b{animation:b 6s ease-in-out -3.6s infinite}@keyframes b{0%,50%,92%,100%{transform:none}60%,80%{transform:translateY(-9px)}70%{transform:translateY(-4px)}}
.w{animation:w .16s linear infinite alternate}@keyframes w{from{transform:scaleY(1)}to{transform:scaleY(.72)}}`,
    body: `${comb}
<g transform="translate(${W / 2} 118)"><g class="b">
<g class="w"><ellipse cx="-74" cy="-12" rx="40" ry="20" transform="rotate(24 -74 -12)" fill="${C.paper}" fill-opacity=".85"/><ellipse cx="74" cy="-12" rx="40" ry="20" transform="rotate(-24 74 -12)" fill="${C.paper}" fill-opacity=".85"/></g>
<path class="k" d="M-27 0V-38a27 27 0 0 1 54 0V0" fill="none" stroke="${C.ink}" stroke-width="13"/>
<clipPath id="body"><rect x="-49" y="-22" width="98" height="82" rx="24"/></clipPath>
<g clip-path="url(#body)"><rect x="-49" y="-22" width="98" height="82" fill="${C.ink}"/><path d="M-49 -8h98v14h-98zM-49 34h98v13h-98z" fill="${C.sand}"/></g>
<circle cy="16" r="15" fill="${C.paper}"/><path d="M0 8a6 6 0 0 1 3.4 10.9l1.8 7.6h-10.4l1.8-7.6A6 6 0 0 1 0 8z" fill="${C.ink}"/>
</g></g>
<g transform="translate(${W / 2} 208)"><rect x="-76" y="-17" width="152" height="34" rx="17" fill="${C.paper}"/><g fill="${C.ink}">${dots}</g></g>
${caption({
  x: 28,
  y: 276,
  title: 'PassBee',
  lines: ['Locks any Windows app', 'behind a password.'],
  stack: 'Tauri 2, Rust, Vue 3',
  fill: C.ink,
  soft: shade(C.honey, -0.62),
})}`,
  });
}
