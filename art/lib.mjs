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

export const C = {
  ultra: '#2B4BFF',
  ultraDeep: '#1A2FB8',
  sketch: '#E6EBFF',
  yellow: '#FFD23F',
  tomato: '#FF5533',
  honey: '#FFB60A',
  night: '#24135F',
  green: '#0A6B3D',
  sky: '#8FD3FF',
  pink: '#FFB3D9',
  ink: '#15152B',
  white: '#FFFFFF',
};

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
