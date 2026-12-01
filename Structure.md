#Structure.md

gameparsi/
├── wrangler.toml
├── package.json
├── src/
│   ├── index.js              ← روتر اصلی
│   ├── i18n.js               ← دیکشنری فارسی/انگلیسی
│   ├── templates/
│   │   ├── layout.js         ← قالب مشترک + فوتر
│   │   ├── home.js           ← لیست گیم‌ها
│   │   ├── create.js         ← فرم ساخت پیام
│   │   └── receive.js        ← صفحه دریافت پیام (3 مرحله)
│   └── utils.js              ← توکن، اعتبارسنجی، JSON
└── README.md
