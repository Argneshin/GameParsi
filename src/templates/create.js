import { layout } from "./layout.js";
import { t } from "../i18n.js";
import { escapeHtml } from "../utils.js";

export function createPage(lang) {
  const body = `
    <section class="card stage">
      <div class="logo-emoji">✍️</div>
      <h1>${escapeHtml(t(lang, "create_title"))}</h1>
      <p class="description">${escapeHtml(t(lang, "create_desc"))}</p>

      <form id="createForm" novalidate>
        <label class="field-label" for="sender">${escapeHtml(t(lang, "your_name"))}</label>
        <input id="sender" type="text" maxlength="40" autocomplete="off" required>

        <label class="field-label" for="receiver">${escapeHtml(t(lang, "friend_name"))}</label>
        <input id="receiver" type="text" maxlength="40" autocomplete="off" required>

        <label class="field-label" for="message">${escapeHtml(t(lang, "message_label"))}</label>
        <textarea id="message" maxlength="2000" required
          placeholder="${escapeHtml(t(lang, "message_placeholder"))}"></textarea>

        <button type="submit" id="submitBtn">${escapeHtml(t(lang, "create_btn"))}</button>
        <p id="error" class="error" role="alert" aria-live="polite"></p>
      </form>

      <div id="result" class="hidden">
        <h2 style="margin-top:20px">${escapeHtml(t(lang, "link_ready"))}</h2>
        <p class="description">${escapeHtml(t(lang, "link_desc"))}</p>
        <div class="share-box" id="shareLink"></div>
        <div class="copy-row">
          <button type="button" id="copyBtn" class="secondary">${escapeHtml(t(lang, "copy"))}</button>
          <a id="openBtn" class="btn" target="_blank" rel="noopener">${escapeHtml(t(lang, "open_link"))}</a>
        </div>
        <a href="/?game=message&lang=${lang}" class="btn secondary">${escapeHtml(t(lang, "new_message"))}</a>
      </div>
    </section>

    <script>
    (()=>{
      const LANG = ${JSON.stringify(lang)};
      const TXT = ${JSON.stringify({
        empty_fields: t(lang, "empty_fields"),
        msg_too_long: t(lang, "msg_too_long"),
        name_too_long: t(lang, "name_too_long"),
        creating: t(lang, "creating"),
        create_btn: t(lang, "create_btn"),
        copy: t(lang, "copy"),
        copied: t(lang, "copied")
      })};
      const form = document.getElementById("createForm");
      const btn  = document.getElementById("submitBtn");
      const err  = document.getElementById("error");
      const result = document.getElementById("result");

      form.addEventListener("submit", async (e)=>{
        e.preventDefault();
        err.textContent="";
        const sender   = document.getElementById("sender").value.trim();
        const receiver = document.getElementById("receiver").value.trim();
        const message  = document.getElementById("message").value.trim();

        if(!sender || !receiver || !message){ err.textContent = TXT.empty_fields; return; }
        if(sender.length>40 || receiver.length>40){ err.textContent = TXT.name_too_long; return; }
        if(message.length>2000){ err.textContent = TXT.msg_too_long; return; }

        btn.disabled = true;
        btn.textContent = TXT.creating;
        try{
          const r = await fetch("/api/create", {
            method:"POST",
            headers:{"content-type":"application/json"},
            body: JSON.stringify({sender, receiver, message, lang: LANG})
          });
          const data = await r.json();
          if(!r.ok || !data.ok) throw new Error(data.error || "error");

          document.getElementById("shareLink").textContent = data.link;
          document.getElementById("openBtn").href = data.link;
          form.classList.add("hidden");
          result.classList.remove("hidden");
          result.classList.add("stage");

          document.getElementById("copyBtn").addEventListener("click", async (ev)=>{
            try{ await navigator.clipboard.writeText(data.link);
              ev.target.textContent = TXT.copied;
              setTimeout(()=>ev.target.textContent = TXT.copy, 1500);
            }catch{}
          });
        }catch(ex){
          err.textContent = "خطا در ساخت لینک، دوباره تلاش کن.";
          btn.disabled = false; btn.textContent = TXT.create_btn;
        }
      });
    })();
    </script>
  `;

  return layout({ lang, title: t(lang, "create_title"), body, path: "/?game=message" });
}
