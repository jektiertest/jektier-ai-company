
/* JEKTIER AI — floating assistant widget (self-contained, no iframe)
   Usage:  <script src="/widget-jektier.js" defer></script>  */
(function () {
  if (window.__jektierWidget) return;
  var SELF = (document.currentScript && document.currentScript.src) || "/widget-jektier.js";
  try {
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
  .jkw-btn{position:fixed;right:18px;bottom:18px;z-index:2147483000;width:64px;height:64px;border:0;border-radius:50%;overflow:hidden;
    background:#070B2A;cursor:pointer;box-shadow:0 12px 30px rgba(7,11,42,.38),0 0 0 1px rgba(255,255,255,.5);display:grid;place-items:center;
    transition:transform .28s cubic-bezier(.2,.9,.3,1.2), box-shadow .28s;will-change:transform}
  .jkw-btn:hover{transform:translateY(-3px) scale(1.05)}
  .jkw-btn img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;pointer-events:none}
  .jkw-btn.jkw-in{animation:jkwDrop .9s cubic-bezier(.2,.9,.3,1.25) both}
  @keyframes jkwDrop{0%{transform:translateY(-26px) scale(.86);opacity:0}55%{transform:translateY(4px) scale(1.03);opacity:1}100%{transform:translateY(0) scale(1)}}
  .jkw-btn.jkw-hop{animation:jkwHop .62s cubic-bezier(.3,.8,.3,1) both}
  @keyframes jkwHop{0%,100%{transform:translateY(0)}38%{transform:translateY(-11px)}62%{transform:translateY(2px)}}
  .jkw-btn::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:2px solid rgba(247,173,51,.75);
    animation:jkwPulse 2.6s ease-out infinite;pointer-events:none}
  @keyframes jkwPulse{0%{transform:scale(.85);opacity:.8}70%{transform:scale(1.25);opacity:0}100%{opacity:0}}
  .jkw-panel{position:fixed;right:18px;bottom:90px;z-index:2147483001;width:380px;max-width:calc(100vw - 24px);
    height:540px;max-height:calc(100dvh - 120px);background:#fff;border-radius:18px;overflow:hidden;display:none;
    box-shadow:0 24px 60px rgba(11,31,58,.28);flex-direction:column;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}
  .jkw-panel.on{display:flex}
  .jkw-head{background:#0b1f3a;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
  .jkw-head b{font-size:15px;font-weight:700;letter-spacing:.2px}
  .jkw-head small{display:block;font-size:11.5px;opacity:.75;font-weight:400}
  .jkw-x{background:transparent;border:0;color:#fff;opacity:.8;cursor:pointer;font-size:20px;line-height:1}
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
  .jkw-spk{margin-inline-start:auto;background:transparent;border:0;color:#fff;opacity:.7;cursor:pointer;padding:4px;display:grid;place-items:center}
  .jkw-spk.on{opacity:1;color:#f7ad33}
  .jkw-tool{width:34px;height:42px;border:0;background:transparent;color:#0b1f3a;opacity:.7;cursor:pointer;display:grid;place-items:center;border-radius:10px}
  .jkw-tool:hover{opacity:1;background:rgba(11,31,58,.06)}
  .jkw-tool.rec{color:#c0392b;opacity:1;animation:jkwRec 1.1s infinite}
  @keyframes jkwRec{0%,100%{transform:scale(1)}50%{transform:scale(1.16)}}
  .jkw-wa{display:block;text-align:center;font-size:12.5px;color:#0b1f3a;padding:0 0 10px;text-decoration:none;opacity:.8}
  .jkw-dots span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#9aa7bd;animation:jkwB 1.2s infinite}
  .jkw-dots span:nth-child(2){animation-delay:.15s}.jkw-dots span:nth-child(3){animation-delay:.3s}
  @keyframes jkwB{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}
  @media (max-width:520px){.jkw-panel{right:8px;left:8px;width:auto;bottom:150px;height:auto;max-height:76dvh}
    .jkw-btn{right:14px;bottom:92px;width:56px;height:56px}
    .jkw-btn img{width:100%;height:100%}}
  .jkw-btn.jkw-hidden{opacity:0;visibility:hidden;pointer-events:none;transform:translateY(10px) scale(.9);transition:none}
  .jkw-btn{opacity:1;transition:opacity .18s ease,transform .18s ease,box-shadow .28s}
  .jkw-left.jkw-btn{right:auto;left:18px}
  .jkw-left.jkw-panel{right:auto;left:18px}
  @media (max-width:520px){.jkw-left.jkw-btn{right:auto;left:14px}.jkw-left.jkw-panel{right:auto;left:8px}}
  @media (prefers-reduced-motion:reduce){
    .jkw-btn::after{animation:none}
    .jkw-btn.jkw-in,.jkw-btn.jkw-hop{animation:none}
    .jkw-btn,.jkw-tool.rec{transition:none;animation:none}
  }
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.className = "jkw-btn"; btn.type = "button"; btn.setAttribute("aria-label", "JEKTIER AI assistant");
  btn.innerHTML = '<img src="/assets/logo-gear-96.webp" alt="JEKTIER" width="46" height="46">';

  var panel = document.createElement("div");
  panel.className = "jkw-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "JEKTIER AI chat");
  panel.innerHTML = '<div class="jkw-head"><div><b id="jkwTitle"></b><small id="jkwSub"></small></div>' +
    '<button class="jkw-spk" type="button" aria-label="Voice replies" aria-pressed="false" title="Voice replies"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg></button>' +
    '<button class="jkw-x" type="button" aria-label="Close">×</button></div>' +
    '<div class="jkw-body" id="jkwBody"></div>' +
    '<div class="jkw-chips" id="jkwChips"></div>' +
    '<div class="jkw-foot"><button class="jkw-tool" id="jkwImg" type="button" aria-label="Send a photo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3.2"/><path d="M8 5l1.4-2h5.2L16 5"/></svg></button>' +
    '<input type="file" id="jkwFile" accept="image/*" hidden>' +
    '<textarea class="jkw-in" id="jkwIn" rows="1"></textarea>' +
    '<button class="jkw-tool" id="jkwMic" type="button" aria-label="Speak"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg></button>' +
    '<button class="jkw-send" id="jkwSend" type="button" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg></button></div>' +
    '<a class="jkw-wa" id="jkwWa" href="https://wa.me/' + WA + '" target="_blank" rel="noopener"></a>';

  document.body.appendChild(btn); document.body.appendChild(panel);
  /* الصفحة SPA: أي إعادة رسم بتمسح الودجت من الـbody. راقب ورجّعه. */
  var jkwFast = setInterval(function () {
    if (!document.body.contains(btn)) { document.body.appendChild(btn); document.body.appendChild(panel); }
  }, 800);
  setTimeout(function () { clearInterval(jkwFast); }, 15000);
  setInterval(function () {
    if (!document.body.contains(btn)) { document.body.appendChild(btn); document.body.appendChild(panel); }
  }, 5000);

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
  function send(text, img, viaVoice) {
    text = (text || "").trim(); if ((!text && !img) || busy) return;
    if (viaVoice) { voiceOn = true; syncSpk(); }
    busy = true; sendBtn.disabled = true; input.value = "";
    var imgSrc = img && (typeof img === "string" ? img : "data:" + img.mime + ";base64," + img.data);
    if (img) { var im = document.createElement("img"); im.src = imgSrc; im.alt = ""; im.style.cssText = "max-width:200px;border-radius:10px;display:block;margin-bottom:6px"; }
    bubble("user", text || (lang === "ar" ? "[صورة]" : "[photo]"));
    if (img) { var last = body.lastElementChild; last.insertBefore(im, last.firstChild); }
    msgs.push({ role: "user", content: text || "[photo]" });
    var t = document.createElement("div");
    t.className = "jkw-m bot jkw-dots"; t.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(t); body.scrollTop = body.scrollHeight;
    fetch(API, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text || "[photo]", lang: lang, page: location.href, history: msgs.slice(-8), image: img ? { data: img.data, mime: img.mime } : undefined }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        t.remove();
        var reply = (j && (j.reply || j.message)) || T[lang].err;
        bubble("bot", reply); msgs.push({ role: "assistant", content: reply }); speak(reply);
      })
      .catch(function () { t.remove(); bubble("bot", T[lang].err); })
      .then(function () { busy = false; sendBtn.disabled = false; input.focus(); });
  }
  var SPK = { ar: "ar-EG", en: "en-US" };
  var voiceOn = localStorage.getItem("jkw.voice") === "1";
  var spkBtn = panel.querySelector(".jkw-spk");
  function syncSpk(){ spkBtn.classList.toggle("on", voiceOn); spkBtn.setAttribute("aria-pressed", voiceOn ? "true" : "false"); }
  syncSpk();
  spkBtn.addEventListener("click", function(){
    voiceOn = !voiceOn; localStorage.setItem("jkw.voice", voiceOn ? "1" : "0"); syncSpk();
    if (!voiceOn && window.speechSynthesis) speechSynthesis.cancel();
  });
  var TTS = API.replace(/\/api\/chat$/, "/api/tts");
  var audioEl = null, ttsBroken = false;
  function speak(text){
    if (!voiceOn || !text) return;
    var clean0 = String(text).replace(/https?:\/\/\S+/g, "").replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim();
    if (!clean0) return;
    if (!ttsBroken) {
      fetch(TTS, { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: clean0.slice(0, 700), lang: lang }) })
        .then(function (r) { if (!r.ok) throw new Error("tts"); return r.blob(); })
        .then(function (blob) {
          if (!blob || blob.size < 800) throw new Error("no audio");
          if (audioEl) { try { audioEl.pause(); } catch (e) {} }
          audioEl = new Audio(URL.createObjectURL(blob));
          audioEl.play().catch(function () {});
        })
        .catch(function () { ttsBroken = true; browserSpeak(clean0); });
      return;
    }
    browserSpeak(clean0);
  }
  function browserSpeak(clean){
    if (!window.speechSynthesis || !clean) return;
    try{
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(clean);
      u.lang = SPK[lang] || "ar-EG"; u.rate = 0.98;
      var vs = speechSynthesis.getVoices() || [];
      var pick = vs.filter(function(v){ return v.lang && v.lang.toLowerCase().indexOf(u.lang.slice(0,2)) === 0; })[0];
      if (pick) u.voice = pick;
      speechSynthesis.speak(u);
    }catch(e){}
  }
  var micBtn = panel.querySelector("#jkwMic"), fileEl = panel.querySelector("#jkwFile"), listening = false, rec = null;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) micBtn.style.display = "none";
  else micBtn.addEventListener("click", function(){
    if (listening && rec){ try{ rec.stop(); }catch(e){} return; }
    try{
      rec = new SR(); rec.lang = SPK[lang] || "ar-EG"; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = false;
      rec.onstart = function(){ listening = true; micBtn.classList.add("rec"); };
      rec.onend = function(){ listening = false; micBtn.classList.remove("rec"); };
      rec.onerror = function(){ listening = false; micBtn.classList.remove("rec"); };
      rec.onresult = function(e){ var said = ""; for (var i=0;i<e.results.length;i++) said += e.results[i][0].transcript; said = (said||"").trim(); if (said) send(said, null, true); };
      rec.start();
    }catch(e){ listening = false; micBtn.classList.remove("rec"); }
  });
  panel.querySelector("#jkwImg").addEventListener("click", function(){ fileEl.click(); });
  fileEl.addEventListener("change", function(){
    var f = fileEl.files && fileEl.files[0]; fileEl.value = ""; if (!f) return;
    var fr = new FileReader();
    fr.onload = function(){
      var im = new Image();
      im.onload = function(){
        var max = 1024, w = im.width, h = im.height;
        if (Math.max(w,h) > max){ var k = max/Math.max(w,h); w = Math.round(w*k); h = Math.round(h*k); }
        var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(im, 0, 0, w, h);
        send("", { data: cv.toDataURL("image/jpeg", 0.82).split(",")[1], mime: "image/jpeg" });
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(f);
  });

  // On the contact page the form's submit button sits bottom-right, so the widget docks left there.
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (/contact/i.test(location.pathname)) {
    btn.classList.add("jkw-left"); panel.classList.add("jkw-left");
    // Keep the form's submit button clear of the floating widget at the end of the page.
    var pad = document.createElement("style");
    pad.textContent = "@media (max-width:520px){main{padding-bottom:150px!important}footer{padding-bottom:178px!important}}@media (min-width:521px){main{padding-bottom:120px!important}footer{padding-bottom:112px!important}}";
    document.head.appendChild(pad);
  }

  // entrance bounce, then a small hop now and then, plus a hop on scroll (like the Sayad bot)
  if (!REDUCE) btn.classList.add("jkw-in");
  var hopT = null;
  function hop(){ if (open || REDUCE) return; btn.classList.remove("jkw-hop"); void btn.offsetWidth; btn.classList.add("jkw-hop"); }
  function scheduleHop(){ clearTimeout(hopT); if (REDUCE) return; hopT = setTimeout(function(){ hop(); scheduleHop(); }, 7000 + Math.random() * 6000); }
  scheduleHop();
  var lastY = window.scrollY, sT = null;
  window.addEventListener("scroll", function(){
    var y = window.scrollY;
    if (Math.abs(y - lastY) > 120){ lastY = y; clearTimeout(sT); sT = setTimeout(hop, 220); }
  }, { passive: true });

  function overlapsAvoid(){
    try {
      var r = btn.getBoundingClientRect();
      if (!r.width) return false;
      var m = 10;
      var list = document.querySelectorAll(".jkw-avoid");
      for (var i = 0; i < list.length; i++) {
        var b = list[i].getBoundingClientRect();
        if (b.width === 0 || b.height === 0) continue;
        if (r.right + m > b.left && r.left - m < b.right && r.bottom + m > b.top && r.top - m < b.bottom) return true;
      }
    } catch (e) {}
    return false;
  }
  function coveredByControl(){
    var r = btn.getBoundingClientRect();
    if (!r.width) return false;
    // Look a few pixels outside the launcher so it steps aside before a control reaches it.
    var m = 8;
    var pts = [[r.left+6,r.top-m],[r.right-6,r.top-m],[r.left-m,r.top+r.height/2],[r.right+m,r.top+r.height/2],
               [r.left+6,r.bottom+m],[r.right-6,r.bottom+m],[r.left+6,r.top+6],[r.right-6,r.bottom-6],
               [r.left+r.width/2,r.top+r.height/2]];
    for (var i=0;i<pts.length;i++){
      var stack = document.elementsFromPoint(pts[i][0], pts[i][1]) || [];
      for (var j=0;j<stack.length;j++){
        var e = stack[j];
        if (e === btn || btn.contains(e) || e.contains(btn)) continue;
        var tag = (e.tagName || "").toUpperCase();
        if (tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.getAttribute && e.getAttribute("role") === "button")) return true;
      }
    }
    return false;
  }
  // الزرار ما يختفيش: يتزحزح فوق أي بلوك ممنوع يغطيه (كارت العرض)، ولو مفيش مكان يصغّر.
  function placeLauncher(){
    if (open) { btn.style.bottom = ""; btn.style.transform = ""; btn.classList.remove("jkw-hidden"); return; }
    btn.classList.remove("jkw-hidden");
    btn.style.bottom = ""; btn.style.transform = "";
    var r = btn.getBoundingClientRect();
    if (!r.width) return;
    var m = 10, tries = 0, hit = null;
    while (tries++ < 4) {
      hit = null;
      var list = document.querySelectorAll(".jkw-avoid");
      for (var i = 0; i < list.length; i++) {
        var b = list[i].getBoundingClientRect();
        if (!b.width || !b.height) continue;
        if (r.right + m > b.left && r.left - m < b.right && r.bottom + m > b.top && r.top - m < b.bottom) { hit = b; break; }
      }
      if (!hit) break;
      var nb = window.innerHeight - hit.top + m;
      if (window.innerHeight - nb - r.height < 8) {
        btn.style.transform = "scale(.7)";
        btn.style.bottom = Math.max(8, nb) + "px";
        r = btn.getBoundingClientRect();
        break;
      }
      btn.style.bottom = nb + "px";
      r = btn.getBoundingClientRect();
    }
    // لو المكان الجديد واقع على زرار/لينك: جرّب أماكن أعلى، وبعدين الركن العلوي. ما يختفيش.
    if (coveredByControl()) {
      // زحلق لفوق شوية بشوية لحد أول فراغ مش على زرار ولا على الكارت.
      var base = parseFloat(btn.style.bottom || "92");
      for (var k = 1; k <= 18; k++) {
        var cb = base + k * 14;
        if (cb + r.height > window.innerHeight - 8) break;
        btn.style.bottom = cb + "px";
        var rr = btn.getBoundingClientRect();
        var clash = false;
        var l2 = document.querySelectorAll(".jkw-avoid");
        for (var q = 0; q < l2.length; q++) {
          var b2 = l2[q].getBoundingClientRect();
          if (!b2.width || !b2.height) continue;
          if (rr.right + m > b2.left && rr.left - m < b2.right && rr.bottom + m > b2.top && rr.top - m < b2.bottom) { clash = true; break; }
        }
        if (!clash && !coveredByControl()) break;
      }
    }
    btn.classList.remove("jkw-hidden");
    reserveSpace();
  }
  // النص ما يقفش تحت الزرار: نحجز له حشو بعرض الزرار + 8px في اتجاه الزرار.
  var padded = [];
  function clearPad(){
    for (var i = 0; i < padded.length; i++) {
      try { padded[i].el.style[padded[i].prop] = padded[i].old; } catch (e) {}
    }
    padded = [];
  }
  function reserveSpace(){
    clearPad();
    var r = btn.getBoundingClientRect();
    if (!r.width) return;
    var list = document.querySelectorAll("p,h1,h2,h3,h4,li,figcaption");
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (btn.contains(el) || panel.contains(el)) continue;
      var q = el.getBoundingClientRect();
      if (!q.width || !q.height) continue;
      if (q.right + 8 <= r.left || q.left >= r.right) continue;
      if (q.bottom <= r.top || q.top >= r.bottom) continue;
      var rtl = getComputedStyle(el).direction === "rtl";
      var prop = rtl ? "paddingInlineStart" : "paddingInlineEnd";
      var old = el.style[prop] || "";
      var cur = parseFloat(getComputedStyle(el)[prop]) || 0;
      el.style[prop] = (cur + Math.round(r.width + 8)) + "px";
      padded.push({ el: el, prop: prop, old: old });
    }
  }
  function checkCover(){ placeLauncher(); }
  var rafPending = false;
  function queueCover(){
    if (rafPending) return;
    rafPending = true;
    var run = function(){ rafPending = false; checkCover(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run); else setTimeout(run, 16);
  }
  window.addEventListener("scroll", queueCover, { passive: true });
  window.addEventListener("resize", queueCover);
  document.addEventListener("input", queueCover, true);
  document.addEventListener("focusin", queueCover, true);
  setInterval(checkCover, 500);
  setTimeout(checkCover, 400);
  setTimeout(checkCover, 1200);
  setTimeout(checkCover, 2500);

  // كارت عرض رأس السنة: الزرار يتزحزح فوقه، مش يختفي.
  var timerEl = document.querySelector('[role="timer"]');
  if (timerEl && window.IntersectionObserver) {
    new IntersectionObserver(function () { checkCover(); }, { threshold: 0.15 }).observe(timerEl);
  }

  btn.onclick = function () {
    open = !open; panel.classList.toggle("on", open);
    if (open && !body.children.length) { paint(); bubble("bot", T[lang].hello); }
    if (open) input.focus();
  };
  panel.querySelector(".jkw-x").onclick = function () { open = false; panel.classList.remove("on"); };
  document.addEventListener("click", function (e) {
    if (!open) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    open = false; panel.classList.remove("on");
  }, true);
  sendBtn.onclick = function () { send(input.value); };
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });
  window.__jektierWidget = true;
  } catch (e) {
    window.__jektierWidget = false;
    if (!window.__jektierRetried) {
      window.__jektierRetried = 1;
      setTimeout(function () {
        var sc = document.createElement("script");
        sc.src = SELF + (SELF.indexOf("?") < 0 ? "?r=1" : "&r=1");
        (document.head || document.documentElement).appendChild(sc);
      }, 1500);
    }
  }
})();
