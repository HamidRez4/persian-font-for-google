<div dir="rtl">

# فونت فارسی برای گوگل

افزونهٔ متن‌باز مرورگر که متن فارسی را در جستجوی گوگل، جیمیل، مترجم، راهنما و بقیهٔ سایت‌های گوگل با یک فونت فارسی درست و زیبا (وزیرمتن، استعداد، شبنم و …) نمایش می‌دهد.

- **کروم، اج، بریو، اپرا، ویوالدی** و بقیهٔ مرورگرهای کرومیومی
- **فایرفاکس** (دسکتاپ؛ نسخهٔ اندروید هم پشتیبانی می‌شود ولی هنوز تست نشده)

[![Build](https://github.com/HamidRez4/persian-font-for-google/actions/workflows/build.yml/badge.svg)](https://github.com/HamidRez4/persian-font-for-google/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/HamidRez4/persian-font-for-google?label=%D9%86%D8%B3%D8%AE%D9%87)](https://github.com/HamidRez4/persian-font-for-google/releases/latest)

### ⬇️ [دانلود آخرین نسخه](https://github.com/HamidRez4/persian-font-for-google/releases/latest) · 📖 [آموزش نصب قدم‌به‌قدم](INSTALL.md)

<p align="center">
  <img src="docs/popup-light.png" width="300" alt="تنظیمات افزونه">
  <img src="docs/popup-dark.png" width="300" alt="تنظیمات افزونه در حالت تیره">
</p>

## ویژگی‌ها

- ۹ فونت فارسی آزاد، داخل خود افزونه (بدون دانلود از اینترنت)
- **فقط حروف فارسی** عوض می‌شوند؛ متن انگلیسی و آیکون‌های گوگل دست نمی‌خورند (یا اگر خواستید، «همهٔ متن‌ها»)
- تنظیم اندازهٔ فونت فارسی (۸۰٪ تا ۱۳۰٪)
- خاموش/روشن کردن کلی یا فقط برای یک سایت (مثلاً فقط جیمیل)
- پیش‌نمایش زنده و اعمال فوری تغییرات، بدون نیاز به بارگذاری دوبارهٔ صفحه
- روی همهٔ دامنه‌های گوگل (`google.com`، `google.de`، `google.co.uk` و …)
- بدون هیچ جمع‌آوری داده؛ فقط مجوز `storage`

## فونت‌ها

| فونت | طراح | مجوز |
|---|---|---|
| وزیرمتن (Vazirmatn) | صابر راستی‌کردار | SIL OFL 1.1 |
| استعداد (Estedad) | امین عابدی | SIL OFL 1.1 |
| شبنم (Shabnam) | صابر راستی‌کردار | SIL OFL 1.1 (+ گلیف‌های لاتین Roboto با Apache 2.0) |
| ساحل (Sahel) | صابر راستی‌کردار | SIL OFL 1.1 |
| صمیم (Samim) | صابر راستی‌کردار | SIL OFL 1.1 (+ گلیف‌های لاتین Open Sans با Apache 2.0) |
| میخک (Mikhak) | امین عابدی | SIL OFL 1.1 |
| پرستو (Parastoo) | صابر راستی‌کردار | SIL OFL 1.1 |
| نوتو سنس عربی (Noto Sans Arabic) | Google / Noto | SIL OFL 1.1 |
| نوتو نسخ عربی (Noto Naskh Arabic) | Google / Noto | SIL OFL 1.1 |

فایل‌های فونت بدون هیچ تغییری همان‌طور که منتشر شده‌اند برداشته شده‌اند (نسخه‌ها در `src/shared/fonts.js` ثابت شده‌اند). وزیرمتن، استعداد، شبنم، ساحل، صمیم، میخک و پرستو از مخزن خود طراح هستند؛ دو فونت نوتو، نسخهٔ وب «زیرمجموعهٔ عربی» منتشرشده توسط [Fontsource](https://fontsource.org) هستند (به همین دلیل حروف لاتین ندارند). متن مجوز هر فونت کنار خودش در `src/fonts/<font>/` هست.

## نصب

1. فایل مخصوص مرورگرتان را از **[صفحهٔ Releases](https://github.com/HamidRez4/persian-font-for-google/releases/latest)** دانلود کنید: `…-chrome.zip` برای کروم و مرورگرهای کرومیومی، `…-firefox.zip` (یا `…-firefox-signed.xpi`) برای فایرفاکس.
2. مراحل **[آموزش نصب](INSTALL.md)** را دنبال کنید؛ برای کروم، اج، بریو، اپرا، ویوالدی و فایرفاکس جداگانه و قدم‌به‌قدم توضیح داده شده.
3. تب‌هایی از گوگل که از قبل باز بوده‌اند را یک بار رفرش کنید.

فایل‌های Release را GitHub Actions مستقیماً از روی همین کد می‌سازد. برای ساختن روی کامپیوتر خودتان [بخش ۸ آموزش نصب](INSTALL.md#۸-ساختن-از-روی-سورس) را ببینید.

## چطور کار می‌کند؟

به‌جای اینکه `font-family` همهٔ المان‌ها را عوض کند (که آیکون‌ها و متن انگلیسی را خراب می‌کند)، افزونه فونت فارسی را با `unicode-range` محدود به حروف عربی/فارسی، **زیر همان نام فونت‌هایی که خود گوگل استفاده می‌کند** اضافه می‌کند:

1. برای فونت‌های وب خود صفحه (Google Sans، Roboto و …): برای هر `@font-face` که در `document.fonts` پیدا می‌شود یک دوقلو با همان وزن و استایل ساخته می‌شود؛ مرورگر این دو را یک فونت ترکیبی می‌بیند و فقط برای حروف فارسی سراغ فونت ما می‌آید.
2. برای فونت‌های سیستمی (Arial، Tahoma، Helvetica و …): کنار فونت فارسی، خود فونت سیستمی هم با `local()` دوباره تعریف می‌شود تا متن انگلیسی دقیقاً مثل قبل بماند.

فونت‌های آیکون (Material Icons/Symbols، Google Symbols) و ایموجی هیچ‌وقت لمس نمی‌شوند.

## محدودیت‌ها

- متن **داخل سند** در Google Docs/Sheets/Slides روی canvas کشیده می‌شود و قابل تغییر نیست (منوها و رابط کاربری عوض می‌شوند).
- متنی که فونتش فقط یک فونت سیستمی خارج از فهرست افزونه (مثل `Helvetica Neue`) یا `system-ui` باشد عوض نمی‌شود. فهرست فونت‌های سیستمی در `LOCAL_FAMILIES` داخل `src/content/content.js` است. `Helvetica Neue` عمداً در فهرست نیست تا متن لاتین در مک عوض نشود.
- برای فونت‌های سیستمی که در فهرست هستند، فونت فارسی جای حروف فارسی را می‌گیرد و متن لاتین با همان وزن‌هایی که مرورگر خودش انتخاب می‌کرد دوباره تعریف می‌شود (قاعدهٔ انتخاب وزن در کروم و فایرفاکس فرق دارد و افزونه هر دو را رعایت می‌کند). تنها استثنای شناخته‌شده: Arial/Helvetica **ایتالیک** با وزن ۸۵۰ به بالا در کروم، Bold Italic نمایش داده می‌شود نه Arial Black.
- در فونت‌های فارسی نصب‌شده روی سیستم (B Nazanin، IRANSans و …) حروف لاتین به فونت بعدی در فهرست فونت‌های صفحه می‌روند.
- خاموش کردن «این سایت» بر اساس دامنهٔ هر فریم است؛ iframeهای گوگل از یک زیردامنهٔ دیگر (مثلاً پنجرهٔ حساب کاربری) تنظیم خودشان را دارند.

## چه چیزهایی تست شده؟

روی ویندوز ۱۰ با Chrome 158 و Firefox 161، با نصب واقعی افزونه و اندازه‌گیری فونتی که مرورگر واقعاً برای هر متن استفاده کرده (در کروم از طریق DevTools Protocol، در فایرفاکس با مقایسهٔ عرض متن):

- صفحهٔ اصلی گوگل، مرکز راهنمای جیمیل (support.google.com)، Google Translate، Google Maps، صفحهٔ ورود حساب گوگل و صفحهٔ آیکون‌های Google Fonts: همهٔ متن‌های فارسی با فونت انتخابی، متن لاتین بدون تغییر، آیکون‌ها (Material Icons، Google Symbols) سالم.
- همهٔ وزن‌ها (۱ تا ۱۰۰۰) و ایتالیک برای فونت‌های سیستمی فهرست، در هر دو مرورگر.
- تغییر فونت، اندازه، حالت «همهٔ متن‌ها» و خاموش/روشن کردن کلی و برای یک سایت، به‌صورت زنده.

**تست نشده:** صفحهٔ نتایج جستجو و خود جیمیل (در محیط تست، گوگل کپچا نشان می‌داد)، مک و لینوکس، و فایرفاکس اندروید. اگر روی این‌ها مشکلی دیدید لطفاً issue باز کنید.

## توسعه

</div>

```sh
npm run fetch-fonts      # download fonts again from upstream (pinned versions)
npm run update-domains   # refresh scripts/google-domains.txt from google.com/supported_domains
npm run icons            # re-render src/icons/*.png with a local Chrome/Edge
npm run build            # dist/chrome + dist/firefox + zips
npm run lint:firefox     # web-ext lint on the Firefox build
```

<div dir="rtl">

- همهٔ اطلاعات فونت‌ها در `src/shared/fonts.js` است. برای افزودن فونت جدید یک مورد به `FONTS` اضافه کنید (با فایل woff2 و مجوز آزاد) و `npm run fetch-fonts` را اجرا کنید. هر فونت باید حداقل وزن معمولی و ضخیم (یا نسخهٔ متغیر) داشته باشد.
- دامنه‌هایی که افزونه رویشان کار می‌کند از `scripts/google-domains.txt` ساخته می‌شوند. برای افزودن سایت دیگر (مثلاً YouTube) کافی است دامنه‌اش را به همین فایل اضافه کنید.
- لینک «کد منبع» در پنجرهٔ افزونه از فیلد `homepage` در `package.json` خوانده می‌شود.

### ساخت خودکار و انتشار نسخه

- با هر push به `main` (و هر Pull Request)، [GitHub Actions](.github/workflows/build.yml) افزونه را برای کروم و فایرفاکس می‌سازد، با `web-ext lint` بررسی می‌کند و خروجی را به‌عنوان Artifact نگه می‌دارد.
- برای انتشار نسخهٔ جدید، `version` را در `package.json` بالا ببرید، commit کنید و تگ همان نسخه را push کنید:

</div>

```sh
git tag v1.0.1
git push origin v1.0.1
```

<div dir="rtl">

  با این کار یک Release با فایل‌های zip ساخته می‌شود (تگ باید با نسخهٔ `package.json` یکی باشد).
- **اختیاری — فایل امضاشدهٔ فایرفاکس:** اگر در تنظیمات مخزن دو Secret به نام‌های `AMO_JWT_ISSUER` و `AMO_JWT_SECRET` (کلیدهای API از [addons.mozilla.org](https://addons.mozilla.org/developers/addon/api/key/)) بسازید، هر Release یک فایل `-firefox-signed.xpi` هم خواهد داشت که در فایرفاکس معمولی برای همیشه نصب می‌شود.

## حریم خصوصی

افزونه هیچ داده‌ای جمع‌آوری یا ارسال نمی‌کند و هیچ درخواست شبکه‌ای نمی‌فرستد. فونت‌ها داخل خود افزونه‌اند و تنظیمات فقط در `storage.local` مرورگر خودتان ذخیره می‌شود.

## مجوز

کد افزونه با مجوز [MIT](LICENSE) منتشر شده است. فونت‌ها هر کدام مجوز خودشان را دارند (جدول بالا).

</div>

---

## English

**Persian Font for Google** is an open-source extension for Chromium browsers (Chrome, Edge, Brave, Opera, Vivaldi) and Firefox (desktop; Android is supported but untested) that renders Persian text on Google sites with a proper Persian font — Vazirmatn, Estedad, Shabnam, Sahel, Samim, Mikhak, Parastoo, Noto Sans Arabic or Noto Naskh Arabic.

- Only Persian/Arabic-script glyphs change by default; Latin text and icon fonts stay exactly as they were (an "all text" mode is available).
- Font size adjustment, per-site on/off, live preview.
- Fonts are bundled; the extension makes no network requests and collects no data. The only permission is `storage` (plus access to Google domains).

**How:** instead of overriding `font-family`, it adds `@font-face` rules limited by `unicode-range` to the Arabic script under the family names the page already uses. Web fonts found in `document.fonts` get a twin face with identical descriptors (so the browser composes them); common system fonts (Arial, Tahoma, …) are re-declared with `local()` so Latin text keeps its original font.

**Install:** download the latest package from [Releases](https://github.com/HamidRez4/persian-font-for-google/releases/latest) and follow [INSTALL.md](INSTALL.md#english-short).

**Build:** `npm run build` (Node 22+, no dependencies). GitHub Actions builds and lints every push; pushing a `v*` tag that matches `package.json` publishes a release with the zips (plus a signed Firefox `.xpi` when the `AMO_JWT_ISSUER` / `AMO_JWT_SECRET` secrets are set).

**Tested** on Windows 10 with Chrome 158 and Firefox 161 (Google home, Gmail Help Center, Translate, Maps, account sign-in, Google Fonts icons; every weight 1–1000 and italics for the listed system fonts). **Not tested:** the search results page and Gmail itself (Google served a captcha in the test environment), macOS, Linux and Firefox for Android.

**Licence:** code under MIT; each font under its own licence (SIL OFL 1.1; Shabnam and Samim also contain Apache-2.0 Latin glyphs from Roboto / Open Sans), included next to the font files. The two Noto fonts are Fontsource's Arabic-subset web builds.
