
# 📁 Project Structure / ساختار پروژه

**Version:** v2.0.0 — see [CHANGELOG.md](CHANGELOG.md)

> Full tree with **English** and **فارسی** annotations for every file.
> درخت کامل با توضیح **انگلیسی** و **فارسی** برای هر فایل.

---

## 🌳 Full Tree
```

gameparsi/
│
├── 📄 README.md                    # EN docs — مستندات انگلیسی
├── 📄 README.fa.md                 # FA docs — مستندات فارسی
├── 📄 STRUCTURE.md                 # THIS FILE — این فایل
├── 📄 LICENSE                      # MIT License — لایسنس MIT
├── 📄 package.json                 # NPM config + Deploy Button secrets — تنظیمات NPM و سکرت‌های دیپلوی
├── 📄 wrangler.toml                # Cloudflare Workers config — تنظیمات ورکر
├── 📄 .dev.vars.example            # ENV template — قالب متغیرهای محیطی
├── 📄 .gitignore                   # Git ignore list — لیست نادیده‌گیری گیت
│
├── 📁 scripts/                     # BUILD HELPERS — اسکریپت‌های ساخت
│   └── 📄 generate-games.mjs       # Builds src/games.generated.js — رجیستری بازی‌ها رو می‌سازه
│
├── 📁 public/                      # STATIC ASSETS — فایل‌های استاتیک
│   ├── 📄 logo.svg                 # App logo — لوگوی برنامه
│   ├── 📄 favicon.ico              # Browser icon — آیکون مرورگر
│   └── 📁 fonts/                   # Self-hosted fonts — فونت‌های محلی
│       ├── 📄 Vazirmatn-variable.woff2   # Persian variable font — فونت متغیر فارسی
│       └── 📄 Inter-variable.woff2       # Latin variable font — فونت متغیر لاتین
│
├── 📁 src/                         # WORKER CORE — هسته ورکر
│   │
│   ├── 📄 index.js                 # Main router — روتر اصلی
│   │                               #   Routes: /, /admin, /game/, /api/
│   │                               #   مسیرها: /, /admin, /game/, /api/
│   │
│   ├── 📄 games.generated.js       # Static game registry (generated) — رجیستری استاتیک بازی‌ها (خودکار)
│   │
│   ├── 📄 auth.js                  # Admin JWT auth — احراز هویت ادمین
│   │                               #   HMAC signing, verify, login, logout
│   │                               #   امضای HMAC، تایید، لاگین، خروج
│   │
│   ├── 📄 i18n.js                  # Translations dict — دیکشنری ترجمه
│   │                               #   fa + en strings, helper t(lang, key)
│   │                               #   رشته‌های fa و en، تابع کمکی t(lang, key)
│   │
│   ├── 📄 qr.js                    # QR generator — تولید QR
│   │                               #   Uses @goker/qr-code (Workers-safe)
│   │                               #   از @goker/qr-code استفاده می‌کنه (سازگار با Workers)
│   │
│   ├── 📄 utils.js                 # Helpers — ابزارهای کمکی
│   │                               #   json(), html(), escapeHtml(),
│   │                               #   randomToken(), pickLang(), getBaseUrl()
│   │
│   └── 📁 templates/               # HTML templates — قالب‌های HTML
│       ├── 📄 layout.js            # Base layout — چیدمان مشترک
│       │                           #   Header, logo, footer, fonts, CSS vars
│       │                           #   هدر، لوگو، فوتر، فونت‌ها، متغیرهای CSS
│       ├── 📄 home.js              # Home page — صفحه اصلی (game grid / شبکه بازی‌ها)
│       └── 📄 admin.js             # Admin panel — پنل مدیریت
│
└── 📁 Game/                        # 🎮 GAME MODULES — ماژول‌های بازی
│
├── 📁 _template/               # 📋 TEMPLATE — قالب کپی‌پذیر
│   ├── 📄 meta.json            #   {title, description, icon}
│   └── 📄 index.js             #   export default { fetch() {} }
│
└── 📁 message/                 # 💬 GAME 1: "I Have a Message" — بازی «یه پیام دارم»
├── 📄 meta.json            #   Game metadata — متادیتای بازی
├── 📄 index.js             #   Game router — روتر بازی
│                           #     /game/message           → create — ساخت
│                           #     /game/message/m/:token   → receive — دریافت
│                           #     /game/message/api/*      → APIs — اندپوینت‌ها
└── 📄 receive.js           #   Receive page — صفحه دریافت پیام
#     3-step flow: name → confirm → message
#     جریان ۳ مرحله‌ای: اسم → تایید → پیام

```

---

## 📖 Directory Guide / راهنمای پوشه‌ها

### `public/` — Static Assets / فایل‌های استاتیک
| | |
|---|---|
| **EN** | Served directly by Cloudflare's CDN. Files here are never processed by the Worker. |
| **FA** | مستقیم توسط CDN کلادفلر سرو می‌شن. توسط ورکر پردازش نمی‌شن. |

**Put here / این‌جا بذار:** fonts, images, favicon, manifest, robots.txt — فونت، تصویر، فاوآیکون، منیفست، رباتس

---

### `src/` — Worker Core / هسته ورکر
| | |
|---|---|
| **EN** | The main Worker logic. Only the router (`index.js`) is the entry point. |
| **FA** | منطق اصلی ورکر. فقط روتر (`index.js`) نقطه وروده. |

**`index.js`** — All HTTP routing happens here. Game modules come from the static registry in `src/games.generated.js` (built by `scripts/generate-games.mjs`), because Wrangler bundles with esbuild and has no `import.meta.glob`.
**`index.js`** — تمام روتیگ HTTP اینجاست. ماژول‌های بازی از رجیستری استاتیک `src/games.generated.js` میان (ساخته‌شده با `scripts/generate-games.mjs`)، چون Wrangler با esbuild باندل می‌کنه و `import.meta.glob` نداره.

**`auth.js`** — Stateless HMAC-signed tokens. No session DB needed.
**`auth.js`** — توکن‌های HMAC بدون حالت. نیازی به دیتابیس سشن نیست.

**`i18n.js`** — Every UI string lives here. Add a language by adding a new dict.
**`i18n.js`** — همه رشته‌های UI اینجان. با اضافه کردن یه دیکشنری، زبان جدید اضافه کن.

**`qr.js`** — Server-side QR SVG generation (no DOM needed).
**`qr.js`** — تولید QR سمت سرور (بدون نیاز به DOM).

**`templates/`** — Server-rendered HTML. No client framework, no hydration.
**`templates/`** — HTML رندر شده سمت سرور. بدون فریمورک کلاینت، بدون hydration.

---

### `Game/` — Game Modules / ماژول‌های بازی 🎮
| | |
|---|---|
| **EN** | Each subfolder is a self-contained game. Drop a folder → it appears on the home page. |
| **FA** | هر زیرپوشه یه بازی مستقل. یه پوشه بذار → توی صفحه اصلی ظاهر می‌شه. |

#### Required files in each game folder / فایل‌های لازم در هر پوشه بازی

**`meta.json`** — Metadata / متادیتا
```json
{
  "title":       { "fa": "اسم بازی",  "en": "Game Name" },
  "description": { "fa": "توضیح",     "en": "Description" },
  "icon": "🎮",
  "author": "Your Name",
  "version": "1.0.0"
}
```

index.js — Handler / هندلر

```js
export default {
  async fetch(request, env, ctx, { subPath, lang, base }) {
    // subPath → path after /game/<game-name> — مسیر بعد از /game/<اسم-بازی>
    // lang    → "fa" | "en" — زبان
    // base    → request origin (e.g. https://foo.workers.dev) — آدرس مبدا
    // env     → Worker bindings (KV, vars, secrets) — بایندینگ‌های ورکر
  }
};
```

Add a new game / اضافه کردن بازی جدید

```bash
cp -r Game/_template Game/my-game
# edit meta.json + index.js — ویرایش فایل‌ها
npm run deploy
```

---

🔄 Request Flow / جریان درخواست

```
1. Browser                     → GET /game/message/m/abc123
2. Cloudflare CDN              → checks public/ cache (miss) — بررسی کش
3. Worker (src/index.js)       → matches /game/:name/* — تطبیق مسیر
4. Game module                 → Game/message/index.js
5. Handler                     → subPath = "/m/abc123"
6. Response                    → receivePage(lang, "abc123", env)
7. Rendered HTML               → back to browser — برگشت به مرورگر
```

---

🔑 Environment Variables / متغیرهای محیطی

Variable Type Required Description توضیح
ADMIN_USER Secret ✅ Admin username نام کاربری ادمین
ADMIN_PASS Secret ✅ Admin password رمز عبور ادمین
JWT_SECRET Secret ✅ Session signing key کلید امضای سشن
PLATFORM_NAME Var ✅ Site name اسم سایت
GAMEPARSI_KV KV ✅ auto Storage ذخیره‌سازی (خودکار)

Auto-injected by Deploy Button — the user only provides values, Cloudflare creates the KV namespace automatically.
توسط دکمه دیپلوی خودکار تزریق می‌شه — کاربر فقط مقدار می‌ده، کلادفلر KV رو خودکار می‌سازه.

---

🗄️ KV Schema / ساختار KV

Key format: msg:<token> (token = 8 random chars)
فرمت کلید: msg:<توکن> (توکن = ۸ کاراکتر تصادفی)

```json
{
  "sender":   "علی",
  "receiver": "رضا",
  "message":  "سلام! این یه پیام مخفیه...",
  "createdAt": 1733000000000
}
```

TTL: 30 days (expirationTtl: 2592000) — ۳۰ روز

---

🧭 URL Map / نقشه آدرس‌ها

Path Method Description توضیح
/ GET Home (game list) صفحه اصلی
/?lang=en GET English mode حالت انگلیسی
/admin GET Admin panel or login پنل مدیریت / لاگین
/game/:name GET Game entry ورودی بازی
/game/:name/* ANY Game internal route مسیر داخلی بازی
/api/admin/login POST Admin login لاگین ادمین
/api/admin/logout POST Admin logout خروج ادمین
/api/admin/messages GET List all messages لیست پیام‌ها
/api/admin/delete/:token DELETE Delete a message حذف پیام

Message game endpoints / اندپوینت‌های بازی پیام

Path Method Description توضیح
/game/message GET Create form فرم ساخت
/game/message/m/:token GET Receive page صفحه دریافت
/game/message/api/create POST Create message ساخت پیام
/game/message/api/verify POST Verify receiver name تایید اسم گیرنده
/game/message/api/message/:token POST Fetch message واکشی پیام

---

🎨 Styling / استایل‌دهی

· No CSS framework — all styles in layout.js inside a <style> tag
· بدون فریمورک CSS — همه استایل‌ها در layout.js داخل تگ <style>
· CSS variables for theming (--bg, --red, --white, etc.)
· متغیرهای CSS برای تم (--bg، --red، --white، و...)
· Dark-first — designed for color-scheme: dark
· تاریک‌محور — طراحی برای color-scheme: dark
· RTL/LTR — dir attribute toggles, --font swaps between Vazirmatn/Inter
· راست‌چین/چپ‌چین — dir عوض می‌شه، --font بین وزیرمتن و اینتر سوییچ می‌شه

---

🚢 Deploy Checklist / چک‌لیست دیپلوی

□ Repo pushed to GitHub (public) — ریپو روی گیت‌هاب پابلیک
□ README.md badge updated with your repo URL — badge با آدرس ریپوی خودت
□ public/fonts/ contains both .woff2 files — هر دو فایل فونت
□ public/logo.svg replaced with your own (optional) — لوگوی خودت (اختیاری)
□ Deploy Button clicked → env vars entered — دکمه دیپلوی + مقادیر
□ Site reachable at *.workers.dev — سایت در دسترس
□ Test /admin login works — تست لاگین ادمین
□ Test message create + receive flow — تست ساخت و دریافت پیام
□ (Optional) Custom domain added — دامنه اختصاصی (اختیاری)

---

<div align="center">

🇬🇧 README · 🇮🇷 README فارسی

© Argneshin · Coded by AsliCode

</div>
