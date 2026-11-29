#!/usr/bin/env node
/**
 * Downloads the bundled fonts and their licence files into src/fonts/<id>/.
 *
 * The list of fonts (and their pinned upstream URLs) lives in src/shared/fonts.js,
 * so this script and the extension always agree. Files are shipped unmodified.
 *
 *   node scripts/fetch-fonts.mjs          # download missing files
 *   node scripts/fetch-fonts.mjs --force  # re-download everything
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { loadShared, ROOT } from './lib.mjs';

const force = process.argv.includes('--force');
const { FONTS } = await loadShared();
const fontsDir = path.join(ROOT, 'src', 'fonts');

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function download(url, dest) {
  if (!force && (await exists(dest))) {
    console.log('  skip ', path.relative(ROOT, dest));
    return;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  console.log('  saved', path.relative(ROOT, dest), `(${(buf.length / 1024).toFixed(1)} KB)`);
}

for (const font of FONTS) {
  console.log(`${font.latin}`);
  const dir = path.join(fontsDir, font.id);
  await mkdir(dir, { recursive: true });
  for (const file of font.files) await download(file.url, path.join(dir, file.name));
  await download(font.licenseFile.url, path.join(dir, font.licenseFile.name));
}
console.log('Done.');
