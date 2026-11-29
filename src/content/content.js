/*
 * Persian Font for Google — content script.
 *
 * How it works
 * ------------
 * We never touch `font-family` on elements (that breaks icon fonts and changes
 * Latin text). Instead we add extra @font-face rules, restricted to the Arabic
 * script `unicode-range`, under the family names the page already uses:
 *
 *  1. Web fonts the page loads itself (Google Sans, Roboto, ...): for every face
 *     found in `document.fonts` we add a twin face with the *same* weight/style/
 *     stretch descriptors, so the browser treats both as one composite font and
 *     picks ours only for Persian characters.
 *  2. Common system fonts (Arial, Tahoma, ...): a web-font family shadows the
 *     system font of the same name, so next to our Persian face we re-add each
 *     of the system font's own faces with `local()`, split into the same weight
 *     ranges the browser would use natively, to keep Latin text exactly as it was.
 *
 * Icon fonts (Material Icons/Symbols, emoji) are never touched.
 */
(() => {
  'use strict';

  if (globalThis.__pfgContentLoaded) return;
  globalThis.__pfgContentLoaded = true;

  const api = globalThis.browser ?? globalThis.chrome;
  const PFG = globalThis.PFG;

  /** Families we never extend (icon / symbol / emoji / monospace fonts). */
  const IGNORE_FAMILY = /icon|symbol|emoji|awesome|glyph|mono|code|math/i;

  // ------------------------------------------------------------------ system fonts

  const ARIAL_R = ['Arial', 'ArialMT', 'Liberation Sans', 'LiberationSans', 'Arimo'];
  const ARIAL_B = ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'LiberationSans-Bold', 'Arimo Bold', 'Arimo-Bold'];
  const ARIAL_I = ['Arial Italic', 'Arial-ItalicMT', 'Liberation Sans Italic', 'LiberationSans-Italic', 'Arimo Italic', 'Arimo-Italic'];
  const ARIAL_BI = ['Arial Bold Italic', 'Arial-BoldItalicMT', 'Liberation Sans Bold Italic', 'LiberationSans-BoldItalic', 'Arimo Bold Italic', 'Arimo-BoldItalic'];
  const ARIAL_BLACK = ['Arial Black', 'Arial-Black'];
  const TNR_R = ['Times New Roman', 'TimesNewRomanPSMT', 'Liberation Serif', 'LiberationSerif', 'Tinos'];
  const TNR_B = ['Times New Roman Bold', 'TimesNewRomanPS-BoldMT', 'Liberation Serif Bold', 'LiberationSerif-Bold', 'Tinos Bold', 'Tinos-Bold'];
  const TNR_I = ['Times New Roman Italic', 'TimesNewRomanPS-ItalicMT', 'Liberation Serif Italic', 'LiberationSerif-Italic', 'Tinos Italic', 'Tinos-Italic'];
  const TNR_BI = ['Times New Roman Bold Italic', 'TimesNewRomanPS-BoldItalicMT', 'Liberation Serif Bold Italic', 'LiberationSerif-BoldItalic', 'Tinos Bold Italic', 'Tinos-BoldItalic'];

  /**
   * System fonts commonly used on Google pages and in e-mails, with the faces
   * the system font family really has: { style: { weight: [local() names] } }.
   * Names are tried in order, so later ones cover other OSes (e.g. Helvetica is
   * substituted by Arial on Windows, Arial by Liberation Sans on Linux).
   * Families with `faces: null` only get the Persian font (Persian legacy fonts).
   */
  const LOCAL_FAMILIES = [
    {
      family: 'Arial',
      faces: {
        normal: { 400: ARIAL_R, 700: ARIAL_B, 900: [...ARIAL_BLACK, ...ARIAL_B] },
        italic: { 400: ARIAL_I, 700: ARIAL_BI },
      },
    },
    {
      family: 'Helvetica',
      faces: {
        normal: {
          300: ['Helvetica Light', 'Helvetica-Light', ...ARIAL_R],
          400: ['Helvetica', ...ARIAL_R],
          700: ['Helvetica Bold', 'Helvetica-Bold', ...ARIAL_B],
          900: ['Helvetica Bold', 'Helvetica-Bold', ...ARIAL_BLACK, ...ARIAL_B],
        },
        italic: {
          300: ['Helvetica Light Oblique', 'Helvetica-LightOblique', ...ARIAL_I],
          400: ['Helvetica Oblique', 'Helvetica-Oblique', ...ARIAL_I],
          700: ['Helvetica Bold Oblique', 'Helvetica-BoldOblique', ...ARIAL_BI],
        },
      },
    },
    {
      family: 'Segoe UI',
      faces: {
        normal: {
          300: ['Segoe UI Light', 'SegoeUI-Light'],
          350: ['Segoe UI Semilight', 'SegoeUI-Semilight'],
          400: ['Segoe UI', 'SegoeUI'],
          600: ['Segoe UI Semibold', 'SegoeUI-Semibold'],
          700: ['Segoe UI Bold', 'SegoeUI-Bold'],
          900: ['Segoe UI Black', 'SegoeUIBlack', 'SegoeUI-Black'],
        },
        italic: {
          300: ['Segoe UI Light Italic', 'SegoeUI-LightItalic'],
          350: ['Segoe UI Semilight Italic', 'SegoeUI-SemilightItalic'],
          400: ['Segoe UI Italic', 'SegoeUI-Italic'],
          600: ['Segoe UI Semibold Italic', 'SegoeUI-SemiboldItalic'],
          700: ['Segoe UI Bold Italic', 'SegoeUI-BoldItalic'],
          900: ['Segoe UI Black Italic', 'SegoeUIBlack-Italic', 'SegoeUI-BlackItalic'],
        },
      },
    },
    {
      family: 'Tahoma',
      faces: { normal: { 400: ['Tahoma'], 700: ['Tahoma Bold', 'Tahoma-Bold'] } },
    },
    {
      family: 'Verdana',
      faces: {
        normal: { 400: ['Verdana'], 700: ['Verdana Bold', 'Verdana-Bold'] },
        italic: { 400: ['Verdana Italic', 'Verdana-Italic'], 700: ['Verdana Bold Italic', 'Verdana-BoldItalic'] },
      },
    },
    {
      family: 'Calibri',
      faces: {
        normal: { 300: ['Calibri Light', 'Calibri-Light'], 400: ['Calibri'], 700: ['Calibri Bold', 'Calibri-Bold'] },
        italic: {
          300: ['Calibri Light Italic', 'Calibri-LightItalic'],
          400: ['Calibri Italic', 'Calibri-Italic'],
          700: ['Calibri Bold Italic', 'Calibri-BoldItalic'],
        },
      },
    },
    {
      family: 'Times New Roman',
      faces: { normal: { 400: TNR_R, 700: TNR_B }, italic: { 400: TNR_I, 700: TNR_BI } },
    },
    {
      family: 'Times',
      faces: {
        normal: { 400: ['Times Roman', 'Times-Roman', ...TNR_R], 700: ['Times Bold', 'Times-Bold', ...TNR_B] },
        italic: { 400: ['Times Italic', 'Times-Italic', ...TNR_I], 700: ['Times Bold Italic', 'Times-BoldItalic', ...TNR_BI] },
      },
    },
    {
      family: 'Georgia',
      faces: {
        normal: { 400: ['Georgia'], 700: ['Georgia Bold', 'Georgia-Bold'] },
        italic: { 400: ['Georgia Italic', 'Georgia-Italic'], 700: ['Georgia Bold Italic', 'Georgia-BoldItalic'] },
      },
    },
    // Persian fonts people have installed locally (common in e-mails).
    ...['B Nazanin', 'B Yekan', 'B Mitra', 'B Lotus', 'B Zar', 'B Koodak', 'B Roya', 'B Titr', 'IRANSans', 'IRANYekan', 'Iranian Sans', 'Yekan', 'Nazanin', 'Mitra', 'Lotus', 'Zar'].map(
      (family) => ({ family, faces: null })
    ),
  ];
  const LOCAL_FAMILY_SET = new Set(LOCAL_FAMILIES.map((f) => f.family.toLowerCase()));
  const PERSIAN_ONLY_FACES = { normal: { 400: null, 700: null } };

  /**
   * Which of a family's face weights the browser picks for a requested weight.
   * Firefox follows the CSS Fonts algorithm; Chromium (DirectWrite on Windows)
   * takes the nearest weight, ties going lighter below 400 and heavier above.
   */
  const IS_GECKO = typeof CSS !== 'undefined' && CSS.supports('-moz-appearance', 'none');

  function cssMatch(weights, w) {
    if (weights.includes(w)) return w;
    const below = weights.filter((x) => x < w).sort((a, b) => b - a);
    const above = weights.filter((x) => x > w).sort((a, b) => a - b);
    if (w >= 400 && w <= 500) {
      const upTo500 = above.filter((x) => x <= 500);
      if (upTo500.length) return upTo500[0];
      return below.length ? below[0] : above[0];
    }
    if (w < 400) return below.length ? below[0] : above[0];
    return above.length ? above[0] : below[0];
  }

  function nearestMatch(weights, w) {
    let best = weights[0];
    let bestDist = Infinity;
    for (const x of weights) {
      const d = Math.abs(x - w);
      if (d < bestDist || (d === bestDist && (w < 400 ? x < best : x > best))) {
        best = x;
        bestDist = d;
      }
    }
    return best;
  }

  /** Split 1..1000 into ranges that natively resolve to the same face weight. */
  function weightBuckets(weights) {
    const match = IS_GECKO ? cssMatch : nearestMatch;
    const buckets = [];
    for (let w = 1; w <= 1000; w++) {
      const face = match(weights, w);
      const last = buckets[buckets.length - 1];
      if (last && last.face === face) last.hi = w;
      else buckets.push({ lo: w, hi: w, face });
    }
    return buckets;
  }

  /** Precomputed { family, style, weight: "lo hi", faceWeight, names } for every system font bucket. */
  const SYSTEM_BUCKETS = LOCAL_FAMILIES.flatMap(({ family, faces }) =>
    Object.entries(faces || PERSIAN_ONLY_FACES).flatMap(([style, byWeight]) => {
      const weights = Object.keys(byWeight).map(Number).sort((a, b) => a - b);
      return weightBuckets(weights).map((b) => ({
        family,
        style,
        weight: `${b.lo} ${b.hi}`,
        faceWeight: b.face,
        names: byWeight[b.face],
      }));
    })
  );

  // ------------------------------------------------------------------ state

  const STYLE_ATTR = 'data-persian-font-for-google';

  /** about:blank frames (e.g. in Gmail) have no hostname; use the parent page's. */
  function pageHostname() {
    if (location.hostname) return location.hostname;
    try {
      return window.parent.location.hostname;
    } catch {
      return '';
    }
  }
  const hostname = pageHostname();

  let settings = PFG.normalizeSettings();
  let ready = false;
  /** key -> { family, weight, style, stretch } of page web-font faces we have mirrored */
  const discovered = new Map();
  /** <style> elements we own; the first one holds the system-font rules. */
  const chunks = [];

  // ---------------------------------------------------------------- CSS

  const cssString = (s) => '"' + String(s).replace(/["\\]/g, '\\$&').replace(/[\n\r\f]/g, ' ') + '"';
  const unquote = (s) => String(s || '').trim().replace(/^(["'])(.*)\1$/, '$2');

  function isActive() {
    return ready && settings.enabled && !settings.disabledHosts.includes(hostname);
  }

  function fontFile(font, weight) {
    const file = PFG.pickFile(font, weight);
    return api.runtime.getURL(`fonts/${font.id}/${file.name}`);
  }

  function persianFace(font, family, { weight, style, stretch }, fileWeight) {
    const decls = [
      `font-family:${cssString(family)}`,
      `src:url(${cssString(fontFile(font, fileWeight ?? weight))}) format("woff2")`,
      `font-weight:${weight}`,
      `font-style:${style}`,
      `font-display:fallback`,
    ];
    if (stretch && stretch !== 'normal') decls.push(`font-stretch:${stretch}`);
    if (settings.scope !== 'all') decls.push(`unicode-range:${PFG.PERSIAN_UNICODE_RANGE}`);
    if (settings.size !== 100) decls.push(`size-adjust:${settings.size}%`);
    return `@font-face{${decls.join(';')}}`;
  }

  function localFace(family, names, weight, style) {
    const src = names.map((n) => `local(${cssString(n)})`).join(',');
    return `@font-face{font-family:${cssString(family)};src:${src};font-weight:${weight};font-style:${style}}`;
  }

  function systemFontCss(font) {
    const out = [];
    for (const b of SYSTEM_BUCKETS) {
      // The re-added system face must come first: for overlapping ranges the
      // face declared last wins, and ours has to win for Persian characters.
      if (b.names) out.push(localFace(b.family, b.names, b.weight, b.style));
      out.push(persianFace(font, b.family, b, b.faceWeight));
    }
    return out.join('\n');
  }

  function webFontCss(font, keys) {
    return keys.map((key) => persianFace(font, discovered.get(key).family, discovered.get(key))).join('\n');
  }

  // ---------------------------------------------------------------- DOM

  function newStyle() {
    const el = document.createElement('style');
    el.setAttribute(STYLE_ATTR, '');
    // Appended to <html> itself so it is last in document order (later
    // @font-face rules win) and survives pages that rebuild <head>.
    (document.documentElement || document).appendChild(el);
    return el;
  }

  function renderChunk(chunk) {
    let css = '';
    if (isActive()) {
      const font = PFG.getFont(settings.font);
      css = chunk.system ? systemFontCss(font) : webFontCss(font, chunk.keys);
    }
    if (chunk.el.textContent !== css) chunk.el.textContent = css;
    if (!chunk.el.isConnected) (document.documentElement || document).appendChild(chunk.el);
  }

  function renderAll() {
    for (const chunk of chunks) renderChunk(chunk);
  }

  /** Mirror any web-font faces the page has declared since the last run. */
  function syncWebFonts() {
    if (!document.fonts) return;
    const fresh = [];
    try {
      for (const face of document.fonts) {
        const family = unquote(face.family);
        if (!family || IGNORE_FAMILY.test(family)) continue;
        if (LOCAL_FAMILY_SET.has(family.toLowerCase())) continue;
        const key = [family.toLowerCase(), face.weight, face.style, face.stretch].join('|');
        if (discovered.has(key)) continue;
        discovered.set(key, { family, weight: face.weight, style: face.style, stretch: face.stretch });
        fresh.push(key);
      }
    } catch (err) {
      // document.fonts can throw while the document is being torn down.
      return;
    }
    if (!fresh.length) return;
    const chunk = { el: newStyle(), keys: fresh, system: false };
    chunks.push(chunk);
    renderChunk(chunk);
  }

  let syncTimer = 0;
  function scheduleSync(delay = 30) {
    if (syncTimer) return;
    syncTimer = setTimeout(() => {
      syncTimer = 0;
      syncWebFonts();
    }, delay);
  }

  function watchForNewFonts() {
    document.fonts?.addEventListener?.('loading', () => scheduleSync());
    document.addEventListener('DOMContentLoaded', () => scheduleSync(0), { once: true });
    window.addEventListener('load', () => scheduleSync(0), { once: true });
    // Stylesheets added later (single-page apps) may declare new web fonts.
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          const name = node.nodeName;
          if (name === 'STYLE' || name === 'LINK') {
            if (name === 'LINK') node.addEventListener('load', () => scheduleSync(), { once: true });
            if (!(node instanceof Element && node.hasAttribute(STYLE_ATTR))) scheduleSync(100);
          }
        }
      }
    });
    observer.observe(document, { childList: true, subtree: true });
  }

  // ---------------------------------------------------------------- settings

  async function loadSettings() {
    try {
      settings = PFG.normalizeSettings(await api.storage.local.get(PFG.DEFAULTS));
    } catch (err) {
      settings = PFG.normalizeSettings();
    }
  }

  async function init() {
    chunks.push({ el: newStyle(), keys: null, system: true });
    syncWebFonts();
    watchForNewFonts();
    await loadSettings();
    ready = true;
    renderAll();
    api.storage.onChanged.addListener(async (changes, area) => {
      if (area !== 'local') return;
      await loadSettings();
      renderAll();
    });
    // The popup asks the top frame which site it is on (works without the "tabs" permission).
    if (window === window.top) {
      api.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message?.type !== 'pfg:status') return undefined;
        sendResponse({ host: hostname, active: isActive(), webFontFaces: discovered.size });
        return undefined;
      });
    }
  }

  init();
})();
