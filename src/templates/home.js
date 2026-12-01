import { layout } from "./layout.js";
import { t } from "../i18n.js";
import { escapeHtml } from "../utils.js";

export function homePage(lang) {
  const games = [
    {
      id: "message",
      icon: "💬",
      href: `/?game=message&lang=${lang}`,
      title: t(lang, "game_message_title"),
      desc: t(lang, "game_message_desc")
    }
  ];

  const cards = games.map(g => `
    <a class="game-card" href="${g.href}">
      <span class="game-icon">${g.icon}</span>
      <span class="game-info">
        <strong>${escapeHtml(g.title)}</strong>
        <small>${escapeHtml(g.desc)}</small>
      </span>
      <span class="game-arrow">${lang === "fa" ? "←" : "→"}</span>
    </a>`).join("");

  const body = `
    <section class="card stage">
      <h1>${escapeHtml(t(lang, "home_title"))}</h1>
      <p class="description">${escapeHtml(t(lang, "home_desc"))}</p>
      <div class="game-grid">${cards}</div>
    </section>
  `;

  return layout({
    lang,
    title: t(lang, "home_title"),
    body,
    path: "/"
  });
}
