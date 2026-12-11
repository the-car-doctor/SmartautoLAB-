"use strict";

(function () {
  const WORKER_URL = "https://spring-dust-9e2d.umismail0789.workers.dev";
  const STORAGE_KEY = "sal_auto_ai_chat_v1";

  const REFUSAL_AR = "عذراً، أنا مساعد مخصص لأسئلة السيارات فقط ولا أستطيع الإجابة عن مواضيع خارج السيارات.";
  const REFUSAL_EN = "Sorry, I am a dedicated automotive assistant and cannot answer questions outside of cars.";

  const AUTO_KEYWORDS = [
    "سيارة", "سيارات", "محرك", "ماتور", "زيت", "فلتر", "بواجي", "شمعات", "بريك", "فرامل",
    "ديسك", "بلاطات", "جير", "قير", "فتيس", "كلتش", "أكسات", "عكوس", "مقصات", "كفات",
    "تعليق", "مساعدات", "راديتر", "رديتر", "تبريد", "حرارة", "بطارية", "دينمو", "إنفيرتر",
    "هايبرد", "كهرباء", "بنزين", "ديزل", "تابلوه", "لمبة", "رمز", "كود", "obd", "dtc",
    "تقطيع", "تفتفة", "صيانة", "فحص", "إطار", "كفر", "عجل", "جنط", "باور", "دركسون",
    "مكيف", "كمبروسر", "شمعات احتراق", "بخاخات", "حساس", "سنسور", "تايمنج", "جنزير", "قشاط",
    "car", "cars", "auto", "automotive", "engine", "motor", "oil", "filter", "brake", "brakes",
    "transmission", "gearbox", "atf", "cvt", "hybrid", "ev", "battery", "coolant", "radiator",
    "suspension", "spark", "plugs", "injector", "sensor", "code", "obd", "warning", "lamp", "dashboard",
    "tire", "tyre", "alignment", "alternator", "starter", "ac", "aircon", "timing", "belt", "chain"
  ];

  function isAutomotiveQuery(text) {
    const q = String(text || "").trim().toLowerCase();
    if (!q) return false;
    return AUTO_KEYWORDS.some(k => q.includes(k.toLowerCase()));
  }

  function getLang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }

  function getVehicleContext() {
    const previewEl = document.getElementById("selectedPreview");
    const kmEl = document.getElementById("km");
    const usEl = document.getElementById("us");
    const previewText = previewEl ? previewEl.textContent.trim() : "";
    const kmVal = kmEl ? kmEl.value : "";
    const usageVal = usEl && usEl.options[usEl.selectedIndex] ? usEl.options[usEl.selectedIndex].text : "";
    return [previewText, kmVal ? `KM: ${kmVal}` : "", usageVal ? `Usage: ${usageVal}` : ""].filter(Boolean).join(" | ");
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      const arr = JSON.parse(raw || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-30)));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBotText(rawText) {
    const safe = escapeHtml(rawText);
    const withBold = safe.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
    return withBold.replace(/\n/g, "<br>");
  }

  function injectStyles() {
    if (document.getElementById("salAiChatStyles")) return;
    const style = document.createElement("style");
    style.id = "salAiChatStyles";
    style.textContent = `
      #salAiFab {
        position: fixed;
        bottom: 20px;
        inset-inline-end: 20px;
        z-index: 9990;
        width: 56px;
        height: 56px;
        border-radius: 9999px;
        border: none;
        background: #0284c7;
        color: #ffffff;
        box-shadow: 0 10px 25px rgba(2, 132, 199, 0.35);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        transition: transform 0.15s ease, background 0.15s ease;
      }
      #salAiFab:hover { transform: scale(1.05); background: #0369a1; }
      #salAiPanel {
        position: fixed;
        bottom: 86px;
        inset-inline-end: 20px;
        z-index: 9991;
        width: min(380px, calc(100vw - 32px));
        max-height: 72vh;
        border-radius: 18px;
        border: 1px solid var(--sal-border, rgba(148,163,184,0.35));
        background: var(--sal-card, #ffffff);
        color: var(--sal-text, #0f172a);
        box-shadow: 0 20px 45px rgba(2, 6, 23, 0.28);
        display: none;
        flex-direction: column;
        overflow: hidden;
      }
      #salAiPanel.open { display: flex; }
      .sal-ai-head {
        padding: 12px 14px;
        background: #0f172a;
        color: #f8fafc;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .sal-ai-msgs {
        padding: 12px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1;
        min-height: 210px;
      }
      .sal-ai-msg {
        padding: 9px 12px;
        border-radius: 12px;
        font-size: 13px;
        line-height: 1.55;
        max-width: 88%;
        word-break: break-word;
      }
      .sal-ai-msg.user {
        align-self: flex-end;
        background: #0284c7;
        color: #ffffff;
        white-space: pre-wrap;
      }
      .sal-ai-msg.bot {
        align-self: flex-start;
        background: rgba(148, 163, 184, 0.16);
      }
      .sal-ai-msg.typing {
        opacity: 0.85;
        font-style: italic;
      }
      .sal-ai-form {
        padding: 10px;
        border-top: 1px solid var(--sal-border, rgba(148,163,184,0.25));
        display: flex;
        gap: 8px;
      }
      .sal-ai-input {
        flex: 1;
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.4);
        background: transparent;
        color: inherit;
        padding: 8px 10px;
        font-size: 13px;
        outline: none;
      }
      .sal-ai-send {
        border: none;
        border-radius: 10px;
        background: #0284c7;
        color: #ffffff;
        padding: 0 14px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }
      .sal-ai-send:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
    `;
    document.head.appendChild(style);
  }

  function createWidget() {
    injectStyles();

    const fab = document.createElement("button");
    fab.id = "salAiFab";
    fab.type = "button";
    fab.title = "Auto AI";
    fab.innerHTML = `<i class="fa-solid fa-car"></i>`;

    const panel = document.createElement("div");
    panel.id = "salAiPanel";
    panel.innerHTML = `
      <div class="sal-ai-head">
        <div>
          <div style="font-weight:800;font-size:14px">Auto Technical AI</div>
          <div id="salAiSub" style="font-size:11px;opacity:0.8"></div>
        </div>
        <button id="salAiClose" type="button" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer">✕</button>
      </div>
      <div id="salAiMsgs" class="sal-ai-msgs"></div>
      <form id="salAiForm" class="sal-ai-form">
        <input id="salAiInput" class="sal-ai-input" type="text" autocomplete="off" required />
        <button id="salAiSend" class="sal-ai-send" type="submit"></button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    let messages = loadHistory();
    let isLoading = false;

    function syncLabels() {
      const ar = getLang() === "ar";
      document.getElementById("salAiSub").textContent = ar
        ? "مخصص للسيارات فقط (أعطال، زيوت، رموز، صيانة)"
        : "Automotive-only assistant (faults, fluids, codes, service)";
      document.getElementById("salAiInput").placeholder = ar
        ? "اسأل عن عطل أو زيت أو رمز في السيارة..."
        : "Ask about a car fault, fluid, code, or maintenance...";
      document.getElementById("salAiSend").textContent = isLoading
        ? (ar ? "..." : "...")
        : (ar ? "إرسال" : "Send");
    }

    function renderMessages() {
      const box = document.getElementById("salAiMsgs");
      const ar = getLang() === "ar";
      box.innerHTML = "";

      if (!messages.length && !isLoading) {
        const welcome = document.createElement("div");
        welcome.className = "sal-ai-msg bot";
        welcome.textContent = ar
          ? "أهلاً بك. اسألني عن أي شيء يخص السيارات (أعطال، زيوت، فلاتر، هايبرد، أو رموز تابلوه). الأسئلة خارج السيارات مرفوضة تلقائياً."
          : "Ask me anything about cars (faults, fluids, filters, hybrid, or warning lights). Non-car topics are declined.";
        box.appendChild(welcome);
        return;
      }

      messages.forEach(m => {
        const div = document.createElement("div");
        div.className = `sal-ai-msg ${m.role === "user" ? "user" : "bot"}`;
        if (m.role === "user") {
          div.textContent = m.text;
        } else {
          div.innerHTML = formatBotText(m.text);
        }
        box.appendChild(div);
      });

      if (isLoading) {
        const thinking = document.createElement("div");
        thinking.className = "sal-ai-msg bot typing";
        thinking.textContent = ar ? "جاري التحليل والبحث في بيانات السيارة..." : "Analyzing automotive request...";
        box.appendChild(thinking);
      }

      box.scrollTop = box.scrollHeight;
    }

    fab.addEventListener("click", () => {
      syncLabels();
      renderMessages();
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) {
        document.getElementById("salAiInput").focus();
      }
    });

    document.getElementById("salAiClose").addEventListener("click", () => {
      panel.classList.remove("open");
    });

    document.getElementById("salAiForm").addEventListener("submit", async e => {
      e.preventDefault();
      if (isLoading) return;

      const input = document.getElementById("salAiInput");
      const sendBtn = document.getElementById("salAiSend");
      const text = input.value.trim();
      if (!text) return;

      const ar = getLang() === "ar";
      messages.push({ role: "user", text });
      saveHistory(messages);
      input.value = "";

      if (!isAutomotiveQuery(text)) {
        messages.push({ role: "bot", text: ar ? REFUSAL_AR : REFUSAL_EN });
        saveHistory(messages);
        renderMessages();
        return;
      }

      isLoading = true;
      sendBtn.disabled = true;
      syncLabels();
      renderMessages();

      try {
        const res = await fetch(WORKER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            vehicleContext: getVehicleContext(),
            lang: getLang()
          })
        });
        const data = await res.json();
        const replyText = data && data.reply
          ? String(data.reply)
          : (ar ? "تعذر الحصول على رد من الخادم حالياً." : "Could not get a response from the server.");
        messages.push({ role: "bot", text: replyText });
      } catch (_) {
        messages.push({
          role: "bot",
          text: ar
            ? "تعذر الاتصال بالمساعد حالياً. تحقق من الاتصال بالإنترنت أو رابط الـ Worker."
            : "Connection failed. Check your internet connection or Worker URL."
        });
      } finally {
        isLoading = false;
        sendBtn.disabled = false;
        syncLabels();
        saveHistory(messages);
        renderMessages();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createWidget);
  } else {
    createWidget();
  }
})();