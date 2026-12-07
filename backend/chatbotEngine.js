/**
 * ==============================================================================
 * KRISHISETU - TRILINGUAL AI CHATBOT ENGINE (ENGLISH | KANNADA | HINDI)
 * Connects directly with live server CROPS, ORDERS, USERS, & MARKET_REFERENCE_PRICES
 * Optional Gemini API integration when GEMINI_API_KEY env var is set
 * ==============================================================================
 */

const { generateGeminiText, getAiStatus } = require('./aiService');
const { APMC_MANDIS } = require('./mandisData');

const CROP_ALIASES = [
  { key: 'potato', labels: { en: 'Potato', kn: 'ಆಲೂಗಡ್ಡೆ', hi: 'आलू' }, terms: ['potato', 'potatoes', 'aloo', 'alu', 'aaloo', 'alugadde', 'ಆಲೂಗಡ್ಡೆ', 'ಆಲೂ', 'आलू'] },
  { key: 'onion', labels: { en: 'Onion', kn: 'ಈರುಳ್ಳಿ', hi: 'प्याज' }, terms: ['onion', 'onions', 'pyaz', 'pyaj', 'eerulli', 'irulli', 'ಈರುಳ್ಳಿ', 'प्याज', 'प्याज़'] },
  { key: 'tomato', labels: { en: 'Tomato', kn: 'ಟೊಮೆಟೊ', hi: 'टमाटर' }, terms: ['tomato', 'tomatoes', 'tamatar', 'tomatto', 'ಟೊಮೆಟೊ', 'ಟೊಮ್ಯಾಟೋ', 'ಟಮಾಟರ್', 'टमाटर'] },
  { key: 'cauliflower', labels: { en: 'Cauliflower', kn: 'ಹೂಕೋಸು', hi: 'फूलगोभी' }, terms: ['cauliflower', 'gobi', 'gobhi', 'phoolgobhi', 'hookosu', 'hukosu', 'ಹೂಕೋಸು', 'फूलगोभी', 'गोभी'] },
  { key: 'carrot', labels: { en: 'Carrot', kn: 'ಕ್ಯಾರೆಟ್', hi: 'गाजर' }, terms: ['carrot', 'carrots', 'gajar', 'gajjari', 'ಕ್ಯಾರೆಟ್', 'ಗಜ್ಜರಿ', 'गाजर'] },
  { key: 'apple', labels: { en: 'Apple', kn: 'ಸೇಬು', hi: 'सेब' }, terms: ['apple', 'apples', 'seb', 'sebu', 'ಸೇಬು', 'सेब'] },
  { key: 'banana', labels: { en: 'Banana', kn: 'ಬಾಳೆಹಣ್ಣು', hi: 'केला' }, terms: ['banana', 'bananas', 'kela', 'balehannu', 'bale', 'ಬಾಳೆಹಣ್ಣು', 'ಬಾಳೆ', 'केला'] },
  { key: 'wheat', labels: { en: 'Wheat', kn: 'ಗೋಧಿ', hi: 'गेहूं' }, terms: ['wheat', 'gehun', 'gehu', 'godhi', 'ಗೋಧಿ', 'गेहूं', 'गेहूँ'] },
  { key: 'rice', labels: { en: 'Rice / Paddy', kn: 'ಅಕ್ಕಿ / ಭತ್ತ', hi: 'चावल / धान' }, terms: ['rice', 'paddy', 'basmati', 'chawal', 'dhan', 'akki', 'bhatta', 'ಅಕ್ಕಿ', 'ಭತ್ತ', 'चावल', 'धान'] }
];

function detectLanguage(message, requestedLang) {
  const msg = String(message || '').trim();
  const lower = msg.toLowerCase();

  // Explicit language switch requests inside the chat text
  if (/(\bin\s+kannada\b|\bkannada\b|ಕನ್ನಡದಲ್ಲಿ|ಕನ್ನಡ\s*ಭಾಷೆ|ಕನ್ನಡಕ್ಕೆ)/i.test(msg)) return 'kn';
  if (/(\bin\s+hindi\b|\bhindi\b|हिंदी\s*में|हिन्दी\s*में)/i.test(msg)) return 'hi';
  if (/(\bin\s+english\b|\benglish\b|ಇಂಗ್ಲಿಷ್|अंग्रेजी|इंग्लिश)/i.test(msg)) return 'en';

  // Script-based auto-detection
  if (/[\u0C80-\u0CFF]/.test(msg)) return 'kn';
  if (/[\u0900-\u097F]/.test(msg)) return 'hi';

  // Romanized Kannada hints if language wasn't locked
  if (!requestedLang && /\b(namaskara|hege|eshtu|bele|sahaya|belegalu|marata|kolar)\b/i.test(lower)) return 'kn';
  if (!requestedLang && /\b(namaste|kaise|kitna|bhav|fasal|madad|kisan)\b/i.test(lower)) return 'hi';

  return ['en', 'kn', 'hi'].includes(requestedLang) ? requestedLang : 'en';
}

function getSuggestedActions(lang, role) {
  const map = {
    en: {
      login: ['How to login?', 'Demo passwords', 'Today mandi prices', 'Kisan helpline'],
      farmer: ['Today mandi prices', 'How to add a crop?', 'My latest orders', 'How DBT payment works?'],
      buyer: ['Available fresh crops', 'Today mandi prices', 'How to place order?', 'Payment options'],
      admin: ['Platform summary', 'Today mandi prices', 'Recent orders', 'Registered farmers & buyers']
    },
    kn: {
      login: ['ಲಾಗಿನ್ ಹೇಗೆ?', 'ಡೆಮೋ ಪಾಸ್‌ವರ್ಡ್', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ'],
      farmer: ['ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಬೆಳೆ ಹೇಗೆ ಸೇರಿಸಬೇಕು?', 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು', 'ಬ್ಯಾಂಕ್ ಪಾವತಿ ಹೇಗೆ?'],
      buyer: ['ಲಭ್ಯವಿರುವ ಬೆಳೆಗಳು', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಆರ್ಡರ್ ಹೇಗೆ ಮಾಡುವುದು?', 'ಪಾವತಿ ವಿಧಾನಗಳು'],
      admin: ['ಒಟ್ಟು ವರದಿ (Stats)', 'ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ', 'ಇತ್ತೀಚಿನ ಆರ್ಡರ್‌ಗಳು', 'ರೈತರು ಮತ್ತು ಖರೀದಿದಾರರು']
    },
    hi: {
      login: ['लॉगिन कैसे करें?', 'डेमो पासवर्ड', 'आज के मंडी भाव', 'किसान हेल्पलाइन'],
      farmer: ['आज के मंडी भाव', 'फसल कैसे जोड़ें?', 'मेरे ऑर्डर', 'बैंक भुगतान कैसे होता है?'],
      buyer: ['उपलब्ध ताज़ा फसलें', 'आज के मंडी भाव', 'ऑर्डर कैसे करें?', 'भुगतान विकल्प'],
      admin: ['प्लेटफ़ॉर्म रिपोर्ट', 'आज के मंडी भाव', 'हाल के ऑर्डर', 'किसान और खरीदार']
    }
  };
  const langSet = map[lang] || map.en;
  return langSet[role] || langSet.farmer;
}

function formatCropPriceReply(cropAlias, lang, MARKET_REFERENCE_PRICES, CROPS) {
  const ref = MARKET_REFERENCE_PRICES.find(p => p.name.toLowerCase().includes(cropAlias.key));
  const listings = CROPS.filter(c => c.name.toLowerCase().includes(cropAlias.key));
  const label = cropAlias.labels[lang] || cropAlias.labels.en;

  if (!ref && listings.length === 0) return null;

  const lines = [];
  if (lang === 'kn') {
    lines.push(`🌾 **${label} - ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ರೈತ ಬೆಲೆ ವಿವರ:**`);
    if (ref) {
      lines.push(`• ಮಂಡಿ MSP ಬೆಲೆ: ₹${ref.mandiMspPrice}/Kg (${ref.mandiCenter})`);
      lines.push(`• ಶಿಫಾರಸು ಮಾಡಿದ ರೈತ ಬೆಲೆ: **₹${ref.recommendedFarmPrice}/Kg**`);
      lines.push(`• ಸೂಪರ್‌ಮಾರ್ಕೆಟ್ ಚಿಲ್ಲರೆ ಬೆಲೆ: ₹${ref.retailMarketPrice}/Kg`);
      lines.push(`• ಬೇಡಿಕೆ: ${ref.demand} (${ref.trend})`);
    }
    if (listings.length > 0) {
      lines.push(`\n📦 **ಸದ್ಯ ಲಭ್ಯವಿರುವ ರೈತ ಬೆಳೆಗಳು (${listings.length}):**`);
      listings.slice(0, 3).forEach(c => {
        lines.push(`• ${c.icon || '🌱'} ${c.name} — **₹${c.farmPricePerKg}/${c.unit}** | ಸ್ಟಾಕ್: ${c.stockAvailableKg} Kg (${c.farmerName}, ${c.location})`);
      });
    }
  } else if (lang === 'hi') {
    lines.push(`🌾 **${label} - आज का मंडी और किसान भाव विवरण:**`);
    if (ref) {
      lines.push(`• मंडी MSP दर: ₹${ref.mandiMspPrice}/Kg (${ref.mandiCenter})`);
      lines.push(`• अनुशंसित किसान मूल्य: **₹${ref.recommendedFarmPrice}/Kg**`);
      lines.push(`• सुपरमार्केट खुदरा मूल्य: ₹${ref.retailMarketPrice}/Kg`);
      lines.push(`• मांग और रुझान: ${ref.demand} (${ref.trend})`);
    }
    if (listings.length > 0) {
      lines.push(`\n📦 **अभी उपलब्ध किसान फसलें (${listings.length}):**`);
      listings.slice(0, 3).forEach(c => {
        lines.push(`• ${c.icon || '🌱'} ${c.name} — **₹${c.farmPricePerKg}/${c.unit}** | स्टॉक: ${c.stockAvailableKg} Kg (${c.farmerName}, ${c.location})`);
      });
    }
  } else {
    lines.push(`🌾 **${label} — Live Market & Farmgate Price Details:**`);
    if (ref) {
      lines.push(`• Mandi MSP Rate: ₹${ref.mandiMspPrice}/Kg (${ref.mandiCenter})`);
      lines.push(`• Recommended Farmgate Price: **₹${ref.recommendedFarmPrice}/Kg**`);
      lines.push(`• Supermarket Retail Price: ₹${ref.retailMarketPrice}/Kg`);
      lines.push(`• Demand & Trend: ${ref.demand} (${ref.trend})`);
    }
    if (listings.length > 0) {
      lines.push(`\n📦 **Active Farmer Listings (${listings.length}):**`);
      listings.slice(0, 3).forEach(c => {
        lines.push(`• ${c.icon || '🌱'} ${c.name} — **₹${c.farmPricePerKg}/${c.unit}** | Stock: ${c.stockAvailableKg} Kg (${c.farmerName}, ${c.location})`);
      });
    }
  }

  return lines.join('\n');
}

async function callGeminiIfConfigured({ message, lang, role, contextSummary }) {
  const status = getAiStatus();
  if (!status.configured) return null;

  const langNames = { en: 'English', kn: 'Kannada (ಕನ್ನಡ script)', hi: 'Hindi (Devanagari हिन्दी script)' };
  const prompt = [
    `You are KrishiSetu AI Sahayak, a warm, helpful assistant inside the KrishiSetu Local Farmer & APMC Marketplace web app.`,
    `Reply strictly in ${langNames[lang] || 'English'}. Keep responses concise, practical, and easy for Indian farmers and buyers to read (use short bullets).`,
    `Current portal page: ${role}.`,
    `Live marketplace snapshot:\n${contextSummary}`,
    `User question: ${message}`
  ].join('\n\n');

  return generateGeminiText({ prompt, language: lang });
}

async function generateChatbotReply({ message, language, role = 'farmer', userName, CROPS, ORDERS, MARKET_REFERENCE_PRICES, USERS }) {
  const cleanMsg = String(message || '').trim();
  const lang = detectLanguage(cleanMsg, language);
  const lower = cleanMsg.toLowerCase();
  const suggestions = getSuggestedActions(lang, role);

  if (!cleanMsg) {
    const emptyReplies = {
      en: 'Hello! Ask me anything about mandi prices, adding crops, orders, payments, or login help.',
      kn: 'ನಮಸ್ಕಾರ! ಮಂಡಿ ಬೆಲೆ, ಬೆಳೆ ಸೇರಿಸುವುದು, ಆರ್ಡರ್‌ಗಳು, ಪಾವತಿ ಅಥವಾ ಲಾಗಿನ್ ಸಹಾಯದ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.',
      hi: 'नमस्ते! मंडी भाव, फसल जोड़ने, ऑर्डर, भुगतान या लॉगिन सहायता के बारे में कुछ भी पूछें।'
    };
    return { success: true, language: lang, reply: emptyReplies[lang], suggestions };
  }

  // 1. Explicit language-switch confirmation
  if (/^(kannada|ಕನ್ನಡ|ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ|switch to kannada|in kannada)$/i.test(cleanMsg)) {
    return {
      success: true,
      language: 'kn',
      reply: '✅ ಭಾಷೆಯನ್ನು **ಕನ್ನಡ**ಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ!\nನಾನು ನಿಮ್ಮ ಕೃಷಿಸೇತು (KrishiSetu) AI ಸಹಾಯಕ. ಇಂದಿನ ಮಂಡಿ ಬೆಲೆಗಳು, ಬೆಳೆ ಮಾರಾಟ, ಆರ್ಡರ್ ವಿವರಗಳು ಅಥವಾ ಪಾವತಿ ಬಗ್ಗೆ ಕೇಳಿ.',
      suggestions: getSuggestedActions('kn', role)
    };
  }
  if (/^(hindi|हिंदी|हिन्दी|हिंदी में बात करो|switch to hindi|in hindi)$/i.test(cleanMsg)) {
    return {
      success: true,
      language: 'hi',
      reply: '✅ भाषा **हिन्दी** में बदल दी गई है!\nमैं आपका कृषिसेतु (KrishiSetu) AI सहायक हूँ। आप आज के मंडी भाव, फसल बेचने, ऑर्डर या भुगतान के बारे में पूछ सकते हैं।',
      suggestions: getSuggestedActions('hi', role)
    };
  }
  if (/^(english|switch to english|in english)$/i.test(cleanMsg)) {
    return {
      success: true,
      language: 'en',
      reply: '✅ Switched language to **English**!\nI am your KrishiSetu AI Assistant. Ask me about live mandi rates, listing produce, tracking orders, or portal help.',
      suggestions: getSuggestedActions('en', role)
    };
  }

  // 2. Specific Crop Lookup (use word boundaries for ASCII terms so "prices" doesn't match "rice")
  const matchesTerm = (text, term) => {
    if (/^[a-z0-9\s]+$/i.test(term)) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
    }
    return text.includes(term);
  };
  const matchedCrop = CROP_ALIASES.find(c => c.terms.some(t => matchesTerm(lower, t)));
  if (matchedCrop && !/(how to add|add a crop|ಬೆಳೆ ಹೇಗೆ|फसल कैसे)/i.test(lower)) {
    const cropReply = formatCropPriceReply(matchedCrop, lang, MARKET_REFERENCE_PRICES, CROPS);
    if (cropReply) {
      return { success: true, language: lang, reply: cropReply, suggestions };
    }
  }

  // 3. Greetings
  if (/^(hi|hello|hey|namaste|namaskara|ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|नमस्ते|ಹಲೋ|हेलो)\b/i.test(lower) && cleanMsg.length < 28) {
    const nameStr = userName ? ` ${userName}` : '';
    const greetings = {
      en: `Namaste${nameStr}! 🌾 Welcome to **KrishiSetu AI Assistant**.\nI can help you in **English, ಕನ್ನಡ, and हिन्दी**:\n• Check live APMC mandi & farmgate prices\n• Guide you to add/edit crops or place orders\n• Check live sales & buyer contact details\n• Explain UPI, Cash on Delivery & DBT payouts`,
      kn: `ನಮಸ್ಕಾರ${nameStr}! 🌾 **ಕೃಷಿಸೇತು (KrishiSetu) AI ಸಹಾಯಕ**ಕ್ಕೆ ಸ್ವಾಗತ.\nನಾನು ನಿಮಗೆ **ಕನ್ನಡ, English ಮತ್ತು हिन्दी**ಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ:\n• ಇಂದಿನ ಮಂಡಿ (APMC) ಮತ್ತು ರೈತ ಬೆಲೆಗಳನ್ನು ನೋಡಲು\n• ಹೊಸ ಬೆಳೆಗಳನ್ನು ಮಾರಾಟಕ್ಕೆ ಸೇರಿಸಲು\n• ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಖರೀದಿದಾರರ ಫೋನ್ ಸಂಖ್ಯೆ ಪಡೆಯಲು\n• UPI, ನಗದು (COD) ಮತ್ತು ಬ್ಯಾಂಕ್ (DBT) ಪಾವತಿ ಮಾಹಿತಿಗೆ`,
      hi: `नमस्ते${nameStr}! 🌾 **कृषिसेतु (KrishiSetu) AI सहायक** में आपका स्वागत है।\nमैं **हिन्दी, ಕನ್ನಡ और English** में आपकी मदद कर सकता हूँ:\n• आज के लाइव मंडी (APMC) और किसान भाव जानने के लिए\n• नई फसल बेचने या खरीदने की पूरी जानकारी\n• ऑर्डर स्टेटस और खरीदार का संपर्क देखने के लिए\n• UPI, कैश ऑन डिलीवरी और बैंक (DBT) भुगतान सहायता`
    };
    return { success: true, language: lang, reply: greetings[lang], suggestions };
  }

  // 4. All Live Market / Mandi Prices
  if (/(mandi|msp|market price|prices|rate|rates|ಬೆಲೆ|ದರ|ಮಂಡಿ|भाव|मंडी|रेट|दाम)/i.test(lower)) {
    const topPrices = MARKET_REFERENCE_PRICES.slice(0, 6);
    if (lang === 'kn') {
      const rows = topPrices.map(p => `• ${p.icon} **${p.name}**: ರೈತ ಬೆಲೆ **₹${p.recommendedFarmPrice}/Kg** (ಮಂಡಿ MSP: ₹${p.mandiMspPrice} | ಚಿಲ್ಲರೆ: ₹${p.retailMarketPrice})`).join('\n');
      return {
        success: true,
        language: lang,
        reply: `📊 **ಇಂದಿನ ಲೈವ್ APMC ಮಂಡಿ ಬೆಲೆಗಳು:**\n${rows}\n\n💡 ರೈತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ **"Apply Rate"** ಬಟನ್ ಒತ್ತಿ ಈ ದರವನ್ನು ನೇರವಾಗಿ ಬಳಸಬಹುದು.`,
        suggestions
      };
    }
    if (lang === 'hi') {
      const rows = topPrices.map(p => `• ${p.icon} **${p.name}**: किसान भाव **₹${p.recommendedFarmPrice}/Kg** (मंडी MSP: ₹${p.mandiMspPrice} | खुदरा: ₹${p.retailMarketPrice})`).join('\n');
      return {
        success: true,
        language: lang,
        reply: `📊 **आज के लाइव APMC मंडी भाव:**\n${rows}\n\n💡 किसान पोर्टल में **"Apply Rate"** पर क्लिक करके आप यह रेट सीधे अपनी फसल पर लागू कर सकते हैं।`,
        suggestions
      };
    }
    const rows = topPrices.map(p => `• ${p.icon} **${p.name}**: Farmgate **₹${p.recommendedFarmPrice}/Kg** (Mandi MSP: ₹${p.mandiMspPrice} | Retail: ₹${p.retailMarketPrice})`).join('\n');
    return {
      success: true,
      language: lang,
      reply: `📊 **Today's Live APMC Mandi Reference Rates:**\n${rows}\n\n💡 Farmers earn up to **40% more** than mandi MSP while buyers save up to **45%** vs supermarkets.`,
      suggestions
    };
  }

  // 5. Available Crops / Browse Stock
  if (/(available|stock|list of crops|fresh crops|buy|what is sold|ಲಭ್ಯ|ಬೆಳೆಗಳು|ಖರೀದಿ|ಉತ್ಪನ್ನ|उपलब्ध|ताज़ा फसल|खरीद|स्टॉक)/i.test(lower) && !/(how to add|add a crop|ಬೆಳೆ ಹೇಗೆ|फसल कैसे)/i.test(lower)) {
    const items = CROPS.slice(0, 6);
    if (lang === 'kn') {
      const list = items.map(c => `• ${c.icon || '🌾'} **${c.name}** — ₹${c.farmPricePerKg}/${c.unit} (${c.stockAvailableKg} Kg ಲಭ್ಯ | ${c.location})`).join('\n');
      return {
        success: true,
        language: lang,
        reply: `🥬 **ಸದ್ಯ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ತಾಜಾ ಬೆಳೆಗಳು (${CROPS.length} ಒಟ್ಟು):**\n${list}\n\n🛒 ಖರೀದಿಸಲು **Buyer Portal** ನಲ್ಲಿ "Add to Cart" ಅಥವಾ "Buy Now" ಒತ್ತಿ.`,
        suggestions
      };
    }
    if (lang === 'hi') {
      const list = items.map(c => `• ${c.icon || '🌾'} **${c.name}** — ₹${c.farmPricePerKg}/${c.unit} (${c.stockAvailableKg} Kg उपलब्ध | ${c.location})`).join('\n');
      return {
        success: true,
        language: lang,
        reply: `🥬 **बाज़ार में अभी उपलब्ध ताज़ा फसलें (कुल ${CROPS.length}):**\n${list}\n\n🛒 खरीदने के लिए **Buyer Portal** में "Add to Cart" या "Buy Now" दबाएँ।`,
        suggestions
      };
    }
    const list = items.map(c => `• ${c.icon || '🌾'} **${c.name}** — ₹${c.farmPricePerKg}/${c.unit} (${c.stockAvailableKg} Kg available | ${c.location})`).join('\n');
    return {
      success: true,
      language: lang,
      reply: `🥬 **Live Available Farm Produce (${CROPS.length} active listings):**\n${list}\n\n🛒 In the **Buyer Portal**, you can filter by category, add to cart, or contact the farmer directly.`,
      suggestions
    };
  }

  // 6. How to Add / Sell a Crop (Farmer Portal)
  if (/(add crop|add produce|how to add|sell|list crop|publish|upload crop|ಬೆಳೆ ಹೇಗೆ|ಬೆಳೆ ಸೇರಿಸ|ಮಾರಾಟ|ಅಪ್‌ಲೋಡ್|फसल कैसे|फसल जोड़|बेच|लिस्ट)/i.test(lower)) {
    const replies = {
      en: `🚜 **How to Add & Sell Your Harvest (Farmer Portal):**\n1. Go to the **Add New Produce** form on the Farmer Portal.\n2. Enter Crop Name, Category, Stock (Kg), and your Farm Price/Kg (or click **Apply Rate** on any Mandi card).\n3. Choose a preset crop photo or upload a real photo from your phone/computer.\n4. Click **Publish Live to Buyers** — it immediately appears for buyers with **0% commission**!`,
      kn: `🚜 **ರೈತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹೊಸ ಬೆಳೆ ಸೇರಿಸುವ ವಿಧಾನ:**\n1. Farmer Portal ಎಡಭಾಗದಲ್ಲಿರುವ **"Add New Produce"** ಫಾರ್ಮ್‌ಗೆ ಹೋಗಿ.\n2. ಬೆಳೆಯ ಹೆಸರು, ವರ್ಗ (Vegetables/Fruits/Grains), ಒಟ್ಟು ತೂಕ (Kg) ಮತ್ತು ಪ್ರತಿ ಕೆಜಿ ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ (ಅಥವಾ ಮಂಡಿ ಕಾರ್ಡ್‌ನಲ್ಲಿ **Apply Rate** ಒತ್ತಿ).\n3. ಫೋಟೋ ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಫೋನ್‌ನಿಂದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.\n4. **"Publish Live to Buyers"** ಬಟನ್ ಒತ್ತಿ — ತಕ್ಷಣವೇ ಖರೀದಿದಾರರಿಗೆ ಕಾಣಿಸುತ್ತದೆ!`,
      hi: `🚜 **किसान पोर्टल में अपनी फसल कैसे जोड़ें और बेचें:**\n1. Farmer Portal में **"Add New Produce"** फॉर्म खोलें।\n2. फसल का नाम, श्रेणी, स्टॉक (Kg) और प्रति किलो कीमत भरें (या किसी मंडी कार्ड पर **Apply Rate** दबाएँ)।\n3. फोटो चुनें या अपने मोबाइल से असली फसल की फोटो अपलोड करें।\n4. **"Publish Live to Buyers"** पर क्लिक करें — आपकी फसल तुरंत खरीदारों को दिखने लगेगी!`
    };
    return { success: true, language: lang, reply: replies[lang], suggestions };
  }

  // 7. Orders, Notifications & How to Place Order
  if (/(order|orders|place order|notification|buyer contact|track|sales|ಆರ್ಡರ್|ಖರೀದಿದಾರ|ನೋಟಿಫಿಕೇಶನ್|ಮಾರಾಟ ವಿವರ|ऑर्डर|बिक्री|नोटिफिकेशन|ट्रैक)/i.test(lower)) {
    const latest = ORDERS[0];
    const totalRev = ORDERS.reduce((acc, o) => acc + (o.totalPrice || 0), 0);
    if (lang === 'kn') {
      const latestTxt = latest ? `ಇತ್ತೀಚಿನ ಆರ್ಡರ್: **${latest.id}** — ${latest.buyerName} ಅವರು ${latest.quantityKg} Kg ${latest.cropName} ಖರೀದಿಸಿದ್ದಾರೆ (**₹${latest.totalPrice}**).` : '';
      return {
        success: true,
        language: lang,
        reply: `📦 **ಆರ್ಡರ್ ಮತ್ತು ಮಾರಾಟ ಮಾಹಿತಿ (ಒಟ್ಟು ${ORDERS.length} ಆರ್ಡರ್‌ಗಳು | ₹${totalRev.toLocaleString('en-IN')}):**\n${latestTxt}\n\n🔔 **ರೈತರಿಗಾಗಿ:** ಮೇಲ್ಭಾಗದ ಸಣ್ಣ ನೋಟಿಫಿಕೇಶನ್ ಬಾರ್‌ನಲ್ಲಿ **"View Details"** ಒತ್ತಿದರೆ ಖರೀದಿದಾರರ ಫೋನ್ ಸಂಖ್ಯೆ, ವಿಳಾಸ ಮತ್ತು **Call / WhatsApp** ಬಟನ್‌ಗಳು ತೆರೆಯುತ್ತವೆ.\n🛒 **ಖರೀದಿದಾರರಿಗಾಗಿ:** ಯಾವುದೇ ಬೆಳೆಯ ಮೇಲೆ **Buy Now** ಅಥವಾ **Cart Checkout** ಒತ್ತಿ ಆರ್ಡರ್ ಮಾಡಬಹುದು.`,
        suggestions
      };
    }
    if (lang === 'hi') {
      const latestTxt = latest ? `नवीनतम ऑर्डर: **${latest.id}** — ${latest.buyerName} ने ${latest.quantityKg} Kg ${latest.cropName} खरीदा (**₹${latest.totalPrice}**).` : '';
      return {
        success: true,
        language: lang,
        reply: `📦 **ऑर्डर और बिक्री विवरण (कुल ${ORDERS.length} ऑर्डर | ₹${totalRev.toLocaleString('en-IN')}):**\n${latestTxt}\n\n🔔 **किसानों के लिए:** ऊपर नोटिफिकेशन बार में **"View Details"** पर क्लिक करें — खरीदार का फ़ोन नंबर, पता और **Call / WhatsApp** बटन तुरंत खुल जाएगा।\n🛒 **खरीदारों के लिए:** किसी भी फसल पर **Buy Now** या **Cart Checkout** से सीधे ऑर्डर करें।`,
        suggestions
      };
    }
    const latestTxt = latest ? `Latest Order: **${latest.id}** — ${latest.buyerName} bought ${latest.quantityKg} Kg ${latest.cropName} (**₹${latest.totalPrice}**).` : '';
    return {
      success: true,
      language: lang,
      reply: `📦 **Live Orders Summary (${ORDERS.length} orders | ₹${totalRev.toLocaleString('en-IN')} total):**\n${latestTxt}\n\n🔔 **For Farmers:** Click **"View Details"** on the top notification bar to open the Order & Buyer Details popup with direct **Call** & **WhatsApp** buttons.\n🛒 **For Buyers:** Click **Add to Cart** or **Buy Now** on any crop card and pick UPI, COD, or Escrow.`,
      suggestions
    };
  }

  // 8. Payments, UPI, COD, Escrow & DBT Bank
  if (/(payment|pay|upi|cod|cash|escrow|dbt|bank|money|commission|ಪಾವತಿ|ಹಣ|ಬ್ಯಾಂಕ್|ಕಮಿಷನ್|भुगतान|पैसा|बैंक|यूपीआई|कमीशन)/i.test(lower)) {
    const replies = {
      en: `💳 **KrishiSetu Payment & Zero-Commission Policy:**\n• **0% Middlemen Commission:** 100% of the farmgate price goes straight to the farmer.\n• **Supported Payment Methods:** UPI Direct Transfer, Cash on Delivery (COD), and Escrow Hold.\n• **Farmer Bank DBT:** Farmers can tap their profile card in the header to view verified SBI/Kisan DBT bank payout details.`,
      kn: `💳 **ಪಾವತಿ ಮತ್ತು 0% ಕಮಿಷನ್ ನಿಯಮ:**\n• **ಮಧ್ಯವರ್ತಿ ಕಮಿಷನ್ ಇಲ್ಲ (0%):** ಸಂಪೂರ್ಣ ಹಣ ನೇರವಾಗಿ ರೈತರಿಗೆ ತಲುಪುತ್ತದೆ.\n• **ಪಾವತಿ ವಿಧಾನಗಳು:** UPI ನೇರ ಪಾವತಿ, ನಗದು (Cash on Delivery) ಮತ್ತು ಸುರಕ್ಷಿತ Escrow.\n• **ರೈತ ಬ್ಯಾಂಕ್ (DBT) ವಿವರ:** ರೈತ ಪೋರ್ಟಲ್ ಮೇಲ್ಭಾಗದ ಪ್ರೊಫೈಲ್ ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಪರಿಶೀಲಿಸಿದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಕಿಸಾನ್ ಕಾರ್ಡ್ ವಿವರ ನೋಡಬಹುದು.`,
      hi: `💳 **भुगतान और 0% कमीशन नियम:**\n• **कोई बिचौलिया कमीशन नहीं (0%):** फसल का पूरा पैसा सीधे किसान को मिलता है।\n• **भुगतान के तरीके:** UPI डायरेक्ट ट्रांसफर, कैश ऑन डिलीवरी (COD), और सुरक्षित Escrow।\n• **किसान बैंक (DBT):** किसान हेडर में अपने प्रोफ़ाइल कार्ड पर क्लिक करके लिंक किया हुआ बैंक खाता देख सकते हैं।`
    };
    return { success: true, language: lang, reply: replies[lang], suggestions };
  }

  // 9. Login, Demo Credentials, OTP & Registration
  if (/(login|sign in|password|demo|otp|register|signup|account|credentials|ಲಾಗಿನ್|ಪಾಸ್‌ವರ್ಡ್|ಖಾತೆ|ರಿಜಿಸ್ಟರ್|लॉगिन|पासवर्ड|खाता|रजिस्टर|डेमो)/i.test(lower)) {
    const replies = {
      en: `🔐 **Login & Demo Account Help:**\nChoose your role on the Login page and use either Password, OTP, or 1-Click Demo Login:\n• 👨‍🌾 **Farmer:** \`9876543210\` / \`farmer123\`\n• 🛒 **Buyer:** \`9811223344\` / \`buyer2026\`\n• 🛡️ **APMC Admin:** \`apmc.admin@nic.in\` / \`adminPass!2026\`\n• New user? Click **"Create a New Account"** at the bottom of the login card.`,
      kn: `🔐 **ಲಾಗಿನ್ ಮತ್ತು ಡೆಮೋ ಖಾತೆ ವಿವರಗಳು:**\nಲಾಗಿನ್ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆರಿಸಿ (Farmer / Buyer / Admin) ಮತ್ತು ಲಾಗಿನ್ ಮಾಡಿ:\n• 👨‍🌾 **ರೈತ (Farmer):** \`9876543210\` / ಪಾಸ್‌ವರ್ಡ್: \`farmer123\`\n• 🛒 **ಖರೀದಿದಾರ (Buyer):** \`9811223344\` / ಪಾಸ್‌ವರ್ಡ್: \`buyer2026\`\n• 🛡️ **ಅಡ್ಮಿನ್ (Admin):** \`apmc.admin@nic.in\` / ಪಾಸ್‌ವರ್ಡ್: \`adminPass!2026\`\n• ಹೊಸ ಖಾತೆಗಾಗಿ ಕೆಳಗಿರುವ **"Create a New Account"** ಒತ್ತಿ.`,
      hi: `🔐 **लॉगिन और डेमो खाते की जानकारी:**\nलॉगिन पेज पर अपना रोल (Farmer / Buyer / Admin) चुनें:\n• 👨‍🌾 **किसान (Farmer):** \`9876543210\` / पासवर्ड: \`farmer123\`\n• 🛒 **खरीदार (Buyer):** \`9811223344\` / पासवर्ड: \`buyer2026\`\n• 🛡️ **APMC एडमिन:** \`apmc.admin@nic.in\` / पासवर्ड: \`adminPass!2026\`\n• नए यूज़र नीचे **"Create a New Account"** से रजिस्टर कर सकते हैं।`
    };
    return { success: true, language: lang, reply: replies[lang], suggestions };
  }

  // 10. Admin Stats & Registered Farmers/Buyers
  if (/(admin|stats|stat|summary|report|registered|farmers|buyers|ವರದಿ|ರೈತರು|ಖರೀದಿದಾರರು|ಅಡ್ಮಿನ್|रिपोर्ट|किसान और खरीदार|एडमिन|आंकड़े)/i.test(lower)) {
    const farmers = USERS.filter(u => u.role === 'farmer');
    const buyers = USERS.filter(u => u.role === 'buyer');
    const totalRevenue = ORDERS.reduce((acc, o) => acc + (o.totalPrice || 0), 0);
    if (lang === 'kn') {
      return {
        success: true,
        language: lang,
        reply: `🏛️ **APMC ಕೃಷಿಸೇತು ಲೈವ್ ಅಂಕಿಅಂಶಗಳು:**\n• ನೋಂದಾಯಿತ ರೈತರು: **${farmers.length}**\n• ನೋಂದಾಯಿತ ಖರೀದಿದಾರರು: **${buyers.length}**\n• ಸಕ್ರಿಯ ಬೆಳೆ ಪಟ್ಟಿಗಳು: **${CROPS.length}**\n• ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು: **${ORDERS.length}** (ಒಟ್ಟು ವಹಿವಾಟು: **₹${totalRevenue.toLocaleString('en-IN')}**)`,
        suggestions
      };
    }
    if (lang === 'hi') {
      return {
        success: true,
        language: lang,
        reply: `🏛️ **APMC कृषिसेतु लाइव आँकड़े:**\n• पंजीकृत किसान: **${farmers.length}**\n• पंजीकृत खरीदार: **${buyers.length}**\n• सक्रिय फसल लिस्टिंग: **${CROPS.length}**\n• कुल ऑर्डर: **${ORDERS.length}** (कुल लेनदेन: **₹${totalRevenue.toLocaleString('en-IN')}**)`,
        suggestions
      };
    }
    return {
      success: true,
      language: lang,
      reply: `🏛️ **KrishiSetu Live Platform Summary:**\n• Registered Farmers: **${farmers.length}**\n• Registered Buyers: **${buyers.length}**\n• Active Produce Listings: **${CROPS.length}**\n• Total Orders: **${ORDERS.length}** (Total Volume: **₹${totalRevenue.toLocaleString('en-IN')}**)`,
      suggestions
    };
  }

  // 11. Nearby Mandis & Google Maps Help
  if (/(map|maps|google map|nearest mandi|near mandi|where to sell|ಮ್ಯಾಪ್|ಹತ್ತಿರದ ಮಂಡಿ|ನಕ್ಷೆ|मैप|नज़दीकी मंडी|पास की मंडी)/i.test(lower)) {
    const topMandis = APMC_MANDIS.slice(0, 4).map(m => `• **${lang === 'kn' ? m.nameKn : (lang === 'hi' ? m.nameHi : m.name)}** (${m.avgRateNote})`).join('\n');
    const replies = {
      en: `🗺️ **Nearby APMC Mandis & Google Maps Finder:**\nScroll to the **"Nearby APMC Mandis Map"** section on this portal to search by city/crop or click **Use My GPS Location**:\n${topMandis}`,
      kn: `🗺️ **ಹತ್ತಿರದ APMC ಮಂಡಿಗಳು ಮತ್ತು Google Maps:**\nಈ ಪುಟದಲ್ಲಿರುವ **"Nearby APMC Mandis Map"** ವಿಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ನಗರ/ಬೆಳೆ ಹುಡುಕಿ ಅಥವಾ **GPS ಸ್ಥಳ** ಒತ್ತಿ ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ:\n${topMandis}`,
      hi: `🗺️ **नज़दीकी APMC मंडियाँ और Google Maps:**\nइसी पेज पर **"Nearby APMC Mandis Map"** सेक्शन में अपना शहर/फसल खोजें या **GPS लोकेशन** दबाकर दिशा-निर्देश देखें:\n${topMandis}`
    };
    return { success: true, language: lang, reply: replies[lang], suggestions };
  }

  // 12. Kisan Helpline / Support
  if (/(helpline|support|toll|call|help|ಸಹಾಯವಾಣಿ|ಕರೆ|ಸಹಾಯ|ಹೆಲ್ಪ್|हेल्पलाइन|कॉल|मदद|सहायता)/i.test(lower)) {
    const replies = {
      en: `📞 **24×7 Kisan Call Center & Help:**\n• Toll-Free Helpline: **1800-180-1551**\n• Direct Farmer/Buyer calling & WhatsApp buttons are available on every crop card and order details popup.\n• Need help with a specific page? Just ask me about **Prices, Adding Crops, Orders, or Login**!`,
      kn: `📞 **24×7 ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ (Helpline):**\n• ಉಚಿತ ದೂರವಾಣಿ ಸಂಖ್ಯೆ: **1800-180-1551**\n• ಪ್ರತಿ ಬೆಳೆ ಕಾರ್ಡ್ ಮತ್ತು ಆರ್ಡರ್ ವಿವರಗಳಲ್ಲಿ ನೇರ **Call** ಮತ್ತು **WhatsApp** ಬಟನ್‌ಗಳಿವೆ.\n• ನೀವು ಬೆಲೆಗಳು, ಬೆಳೆ ಸೇರಿಸುವುದು, ಆರ್ಡರ್ ಅಥವಾ ಲಾಗಿನ್ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಬಹುದು!`,
      hi: `📞 **24×7 किसान कॉल सेंटर और सहायता:**\n• टोल-फ्री हेल्पलाइन: **1800-180-1551**\n• हर फसल कार्ड और ऑर्डर विवरण में सीधे **Call** और **WhatsApp** बटन दिए गए हैं।\n• आप मंडी भाव, फसल जोड़ने, ऑर्डर या लॉगिन के बारे में कुछ भी पूछ सकते हैं!`
    };
    return { success: true, language: lang, reply: replies[lang], suggestions };
  }

  // 12. Optional Gemini LLM call if GEMINI_API_KEY is configured
  const contextSummary = [
    `Active Crops (${CROPS.length}): ` + CROPS.slice(0, 6).map(c => `${c.name} ₹${c.farmPricePerKg}/${c.unit} (${c.stockAvailableKg} Kg, ${c.location})`).join('; '),
    `Mandi Reference Rates: ` + MARKET_REFERENCE_PRICES.slice(0, 6).map(p => `${p.name} MSP ₹${p.mandiMspPrice}, Farm ₹${p.recommendedFarmPrice}, Retail ₹${p.retailMarketPrice}`).join('; '),
    `Recent Orders (${ORDERS.length}): ` + ORDERS.slice(0, 3).map(o => `${o.id} ${o.quantityKg}Kg ${o.cropName} ₹${o.totalPrice} (${o.buyerName})`).join('; ')
  ].join('\n');

  const geminiText = await callGeminiIfConfigured({ message: cleanMsg, lang, role, contextSummary });
  if (geminiText) {
    return { success: true, language: lang, reply: geminiText, suggestions };
  }

  // 13. Smart Trilingual Fallback
  const fallbacks = {
    en: `🤖 I'm here to help on **KrishiSetu**!\nI can answer questions about:\n• **Mandi & Crop Prices** (e.g., "Tomato price", "Today mandi prices")\n• **Selling Crops** (how to list produce & upload photos)\n• **Buying & Orders** (cart, UPI/COD, buyer contact)\n• **Login & Helpline** (demo passwords & 1800-180-1551)\n\nTry tapping one of the quick buttons below!`,
    kn: `🤖 ನಾನು **ಕೃಷಿಸೇತು (KrishiSetu)** ಸಹಾಯಕ!\nನೀವು ಈ ವಿಷಯಗಳ ಬಗ್ಗೆ ಕೇಳಬಹುದು:\n• **ಮಂಡಿ ಮತ್ತು ಬೆಳೆ ಬೆಲೆಗಳು** (ಉದಾ: "ಟೊಮೆಟೊ ಬೆಲೆ", "ಇಂದಿನ ಮಂಡಿ ಬೆಲೆ")\n• **ಬೆಳೆ ಮಾರಾಟ** (ಬೆಳೆ ಸೇರಿಸುವುದು ಮತ್ತು ಫೋಟೋ ಅಪ್‌ಲೋಡ್)\n• **ಆರ್ಡರ್ ಮತ್ತು ಪಾವತಿ** (UPI / Cash on Delivery / ಖರೀದಿದಾರರ ಸಂಪರ್ಕ)\n• **ಲಾಗಿನ್ ಮತ್ತು ಸಹಾಯವಾಣಿ** (1800-180-1551)\n\nಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ!`,
    hi: `🤖 मैं **कृषिसेतु (KrishiSetu)** AI सहायक हूँ!\nआप मुझसे इन विषयों पर पूछ सकते हैं:\n• **मंडी और फसल भाव** (जैसे: "टमाटर का भाव", "आज के मंडी भाव")\n• **फसल बेचना** (नई फसल जोड़ना और फोटो अपलोड)\n• **ऑर्डर और भुगतान** (UPI / COD / खरीदार का फ़ोन नंबर)\n• **लॉगिन और हेल्पलाइन** (1800-180-1551)\n\nनीचे दिए गए किसी भी बटन पर टैप करें या अपना सवाल लिखें!`
  };
  return { success: true, language: lang, reply: fallbacks[lang], suggestions };
}

module.exports = { generateChatbotReply };
