/*
 * Persian Font for Google — shared data.
 *
 * Loaded as a classic script by the content script, the popup and the Node
 * build scripts (through `vm`), so it must not use `import`/`export`.
 * Everything is exposed on `globalThis.PFG`.
 */
(() => {
  'use strict';

  const GH = 'https://cdn.jsdelivr.net/gh/';
  const NPM = 'https://cdn.jsdelivr.net/npm/';

  /**
   * Bundled fonts. Every font has a regular and a bold weight (or is variable),
   * so bold Persian text never has to be faked by the browser.
   *
   * `files[].weight` is the [min, max] weight the file covers.
   * `files[].url` / `licenseFile.url` are only used by scripts/fetch-fonts.mjs.
   */
  const FONTS = [
    {
      id: 'vazirmatn',
      name: 'وزیرمتن',
      latin: 'Vazirmatn',
      designer: 'Saber Rastikerdar',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/rastikerdar/vazirmatn',
      latinGlyphs: true,
      licenseFile: { name: 'OFL.txt', url: GH + 'rastikerdar/vazirmatn@33.003/OFL.txt' },
      files: [
        { name: 'Vazirmatn-Variable.woff2', weight: [100, 900], url: GH + 'rastikerdar/vazirmatn@33.003/fonts/webfonts/Vazirmatn%5Bwght%5D.woff2' },
      ],
    },
    {
      id: 'estedad',
      name: 'استعداد',
      latin: 'Estedad',
      designer: 'Amin Abedi',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/aminabedi68/Estedad',
      latinGlyphs: true,
      licenseFile: { name: 'OFL.txt', url: GH + 'aminabedi68/Estedad@8.5/OFL.txt' },
      files: [
        { name: 'Estedad-Variable.woff2', weight: [100, 900], url: GH + 'aminabedi68/Estedad@8.5/fonts/Estedad%5Bwght%5D.woff2' },
      ],
    },
    {
      id: 'shabnam',
      name: 'شبنم',
      latin: 'Shabnam',
      designer: 'Saber Rastikerdar',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/rastikerdar/shabnam-font',
      latinGlyphs: true,
      licenseFile: { name: 'LICENSE.txt', url: GH + 'rastikerdar/shabnam-font@5.0.1/LICENSE' },
      files: [
        { name: 'Shabnam-Regular.woff2', weight: [400, 400], url: GH + 'rastikerdar/shabnam-font@5.0.1/dist/Shabnam.woff2' },
        { name: 'Shabnam-Bold.woff2', weight: [700, 700], url: GH + 'rastikerdar/shabnam-font@5.0.1/dist/Shabnam-Bold.woff2' },
      ],
    },
    {
      id: 'sahel',
      name: 'ساحل',
      latin: 'Sahel',
      designer: 'Saber Rastikerdar',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/rastikerdar/sahel-font',
      latinGlyphs: true,
      licenseFile: { name: 'LICENSE.txt', url: GH + 'rastikerdar/sahel-font@3.4.0/LICENSE' },
      files: [
        { name: 'Sahel-Regular.woff2', weight: [400, 400], url: GH + 'rastikerdar/sahel-font@3.4.0/dist/Sahel.woff2' },
        { name: 'Sahel-Bold.woff2', weight: [700, 700], url: GH + 'rastikerdar/sahel-font@3.4.0/dist/Sahel-Bold.woff2' },
      ],
    },
    {
      id: 'samim',
      name: 'صمیم',
      latin: 'Samim',
      designer: 'Saber Rastikerdar',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/rastikerdar/samim-font',
      latinGlyphs: true,
      licenseFile: { name: 'LICENSE.txt', url: GH + 'rastikerdar/samim-font@4.0.5/LICENSE' },
      files: [
        { name: 'Samim-Regular.woff2', weight: [400, 400], url: GH + 'rastikerdar/samim-font@4.0.5/dist/Samim.woff2' },
        { name: 'Samim-Bold.woff2', weight: [700, 700], url: GH + 'rastikerdar/samim-font@4.0.5/dist/Samim-Bold.woff2' },
      ],
    },
    {
      id: 'mikhak',
      name: 'میخک',
      latin: 'Mikhak',
      designer: 'Amin Abedi',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/aminabedi68/Mikhak',
      latinGlyphs: true,
      licenseFile: { name: 'OFL.txt', url: GH + 'aminabedi68/Mikhak@3.4/OFL.txt' },
      files: [
        { name: 'Mikhak-Regular.woff2', weight: [400, 400], url: GH + 'aminabedi68/Mikhak@3.4/fonts/webfonts/statics/Mikhak-Regular.woff2' },
        { name: 'Mikhak-Bold.woff2', weight: [700, 700], url: GH + 'aminabedi68/Mikhak@3.4/fonts/webfonts/statics/Mikhak-Bold.woff2' },
      ],
    },
    {
      id: 'parastoo',
      name: 'پرستو',
      latin: 'Parastoo',
      designer: 'Saber Rastikerdar',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/rastikerdar/parastoo-font',
      latinGlyphs: true,
      licenseFile: { name: 'LICENSE.txt', url: GH + 'rastikerdar/parastoo-font@2.0.1/LICENSE' },
      files: [
        { name: 'Parastoo-Regular.woff2', weight: [400, 400], url: GH + 'rastikerdar/parastoo-font@2.0.1/dist/Parastoo.woff2' },
        { name: 'Parastoo-Bold.woff2', weight: [700, 700], url: GH + 'rastikerdar/parastoo-font@2.0.1/dist/Parastoo-Bold.woff2' },
      ],
    },
    {
      id: 'noto-sans-arabic',
      name: 'نوتو سنس',
      latin: 'Noto Sans Arabic',
      designer: 'Google / Noto Project',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/notofonts/arabic',
      latinGlyphs: false,
      licenseFile: { name: 'OFL.txt', url: NPM + '@fontsource-variable/noto-sans-arabic@5.3.0/LICENSE' },
      files: [
        { name: 'NotoSansArabic-Variable.woff2', weight: [100, 900], url: NPM + '@fontsource-variable/noto-sans-arabic@5.3.0/files/noto-sans-arabic-arabic-wght-normal.woff2' },
      ],
    },
    {
      id: 'noto-naskh-arabic',
      name: 'نوتو نسخ',
      latin: 'Noto Naskh Arabic',
      designer: 'Google / Noto Project',
      license: 'SIL OFL 1.1',
      homepage: 'https://github.com/notofonts/arabic',
      latinGlyphs: false,
      licenseFile: { name: 'OFL.txt', url: NPM + '@fontsource-variable/noto-naskh-arabic@5.3.0/LICENSE' },
      files: [
        { name: 'NotoNaskhArabic-Variable.woff2', weight: [400, 700], url: NPM + '@fontsource-variable/noto-naskh-arabic@5.3.0/files/noto-naskh-arabic-arabic-wght-normal.woff2' },
      ],
    },
  ];

  /** Arabic-script blocks + ZWNJ/ZWJ/LRM/RLM + « » */
  const PERSIAN_UNICODE_RANGE = [
    'U+0600-06FF', 'U+0750-077F', 'U+0870-089F', 'U+08A0-08FF',
    'U+FB50-FDFF', 'U+FE70-FEFF', 'U+200C-200F', 'U+00AB', 'U+00BB',
  ].join(', ');

  const DEFAULTS = Object.freeze({
    enabled: true,
    font: 'vazirmatn',
    /** 'persian' = only Persian/Arabic glyphs change; 'all' = Latin too (if the font has it) */
    scope: 'persian',
    /** size-adjust percentage applied to the Persian font only */
    size: 100,
    /** hostnames where the extension is switched off */
    disabledHosts: [],
  });

  const SIZE_MIN = 80;
  const SIZE_MAX = 130;

  function getFont(id) {
    return FONTS.find((f) => f.id === id) || FONTS[0];
  }

  /** Parse a CSS font-weight value ("400", "bold", "100 900") into a number to match against. */
  function weightValue(weight) {
    const s = String(weight || '').trim().toLowerCase();
    if (s === 'bold' || s === 'bolder') return 700;
    const nums = s.split(/\s+/).map(Number).filter((n) => Number.isFinite(n));
    if (!nums.length) return 400;
    return nums.length === 1 ? nums[0] : Math.round((nums[0] + nums[1]) / 2);
  }

  /** The file that should render `weight`: a file whose range contains it, else the nearest one. */
  function pickFile(font, weight) {
    const w = weightValue(weight);
    let best = font.files[0];
    let bestDist = Infinity;
    for (const file of font.files) {
      const [lo, hi] = file.weight;
      const dist = w < lo ? lo - w : w > hi ? w - hi : 0;
      if (dist < bestDist) {
        best = file;
        bestDist = dist;
      }
    }
    return best;
  }

  function normalizeSettings(raw) {
    const s = Object.assign({}, DEFAULTS, raw || {});
    s.enabled = s.enabled !== false;
    s.font = getFont(s.font).id;
    s.scope = s.scope === 'all' ? 'all' : 'persian';
    const size = Number(s.size);
    s.size = Number.isFinite(size) ? Math.min(SIZE_MAX, Math.max(SIZE_MIN, Math.round(size))) : 100;
    s.disabledHosts = Array.isArray(s.disabledHosts) ? s.disabledHosts.filter((h) => typeof h === 'string') : [];
    return s;
  }

  globalThis.PFG = Object.freeze({
    FONTS,
    DEFAULTS,
    PERSIAN_UNICODE_RANGE,
    SIZE_MIN,
    SIZE_MAX,
    getFont,
    pickFile,
    weightValue,
    normalizeSettings,
  });
})();
