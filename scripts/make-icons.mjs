#!/usr/bin/env node
/**
 * Renders src/icons/icon-<size>.png from an SVG (the letter «ف» in Vazirmatn)
 * using a locally installed Chrome / Edge / Chromium in headless mode.
 *
 *   node scripts/make-icons.mjs
 *   CHROME_PATH="/path/to/chrome" node scripts/make-icons.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, mkdir, rm, writeFile, copyFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib.mjs';

const SIZES = [16, 32, 48, 128];

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('No Chrome/Edge/Chromium found. Set CHROME_PATH.');
  return found;
}

function svg(size) {
  // Slightly bolder letter and rounder corners at small sizes for legibility.
  const small = size <= 32;
  const radius = small ? 0.22 : 0.24;
  const weight = small ? 900 : 800;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#14b8a6"/>
      <stop offset="1" stop-color="#4f46e5"/>
    </linearGradient>
  </defs>
  <rect x="${small ? 0 : 4}" y="${small ? 0 : 4}" width="${small ? 100 : 92}" height="${small ? 100 : 92}" rx="${100 * radius}" fill="url(#g)"/>
  <text x="50" y="${small ? 58 : 57}" text-anchor="middle" dominant-baseline="middle"
        font-family="IconFont" font-weight="${weight}" font-size="${small ? 84 : 76}" fill="#fff">ف</text>
</svg>`;
}

const chrome = findChrome();
const tmp = await mkdtemp(path.join(os.tmpdir(), 'pfg-icons-'));
const outDir = path.join(ROOT, 'src', 'icons');
await mkdir(outDir, { recursive: true });
await copyFile(path.join(ROOT, 'src', 'fonts', 'vazirmatn', 'Vazirmatn-Variable.woff2'), path.join(tmp, 'font.woff2'));

try {
  for (const size of SIZES) {
    const html = path.join(tmp, `icon-${size}.html`);
    await writeFile(
      html,
      `<!doctype html><meta charset="utf-8"><style>
        @font-face{font-family:IconFont;src:url(font.woff2) format("woff2");font-weight:100 900}
        html,body{margin:0;background:transparent;overflow:hidden}
        svg{display:block}
      </style>${svg(size)}`
    );
    const png = path.join(outDir, `icon-${size}.png`);
    execFileSync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${size},${size}`,
      '--default-background-color=00000000',
      '--virtual-time-budget=2000',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--screenshot=${png}`,
      pathToFileURL(html).href,
    ], { stdio: 'ignore' });
    console.log('wrote', path.relative(ROOT, png));
  }
} finally {
  await rm(tmp, { recursive: true, force: true });
}
