// Three small tiles for the contact row.
import { C, svg, text } from '../lib.mjs';

const W = 274;
const H = 112;

const tile = (title, note, bg, fill, accent) =>
  svg({
    w: W,
    h: H,
    bg,
    radius: 20,
    title: `${title}: ${note}`,
    css: `.a{animation:a 2.4s cubic-bezier(.5,0,.3,1) infinite}@keyframes a{0%,55%,100%{transform:none}75%{transform:translate(5px,-5px)}}`,
    body: `${text(title, { x: 22, y: 52, size: 25, font: 'display', fill })}
${text(note, { x: 22, y: 83, size: 15.5, font: 'bold', fill })}
<g class="a"><path d="M232 40l17-17M235 22h15v15" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  });

export default function links() {
  return {
    'link-website': tile('dannydev.cv', 'Case studies and CV', C.ultra, '#fff', C.yellow),
    'link-services': tile('Hire me', 'Open to freelance work', C.yellow, C.ink, C.tomato),
    'link-email': tile('Say hello', 'dlquangqui@gmail.com', C.tomato, '#fff', C.ink),
  };
}
