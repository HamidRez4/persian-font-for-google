<div dir="rtl">

# آموزش نصب «فونت فارسی برای گوگل»

## ۱. دانلود

آخرین نسخه را از **[صفحهٔ Releases](https://github.com/HamidRez4/persian-font-for-google/releases/latest)** دانلود کنید:

| مرورگر | فایلی که باید دانلود کنید |
|---|---|
| کروم، اج، بریو، اپرا، ویوالدی و بقیهٔ مرورگرهای کرومیومی | `persian-font-for-google-<نسخه>-chrome.zip` |
| فایرفاکس | `persian-font-for-google-<نسخه>-firefox-signed.xpi` (اگر هست) یا `persian-font-for-google-<نسخه>-firefox.zip` |

> فایل‌ها به‌صورت خودکار با GitHub Actions از روی همین کد ساخته می‌شوند.

---

## ۲. نصب در کروم، اج، بریو، اپرا و ویوالدی

1. فایل `…-chrome.zip` را دانلود کنید.
2. فایل زیپ را در یک **پوشهٔ دائمی** باز (Extract) کنید؛ مثلاً `Documents\persian-font-for-google`.
   این پوشه را بعداً پاک یا جابه‌جا نکنید، چون مرورگر افزونه را از همین پوشه می‌خواند.
3. صفحهٔ افزونه‌های مرورگرتان را باز کنید (آدرس را در نوار آدرس بنویسید):

   | مرورگر | آدرس |
   |---|---|
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Brave | `brave://extensions` |
   | Opera | `opera://extensions` |
   | Vivaldi | `vivaldi://extensions` |

4. گزینهٔ **Developer mode** (حالت توسعه‌دهنده) را روشن کنید.
   در کروم، بریو و اپرا گوشهٔ بالای صفحه است؛ در اج در منوی کنار صفحه.
5. روی دکمهٔ **Load unpacked** بزنید و پوشه‌ای را انتخاب کنید که فایل `manifest.json` مستقیماً داخلش است.
6. روی آیکون پازل 🧩 کنار نوار آدرس بزنید و افزونه را **سنجاق (Pin)** کنید تا آیکونش همیشه دیده شود.
7. تب‌هایی از گوگل که از قبل باز بوده‌اند را یک بار **رفرش** کنید.

> اگر کروم هنگام باز شدن پیغامی دربارهٔ «developer mode extensions» نشان داد، آن را ببندید؛ افزونه فعال می‌ماند.

---

## ۳. نصب در فایرفاکس

### روش اول: فایل امضاشده `.xpi` (دائمی — پیشنهادی)

اگر در Releases فایلی با پسوند `-firefox-signed.xpi` هست:

1. آن را دانلود کنید.
2. فایل را روی پنجرهٔ فایرفاکس بکشید و رها کنید (یا در فایرفاکس `Ctrl+O` بزنید و فایل را انتخاب کنید).
3. روی **Add** (افزودن) بزنید.

### روش دوم: نصب موقت (تا وقتی فایرفاکس بسته شود)

1. در نوار آدرس بنویسید: `about:debugging#/runtime/this-firefox`
2. روی **Load Temporary Add-on…** بزنید.
3. فایل `…-firefox.zip` را انتخاب کنید (لازم نیست زیپ را باز کنید).

با بستن فایرفاکس افزونه حذف می‌شود و باید دوباره همین کار را بکنید.

### روش سوم: نصب دائمی بدون امضا (فقط Firefox Developer Edition، Nightly یا ESR)

فایرفاکس معمولی افزونهٔ امضانشده را دائمی نصب نمی‌کند. در نسخه‌های گفته‌شده:

1. به `about:config` بروید و `xpinstall.signatures.required` را `false` کنید.
2. پسوند فایل `…-firefox.zip` را به `.xpi` تغییر دهید.
3. به `about:addons` بروید، روی چرخ‌دنده ⚙️ بزنید و **Install Add-on From File…** را انتخاب کنید.

> اگر بعد از نصب، در پنجرهٔ افزونه دکمهٔ «اجازه دادن» دیدید، رویش بزنید تا افزونه به سایت‌های گوگل دسترسی داشته باشد.

---

## ۴. استفاده

روی آیکون افزونه بزنید:

- **فونت:** یکی از ۹ فونت را انتخاب کنید؛ تغییر بلافاصله روی صفحه اعمال می‌شود.
- **اندازه:** اگر فونت فارسی کوچک یا بزرگ به نظر می‌رسد، از ۸۰٪ تا ۱۳۰٪ تنظیمش کنید.
- **اعمال روی:** «فقط حروف فارسی» (پیش‌فرض) یا «همهٔ متن‌ها» (حروف انگلیسی هم با همین فونت).
- **این سایت:** خاموش/روشن کردن افزونه فقط برای سایتی که الان باز است (مثلاً فقط جیمیل).
- کلید بالای پنجره افزونه را کلاً خاموش/روشن می‌کند.

---

## ۵. به‌روزرسانی

- **کروم و بقیه:** زیپ نسخهٔ جدید را دانلود کنید، محتوایش را **جایگزین محتوای همان پوشهٔ قبلی** کنید، بعد در صفحهٔ افزونه‌ها روی دکمهٔ رفرش ↻ کارت افزونه بزنید. تنظیمات شما حفظ می‌شود.
- **فایرفاکس (xpi امضاشده):** فایل نسخهٔ جدید را مثل بار اول نصب کنید.

## ۶. حذف

- **کروم و بقیه:** در صفحهٔ افزونه‌ها روی **Remove** بزنید (بعد می‌توانید پوشه را هم پاک کنید).
- **فایرفاکس:** `about:addons` ← سه‌نقطهٔ کنار افزونه ← **Remove**.

---

## ۷. مشکلات رایج

| مشکل | راه‌حل |
|---|---|
| فونت عوض نمی‌شود | تب را رفرش کنید. در پنجرهٔ افزونه ببینید کلید اصلی و کلید «این سایت» روشن باشند. |
| در کروم اصلاً کار نمی‌کند | در صفحهٔ افزونه‌ها روی **Details** بزنید و در بخش **Site access** گزینهٔ «On all sites» یا «On specific sites» را انتخاب کنید (نه «On click»). |
| متن داخل Google Docs عوض نمی‌شود | متن سند در Docs/Sheets/Slides روی canvas کشیده می‌شود و قابل تغییر نیست؛ فقط منوها عوض می‌شوند. |
| پنجرهٔ افزونه می‌گوید «این صفحه از سایت‌های گوگل نیست» | یعنی تب فعلی گوگل نیست، یا قبل از نصب باز شده و باید رفرش شود. |

مشکل دیگری دیدید؟ لطفاً در [Issues](https://github.com/HamidRez4/persian-font-for-google/issues) گزارش دهید (اسم مرورگر، آدرس صفحه و یک اسکرین‌شات خیلی کمک می‌کند).

---

## ۸. ساختن از روی سورس

پیش‌نیاز: [Node.js](https://nodejs.org) نسخهٔ ۲۲ یا بالاتر و Git.

</div>

```sh
git clone https://github.com/HamidRez4/persian-font-for-google.git
cd persian-font-for-google
npm run build
```

<div dir="rtl">

خروجی‌ها در `dist/chrome`، `dist/firefox` و فایل‌های zip کنارشان ساخته می‌شوند و بعد مثل بخش‌های ۲ و ۳ نصبشان کنید.

</div>

---

## English (short)

1. Download the latest `…-chrome.zip` or `…-firefox.zip` / `…-firefox-signed.xpi` from [Releases](https://github.com/HamidRez4/persian-font-for-google/releases/latest).
2. **Chromium browsers:** extract the zip to a permanent folder → open `chrome://extensions` (`edge://`, `brave://`, `opera://`, `vivaldi://`) → enable *Developer mode* → *Load unpacked* → pick the folder containing `manifest.json`.
3. **Firefox:** open the signed `.xpi` if the release has one (permanent); otherwise `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on…* → pick the zip (removed when Firefox closes). Unsigned permanent installs need Developer Edition / Nightly / ESR with `xpinstall.signatures.required = false`.
4. Reload Google tabs that were already open.
