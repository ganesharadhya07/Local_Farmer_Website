/**
 * ==============================================================================
 * KRISHISETU TRILINGUAL TRANSLATION ENGINE (ENGLISH | KANNADA | HINDI)
 * Mounts cleanly inside .header-actions with generous spacing
 * ==============================================================================
 */
(function () {
  if (window.__krishiI18nLoaded) return;
  window.__krishiI18nLoaded = true;

  const TEXT_MAP = {
    en: {
      nav_farmer_portal: 'Farmer Portal',
      nav_buyer_portal: 'Buyer Portal',
      nav_admin_portal: 'Admin Portal',
      nav_logout: 'Logout',
      nav_home_login: 'Login',
      lang_badge: 'Language',

      login_tagline: 'Direct Farm-to-Buyer Marketplace • Zero Middlemen Commission',
      login_role_farmer: 'Farmer',
      login_role_buyer: 'Buyer / Consumer',
      login_role_admin: 'APMC Admin',
      login_title: 'Sign In to KrishiSetu',
      login_btn: 'Sign In to Portal',
      login_create_acc: 'Create a New Account',
      login_pending_notice: 'New farmer & consumer accounts require APMC Admin verification & land KYC approval before sign-in.',

      farmer_hero_badge: 'Verified Direct Farmgate Seller • 0% Commission',
      farmer_add_title: 'Upload What You Grow & Sell',
      farmer_publish_btn: 'Publish Live to Buyers',
      farmer_crops_title: 'My Grown Crops & Active Listings',
      farmer_sales_title: 'Crops Sold & Buyer Payment Details',
      farmer_market_rates_title: "Today's Simple Market Prices (Mandi vs Store)",
      farmer_ai_vision_title: 'AI Crop Photo Verification & Mismatch Guard',
      farmer_ai_advisor_title: 'AI Price & Profit Advisor',
      farmer_mandi_map_title: 'Nearby APMC Mandis (Google Maps Finder)',

      buyer_hero_badge: 'Direct Farm-Fresh Marketplace • Save Up to 45%',
      buyer_catalog_title: 'Fresh Farm Harvest Direct Store',
      buyer_orders_title: 'My Direct Purchases & Verified Receipts',
      buyer_ai_basket_title: 'AI Smart Fresh Basket Planner',
      buyer_mandi_map_title: 'Nearby Farm Hubs & APMC Mandis Map',

      admin_hero_badge: 'APMC Central Regulatory Control Tower',
      admin_verify_title: 'Farmer & Consumer Verification Authorization Desk',
      admin_search_placeholder: 'Search farmer or consumer by name, phone, city, or ID...',
      admin_mandi_map_title: 'All-India APMC Mandi Network & Google Maps Finder'
    },
    kn: {
      nav_farmer_portal: 'ರೈತ ಪೋರ್ಟಲ್',
      nav_buyer_portal: 'ಖರೀದಿದಾರ ಪೋರ್ಟಲ್',
      nav_admin_portal: 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್',
      nav_logout: 'ಲಾಗ್‌ಔಟ್',
      nav_home_login: 'ಲಾಗಿನ್',
      lang_badge: 'ಭಾಷೆ',

      login_tagline: 'ನೇರ ರೈತ-ಖರೀದಿದಾರ ಮಾರುಕಟ್ಟೆ • 0% ಮಧ್ಯವರ್ತಿ ಕಮಿಷನ್',
      login_role_farmer: 'ರೈತ (Farmer)',
      login_role_buyer: 'ಖರೀದಿದಾರ / ಗ್ರಾಹಕ',
      login_role_admin: 'APMC ಅಡ್ಮಿನ್',
      login_title: 'ಕೃಷಿಸೇತುಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      login_btn: 'ಪೋರ್ಟಲ್‌ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      login_create_acc: 'ಹೊಸ ಖಾತೆ ರಚಿಸಿ',
      login_pending_notice: 'ಹೊಸ ರೈತರು ಮತ್ತು ಗ್ರಾಹಕರು ಲಾಗಿನ್ ಮಾಡುವ ಮೊದಲು APMC ಅಡ್ಮಿನ್ ಭೂ ದಾಖಲೆ / KYC ಅನುಮೋದನೆ ಅಗತ್ಯವಿದೆ.',

      farmer_hero_badge: 'ಪರಿಶೀಲಿತ ನೇರ ರೈತ ಮಾರಾಟಗಾರ • 0% ಕಮಿಷನ್',
      farmer_add_title: 'ಹೊಸ ಬೆಳೆ / ಉತ್ಪನ್ನ ಸೇರಿಸಿ',
      farmer_publish_btn: 'ಖರೀದಿದಾರರಿಗೆ ಲೈವ್ ಪ್ರಕಟಿಸಿ',
      farmer_crops_title: 'ನನ್ನ ಬೆಳೆಗಳು ಮತ್ತು ಸಕ್ರಿಯ ಪಟ್ಟಿಗಳು',
      farmer_sales_title: 'ಮಾರಾಟವಾದ ಬೆಳೆಗಳು ಮತ್ತು ಖರೀದಿದಾರರ ವಿವರ',
      farmer_market_rates_title: 'ಇಂದಿನ ಲೈವ್ APMC ಮಂಡಿ ಬೆಲೆಗಳು',
      farmer_ai_vision_title: 'AI ಬೆಳೆ ಫೋಟೋ ಪರಿಶೀಲನೆ ಮತ್ತು ತಪ್ಪು ಎಚ್ಚರಿಕೆ',
      farmer_ai_advisor_title: 'AI ಬೆಲೆ ಮತ್ತು ಲಾಭ ಸಲಹೆಗಾರ',
      farmer_mandi_map_title: 'ಹತ್ತಿರದ APMC ಮಂಡಿಗಳು (Google Maps ಹುಡುಕಾಟ)',

      buyer_hero_badge: 'ನೇರ ತಾಜಾ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ • 45% ವರೆಗೆ ಉಳಿತಾಯ',
      buyer_catalog_title: 'ಸ್ಥಳೀಯ ರೈತರಿಂದ ನೇರ ತಾಜಾ ಬೆಳೆಗಳು',
      buyer_orders_title: 'ನನ್ನ ನೇರ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ರಸೀದಿಗಳು',
      buyer_ai_basket_title: 'AI ಸ್ಮಾರ್ಟ್ ತಾಜಾ ಬುಟ್ಟಿ ಯೋಜಕ',
      buyer_mandi_map_title: 'ಹತ್ತಿರದ ರೈತ ಕೇಂದ್ರಗಳು ಮತ್ತು APMC ಮಂಡಿ ನಕ್ಷೆ',

      admin_hero_badge: 'APMC ಕೇಂದ್ರೀಯ ನಿಯಂತ್ರಣ ಕೇಂದ್ರ',
      admin_verify_title: 'ರೈತರು ಮತ್ತು ಗ್ರಾಹಕರ KYC / ಭೂ ದಾಖಲೆ ಪರಿಶೀಲನೆ ಕೇಂದ್ರ',
      admin_search_placeholder: 'ರೈತ ಅಥವಾ ಗ್ರಾಹಕರನ್ನು ಹೆಸರು, ಫೋನ್, ನಗರ ಅಥವಾ ID ಮೂಲಕ ಹುಡುಕಿ...',
      admin_mandi_map_title: 'ಅಖಿಲ ಭಾರತ APMC ಮಂಡಿ ಜಾಲ ಮತ್ತು Google Maps'
    },
    hi: {
      nav_farmer_portal: 'किसान पोर्टल',
      nav_buyer_portal: 'खरीदार पोर्टल',
      nav_admin_portal: 'एडमिन पोर्टल',
      nav_logout: 'लॉगआउट',
      nav_home_login: 'लॉगिन',
      lang_badge: 'भाषा',

      login_tagline: 'सीधा किसान-से-खरीदार बाज़ार • 0% बिचौलिया कमीशन',
      login_role_farmer: 'किसान (Farmer)',
      login_role_buyer: 'खरीदार / उपभोक्ता',
      login_role_admin: 'APMC एडमिन',
      login_title: 'कृषिसेतु में साइन इन करें',
      login_btn: 'पोर्टल में प्रवेश करें',
      login_create_acc: 'नया खाता बनाएँ',
      login_pending_notice: 'नए किसान और उपभोक्ता खातों को लॉगिन से पहले APMC एडमिन द्वारा भूमि KYC सत्यापन आवश्यक है।',

      farmer_hero_badge: 'सत्यापित सीधा किसान विक्रेता • 0% कमीशन',
      farmer_add_title: 'नई फसल / उपज जोड़ें',
      farmer_publish_btn: 'खरीदारों के लिए लाइव प्रकाशित करें',
      farmer_crops_title: 'मेरी उगाई फसलें और सक्रिय लिस्टिंग',
      farmer_sales_title: 'बेची गई फसलें और खरीदार भुगतान विवरण',
      farmer_market_rates_title: 'आज के लाइव APMC मंडी भाव',
      farmer_ai_vision_title: 'AI फसल फोटो जाँच और त्रुटि चेतावनी',
      farmer_ai_advisor_title: 'AI मूल्य और मुनाफ़ा सलाहकार',
      farmer_mandi_map_title: 'नज़दीकी APMC मंडियाँ (Google Maps खोज)',

      buyer_hero_badge: 'सीधा खेत-से-घर ताज़ा बाज़ार • 45% तक बचत',
      buyer_catalog_title: 'स्थानीय किसानों से सीधी ताज़ा उपज',
      buyer_orders_title: 'मेरे सीधे ऑर्डर और रसीदें',
      buyer_ai_basket_title: 'AI स्मार्ट ताज़ा टोकरी प्लानर',
      buyer_mandi_map_title: 'नज़दीकी फार्म हब और APMC मंडी मैप',

      admin_hero_badge: 'केंद्रीय APMC नियामक नियंत्रण टॉवर',
      admin_verify_title: 'किसान भूमि दस्तावेज़ और उपभोक्ता सत्यापन डेस्क',
      admin_search_placeholder: 'नाम, फ़ोन, शहर या ID से किसान या उपभोक्ता खोजें...',
      admin_mandi_map_title: 'अखिल भारतीय APMC मंडी नेटवर्क और Google Maps'
    }
  };

  function getLang() {
    const saved = localStorage.getItem('krishiLang') || localStorage.getItem('krishiChatLang') || 'en';
    return ['en', 'kn', 'hi'].includes(saved) ? saved : 'en';
  }

  function translateDOM(lang) {
    const dict = TEXT_MAP[lang] || TEXT_MAP.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });

    document.querySelectorAll('.krishi-hdr-lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function setLanguage(lang) {
    const valid = ['en', 'kn', 'hi'].includes(lang) ? lang : 'en';
    localStorage.setItem('krishiLang', valid);
    localStorage.setItem('krishiChatLang', valid);
    translateDOM(valid);
    window.dispatchEvent(new CustomEvent('krishiLangChanged', { detail: { language: valid } }));
  }

  function mountHeaderLangSwitcher() {
    if (document.getElementById('krishiHeaderLangBar')) return;

    const style = document.createElement('style');
    style.textContent = `
      .krishi-hdr-lang-group {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(52, 211, 153, 0.35);
        border-radius: 999px;
        padding: 3px 5px;
        margin-right: 4px;
        font-family: 'Poppins', 'Noto Sans Kannada', 'Noto Sans Devanagari', sans-serif;
      }
      .krishi-hdr-lang-btn {
        background: transparent;
        border: none;
        color: #e2e8f0;
        font-size: 11.5px;
        font-weight: 700;
        padding: 5px 10px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.2s ease;
        font-family: inherit;
        white-space: nowrap;
      }
      .krishi-hdr-lang-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
      }
      .krishi-hdr-lang-btn.active {
        background: linear-gradient(135deg, #10b981, #059669);
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
      }
      @media (max-width: 640px) {
        .krishi-hdr-lang-btn { padding: 4px 7px; font-size: 10.5px; }
      }
    `;
    document.head.appendChild(style);

    const langWrap = document.createElement('div');
    langWrap.id = 'krishiHeaderLangBar';
    langWrap.className = 'krishi-hdr-lang-group';
    langWrap.innerHTML = `
      <button type="button" class="krishi-hdr-lang-btn" data-lang="en">English</button>
      <button type="button" class="krishi-hdr-lang-btn" data-lang="kn">ಕನ್ನಡ</button>
      <button type="button" class="krishi-hdr-lang-btn" data-lang="hi">हिंदी</button>
    `;

    const headerActions = document.querySelector('.header-actions');
    if (headerActions) {
      headerActions.insertBefore(langWrap, headerActions.firstChild);
    } else {
      langWrap.style.position = 'fixed';
      langWrap.style.top = '14px';
      langWrap.style.right = '18px';
      langWrap.style.zIndex = '9990';
      document.body.appendChild(langWrap);
    }

    langWrap.querySelectorAll('.krishi-hdr-lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
  }

  window.KrishiI18n = {
    getLang,
    setLanguage,
    translateDOM,
    t: (key) => (TEXT_MAP[getLang()] && TEXT_MAP[getLang()][key]) || TEXT_MAP.en[key] || key
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountHeaderLangSwitcher();
      translateDOM(getLang());
    });
  } else {
    mountHeaderLangSwitcher();
    translateDOM(getLang());
  }
})();
