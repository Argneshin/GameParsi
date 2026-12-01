export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });

export const html = (body, status = 200) =>
  new Response(body, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate"
    }
  });

export const normalizeName = (s = "") =>
  s.normalize("NFC").replace(/\s+/gu, " ").trim();

export const normalizeMessage = (s = "") =>
  s.normalize("NFC").replace(/\r\n/g, "\n").trim();

export const escapeHtml = (s = "") =>
  s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

export function randomToken(len = 8) {
  const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  let out = "";
  for (let i = 0; i < len; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

export const pickLang = (request, url) => {
  const q = url.searchParams.get("lang");
  if (q === "en" || q === "fa") return q;
  const cookie = request.headers.get("cookie") || "";
  const m = cookie.match(/(?:^|;\s*)lang=(fa|en)/);
  if (m) return m[1];
  const al = request.headers.get("accept-language") || "";
  if (/^en/i.test(al)) return "en";
  return "fa";
};
