
/* JEKTIER AI — floating assistant widget (self-contained, no iframe)
   Usage:  <script src="/widget-jektier.js" defer></script>  */
(function () {
  if (window.__jektierWidget) return; window.__jektierWidget = true;
  var API = "https://jektier-bot.jektiertest.workers.dev/api/chat";
  var WA = "201003546212";
  var T = {
    ar: {title:"مساعد JEKTIER AI", sub:"اسألني عن خدماتنا", ph:"اكتب رسالتك…", send:"إرسال",
         hello:"أهلاً بيك 👋 أنا مساعد JEKTIER AI. اسألني عن خدماتنا في الذكاء الاصطناعي والأتمتة والمواقع، وأرد عليك فورًا.",
         chips:["إيه خدماتكم؟","أسعار المواقع","أتمتة واتساب","ابعتلي واتساب"],
         wa:"تواصل على واتساب", err:"معلش، حصلت مشكلة في الاتصال. جرّب تاني أو كلّمنا على واتساب.", dir:"rtl"},
    en: {title:"JEKTIER AI Assistant", sub:"Ask about our services", ph:"Type your message…", send:"Send",
         hello:"Hi 👋 I'm the JEKTIER AI assistant. Ask me about our AI, automation and web services and I'll answer right away.",
         chips:["What do you offer?","Website pricing","WhatsApp automation","Chat on WhatsApp"],
         wa:"Chat on WhatsApp", err:"Sorry, something went wrong. Please try again or message us on WhatsApp.", dir:"ltr"}
  };
  var lang = (document.documentElement.lang || navigator.language || "ar").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  var msgs = [], busy = false, open = false;

  var css = `
  .jkw-btn{position:fixed;right:18px;bottom:18px;z-index:2147483000;width:60px;height:60px;border:0;border-radius:50%;
    background:linear-gradient(160deg,#f7ad33,#e08a10);color:#0b1f3a;cursor:pointer;box-shadow:0 10px 26px rgba(224,138,16,.42);display:grid;place-items:center;border:2px solid rgba(255,255,255,.5);
    transition:transform .28s cubic-bezier(.2,.9,.3,1.2), box-shadow .28s}
  .jkw-btn:hover{transform:translateY(-3px) scale(1.04)}
  .jkw-btn svg{width:28px;height:28px}
  .jkw-btn::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:2px solid rgba(247,173,51,.65);
    animation:jkwPulse 2.6s ease-out infinite;pointer-events:none}
  @keyframes jkwPulse{0%{transform:scale(.85);opacity:.8}70%{transform:scale(1.25);opacity:0}100%{opacity:0}}
  .jkw-panel{position:fixed;right:18px;bottom:90px;z-index:2147483001;width:380px;max-width:calc(100vw - 24px);
    height:540px;max-height:calc(100dvh - 120px);background:#fff;border-radius:18px;overflow:hidden;display:none;
    box-shadow:0 24px 60px rgba(11,31,58,.28);flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}
  .jkw-panel.on{display:flex}
  .jkw-head{background:#0b1f3a;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
  .jkw-head b{font-size:15px;font-weight:700;letter-spacing:.2px}
  .jkw-head small{display:block;font-size:11.5px;opacity:.75;font-weight:400}
  .jkw-x{margin-inline-start:auto;background:transparent;border:0;color:#fff;opacity:.8;cursor:pointer;font-size:20px;line-height:1}
  .jkw-body{flex:1;overflow-y:auto;padding:14px;background:#f7f8fb;display:flex;flex-direction:column;gap:10px}
  .jkw-m{max-width:82%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.55;white-space:pre-wrap;word-wrap:break-word}
  .jkw-m.bot{background:#fff;color:#12233d;border:1px solid #e6e9f0;align-self:flex-start;border-start-start-radius:5px}
  .jkw-m.user{background:#0b1f3a;color:#fff;align-self:flex-end;border-start-end-radius:5px}
  .jkw-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px;background:#f7f8fb}
  .jkw-chip{border:1px solid #d9dfea;background:#fff;color:#0b1f3a;border-radius:999px;padding:6px 11px;font-size:12.5px;cursor:pointer}
  .jkw-chip:hover{border-color:#c9a227}
  .jkw-foot{padding:10px;background:#fff;border-top:1px solid #eef1f6;display:flex;gap:8px}
  .jkw-in{flex:1;border:1px solid #dde2ec;border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;outline:0;resize:none;max-height:96px}
  .jkw-in:focus{border-color:#c9a227}
  .jkw-send{width:42px;height:42px;border:0;border-radius:12px;background:#0b1f3a;color:#fff;cursor:pointer;display:grid;place-items:center}
  .jkw-send:disabled{opacity:.4}
  .jkw-wa{display:block;text-align:center;font-size:12.5px;color:#0b1f3a;padding:0 0 10px;text-decoration:none;opacity:.8}
  .jkw-dots span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#9aa7bd;animation:jkwB 1.2s infinite}
  .jkw-dots span:nth-child(2){animation-delay:.15s}.jkw-dots span:nth-child(3){animation-delay:.3s}
  @keyframes jkwB{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}
  @media (max-width:520px){.jkw-panel{right:8px;left:8px;width:auto;bottom:84px;height:auto;max-height:82dvh}
    .jkw-btn{right:14px;bottom:14px;width:56px;height:56px}}
  @media (prefers-reduced-motion:reduce){.jkw-btn::after{animation:none}}
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.className = "jkw-btn"; btn.type = "button"; btn.setAttribute("aria-label", "JEKTIER AI assistant");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a7 7 0 0 0-7 7v3a4 4 0 0 0 4 4h1"/><path d="M12 3a7 7 0 0 1 7 7v3a4 4 0 0 1-4 4h-1"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M9.5 14a3.5 3.5 0 0 0 5 0"/></svg>';

  var panel = document.createElement("div");
  panel.className = "jkw-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "JEKTIER AI chat");
  panel.innerHTML = '<div class="jkw-head"><div><b id="jkwTitle"></b><small id="jkwSub"></small></div>' +
    '<button class="jkw-x" type="button" aria-label="Close">×</button></div>' +
    '<div class="jkw-body" id="jkwBody"></div>' +
    '<div class="jkw-chips" id="jkwChips"></div>' +
    '<div class="jkw-foot"><textarea class="jkw-in" id="jkwIn" rows="1"></textarea>' +
    '<button class="jkw-send" id="jkwSend" type="button" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg></button></div>' +
    '<a class="jkw-wa" id="jkwWa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener"></a>';

  document.body.appendChild(btn); document.body.appendChild(panel);

  var body = panel.querySelector("#jkwBody"), input = panel.querySelector("#jkwIn"),
      sendBtn = panel.querySelector("#jkwSend"), chips = panel.querySelector("#jkwChips");

  function paint() {
    var t = T[lang];
    panel.dir = t.dir;
    panel.querySelector("#jkwTitle").textContent = t.title;
    panel.querySelector("#jkwSub").textContent = t.sub;
    panel.querySelector("#jkwWa").textContent = t.wa;
    input.placeholder = t.ph;
    chips.innerHTML = "";
    t.chips.forEach(function (c) {
      var b = document.createElement("button");
      b.className = "jkw-chip"; b.type = "button"; b.textContent = c;
      b.onclick = function () { if (c.indexOf("WhatsApp") > -1 || c.indexOf("واتساب") > -1) { window.open("https://wa.me/" + WA, "_blank"); return; } send(c); };
      chips.appendChild(b);
    });
  }
  function bubble(role, text) {
    var d = document.createElement("div");
    d.className = "jkw-m " + (role === "user" ? "user" : "bot");
    d.textContent = text; body.appendChild(d); body.scrollTop = body.scrollHeight; return d;
  }
  function send(text) {
    text = (text || "").trim(); if (!text || busy) return;
    busy = true; sendBtn.disabled = true; input.value = "";
    bubble("user", text); msgs.push({ role: "user", content: text });
    var t = document.createElement("div");
    t.className = "jkw-m bot jkw-dots"; t.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(t); body.scrollTop = body.scrollHeight;
    fetch(API, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text, lang: lang, page: location.href, history: msgs.slice(-8) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        t.remove();
        var reply = (j && (j.reply || j.message)) || T[lang].err;
        bubble("bot", reply); msgs.push({ role: "assistant", content: reply });
      })
      .catch(function () { t.remove(); bubble("bot", T[lang].err); })
      .then(function () { busy = false; sendBtn.disabled = false; input.focus(); });
  }
  btn.onclick = function () {
    open = !open; panel.classList.toggle("on", open);
    if (open && !body.children.length) { paint(); bubble("bot", T[lang].hello); }
    if (open) input.focus();
  };
  panel.querySelector(".jkw-x").onclick = function () { open = false; panel.classList.remove("on"); };
  sendBtn.onclick = function () { send(input.value); };
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });
})();
