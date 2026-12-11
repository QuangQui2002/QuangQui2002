// node build.mjs            draws every poster into ../assets
// node build.mjs activity   draws only the named ones
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';

const only = process.argv.slice(2);
const out = new URL('../assets/', import.meta.url);
mkdirSync(out, { recursive: true });

for (const file of readdirSync(new URL('./posters/', import.meta.url))) {
  const name = file.replace('.mjs', '');
  if (only.length && !only.includes(name)) continue;
  const { default: draw } = await import(`./posters/${file}`);
  const result = draw();
  const files = typeof result === 'string' ? { [name]: result } : result;
  for (const [id, svg] of Object.entries(files)) {
    writeFileSync(new URL(`${id}.svg`, out), svg);
    console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
  }
}
