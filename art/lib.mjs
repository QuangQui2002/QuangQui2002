// Small drawing helpers. All text is converted to outlines, because an SVG shown
// through <img> on GitHub cannot load web fonts.
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';

const load = (file) => {
  const b = readFileSync(new URL(`./fonts/${file}.ttf`, import.meta.url));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

const fonts = {
  display: load('DelaGothicOne-Regular'),
  bold: load('BeVietnamPro-Bold'),
  text: load('BeVietnamPro-Medium'),
};

// The whole palette. Quiet blues carry the page, sand is the highlight, and clay is
// kept for small details only.
export const C = {
  ink: '#1F2533',
  navy: '#272E47',
  blue: '#3B5475',
  slate: '#465D78',
  steel: '#8097AF',
  haze: '#C9D6E2',
  mist: '#E9EDF3',
  paper: '#F7F5F0',
  sand: '#E8D5A8',
  honey: '#E2CB97',
  sage: '#42594F',
  moss: '#86A393',
  blush: '#E4D7D3',
  clay: '#C08268',
};

// The name banner has its own light blues.
export const SKY = {
  bg: '#B9D2F5',
  block: '#8FB3EA',
  name: '#2F62B5',
  text: '#1F3A66',
  sketch: '#F1F6FD',
  white: '#FFFFFF',
};

/** Darken (amount < 0) or lighten (amount > 0) a hex color, from -1 to 1. */
export function shade(hex, amount) {
  const to = amount < 0 ? 0 : 255;
  const mix = (i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - Math.abs(amount)) + to * Math.abs(amount));
  return `#${[1, 3, 5].map((i) => mix(i).toString(16).padStart(2, '0')).join('')}`;
}

export const r1 = (n) => Math.round(n * 10) / 10;

export function measure(str, { size = 16, font = 'text' } = {}) {
  return fonts[font].getAdvanceWidth(str, size);
}

/** opentype Path for a string. anchor: start | middle | end */
export function outline(str, { x = 0, y = 0, size = 16, font = 'text', anchor = 'start' } = {}) {
  const w = measure(str, { size, font });
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return fonts[font].getPath(str, x0, y, size);
}

export function text(str, { fill = 'currentColor', attrs = '', ...o } = {}) {
  return `<path fill="${fill}" ${attrs} d="${outline(str, o).toPathData(1)}"/>`;
}

/** Title, description lines and stack line shared by every poster. */
export function caption({ x, y, title, lines, stack, fill, soft = fill, size = 35, body = 17.5, small = 14 }) {
  const lead = body * 1.36;
  const descY = y + size * 0.98;
  return [
    text(title, { x, y, size, font: 'display', fill }),
    ...lines.map((l, i) => text(l, { x, y: descY + i * lead, size: body, font: 'text', fill })),
    text(stack, { x, y: descY + (lines.length - 1) * lead + small * 2.15, size: small, font: 'bold', fill: soft }),
  ].join('\n');
}

/** Deterministic random numbers, so a rebuild gives the same picture. */
export function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function svg({ w, h, title, bg, css = '', defs = '', body, radius = 22 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${esc(title)}</title>
<style>${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<defs><clipPath id="card"><rect width="${w}" height="${h}" rx="${radius}"/></clipPath>${defs}</defs>
<g clip-path="url(#card)">
<rect width="${w}" height="${h}" fill="${bg}"/>
${body}
</g>
</svg>
`;
}
