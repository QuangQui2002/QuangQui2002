// The name, half sketch and half finished product. A slider sweeps between the two.
import { outline, r1, SKY, svg, text } from '../lib.mjs';

const W = 846;
const H = 372;

export default function hero() {
  const base = 226;
  const size = 131;
  const path = outline('Quang Qui', { x: W / 2, y: base, size, font: 'display', anchor: 'middle' });
  const d = path.toPathData(1);

  // Anchor points and curve handles, taken from the real glyph outlines
  let last = null;
  let nodes = '';
  let handles = '';
  path.commands.forEach((c) => {
    if (c.type === 'Z') return;
    if (c.type === 'Q' && last) {
      const len = Math.hypot(c.x1 - last.x, c.y1 - last.y);
      if (len > 11) {
        handles += `M${r1(last.x)} ${r1(last.y)}L${r1(c.x1)} ${r1(c.y1)}`;
        nodes += `<circle cx="${r1(c.x1)}" cy="${r1(c.y1)}" r="2.1" fill="${SKY.name}"/>`;
      }
    }
    if (!last || Math.hypot(c.x - last.x, c.y - last.y) > 7) {
      nodes += `<rect x="${r1(c.x - 2.6)}" y="${r1(c.y - 2.6)}" width="5.2" height="5.2" fill="${SKY.white}" stroke="${SKY.name}" stroke-width="1.3"/>`;
    }
    last = { x: c.x, y: c.y };
  });

  const box = path.getBoundingBox();
  const guides = [base, base - size * 0.55, base - size * 0.745, base + size * 0.235]
    .map((y) => `M0 ${r1(y)}H${W}`)
    .join('') + `M${r1(box.x1)} 0V${H}M${r1(box.x2)} 0V${H}`;

  const role = { x: 34, y: 58, size: 22, font: 'bold' };
  const site = { x: W - 34, y: 58, size: 22, font: 'bold', anchor: 'end' };
  const line = { x: 34, y: 326, size: 29, font: 'bold' };
  const copy = (fill) =>
    text('Software engineer, full-stack', { ...role, fill }) +
    text('dannydev.cv', { ...site, fill }) +
    text('I turn ideas into products that run.', { ...line, fill });

  const depth = Array.from({ length: 11 }, (_, i) => `<use href="#n" x="${11 - i}" y="${11 - i}"/>`).join('');

  return svg({
    w: W,
    h: H,
    bg: SKY.sketch,
    title: 'Quang Qui, software engineer, full-stack. I turn ideas into products that run.',
    css: `.s{transform:translateX(520px);animation:s 13s cubic-bezier(.65,0,.35,1) infinite}
@keyframes s{0%,6%{transform:translateX(96px)}44%,58%{transform:translateX(872px)}96%,100%{transform:translateX(96px)}}`,
    defs: `<path id="n" d="${d}"/><clipPath id="done"><rect class="s" x="-900" width="900" height="${H}"/></clipPath>`,
    body: `
<path d="${guides}" stroke="${SKY.name}" stroke-opacity=".3" stroke-dasharray="5 5" fill="none"/>
<use href="#n" fill="${SKY.white}" stroke="${SKY.name}" stroke-width="1.8"/>
<path d="${handles}" stroke="${SKY.name}" stroke-width="1.1" fill="none"/>
${nodes}
${copy(SKY.name)}
<g clip-path="url(#done)">
<rect width="${W}" height="${H}" fill="${SKY.bg}"/>
<g fill="${SKY.block}">${depth}</g>
<use href="#n" fill="${SKY.name}"/>
${copy(SKY.text)}
</g>
<g class="s">
<path d="M0 0V${H}" stroke="${SKY.text}" stroke-width="4"/>
<circle cy="${base - 46}" r="23" fill="${SKY.text}"/>
<path d="M-7 ${base - 54}l-8 8 8 8M7 ${base - 54}l8 8-8 8" fill="none" stroke="${SKY.white}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
</g>`,
  });
}
