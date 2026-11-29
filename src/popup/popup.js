(() => {
  'use strict';

  const api = globalThis.browser ?? globalThis.chrome;
  const PFG = globalThis.PFG;
  const $ = (id) => document.getElementById(id);

  let settings = PFG.normalizeSettings();
  /** hostname of the active tab when our content script runs there, else null */
  let host = null;

  // ------------------------------------------------------------ fonts for previews

  function injectFontFaces() {
    const rules = [];
    for (const font of PFG.FONTS) {
      for (const file of font.files) {
        const src = `url("../fonts/${font.id}/${file.name}") format("woff2")`;
        const weight = `${file.weight[0]} ${file.weight[1]}`;
        // Full font, and a Persian-only copy that mimics the "persian" scope.
        rules.push(`@font-face{font-family:"PFG ${font.id}";src:${src};font-weight:${weight};font-display:block}`);
        rules.push(
          `@font-face{font-family:"PFG ${font.id} fa";src:${src};font-weight:${weight};font-display:block;unicode-range:${PFG.PERSIAN_UNICODE_RANGE}}`
        );
      }
    }
    const style = document.createElement('style');
    style.textContent = rules.join('\n');
    document.head.appendChild(style);
  }

  function buildFontList() {
    const list = $('fonts');
    for (const font of PFG.FONTS) {
      const label = document.createElement('label');
      label.className = 'font';
      label.title = `${font.latin} — ${font.designer}`;

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'font';
      input.value = font.id;
      input.addEventListener('change', () => save({ font: font.id }));

      const name = document.createElement('span');
      name.className = 'font-name';
      name.textContent = font.name;
      name.style.fontFamily = `"PFG ${font.id}"`;

      const latin = document.createElement('span');
      latin.className = 'font-latin';
      latin.textContent = font.latin;

      label.append(input, name, latin);
      list.appendChild(label);
    }
  }

  // ------------------------------------------------------------ render

  function scopeHint(font) {
    if (settings.scope === 'persian') return 'متن انگلیسی و آیکون‌ها همان‌طور که هستند می‌مانند.';
    if (!font.latinGlyphs) return `«${font.name}» حروف لاتین ندارد؛ متن انگلیسی بدون تغییر می‌ماند.`;
    return 'متن انگلیسی هم با همین فونت نمایش داده می‌شود (آیکون‌ها دست نمی‌خورند).';
  }

  function render() {
    const font = PFG.getFont(settings.font);
    const siteOn = host ? !settings.disabledHosts.includes(host) : false;

    $('app').classList.toggle('off', !settings.enabled);
    $('enabled').checked = settings.enabled;
    $('status').textContent = !settings.enabled
      ? 'خاموش است'
      : host && !siteOn
        ? 'در این سایت خاموش است'
        : `فونت فعلی: ${font.name}`;

    $('siteEnabled').checked = siteOn;
    $('siteEnabled').disabled = !host || !settings.enabled;

    for (const input of document.querySelectorAll('input[name="font"]')) input.checked = input.value === font.id;
    for (const input of document.querySelectorAll('input[name="scope"]')) input.checked = input.value === settings.scope;

    $('size').value = String(settings.size);
    $('sizeOut').textContent = `${settings.size.toLocaleString('fa-IR')}٪`;
    $('sizeReset').hidden = settings.size === 100;

    const family = settings.scope === 'all' ? `"PFG ${font.id}"` : `"PFG ${font.id} fa"`;
    const preview = document.querySelector('.preview');
    preview.style.setProperty('--preview-font', `${family}, Arial, sans-serif`);
    preview.style.setProperty('--preview-scale', String(settings.size / 100));
    $('previewName').textContent = font.name;
    $('scopeHint').textContent = scopeHint(font);
  }

  function renderSite(status) {
    const site = $('site');
    host = status?.host || null;
    site.classList.toggle('unsupported', !host);
    $('host').textContent = host || 'این صفحه از سایت‌های گوگل نیست (یا هنوز دوباره بارگذاری نشده).';
    render();
  }

  // ------------------------------------------------------------ actions

  async function save(patch) {
    settings = PFG.normalizeSettings({ ...settings, ...patch });
    render();
    const out = {};
    for (const key of Object.keys(patch)) out[key] = settings[key];
    await api.storage.local.set(out);
  }

  function toggleSite(on) {
    if (!host) return;
    const hosts = new Set(settings.disabledHosts);
    if (on) hosts.delete(host);
    else hosts.add(host);
    save({ disabledHosts: [...hosts] });
  }

  async function activeTabStatus() {
    try {
      const [tab] = await api.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) return null;
      return await api.tabs.sendMessage(tab.id, { type: 'pfg:status' }, { frameId: 0 });
    } catch {
      // No content script in that tab: not a Google page, or opened before install.
      return null;
    }
  }

  async function checkPermissions() {
    const origins = api.runtime.getManifest().content_scripts?.[0]?.matches || [];
    if (!origins.length || !api.permissions?.contains) return;
    let granted = true;
    try {
      granted = await api.permissions.contains({ origins });
    } catch {
      return;
    }
    $('permission').hidden = granted;
    $('grant').onclick = async () => {
      try {
        if (await api.permissions.request({ origins })) $('permission').hidden = true;
      } catch (err) {
        console.error(err);
      }
    };
  }

  // ------------------------------------------------------------ init

  async function init() {
    injectFontFaces();
    buildFontList();

    const manifest = api.runtime.getManifest();
    $('version').textContent = `v${manifest.version}`;
    if (manifest.homepage_url) {
      $('source').href = manifest.homepage_url;
      $('source').hidden = false;
    }

    $('size').min = String(PFG.SIZE_MIN);
    $('size').max = String(PFG.SIZE_MAX);

    $('enabled').addEventListener('change', (e) => save({ enabled: e.target.checked }));
    $('siteEnabled').addEventListener('change', (e) => toggleSite(e.target.checked));
    $('size').addEventListener('input', (e) => save({ size: Number(e.target.value) }));
    $('sizeReset').addEventListener('click', () => save({ size: 100 }));
    for (const input of document.querySelectorAll('input[name="scope"]')) {
      input.addEventListener('change', () => save({ scope: input.value }));
    }

    settings = PFG.normalizeSettings(await api.storage.local.get(PFG.DEFAULTS));
    render();
    renderSite(await activeTabStatus());
    checkPermissions();
  }

  init();
})();
