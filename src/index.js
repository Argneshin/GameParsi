import { html, json, normalizeName, normalizeMessage, escapeHtml, randomToken, pickLang } from "./utils.js";
import { homePage } from "./templates/home.js";
import { createPage } from "./templates/create.js";
import { receivePage } from "./templates/receive.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const lang = pickLang(request, url);

    // ---------- API ----------
    if (path === "/api/create" && request.method === "POST") {
      return apiCreate(request, env);
    }
    if (path === "/api/verify" && request.method === "POST") {
      return apiVerify(request, env);
    }
    if (path.startsWith("/api/message/") && request.method === "POST") {
      return apiMessage(request, env, path.split("/").pop());
    }

    // ---------- Pages ----------
    if (path === "/" || path === "") {
      if (url.searchParams.get("game") === "message") {
        return html(createPage(lang));
      }
      return html(homePage(lang));
    }

    if (path.startsWith("/m/")) {
      const token = path.slice(3).replace(/[^a-z0-9]/gi, "");
      if (!token) return html(homePage(lang), 404);
      return html(receivePage(lang, token));
    }

    return html(homePage(lang), 404);
  }
};

// ---------- API handlers ----------
async function apiCreate(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "bad_json" }, 400); }

  const sender = normalizeName(body.sender || "");
  const receiver = normalizeName(body.receiver || "");
  const message = normalizeMessage(body.message || "");

  if (!sender || !receiver || !message) return json({ ok: false, error: "empty" }, 400);
  if (sender.length > 40 || receiver.length > 40) return json({ ok: false, error: "name_long" }, 400);
  if (message.length > 2000) return json({ ok: false, error: "msg_long" }, 400);

  const token = randomToken(8);
  const payload = {
    sender, receiver, message,
    createdAt: Date.now()
  };

  await env.GAMEPARSI_KV.put(`msg:${token}`, JSON.stringify(payload), {
    expirationTtl: 60 * 60 * 24 * 30 // 30 روز
  });

  const base = (env.BASE_URL || new URL(request.url).origin).replace(/\/$/, "");
  return json({ ok: true, token, link: `${base}/m/${token}` });
}

async function apiVerify(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "bad_json" }, 400); }

  const token = (body.token || "").replace(/[^a-z0-9]/gi, "");
  const name = normalizeName(body.name || "");
  if (!token || !name) return json({ ok: false, error: "bad_input" }, 400);

  const raw = await env.GAMEPARSI_KV.get(`msg:${token}`);
  if (!raw) return json({ ok: false, error: "not_found" }, 404);

  const data = JSON.parse(raw);
  const match = data.receiver.toLowerCase() === name.toLowerCase();
  return json({ ok: match, error: match ? undefined : "wrong_name" }, match ? 200 : 403);
}

async function apiMessage(request, env, token) {
  token = (token || "").replace(/[^a-z0-9]/gi, "");
  if (!token) return json({ ok: false, error: "bad_token" }, 400);

  const raw = await env.GAMEPARSI_KV.get(`msg:${token}`);
  if (!raw) return json({ ok: false, error: "not_found" }, 404);

  const data = JSON.parse(raw);
  return json({ ok: true, sender: data.sender, message: data.message });
}
