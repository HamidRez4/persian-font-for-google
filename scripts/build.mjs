#!/usr/bin/env node
/**
 * Builds the extension for each browser into dist/<target>/ and zips it.
 *
 *   node scripts/build.mjs            # chrome + firefox
 *   node scripts/build.mjs chrome     # Chrome, Edge, Brave, Opera, Vivaldi, ...
 *   node scripts/build.mjs firefox    # Firefox (desktop + Android)
 *   node scripts/build.mjs --no-zip   # folders only
 */
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { loadShared, ROOT } from './lib.mjs';

const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

const GECKO_ID = 'persian-font-for-google@extension';
const FIREFOX_MIN_VERSION = '128.0';

const args = process.argv.slice(2);
const noZip = args.includes('--no-zip');
const targets = args.filter((a) => !a.startsWith('--'));
const TARGETS = targets.length ? targets : ['chrome', 'firefox'];

const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'));

/** One match pattern per Google domain (*.google.com also matches google.com itself). */
async function googleMatches() {
  const text = await readFile(path.join(ROOT, 'scripts', 'google-domains.txt'), 'utf8');
  const domains = text
    .split(/\r?\n/)
    .map((d) => d.trim().replace(/^\./, ''))
    .filter(Boolean);
  return [...new Set(domains)].map((d) => `*://*.${d}/*`);
}

function expandMatches(list, matches) {
  return list.flatMap((m) => (m === '<GOOGLE_MATCHES>' ? matches : [m]));
}

async function buildManifest(target, matches) {
  const manifest = JSON.parse(await readFile(path.join(SRC, 'manifest.json'), 'utf8'));
  manifest.version = pkg.version;
  if (pkg.homepage) manifest.homepage_url = pkg.homepage;
  else delete manifest.homepage_url;

  for (const cs of manifest.content_scripts) cs.matches = expandMatches(cs.matches, matches);
  for (const war of manifest.web_accessible_resources) war.matches = expandMatches(war.matches, matches);

  if (target === 'firefox') {
    manifest.browser_specific_settings = {
      gecko: {
        id: GECKO_ID,
        strict_min_version: FIREFOX_MIN_VERSION,
        data_collection_permissions: { required: ['none'] },
      },
      gecko_android: { strict_min_version: FIREFOX_MIN_VERSION },
    };
  }
  return manifest;
}

async function checkFonts() {
  const { FONTS } = await loadShared();
  const missing = [];
  for (const font of FONTS) {
    for (const name of [...font.files.map((f) => f.name), font.licenseFile.name]) {
      try {
        await stat(path.join(SRC, 'fonts', font.id, name));
      } catch {
        missing.push(`${font.id}/${name}`);
      }
    }
  }
  if (missing.length) {
    throw new Error(`Missing font files (run "npm run fetch-fonts"):\n  ${missing.join('\n  ')}`);
  }
}

// ------------------------------------------------------------------ zip

async function listFiles(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(full, base)));
    else out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out.sort();
}

/** Minimal zip writer (deflate), so the build has no dependencies. */
async function zipDir(dir, outFile) {
  const files = await listFiles(dir);
  const local = [];
  const central = [];
  let offset = 0;
  // Fixed DOS timestamp (1980-01-01) keeps builds reproducible.
  const dosTime = 0;
  const dosDate = (0 << 9) | (1 << 5) | 1;
  for (const name of files) {
    const data = await readFile(path.join(dir, name));
    const deflated = zlib.deflateRawSync(data, { level: 9 });
    const useDeflate = deflated.length < data.length;
    const body = useDeflate ? deflated : data;
    const crc = zlib.crc32(data);
    const nameBuf = Buffer.from(name, 'utf8');

    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(0x0800, 6); // UTF-8 names
    header.writeUInt16LE(useDeflate ? 8 : 0, 8);
    header.writeUInt16LE(dosTime, 10);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(crc, 14);
    header.writeUInt32LE(body.length, 18);
    header.writeUInt32LE(data.length, 22);
    header.writeUInt16LE(nameBuf.length, 26);
    header.writeUInt16LE(0, 28);
    local.push(header, nameBuf, body);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(useDeflate ? 8 : 0, 10);
    entry.writeUInt16LE(dosTime, 12);
    entry.writeUInt16LE(dosDate, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(body.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(nameBuf.length, 28);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, nameBuf);

    offset += header.length + nameBuf.length + body.length;
  }
  const centralSize = central.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  await writeFile(outFile, Buffer.concat([...local, ...central, end]));
}

// ------------------------------------------------------------------ main

await checkFonts();
const matches = await googleMatches();

for (const target of TARGETS) {
  if (!['chrome', 'firefox'].includes(target)) throw new Error(`Unknown target "${target}"`);
  const out = path.join(DIST, target);
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  await cp(SRC, out, {
    recursive: true,
    filter: (src) => path.basename(src) !== 'manifest.json' || path.dirname(src) !== SRC,
  });
  const manifest = await buildManifest(target, matches);
  await writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  let note = '';
  if (!noZip) {
    const zipName = `${pkg.name}-${pkg.version}-${target}.zip`;
    await zipDir(out, path.join(DIST, zipName));
    note = ` + dist/${zipName}`;
  }
  console.log(`Built ${target}: dist/${target}${note} (${matches.length} Google domains)`);
}
