# 🎮 GameParsi — by Argneshin

A bilingual (فارسی/English) mini-games platform running on **Cloudflare Workers**.

## 🕹 Games
- 💬 **I Have a Message** / «یه پیام دارم» — Send a secret message to a friend with a personal link.

## ✨ Features
- 🌐 Full RTL/LTR bilingual UI (Persian & English)
- ⚡ Cloudflare Workers + KV (free tier friendly)
- 🔗 Shareable link per message, no account needed
- 🔒 Name verification before revealing the message
- ⏳ Messages auto-expire after 30 days
- 📱 Fully responsive & accessible

## 🚀 Deploy in 4 steps

```bash
# 1) Install
npm install

# 2) Create KV namespace
npx wrangler kv namespace create GAMEPARSI_KV
#    → copy the printed id into wrangler.toml

# 3) Set your BASE_URL in wrangler.toml
#    e.g. BASE_URL = "https://gameparsi.your-subdomain.workers.dev"

# 4) Deploy
npx wrangler deploy
```

### Deploy to Cloudflare

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/YOUR_USERNAME/gameparsi)

## 🧱 Stack
- Cloudflare Workers (runtime)
- Cloudflare KV (storage)
- Vanilla JS + HTML + CSS (no build step)

## 🔐 Privacy
Messages are stored for **30 days** and then deleted automatically. No tracking, no analytics.

## 📄 License
MIT © Argneshin · Coded by AsliCode
