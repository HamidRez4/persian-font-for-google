#!/usr/bin/env node
/**
 * Refreshes scripts/google-domains.txt from Google's official list of search
 * domains. The build turns every line into a `*://*.<domain>/*` match pattern.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const res = await fetch('https://www.google.com/supported_domains');
if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
const domains = (await res.text())
  .split(/\r?\n/)
  .map((d) => d.trim())
  .filter((d) => /^\.google(\.[a-z]{2,3})+$/.test(d));
if (!domains.includes('.google.com')) throw new Error('Unexpected response: .google.com missing');

await writeFile(path.join(ROOT, 'scripts', 'google-domains.txt'), domains.join('\n') + '\n');
console.log(`Saved ${domains.length} domains to scripts/google-domains.txt`);
