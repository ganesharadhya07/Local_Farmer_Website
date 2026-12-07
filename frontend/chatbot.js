/**
 * ==============================================================================
 * KRISHISETU TRILINGUAL AI CHATBOT WIDGET (ENGLISH | KANNADA | HINDI)
 * Loaded across Login, Farmer, Buyer, and Admin Portals
 * ==============================================================================
 */
(function () {
  if (window.__krishiChatbotLoaded) return;
  window.__krishiChatbotLoaded = true;

  const UI_COPY = {
    en: {
      fabLabel: 'AI Help',
      title: 'KrishiSetu AI Assistant',
      subtitle: 'Live Prices, Crops & Portal Help',
      placeholder: 'Ask in English, ಕನ್ನಡ or हिंदी...',
      sendTitle: 'Send message',
      micTitle: 'Voice input (English)',
      speakTitle: 'Listen to reply',
      listening: 'Listening... speak now',
      welcome: {
        login: 'Namaste! 🌾 Need help logging in, demo credentials, or checking live mandi prices? Ask me anything!',
        farmer: 'Namaste Farmer! 🚜 Ask me about today\'s mandi rates, adding a crop, live buyer orders, or DBT payouts.',
        buyer: 'Namaste Buyer! 🛒 Ask me about fresh crops in stock, wholesale prices, cart checkout, or farmer contacts.',
        admin: 'Welcome Admin! 🏛️ Ask me for live platform stats, registered farmers/buyers, orders, or mandi rates.'
      },
      chips: {
        login: ['How to login?', 'Demo passwords', 'Today mandi prices', 'Kisan helpline'],
        farmer: ['Today mandi prices', 'How to add a crop?', 'My latest orders', 'How DBT payment works?'],
        buyer: ['Available fresh crops', 'Today mandi prices', 'How to place order?', 'Payment options'],
        admin: ['Platform summary', 'Today mandi prices', 'Recent orders', 'Registered farmers & buyers']
      },
      speechLocale: 'en-IN',
      switchedNote: 'Language set to English. How can I help you?'
    },
    kn: {
      fabLabel: 'AI ಸಹಾಯ',
      title: 'ಕೃಷಿಸೇತು AI ಸಹಾಯಕ',
      subtitle: 'ಮಂಡಿ ಬೆಲೆ, ಬೆಳೆಗಳು ಮತ್ತು ಪೋರ್ಟಲ್ ಸಹಾಯ',
      placeholder: 'ಕನ್ನಡ, English ಅಥವಾ हिंदीಯಲ್ಲಿ ಕೇಳಿ...',
      sendTitle: 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      micTitle: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ (ಕನ್ನಡ)',
      speakTitle: 'ಉತ್ತರವನ್ನು ಕೇಳಿ',
      listening: 'ಕೇಳಿಸಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ',
      welcome: {
        login: 'ನಮಸ್ಕಾರ! 🌾 ಲಾಗಿನ್ ಸಹಾಯ, ಡೆಮೋ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ ತಿಳಿಯಲು ನನ್ನನ್ನು ಕೇಳಿ!',
        farmer: 'ನಮಸ್ಕಾರ ರೈತರೇ! 🚜 ಇಂದಿನ ಮಂಡಿ ದರಗಳು, ಬೆಳೆ ಸೇರಿಸುವುದು, ಆರ್ಡರ್‌ಗಳು ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾವತಿ ಬಗ್ಗೆ ಕೇಳಿ.',
        buyer: 'ನಮಸ್ಕಾರ ಖರೀದಿದಾರರೇ! 🛒 ಲಭ್ಯವಿರುವ ತಾಜಾ ಬೆಳೆಗಳು, ರೈತ ದರಗಳು ಅಥವಾ ಆರ್ಡರ್ ಮಾಡುವ ಬಗ್ಗೆ ಕೇಳಿ.',
        admin: 'ಸ್ವಾಗತ ಅಡ್ಮಿನ್! 🏛️ ಲೈವ್ ಪೋರ್ಟಲ್ ವರದಿ, ರೈತರು/ಖರೀದಿದಾರರು ಮತ್ತು ಮಂಡಿ ದರಗಳ ಬಗ್ಗೆ ಕೇಳಿ.'
      },
      chips: {
        login: ['ಲಾಗಿನ್ ಹೇಗೆ?', 'ಡೆಮೋ ಪಾಸ್‌ವರ್ಡ್', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ'],
        farmer: ['ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಬೆಳೆ ಹೇಗೆ ಸೇರಿಸಬೇಕು?', 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು', 'ಬ್ಯಾಂಕ್ ಪಾವತಿ ಹೇಗೆ?'],
        buyer: ['ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳು', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಆರ್ಡರ್ ಹೇಗೆ ಮಾಡುವುದು?', 'ಪಾವತಿ ವಿಧಾನಗಳು'],
        admin: ['ಒಟ್ಟು ವರದಿ (Stats)', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಇತ್ತೀಚಿನ ಆರ್ಡರ್‌ಗಳು', 'ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರು']
      },
      speechLocale: 'kn-IN',
      switchedNote: 'ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?'
    },
    hi: {
      fabLabel: 'AI मदद',
      title: 'कृषिसेतु AI सहायक',
      subtitle: 'मंडी भाव, फसल और पोर्टल सहायता',
      placeholder: 'हिन्दी, ಕನ್ನಡ या English में पूछें...',
      sendTitle: 'संदेश भेजें',
      micTitle: 'वॉइस इनपुट (हिन्दी)',
      speakTitle: 'जवाब सुनें',
      listening: 'सुन रहा हूँ... अब बोलें',
      welcome: {
        login: 'नमस्ते! 🌾 लॉगिन सहायता, डेमो पासवर्ड या आज के मंडी भाव जानने के लिए मुझसे कुछ भी पूछें!',
        farmer: 'नमस्ते किसान भाई! 🚜 आज के मंडी भाव, फसल जोड़ने, लाइव ऑर्डर या बैंक भुगतान के बारे में पूछें।',
        buyer: 'नमस्ते खरीदार! 🛒 उपलब्ध ताज़ा फसलें, किसान रेट या ऑर्डर करने की जानकारी के लिए पूछें।',
        admin: 'स्वागत है एडमिन! 🏛️ लाइव प्लेटफ़ॉर्म रिपोर्ट, किसान/खरीदार और मंडी भाव की जानकारी पूछें।'
      },
      chips: {
        login: ['लॉगिन कैसे करें?', 'डेमो पासवर्ड', 'आज के मंडी भाव', 'किसान हेल्पलाइन'],
        farmer: ['आज के मंडी भाव', 'फसल कैसे जोड़ें?', 'मेरे ऑर्डर', 'बैंक भुगतान कैसे होता है?'],
        buyer: ['उपलब्ध ताज़ा फसलें', 'आज के मंडी भाव', 'ऑर्डर कैसे करें?', 'भुगतान विकल्प'],
        admin: ['प्लेटफ़ॉर्म रिपोर्ट', 'आज के मंडी भाव', 'हाल के ऑर्डर', 'किसान और खरीदार']
      },
      speechLocale: 'hi-IN',
      switchedNote: 'भाषा हिन्दी में बदल दी गई है। मैं आपकी क्या मदद कर सकता हूँ?'
    }
  };

  function detectPortalRole() {
    const p = window.location.pathname.toLowerCase();
    if (p.includes('farmer')) return 'farmer';
    if (p.includes('buyer')) return 'buyer';
    if (p.includes('admin')) return 'admin';
    return 'login';
  }

  function getActiveUser() {
    try {
      const raw = localStorage.getItem('krishiUser');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBotText(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  let currentLang = localStorage.getItem('krishiChatLang');
  if (!['en', 'kn', 'hi'].includes(currentLang)) currentLang = 'en';

  const role = detectPortalRole();
  let isOpen = false;
  let isSending = false;
  let activeRecognition = null;

  // Inject CSS
  const style = document.createElement('style');
  style.textContent = `
    #krishiAiFab {
      position: fixed;
      bottom: 22px;
      right: 22px;
      z-index: 9998;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff;
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      border-radius: 999px;
      padding: 11px 18px;
      display: flex;
      align-items: center;
      gap: 9px;
      font-family: 'Poppins', 'Noto Sans Kannada', 'Noto Sans Devanagari', sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(16, 185, 129, 0.45), 0 4px 12px rgba(0, 0, 0, 0.45);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }
    #krishiAiFab:hover {
      transform: translateY(-2px) scale(1.03);
      box-shadow: 0 14px 34px rgba(16, 185, 129, 0.6), 0 6px 16px rgba(0, 0, 0, 0.55);
    }
    .krishi-ai-pulse {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #fbbf24;
      box-shadow: 0 0 10px #fbbf24;
      animation: krishiPulse 1.6s infinite;
    }
    @keyframes krishiPulse {
      0%, 100% { transform: scale(0.9); opacity: 0.7; }
      50% { transform: scale(1.3); opacity: 1; }
    }

    #krishiAiPanel {
      position: fixed;
      bottom: 80px;
      right: 22px;
      width: 390px;
      max-width: calc(100vw - 24px);
      height: 550px;
      max-height: calc(100vh - 105px);
      background: rgba(11, 20, 16, 0.96);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1.5px solid rgba(52, 211, 153, 0.45);
      border-radius: 20px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78);
      z-index: 9999;
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: 'Poppins', 'Noto Sans Kannada', 'Noto Sans Devanagari', sans-serif;
      color: #f8fafc;
    }
    #krishiAiPanel.open {
      display: flex;
      animation: krishiSlideUp 0.24s ease-out;
    }
    @keyframes krishiSlideUp {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .krishi-ai-header {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.24), rgba(6, 78, 59, 0.55));
      border-bottom: 1px solid rgba(52, 211, 153, 0.25);
      padding: 13px 15px 11px;
    }
    .krishi-ai-header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .krishi-ai-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .krishi-ai-avatar {
      width: 36px;
      height: 36px;
      border-radius: 11px;
      background: linear-gradient(135deg, #10b981, #fbbf24);
      color: #052e16;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: 800;
      flex-shrink: 0;
    }
    .krishi-ai-title {
      font-size: 14.5px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.25;
    }
    .krishi-ai-subtitle {
      font-size: 11px;
      color: #a7f3d0;
      margin-top: 1px;
    }
    .krishi-ai-close {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #cbd5e1;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .krishi-ai-close:hover {
      background: rgba(239, 68, 68, 0.25);
      color: #fff;
    }

    .krishi-ai-lang-bar {
      display: flex;
      gap: 6px;
      margin-top: 10px;
    }
    .krishi-lang-btn {
      flex: 1;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #cbd5e1;
      padding: 5px 8px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      font-family: inherit;
    }
    .krishi-lang-btn:hover {
      border-color: rgba(52, 211, 153, 0.55);
      color: #fff;
    }
    .krishi-lang-btn.active {
      background: linear-gradient(135deg, #10b981, #059669);
      border-color: #34d399;
      color: #ffffff;
      box-shadow: 0 3px 10px rgba(16, 185, 129, 0.4);
    }

    .krishi-ai-messages {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      scrollbar-width: thin;
      scrollbar-color: rgba(52, 211, 153, 0.4) transparent;
    }
    .krishi-msg {
      max-width: 88%;
      padding: 10px 13px;
      border-radius: 14px;
      font-size: 13px;
      line-height: 1.5;
      word-break: break-word;
    }
    .krishi-msg.bot {
      align-self: flex-start;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #f1f5f9;
      border-bottom-left-radius: 4px;
    }
    .krishi-msg.bot strong { color: #34d399; }
    .krishi-msg.bot code {
      background: rgba(0, 0, 0, 0.45);
      padding: 1px 5px;
      border-radius: 4px;
      color: #fbbf24;
      font-size: 12px;
    }
    .krishi-msg.user {
      align-self: flex-end;
      background: linear-gradient(135deg, #10b981, #047857);
      color: #ffffff;
      border-bottom-right-radius: 4px;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
    }
    .krishi-speak-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 6px;
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(52, 211, 153, 0.35);
      color: #a7f3d0;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      cursor: pointer;
    }
    .krishi-speak-btn:hover {
      background: rgba(16, 185, 129, 0.3);
      color: #fff;
    }

    .krishi-ai-chips {
      padding: 8px 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
      display: flex;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      background: rgba(0, 0, 0, 0.2);
    }
    .krishi-ai-chips::-webkit-scrollbar { display: none; }
    .krishi-chip {
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      color: #a7f3d0;
      padding: 5px 11px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.2s;
      font-family: inherit;
    }
    .krishi-chip:hover {
      background: rgba(16, 185, 129, 0.28);
      color: #ffffff;
      border-color: #34d399;
    }

    .krishi-ai-input-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      background: rgba(0, 0, 0, 0.35);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    #krishiAiInput {
      flex: 1;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #ffffff;
      border-radius: 10px;
      padding: 9px 12px;
      font-size: 13px;
      font-family: inherit;
      outline: none;
    }
    #krishiAiInput:focus {
      border-color: #34d399;
    }
    .krishi-icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #e2e8f0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      transition: all 0.2s;
      flex-shrink: 0;
    }
    .krishi-icon-btn.send {
      background: linear-gradient(135deg, #10b981, #059669);
      border-color: #34d399;
      color: #ffffff;
    }
    .krishi-icon-btn.recording {
      background: #ef4444;
      border-color: #f87171;
      color: #fff;
      animation: krishiPulse 1s infinite;
    }
    @media (max-width: 480px) {
      #krishiAiPanel {
        right: 10px;
        bottom: 74px;
        width: calc(100vw - 20px);
        height: 74vh;
      }
      #krishiAiFab {
        right: 14px;
        bottom: 14px;
      }
    }
  `;
  document.head.appendChild(style);

  // Build Widget DOM
  const fab = document.createElement('button');
  fab.id = 'krishiAiFab';
  fab.type = 'button';
  fab.innerHTML = `<span class="krishi-ai-pulse"></span><span>🌾 <span id="krishiFabText">AI Help</span> • ಕನ್ನಡ • हिंदी</span>`;

  const panel = document.createElement('div');
  panel.id = 'krishiAiPanel';
  panel.innerHTML = `
    <div class="krishi-ai-header">
      <div class="krishi-ai-header-top">
        <div class="krishi-ai-brand">
          <div class="krishi-ai-avatar">🤖</div>
          <div>
            <div class="krishi-ai-title" id="krishiAiTitle"></div>
            <div class="krishi-ai-subtitle" id="krishiAiSubtitle"></div>
          </div>
        </div>
        <button type="button" class="krishi-ai-close" id="krishiAiClose" title="Close">✕</button>
      </div>
      <div class="krishi-ai-lang-bar">
        <button type="button" class="krishi-lang-btn" data-lang="en">English</button>
        <button type="button" class="krishi-lang-btn" data-lang="kn">ಕನ್ನಡ</button>
        <button type="button" class="krishi-lang-btn" data-lang="hi">हिंदी</button>
      </div>
    </div>
    <div class="krishi-ai-messages" id="krishiAiMessages"></div>
    <div class="krishi-ai-chips" id="krishiAiChips"></div>
    <form class="krishi-ai-input-wrap" id="krishiAiForm">
      <button type="button" class="krishi-icon-btn" id="krishiAiMicBtn" title="Voice Input">🎤</button>
      <input type="text" id="krishiAiInput" autocomplete="off" />
      <button type="submit" class="krishi-icon-btn send" id="krishiAiSendBtn" title="Send">➤</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const messagesEl = panel.querySelector('#krishiAiMessages');
  const chipsEl = panel.querySelector('#krishiAiChips');
  const inputEl = panel.querySelector('#krishiAiInput');
  const micBtn = panel.querySelector('#krishiAiMicBtn');
  const titleEl = panel.querySelector('#krishiAiTitle');
  const subtitleEl = panel.querySelector('#krishiAiSubtitle');

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micBtn.style.display = 'none';
  }

  function speakText(rawText, lang) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleaned = String(rawText).replace(/[*`#]/g, '').replace(/\n+/g, '. ');
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = (UI_COPY[lang] || UI_COPY.en).speechLocale;
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  function appendMessage(text, sender, langUsed) {
    const div = document.createElement('div');
    div.className = `krishi-msg ${sender}`;
    if (sender === 'bot') {
      div.innerHTML = formatBotText(text);
      if ('speechSynthesis' in window) {
        const spBtn = document.createElement('button');
        spBtn.type = 'button';
        spBtn.className = 'krishi-speak-btn';
        spBtn.textContent = '🔊 ' + ((UI_COPY[langUsed || currentLang] || UI_COPY.en).speakTitle);
        spBtn.onclick = () => speakText(text, langUsed || currentLang);
        div.appendChild(document.createElement('br'));
        div.appendChild(spBtn);
      }
    } else {
      div.textContent = text;
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function renderChips(chips) {
    chipsEl.innerHTML = '';
    (chips || []).forEach((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'krishi-chip';
      btn.textContent = label;
      btn.onclick = () => sendChatMessage(label);
      chipsEl.appendChild(btn);
    });
  }

  function applyLanguageUI(lang, announce) {
    currentLang = ['en', 'kn', 'hi'].includes(lang) ? lang : 'en';
    localStorage.setItem('krishiChatLang', currentLang);
    const copy = UI_COPY[currentLang];

    titleEl.textContent = copy.title;
    subtitleEl.textContent = copy.subtitle;
    inputEl.placeholder = copy.placeholder;
    micBtn.title = copy.micTitle;
    panel.querySelector('#krishiAiSendBtn').title = copy.sendTitle;
    fab.querySelector('#krishiFabText').textContent = copy.fabLabel;

    panel.querySelectorAll('.krishi-lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    renderChips(copy.chips[role] || copy.chips.farmer);

    if (announce) {
      appendMessage(copy.switchedNote, 'bot', currentLang);
    }
  }

  async function sendChatMessage(text) {
    const clean = String(text || '').trim();
    if (!clean || isSending) return;

    isSending = true;
    inputEl.value = '';
    appendMessage(clean, 'user', currentLang);

    const typingDiv = document.createElement('div');
    typingDiv.className = 'krishi-msg bot';
    typingDiv.textContent = '...';
    messagesEl.appendChild(typingDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const user = getActiveUser();
      const res = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          language: currentLang,
          role,
          userName: user ? user.name : '',
          userPhone: user ? user.phone : ''
        })
      });
      const data = await res.json();
      typingDiv.remove();

      if (data.success && data.reply) {
        if (data.language && data.language !== currentLang) {
          applyLanguageUI(data.language, false);
        }
        appendMessage(data.reply, 'bot', data.language || currentLang);
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          renderChips(data.suggestions);
        }
      } else {
        appendMessage('Sorry, I could not process that right now. Please try again.', 'bot', currentLang);
      }
    } catch (err) {
      typingDiv.remove();
      appendMessage('⚠️ Unable to reach KrishiSetu server. Make sure the backend server is running.', 'bot', currentLang);
    } finally {
      isSending = false;
    }
  }

  // Event Listeners
  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    panel.classList.toggle('open', isOpen);
    if (isOpen && messagesEl.children.length === 0) {
      const copy = UI_COPY[currentLang];
      appendMessage(copy.welcome[role] || copy.welcome.farmer, 'bot', currentLang);
    }
    if (isOpen) setTimeout(() => inputEl.focus(), 120);
  });

  panel.querySelector('#krishiAiClose').addEventListener('click', () => {
    isOpen = false;
    panel.classList.remove('open');
  });

  panel.querySelectorAll('.krishi-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      applyLanguageUI(targetLang, true);
      if (window.KrishiI18n && window.KrishiI18n.getLang() !== targetLang) {
        window.KrishiI18n.setLanguage(targetLang);
      }
    });
  });

  window.addEventListener('krishiLangChanged', (e) => {
    const newLang = e && e.detail && e.detail.language;
    if (newLang && newLang !== currentLang) {
      applyLanguageUI(newLang, isOpen);
    }
  });

  panel.querySelector('#krishiAiForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatMessage(inputEl.value);
  });

  if (SpeechRecognition) {
    micBtn.addEventListener('click', () => {
      if (activeRecognition) {
        activeRecognition.stop();
        return;
      }
      const rec = new SpeechRecognition();
      activeRecognition = rec;
      rec.lang = (UI_COPY[currentLang] || UI_COPY.en).speechLocale;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      micBtn.classList.add('recording');
      inputEl.placeholder = UI_COPY[currentLang].listening;

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          inputEl.value = transcript;
          sendChatMessage(transcript);
        }
      };
      rec.onend = () => {
        activeRecognition = null;
        micBtn.classList.remove('recording');
        inputEl.placeholder = UI_COPY[currentLang].placeholder;
      };
      rec.onerror = () => {
        activeRecognition = null;
        micBtn.classList.remove('recording');
        inputEl.placeholder = UI_COPY[currentLang].placeholder;
      };
      rec.start();
    });
  }

  // Initialize UI
  applyLanguageUI(currentLang, false);
})();
