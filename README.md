# 🎮 GameParsi — by Argneshin

A bilingual (فارسی/English) mini-games platform on Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/YOUR_USERNAME/gameparsi)

## ✨ Features
- 🌐 Full RTL/LTR bilingual (Persian & English)
- ⚡ Cloudflare Workers + KV (auto-provisioned)
- 🎮 Modular game system (`Game/` folder — add your own!)
- 🔗 QR code for share links
- 🛡️ Full admin panel (report/delete messages)
- 🔤 Self-hosted fonts (no Google dependency)
- 📱 Responsive + accessible

## 🚀 Deploy in 1 click
Click the badge above. You'll be asked for:
- **ADMIN_USER** — admin panel username
- **ADMIN_PASS** — admin panel password
- **PLATFORM_NAME** — your platform name (e.g. `GameParsi`)
- **JWT_SECRET** — random string for admin session signing

KV namespace is created automatically. No manual setup needed.

## 🎮 Adding a New Game
1. Copy `Game/_template/` to `Game/your-game/`
2. Edit `meta.json` (title, description, icon)
3. Edit `index.js` (routes + handlers)
4. Deploy — the game appears on the home page automatically.

## 🧱 Stack
- Cloudflare Workers (runtime + KV + Static Assets)
- Vanilla JS (no build step for the worker itself)
- Self-hosted Vazirmatn + Inter fonts

## 📄 License
GPL-3.0 © Argneshin · Coded by AsliCode
