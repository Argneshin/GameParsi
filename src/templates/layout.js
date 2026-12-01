import { t } from "../i18n.js";
import { escapeHtml } from "../utils.js";

export function layout({ lang, title, body, path = "/" }) {
  const d = t(lang, "dir");
  const other = lang === "fa" ? "en" : "fa";
  const switchHref = `${path}?lang=${other}`;
  const langSwitchLabel = t(lang, "lang_switch");

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${d}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#080808">
<title>${escapeHtml(title)} — GameParsi</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${BASE_CSS(lang)}</style>
</head>
<body>
<div class="bg-glow bg-glow-1"></div>
<div class="bg-glow bg-glow-2"></div>

<header class="site-header">
  <a href="/?lang=${lang}" class="brand">
    <span class="brand-logo">◆</span>
    <span class="brand-text">
      <strong>Argneshin</strong>
      <small>GameParsi</small>
    </span>
  </a>
  <a href="${switchHref}" class="lang-switch" aria-label="Switch language">
    ${escapeHtml(langSwitchLabel)}
  </a>
</header>

<main class="container">${body}</main>

<footer class="site-footer">
  <span>${escapeHtml(t(lang, "footer"))}</span>
</footer>

</body>
</html>`;
}

function BASE_CSS(lang) {
  const isFa = lang === "fa";
  return `
:root{
  color-scheme:dark;
  --bg:#080808; --panel:#151515; --border:#303030;
  --muted:#929292; --red:#ff4545; --white:#f5f5f5;
  --font:${isFa ? "'Vazirmatn'" : "'Inter'"},system-ui,sans-serif;
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{min-height:100%}
body{
  min-height:100dvh; display:flex; flex-direction:column;
  padding:0; background:var(--bg); color:var(--white);
  font-family:var(--font); overflow-x:hidden; position:relative;
}
.bg-glow{position:fixed;border-radius:50%;filter:blur(120px);pointer-events:none;z-index:0}
.bg-glow-1{width:300px;height:300px;background:#8b0000;opacity:.18;top:-130px;right:-100px}
.bg-glow-2{width:300px;height:300px;background:#555;opacity:.12;bottom:-120px;left:-100px}

.site-header{
  position:sticky; top:0; z-index:20;
  display:flex; align-items:center; justify-content:space-between;
  padding:14px 20px; background:rgba(8,8,8,.85);
  backdrop-filter:blur(12px); border-bottom:1px solid var(--border);
}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--white)}
.brand-logo{
  display:inline-grid;place-items:center;
  width:34px;height:34px;border-radius:10px;
  background:linear-gradient(135deg,#ff4545,#7a0c0c);
  font-size:16px;color:#fff;box-shadow:0 4px 20px #ff454533;
}
.brand-text{display:flex;flex-direction:column;line-height:1.1}
.brand-text strong{font-size:13px;font-weight:800;letter-spacing:.3px}
.brand-text small{font-size:10px;color:var(--muted);letter-spacing:.5px}
.lang-switch{
  padding:8px 14px;border:1px solid var(--border);border-radius:10px;
  background:#111;color:var(--white);text-decoration:none;
  font-size:12px;font-weight:700;transition:.2s;
}
.lang-switch:hover{background:#1c1c1c;border-color:#555}

.container{
  position:relative;z-index:1;flex:1;
  width:100%;max-width:520px;margin:0 auto;
  padding:32px 20px 40px;
}

.site-footer{
  position:relative;z-index:1;text-align:center;
  padding:22px 20px;color:#666;font-size:12px;
  border-top:1px solid #1a1a1a;letter-spacing:.3px;
}

.card{
  padding:32px 24px;background:rgba(20,20,20,.96);
  border:1px solid var(--border);border-radius:22px;
  text-align:center;box-shadow:0 20px 80px #000;
}

.logo-emoji{font-size:36px;margin-bottom:16px}
h1{font-size:clamp(20px,5vw,25px);font-weight:900;margin-bottom:12px}
h2{font-size:clamp(17px,4vw,20px);font-weight:800;margin-bottom:10px}
.description{font-size:13px;color:var(--muted);margin-bottom:24px;line-height:2.2}

input,textarea{
  display:block;width:100%;min-width:0;padding:15px;
  border:1px solid #383838;border-radius:12px;outline:none;
  background:#101010;color:#fff;font-family:inherit;font-size:14px;
  transition:border-color .25s,box-shadow .25s;
}
textarea{min-height:110px;resize:vertical;text-align:start}
input{text-align:center}
input:focus,textarea:focus{border-color:#999;box-shadow:0 0 0 3px #ffffff12}

label.field-label{
  display:block;text-align:start;margin:14px 4px 6px;
  font-size:12px;font-weight:700;color:#bbb;
}

button,.btn{
  display:block;width:100%;min-height:49px;margin-top:13px;
  padding:12px 15px;border:1px solid transparent;border-radius:12px;
  background:#eee;color:#080808;font-family:inherit;font-size:14px;
  font-weight:800;cursor:pointer;text-decoration:none;text-align:center;
  transition:background .2s,transform .2s;-webkit-tap-highlight-color:transparent;
}
button:hover,.btn:hover{background:#fff;transform:translateY(-2px)}
button:active,.btn:active{transform:scale(.98)}
button:disabled{opacity:.6;cursor:not-allowed;transform:none}
.secondary{background:#242424;color:#fff;border-color:#393939}
.secondary:hover{background:#333}

.hidden{display:none !important}
.stage{animation:appear .45s ease both}
@keyframes appear{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}

.message{padding:23px 18px;background:#101010;border:1px solid #333;
  border-radius:15px;margin-top:20px;overflow-wrap:anywhere;text-align:start}
.message p{color:#ddd;font-size:14px;line-height:2.3;margin-top:10px;white-space:pre-wrap}
.message .highlight{color:var(--red);font-weight:800}

.signature{margin-top:24px;padding-top:16px;border-top:1px solid #292929;
  color:#777;font-size:12px}
.error{min-height:22px;margin-top:10px;color:#ff6969;font-size:12px}
.success{min-height:22px;margin-top:10px;color:#5dff8a;font-size:12px}

/* Home grid */
.game-grid{display:grid;gap:14px;margin-top:22px}
.game-card{
  display:flex;align-items:center;gap:16px;padding:18px;
  background:#131313;border:1px solid var(--border);border-radius:16px;
  text-decoration:none;color:var(--white);transition:.25s;
}
.game-card:hover{background:#1b1b1b;border-color:#555;transform:translateY(-2px)}
.game-icon{font-size:26px;width:50px;height:50px;display:grid;place-items:center;
  background:#1f1f1f;border-radius:12px;flex-shrink:0}
.game-info{flex:1;text-align:start}
.game-info strong{display:block;font-size:14px;font-weight:800;margin-bottom:4px}
.game-info small{font-size:12px;color:var(--muted);line-height:1.6}
.game-arrow{color:var(--red);font-weight:900;font-size:18px}

/* Share box */
.share-box{
  margin-top:18px;padding:14px;background:#0d0d0d;
  border:1px dashed #3a3a3a;border-radius:12px;
  font-family:monospace;font-size:12px;color:#9cf;
  word-break:break-all;text-align:start;direction:ltr;
}
.copy-row{display:flex;gap:8px;margin-top:10px}
.copy-row button{margin-top:0}

@media (max-width:380px){.container{padding:24px 14px 32px}}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms !important;transition-duration:.01ms !important}}
`;
}
