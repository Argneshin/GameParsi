gameparsi/
├── wrangler.toml
├── package.json
├── .dev.vars.example          ← secrets برای Deploy Button
├── README.md                  ← با badge دیپلوی
├── public/
│   └── fonts/                 ← فونت‌های self-hosted (Vazirmatn + Inter)
├── Game/                      ← پوشه توسعه بازی‌ها
│   ├── message/
│   │   ├── index.js
│   │   └── meta.json
│   └── _template/             ← قالب برای بازی جدید
│       ├── index.js
│       └── meta.json
└── src/
    ├── index.js               ← روتر اصلی + بارگذاری داینامیک بازی‌ها
    ├── i18n.js
    ├── utils.js
    ├── auth.js                ← مدیریت ادمین (JWT + KV)
    ├── qr.js                  ← تولید QR Code
    └── templates/
        ├── layout.js
        ├── home.js
        ├── admin.js
        └── ... (بازی‌ها از Game/ لود میشن)
