/**
 * ==============================================================================
 * KRISHISETU - NEARBY APMC MANDIS GOOGLE MAPS FINDER (SHARED MODULE)
 * Automatically mounts into #mandiMapMount on Farmer, Buyer & Admin Portals
 * ==============================================================================
 */
(function () {
  if (window.__krishiMandiMapLoaded) return;
  window.__krishiMandiMapLoaded = true;

  const COPY = {
    en: {
      title: 'All-India APMC Mandis & Google Maps Finder',
      subtitle: 'Search any city, taluk, district, pincode, or crop across India (e.g. Mandya, Kolar, Pune, Azadpur) to find exact & nearby APMC mandis.',
      searchPlaceholder: 'Search city, taluk, pincode or crop (e.g. Mandya, Bengaluru, Tomato)...',
      searchBtn: 'Search',
      allBtn: 'All India',
      gpsBtn: 'Use My GPS',
      directions: 'Directions',
      focusMap: 'View on Map',
      distanceSuffix: 'km away',
      exactMatch: 'Exact APMC',
      openHours: 'Hours',
      loading: 'Searching APMC mandis across India...',
      noResults: 'No matching APMC mandis found. Click "All India" to reset.'
    },
    kn: {
      title: 'ಅಖಿಲ ಭಾರತ APMC ಮಂಡಿಗಳು ಮತ್ತು Google Maps ಹುಡುಕಾಟ',
      subtitle: 'ಭಾರತದ ಯಾವುದೇ ನಗರ, ತಾಲೂಕು ಅಥವಾ ಜಿಲ್ಲೆ (ಉದಾ: Mandya, Mysuru, Kolar) ಹುಡುಕಿ ಹತ್ತಿರದ APMC ಮಂಡಿಗಳನ್ನು ನೋಡಿ.',
      searchPlaceholder: 'ನಗರ, ತಾಲೂಕು, ಪಿನ್‌ಕೋಡ್ ಅಥವಾ ಬೆಳೆ ಹುಡುಕಿ (ಉದಾ: Mandya, Tomato)...',
      searchBtn: 'ಹುಡುಕಿ',
      allBtn: 'ಎಲ್ಲಾ ಮಂಡಿ',
      gpsBtn: 'ನನ್ನ GPS ಬಳಸಿ',
      directions: 'ದಿಕ್ಕುಗಳು (Maps)',
      focusMap: 'ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ',
      distanceSuffix: 'ಕಿ.ಮೀ ದೂರ',
      exactMatch: 'ನಿಖರ APMC',
      openHours: 'ಸಮಯ',
      loading: 'ಭಾರತದಾದ್ಯಂತ APMC ಮಂಡಿಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      noResults: 'ಯಾವುದೇ APMC ಮಂಡಿ ಸಿಗಲಿಲ್ಲ. "ಎಲ್ಲಾ ಮಂಡಿ" ಒತ್ತಿ.'
    },
    hi: {
      title: 'अखिल भारतीय APMC मंडियाँ और Google Maps खोजक',
      subtitle: 'भारत के किसी भी शहर, तहसील या ज़िले (जैसे Mandya, Kolar, Pune, Indore) में नज़दीकी APMC मंडी खोजें।',
      searchPlaceholder: 'शहर, पिनकोड या फसल खोजें (जैसे: Mandya, Bengaluru, Tomato)...',
      searchBtn: 'खोजें',
      allBtn: 'सभी भारत',
      gpsBtn: 'मेरा GPS उपयोग करें',
      directions: 'रास्ता (Maps)',
      focusMap: 'मैप पर देखें',
      distanceSuffix: 'किमी दूर',
      exactMatch: 'सटीक APMC',
      openHours: 'समय',
      loading: 'पूरे भारत में APMC मंडियाँ खोजी जा रही हैं...',
      noResults: 'कोई APMC मंडी नहीं मिली। रीसेट करने के लिए "सभी भारत" दबाएँ।'
    }
  };

  function getLang() {
    return (window.KrishiI18n && window.KrishiI18n.getLang()) || localStorage.getItem('krishiLang') || 'en';
  }

  let userLat = null;
  let userLng = null;
  let currentMandis = [];
  let selectedMandi = null;

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .mandi-map-card {
        background: rgba(15, 25, 19, 0.88);
        border: 1.5px solid rgba(16, 185, 129, 0.35);
        border-radius: 20px;
        padding: 22px;
        margin: 26px 0;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.55);
      }
      .mandi-map-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 14px 0 18px;
      }
      .mandi-map-input {
        flex: 1;
        min-width: 220px;
        background: rgba(0, 0, 0, 0.45);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #fff;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 13px;
        font-family: inherit;
        outline: none;
      }
      .mandi-map-input:focus { border-color: #34d399; }
      .mandi-btn-primary {
        background: linear-gradient(135deg, #10b981, #059669);
        color: #fff;
        border: none;
        border-radius: 10px;
        padding: 10px 16px;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .mandi-btn-gps {
        background: rgba(56, 189, 248, 0.18);
        border: 1px solid rgba(56, 189, 248, 0.45);
        color: #38bdf8;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .mandi-map-layout {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 16px;
      }
      .mandi-iframe-wrap {
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid rgba(52, 211, 153, 0.35);
        min-height: 360px;
        background: #0b1410;
      }
      .mandi-iframe-wrap iframe {
        width: 100%;
        height: 100%;
        min-height: 360px;
        border: 0;
        display: block;
      }
      .mandi-list-col {
        max-height: 360px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding-right: 4px;
      }
      .mandi-item {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        padding: 12px 14px;
        transition: all 0.2s;
      }
      .mandi-item.active {
        border-color: #34d399;
        background: rgba(16, 185, 129, 0.12);
      }
      .mandi-item-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
      }
      .mandi-item-title {
        font-size: 13.5px;
        font-weight: 700;
        color: #ffffff;
      }
      .mandi-dist-pill {
        background: rgba(251, 191, 36, 0.2);
        color: #fbbf24;
        border: 1px solid rgba(251, 191, 36, 0.4);
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .mandi-item-meta {
        font-size: 11.5px;
        color: #cbd5e1;
        margin-top: 4px;
      }
      .mandi-item-rates {
        font-size: 11.5px;
        color: #34d399;
        margin-top: 4px;
        font-weight: 600;
      }
      .mandi-item-actions {
        display: flex;
        gap: 8px;
        margin-top: 8px;
        flex-wrap: wrap;
      }
      .mandi-mini-btn {
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 7px;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .mandi-mini-btn.focus {
        background: rgba(16, 185, 129, 0.18);
        border: 1px solid rgba(52, 211, 153, 0.4);
        color: #34d399;
      }
      .mandi-mini-btn.gmap {
        background: rgba(56, 189, 248, 0.16);
        border: 1px solid rgba(56, 189, 248, 0.4);
        color: #38bdf8;
      }
      @media (max-width: 900px) {
        .mandi-map-layout { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);
  }

  function updateGoogleMapFrame(mandi, searchQuery) {
    const iframe = document.getElementById('krishiGoogleMapFrame');
    if (!iframe) return;
    if (searchQuery && (!mandi || !mandi.exactMatch)) {
      iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent('APMC Market near ' + searchQuery + ', India')}&z=11&output=embed`;
    } else if (mandi) {
      const q = encodeURIComponent(`${mandi.name}, ${mandi.city}, ${mandi.state}, India`);
      iframe.src = `https://maps.google.com/maps?q=${q}&ll=${mandi.lat},${mandi.lng}&z=13&output=embed`;
    } else {
      iframe.src = `https://maps.google.com/maps?q=APMC+Mandi+India&z=5&output=embed`;
    }
  }

  function renderMandisList() {
    const container = document.getElementById('krishiMandisList');
    if (!container) return;
    const lang = getLang();
    const copy = COPY[lang] || COPY.en;
    container.innerHTML = '';

    if (!currentMandis.length) {
      container.innerHTML = `<div style="padding:18px; color:#94a3b8; font-size:13px;">${copy.noResults}</div>`;
      return;
    }

    currentMandis.forEach((m, idx) => {
      const displayName = lang === 'kn' ? m.nameKn : (lang === 'hi' ? m.nameHi : m.name);
      const isSelected = selectedMandi && selectedMandi.id === m.id;
      const div = document.createElement('div');
      div.className = `mandi-item ${isSelected ? 'active' : ''}`;
      div.innerHTML = `
        <div class="mandi-item-head">
          <div class="mandi-item-title">📍 ${displayName}</div>
          ${m.exactMatch
            ? `<span class="mandi-dist-pill" style="background:rgba(16,185,129,0.22);color:#34d399;border-color:rgba(52,211,153,0.5);">★ ${copy.exactMatch}</span>`
            : (m.distanceKm !== null ? `<span class="mandi-dist-pill">${m.distanceKm} ${copy.distanceSuffix}</span>` : '')}
        </div>
        <div class="mandi-item-meta">${m.city}, ${m.state} (${m.pincode}) • ${copy.openHours}: ${m.openHours}</div>
        <div class="mandi-item-rates">🌾 ${m.avgRateNote}</div>
        <div class="mandi-item-actions">
          <button type="button" class="mandi-mini-btn focus" data-idx="${idx}">🗺️ ${copy.focusMap}</button>
          <a class="mandi-mini-btn gmap" href="${m.directionsUrl}" target="_blank" rel="noopener">🧭 ${copy.directions}</a>
        </div>
      `;
      div.querySelector('.focus').addEventListener('click', () => {
        selectedMandi = m;
        updateGoogleMapFrame(m);
        renderMandisList();
      });
      container.appendChild(div);
    });
  }

  async function fetchAndRenderMandis(queryText) {
    const params = new URLSearchParams();
    if (queryText) params.set('q', queryText);
    if (userLat !== null && userLng !== null) {
      params.set('lat', String(userLat));
      params.set('lng', String(userLng));
    }
    try {
      const res = await fetch(`/api/mandis?${params.toString()}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.mandis)) {
        currentMandis = data.mandis;
        selectedMandi = currentMandis[0] || null;
        updateGoogleMapFrame(selectedMandi, queryText);
        renderMandisList();
      }
    } catch (e) {}
  }

  function applyTexts() {
    const mount = document.getElementById('mandiMapMount');
    if (!mount) return;
    const lang = getLang();
    const copy = COPY[lang] || COPY.en;
    const titleEl = mount.querySelector('#mandiMapHeading');
    const subEl = mount.querySelector('#mandiMapSub');
    const inputEl = mount.querySelector('#mandiSearchInput');
    const searchBtn = mount.querySelector('#mandiSearchBtn');
    const gpsBtn = mount.querySelector('#mandiGpsBtn');
    if (titleEl) titleEl.textContent = copy.title;
    if (subEl) subEl.textContent = copy.subtitle;
    if (inputEl) inputEl.placeholder = copy.searchPlaceholder;
    if (searchBtn) searchBtn.textContent = copy.searchBtn;
    if (gpsBtn) gpsBtn.textContent = copy.gpsBtn;
    renderMandisList();
  }

  function mount() {
    const target = document.getElementById('mandiMapMount');
    if (!target) return;
    injectStyles();
    const lang = getLang();
    const copy = COPY[lang] || COPY.en;

    target.innerHTML = `
      <div class="mandi-map-card">
        <h3 style="font-size:19px; font-weight:800; color:#fff; display:flex; align-items:center; gap:9px;">
          <i class="fa-solid fa-map-location-dot" style="color:#34d399;"></i>
          <span id="mandiMapHeading">${copy.title}</span>
        </h3>
        <p id="mandiMapSub" style="font-size:12.5px; color:#94a3b8; margin-top:4px;">${copy.subtitle}</p>

        <div class="mandi-map-toolbar">
          <input type="text" id="mandiSearchInput" class="mandi-map-input" placeholder="${copy.searchPlaceholder}" />
          <button type="button" id="mandiSearchBtn" class="mandi-btn-primary">${copy.searchBtn}</button>
          <button type="button" id="mandiAllBtn" class="mandi-btn-gps" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:#e2e8f0;">${copy.allBtn}</button>
          <button type="button" id="mandiGpsBtn" class="mandi-btn-gps">${copy.gpsBtn}</button>
        </div>

        <div class="mandi-map-layout">
          <div class="mandi-iframe-wrap">
            <iframe id="krishiGoogleMapFrame" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Nearby APMC Mandis Google Map"></iframe>
          </div>
          <div class="mandi-list-col" id="krishiMandisList"></div>
        </div>
      </div>
    `;

    const inputEl = target.querySelector('#mandiSearchInput');
    target.querySelector('#mandiSearchBtn').addEventListener('click', () => {
      fetchAndRenderMandis(inputEl.value.trim());
    });
    target.querySelector('#mandiAllBtn').addEventListener('click', () => {
      inputEl.value = '';
      userLat = null;
      userLng = null;
      fetchAndRenderMandis('');
    });
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        fetchAndRenderMandis(inputEl.value.trim());
      }
    });
    target.querySelector('#mandiGpsBtn').addEventListener('click', () => {
      if (!navigator.geolocation) {
        fetchAndRenderMandis(inputEl.value.trim());
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userLat = pos.coords.latitude;
          userLng = pos.coords.longitude;
          fetchAndRenderMandis(inputEl.value.trim());
        },
        () => {
          // Default to Bengaluru/Kolar coordinates if browser GPS permission is blocked
          userLat = 12.9716;
          userLng = 77.5946;
          fetchAndRenderMandis(inputEl.value.trim());
        }
      );
    });

    fetchAndRenderMandis('');
    window.addEventListener('krishiLangChanged', applyTexts);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
