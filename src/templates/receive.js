import { layout } from "./layout.js";
import { t } from "../i18n.js";
import { escapeHtml } from "../utils.js";

export function receivePage(lang, token) {
  const body = `
    <section id="step1" class="card stage">
      <div class="logo-emoji">🖤</div>
      <h1>${escapeHtml(t(lang, "receive_title"))}</h1>
      <p class="description">${escapeHtml(t(lang, "receive_desc"))}</p>
      <form id="nameForm" novalidate>
        <input id="username" type="text" maxlength="40"
          placeholder="${escapeHtml(t(lang, "name_placeholder"))}"
          autocomplete="off" aria-label="name" required>
        <button type="submit">${escapeHtml(t(lang, "continue"))}</button>
        <p id="error1" class="error" role="alert" aria-live="polite"></p>
      </form>
    </section>

    <section id="step2" class="card stage hidden">
      <div class="logo-emoji">🤨</div>
      <h1>${escapeHtml(t(lang, "confirm_title"))}</h1>
      <p class="description">
        ${escapeHtml(t(lang, "confirm_q1"))}
        <strong id="confirmName" style="color:#fff"></strong>
        ${escapeHtml(t(lang, "confirm_q2"))}
        <br>${escapeHtml(t(lang, "confirm_q3"))}
      </p>
      <button type="button" id="yesButton">${escapeHtml(t(lang, "yes"))}</button>
      <button type="button" class="secondary" id="noButton">${escapeHtml(t(lang, "no"))}</button>
    </section>

    <section id="step3" class="card stage hidden" aria-live="polite">
      <div class="logo-emoji">💀</div>
      <h1>${escapeHtml(t(lang, "msg_title"))}</h1>
      <div class="message">
        <h2 id="resultName"></h2>
        <p id="msgBody"></p>
        <p class="highlight" id="fromLine"></p>
      </div>
      <div class="signature">${escapeHtml(t(lang, "signature"))}</div>
      <a href="/?game=message&lang=${lang}" class="btn secondary">${escapeHtml(t(lang, "restart"))}</a>
    </section>

    <script>
    (()=>{
      const LANG = ${JSON.stringify(lang)};
      const TOKEN = ${JSON.stringify(token)};
      const TXT = ${JSON.stringify({
        empty_name: t(lang, "empty_name"),
        wrong_name: t(lang, "wrong_name"),
        not_found: t(lang, "not_found"),
        msg_from: t(lang, "msg_from")
      })};
      const $ = id => document.getElementById(id);
      const steps = [$("step1"), $("step2"), $("step3")];
      let savedName = "", payload = null;

      function showStep(i){
        steps.forEach((s, idx)=>{
          s.classList.toggle("hidden", idx!==i);
          if(idx===i){ s.classList.remove("stage"); void s.offsetWidth; s.classList.add("stage"); }
        });
      }

      $("nameForm").addEventListener("submit", async (e)=>{
        e.preventDefault();
        $("error1").textContent = "";
        const name = $("username").value.replace(/\\s+/gu," ").trim();
        if(!name){ $("error1").textContent = TXT.empty_name; return; }

        try{
          const r = await fetch("/api/verify", {
            method:"POST",
            headers:{"content-type":"application/json"},
            body: JSON.stringify({token: TOKEN, name})
          });
          const data = await r.json();
          if(!r.ok || !data.ok){
            $("error1").textContent = data.error === "not_found" ? TXT.not_found : TXT.wrong_name;
            return;
          }
          savedName = name;
          $("confirmName").textContent = savedName;
          showStep(1);
        }catch{
          $("error1").textContent = TXT.not_found;
        }
      });

      $("yesButton").addEventListener("click", async ()=>{
        const r = await fetch("/api/message/" + TOKEN, {method:"POST"});
        const data = await r.json();
        if(!r.ok || !data.ok){ $("error1").textContent = TXT.not_found; showStep(0); return; }
        $("resultName").textContent = savedName + (LANG==="fa" ? " عزیز،":" ,");
        $("msgBody").textContent = data.message;
        $("fromLine").textContent = TXT.msg_from + " " + data.sender;
        showStep(2);
      });

      $("noButton").addEventListener("click", ()=>{
        savedName=""; $("username").value=""; $("error1").textContent="";
        showStep(0); $("username").focus();
      });
    })();
    </script>
  `;

  return layout({ lang, title: t(lang, "receive_title"), body, path: `/m/${token}` });
}
