import { readFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Evaluates src/shared/fonts.js (a classic browser script) and returns its `PFG` export. */
export async function loadShared() {
  const code = await readFile(path.join(ROOT, 'src', 'shared', 'fonts.js'), 'utf8');
  const sandbox = {};
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox, { filename: 'fonts.js' });
  return sandbox.PFG;
}
