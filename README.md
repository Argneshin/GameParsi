<div align="center">

<img src="public/logo.svg" width="90" alt="GameParsi Logo">

# 🎮 GameParsi

**A bilingual mini-games platform on Cloudflare Workers**

Built with ❤️ by **Argneshin** · Coded by **AsliCode**

[![Website](https://img.shields.io/badge/🌐_Live_Site-gameparsi.workers.dev-ff4545?style=for-the-badge)](https://gameparsi.workers.dev)
[![Persian](https://img.shields.io/badge/🇮🇷_مستندات_فارسی-README.fa.md-2ea44f?style=for-the-badge)](README.fa.md)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/YOUR_USERNAME/gameparsi)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌐 **Bilingual** | Full RTL/LTR support — Persian & English |
| ⚡ **Cloudflare Workers** | Runs on the edge, globally distributed |
| 🗄️ **Auto KV** | KV namespace created automatically on deploy |
| 🎮 **Modular Games** | Add a new game = drop a folder in `Game/` |
| 🔗 **QR Sharing** | Every share link gets a scannable QR code |
| 🛡️ **Admin Panel** | Login-protected panel to view/delete messages |
| 🔤 **Self-hosted Fonts** | Vazirmatn + Inter, zero Google requests |
| 📱 **Responsive** | Mobile-first, accessible, dark theme |
| ⏳ **Auto-expiry** | Messages deleted after 30 days |
| 🔒 **Privacy-first** | No tracking, no analytics, no accounts |

---

## 🚀 Deploy in One Click

Click the badge above. Cloudflare will ask for:

| Variable | Description | Example |
|----------|-------------|---------|
| `ADMIN_USER` | Admin panel username | `admin` |
| `ADMIN_PASS` | Admin panel password (strong!) | `my-S3cret-Pass!` |
| `PLATFORM_NAME` | Your platform name | `GameParsi` |
| `JWT_SECRET` | Random hex for session signing | `openssl rand -hex 32` |

**KV namespace is created automatically.** No manual setup needed.

After deploy, your site lives at:
