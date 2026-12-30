// Traditional Marathi Scroll Invitation Engine (Inspired by kaveri-nikhil-wedding-invitation)
// Ganpati Bappa + Shambhu Mahadev Deity Arches + Sticky Unrolling Golden-Rod Scroll + Swastik Divider + Dual QR & 9-Photo Gallery
import { t } from '../i18n.js';
import {
  getGanpatiBappaSvg,
  getSecondDeitySvg,
  getSwastikSvg,
  getGalleryPhotoSvg,
  generateUpiQrSvg,
  getWrappedGiftBoxSvg
} from '../svg-art.js';
import { getDefaultGalleryLabels } from '../templates-data.js';
import {
  toLangDigits,
  getDateParts,
  buildCeremonyInfoCardHtml,
  buildReceptionCalendarCardHtml,
  openRsvpModalDialog
} from './ceremony-cards.js';
import { generateAiWish } from '../ai-wishes.js';
import { patrikaAudio } from '../audio.js';
import { store, showToast } from '../store.js';

function firstWord(fullName) {
  return String(fullName || '').trim().split(/\s+/)[0] || '';
}

export function mountMarathiScrollPatrika(container, { tpl, data, guestName = '', initiallyOpen = false }) {
  let invLang = store.state.lang;
  let isOpen = initiallyOpen;
  let photoIdx = 0;
  let countdownInterval = null;
  let observer = null;
  let scrollCleanup = null;
  let maxScrollProgress = 0;
  let hasUnrolled = false;

  const p = tpl.palette;
  const msTheme = tpl.marathiTheme || {};
  const hero1 = msTheme.hero1 || '#9fc3e0';
  const hero2 = msTheme.hero2 || '#f2d9b8';
  const paper = msTheme.paper || p.bg || '#f4ecdd';
  const maroon = p.primary || '#6e1f33';
  const gold = p.accent || '#c8a04a';
  const ink = p.ink || '#3a1a22';
  const deity1Img = data.deity1Image || '';
  const deity2Img = data.deity2Image || '';
  const deity2Variant = msTheme.deity2Variant || 'shiva';
  const deity1CaptionMr = data.deity1CaptionMr || '';
  const deity1CaptionEn = data.deity1CaptionEn || '';
  const deity2CaptionMr = data.deity2CaptionMr || msTheme.deity2Mr || '॥ ॐ नमः शिवाय ॥';
  const deity2CaptionEn = data.deity2CaptionEn || msTheme.deity2En || '|| Om Namah Shivaya ||';
  const kavitaMr = msTheme.kavitaMr || 'आकाशाला शोभा चांदण्यांची,<br>बागेला शोभा फुलांची,<br>मंडपाला शोभा पाहुण्यांची,<br>कृपा करावी लग्नाला येऊन<br>वधू-वरांना शुभाशीर्वाद देण्याची.';
  const kavitaEn = msTheme.kavitaEn || 'As stars adorn the evening sky,<br>and blossoms grace the garden fair,<br>your cherished presence fills our mandap<br>with timeless love and blessings rare.';

  const galleryLabels = getDefaultGalleryLabels();
  const customPhotos = Array.isArray(data.customPhotos) && data.customPhotos.length ? data.customPhotos : null;
  const totalPhotos = customPhotos ? customPhotos.length : galleryLabels.length;

  function render() {
    if (countdownInterval) clearInterval(countdownInterval);
    if (observer) observer.disconnect();
    if (scrollCleanup) { scrollCleanup(); scrollCleanup = null; }

    const groomFull = invLang === 'en' ? data.groomEn : data.groomMr;
    const brideFull = invLang === 'en' ? data.brideEn : data.brideMr;
    const groomFirst = firstWord(groomFull);
    const brideFirst = firstWord(brideFull);
    const groomParents = invLang === 'en' ? data.groomParentsEn : data.groomParentsMr;
    const brideParents = invLang === 'en' ? data.brideParentsEn : data.brideParentsMr;
    const venue = invLang === 'en' ? data.venueEn : data.venueMr;
    const story = invLang === 'en' ? data.storyEn : data.storyMr;
    const dateDisplay = invLang === 'en' ? data.dateDisplayEn : data.dateDisplayMr;
    const dParts = getDateParts(data.dateIso, invLang);
    const wishes = store.state.wishes;

    const vars = `--ms-maroon:${maroon};--ms-gold:${gold};--ms-paper:${paper};--ms-ink:${ink};--ms-hero1:${hero1};--ms-hero2:${hero2};--ms-card:${p.surface || '#fbf6ea'};--tpl-primary:${maroon};--tpl-card-dark:${p.cardDark || maroon};--tpl-accent:${gold};--tpl-border:${p.border};--tpl-bg:${paper};--tpl-ink:${ink};`;
    const headingFont = invLang === 'en' ? "'Viaoda Libre', var(--font-editorial)" : "'Tiro Devanagari Marathi', var(--font-editorial)";
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${groomFull} & ${brideFull}`)}&location=${encodeURIComponent(venue)}`;
    const pairJoinerInline = invLang === 'en' ? '&amp;' : getSwastikSvg(gold, 24);

    // STAGE 1: Ganpati Bappa Opening Gate (Swastik instead of & in Marathi!)
    if (!isOpen) {
      container.innerHTML = `
        <div class="ms-gate" style="${vars}">
          <div class="ms-gate-in">
            <div class="ms-gate-orn" aria-hidden="true">❀</div>
            <div class="ms-gate-bappa">${getGanpatiBappaSvg(maroon, gold, deity1Img)}</div>
            <div style="font-family:'Tiro Devanagari Marathi',serif;font-size:1.22rem;color:${maroon};font-weight:600;">
              ${invLang === 'en' ? (deity1CaptionEn || t(invLang, 'ganeshInvocation')) : (deity1CaptionMr || t(invLang, 'ganeshInvocation'))}
            </div>
            <div class="ms-gate-names" style="display:flex;align-items:center;justify-content:center;gap:0.65rem;flex-wrap:wrap;">
              <span class="ms-shine">${brideFirst}</span>
              <span style="display:inline-flex;align-items:center;">${invLang === 'en' ? '&amp;' : getSwastikSvg(gold, 34)}</span>
              <span class="ms-shine">${groomFirst}</span>
            </div>
            <div style="font-size:1.04rem;opacity:0.86;">${t(invLang, 'cordiallyInvite')}</div>
            <button type="button" id="mp-open-btn" class="ms-btn-open">
              ${invLang === 'en' ? 'Open Invitation' : 'निमंत्रण उघडा'}
            </button>
          </div>
        </div>
      `;
      container.querySelector('#mp-open-btn')?.addEventListener('click', () => {
        isOpen = true;
        patrikaAudio.start();
        render();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      return;
    }

    // STAGE 2: Step-by-Step Marathi Scroll Experience
    const petals = Array.from({ length: 14 }).map((_, i) => {
      const left = ((i * 7.4) % 96).toFixed(1);
      const dur = (8 + (i % 5) * 1.4).toFixed(1);
      const delay = (-(i % 6) * 1.8).toFixed(1);
      const sz = 10 + (i % 4) * 3;
      return `<span class="petal-particle" style="left:${left}%;width:${sz}px;height:${Math.round(sz * 1.3)}px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#f6b6a8,#d9576b);animation-duration:${dur}s;animation-delay:${delay}s;"></span>`;
    }).join('');

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
    const prevIdx = (photoIdx - 1 + totalPhotos) % totalPhotos;
    const nextIdx = (photoIdx + 1) % totalPhotos;
    const coupleJoinText = invLang === 'en' ? `${brideFirst} & ${groomFirst}` : `${brideFirst} आणि ${groomFirst}`;

    const getSlide = (idx) => {
      if (customPhotos) return `<img src="${customPhotos[idx]}" alt="${coupleJoinText}" style="width:100%;height:100%;object-fit:cover;" />`;
      const lbl = galleryLabels[idx % galleryLabels.length];
      return getGalleryPhotoSvg(idx, invLang === 'en' ? lbl.titleEn : lbl.titleMr, invLang === 'en' ? lbl.subEn : lbl.subMr, maroon, gold, paper);
    };

    const dPartsPreview = getDateParts(data.dateIso, invLang);
    const wedDt = new Date(data.dateIso);
    const baseDt = isNaN(wedDt.getTime()) ? new Date(2027, 1, 1, 10, 0) : new Date(wedDt.getTime());
    baseDt.setDate(baseDt.getDate() - 1);
    const haldiLocalIso = `${baseDt.getFullYear()}-${String(baseDt.getMonth() + 1).padStart(2, '0')}-${String(baseDt.getDate()).padStart(2, '0')}T16:00:00`;
    const hParts = getDateParts(haldiLocalIso, invLang);
    const haldiDateStr = `${hParts.weekday}, ${hParts.fullDateClean}`;
    const evDateStr = `${dPartsPreview.weekday}, ${dPartsPreview.fullDateClean}`;
    const evTimeStr = dateDisplay.includes('•') ? dateDisplay.split('•')[1].trim() : `${dPartsPreview.time12}${invLang === 'mr' ? ' वा.' : ''}`;
    const events = invLang === 'en' ? [
      { badge: '🪔', name: 'Engagement & Haldi', dateStr: haldiDateStr, timeStr: '4:00 PM Onwards', place: venue },
      { badge: '🪷', name: 'Sacred Wedding Muhurat', dateStr: evDateStr, timeStr: evTimeStr, place: venue }
    ] : [
      { badge: '🪔', name: 'साखरपुडा व हळदी समारंभ', dateStr: haldiDateStr, timeStr: 'सायं. ४:०० वा.', place: venue },
      { badge: '🪷', name: 'शुभ-विवाह सोहळा', dateStr: evDateStr, timeStr: evTimeStr, place: venue }
    ];

    container.innerHTML = `
      <div class="ms-wrapper" style="${vars}">
        <!-- 1. Hero Stage: Twin Deity Arches (Ganpati Bappa & Shambhu Mahadev) + Sliding Names + Swastik -->
        <section class="ms-hero">
          <div class="petals-layer">${petals}</div>

          ${guestName ? `
            <div style="position:relative;z-index:2;margin-bottom:0.85rem;">
              <span style="display:inline-block;padding:0.32rem 1rem;border-radius:99px;background:rgba(255,255,255,0.65);border:1px solid ${gold};font-size:0.85rem;font-weight:700;">
                ${t(invLang, 'personalizedFor')} <strong style="color:${maroon};">${guestName}</strong>
              </span>
            </div>
          ` : ''}

          <div class="ms-deities">
            <figure class="ms-deity ms-rise" style="--i:0">
              <div class="ms-arch-wrap"><div class="ms-arch">${getGanpatiBappaSvg(maroon, gold, deity1Img)}</div></div>
              <figcaption>${invLang === 'en' ? (deity1CaptionEn || t(invLang, 'ganeshInvocation')) : (deity1CaptionMr || t(invLang, 'ganeshInvocation'))}</figcaption>
            </figure>
            <figure class="ms-deity ms-rise" style="--i:1">
              <div class="ms-arch-wrap"><div class="ms-arch">${getSecondDeitySvg(maroon, gold, deity2Variant, deity2Img)}</div></div>
              <figcaption>${invLang === 'en' ? deity2CaptionEn : deity2CaptionMr}</figcaption>
            </figure>
          </div>

          <div class="ms-rise" style="--i:2;font-family:'Tiro Devanagari Marathi',serif;font-size:1.55rem;color:${maroon};position:relative;z-index:2;">
            ${t(invLang, 'cordiallyInvite')}
          </div>

          <h1 class="ms-names-h">
            <span class="ms-nm ms-shine">${brideFirst}</span>
            <span class="ms-amp">${pairJoinerInline}</span>
            <span class="ms-nm r ms-shine">${groomFirst}</span>
          </h1>

          <div style="margin-top:1.75rem;font-size:0.92rem;opacity:0.78;position:relative;z-index:2;">
            ${invLang === 'en' ? 'Scroll down to unroll ↓' : 'पत्रिका उघडण्यासाठी खाली स्क्रोल करा ↓'}
          </div>
        </section>

        <!-- 2. One-Way Scroll-Driven Unrolling Royal Scroll (unrolls smoothly & stays open permanently) -->
        <div class="ms-scroll-wrap" id="ms-scroll-wrap">
          <div class="ms-scroll-stage">
            <div class="ms-rod"></div>
            <div class="ms-sheet ${hasUnrolled ? 'is-unrolled' : ''}" id="ms-sheet">
              <div class="ms-sheet-in" id="ms-sheet-in">
                <div style="color:${gold};font-size:1.2rem;margin-bottom:0.5rem;">✦ ❀ ✦</div>
                <p style="margin:0 0 1rem;font-size:1rem;line-height:1.82;color:#fff7e2;">
                  ${invLang === 'en'
                    ? 'We cordially invite you with your family to grace this auspicious celebration and shower your blessings upon the bride & groom.'
                    : 'आमच्या घरच्या या मंगल कार्यास आपण सहकुटुंब सहपरिवार उपस्थित राहून नवदाम्पत्यास शुभाशीर्वाद द्यावेत, ही अगत्याची विनंती.'}
                </p>
                <div style="font-size:0.98rem;margin-bottom:0.45rem;">
                  <strong style="font-size:1.28rem;color:#ffe69e;display:block;">${brideFull}</strong>
                  <span style="opacity:0.95;">${brideParents}</span>
                </div>
                <div style="margin:0.55rem 0;">${invLang === 'en' ? '<span style="color:' + gold + ';font-size:1.3rem;">&amp;</span>' : getSwastikSvg(gold, 26)}</div>
                <div style="font-size:0.98rem;margin-bottom:0.8rem;">
                  <strong style="font-size:1.28rem;color:#ffe69e;display:block;">${groomFull}</strong>
                  <span style="opacity:0.95;">${groomParents}</span>
                </div>
                <div style="color:${gold};">❀</div>
                <div style="margin-top:0.65rem;font-size:0.94rem;line-height:1.7;">
                  <div style="font-weight:700;color:#ffe69e;">${invLang === 'en' ? 'With Best Compliments' : 'निमंत्रक'}</div>
                  <div>${invLang === 'en' ? 'Both Families & Relatives' : 'समस्त आप्तेष्ट, मित्रपरिवार व दोन्ही कुटुंबीय'}</div>
                </div>
              </div>
            </div>
            <div class="ms-rod" style="margin-top:-2px;"></div>
          </div>
        </div>

        <!-- 3. Couple Portrait Aura Arch + Poetic Marathi Verses -->
        <section style="padding:1.5rem 1rem 2rem;">
          <div class="ms-cwrap ms-reveal">
            <div class="ms-cframe">
              <div class="ms-cin">
                ${customPhotos
                  ? `<img src="${customPhotos[0]}" alt="${coupleJoinText}" style="width:100%;height:100%;object-fit:cover;" />`
                  : getGalleryPhotoSvg(6, coupleJoinText, dateDisplay.split('•')[0], maroon, gold, paper)}
              </div>
            </div>
          </div>
          <div class="ms-reveal" style="max-width:34ch;margin:1.75rem auto 0;font-style:italic;line-height:1.95;font-size:1.05rem;">
            <p style="margin:0;color:${maroon};">${invLang === 'en' ? kavitaEn : kavitaMr}</p>
          </div>
        </section>

        <!-- 4. Unified Ceremony Info & Reception Calendar-in-Heart Cards (Same across all templates) -->
        <div style="max-width:580px;margin:0 auto;padding:0 0.85rem;">
          <div class="ms-reveal">
            ${buildCeremonyInfoCardHtml({ p, invLang, headingFont, groomParents, brideParents, story, groomFull, brideFull, venue, dParts })}
          </div>
          <div class="ms-reveal">
            ${buildReceptionCalendarCardHtml({ p, invLang, headingFont, dateIso: data.dateIso, dParts, gCalUrl })}
          </div>
        </div>

        <!-- 5. Arched Ceremony Cards -->
        <section style="padding:1.75rem 1rem;">
          <h2 class="ms-reveal" style="font-family:'Tiro Devanagari Marathi',serif;font-size:2rem;color:${maroon};margin:0 0 0.35rem;">
            ${t(invLang, 'scheduleTitle')}
          </h2>
          <div class="ms-divider ms-reveal"><i>✦</i></div>
          <div class="ms-cards">
            ${events.map((ev) => `
              <div class="ms-ev ms-reveal">
                <div class="ms-ev-badge" aria-hidden="true">${ev.badge}</div>
                <h3 class="ms-ev-title">${ev.name}</h3>
                <div class="ms-ev-rule" aria-hidden="true"></div>
                <p class="ms-ev-date">${ev.dateStr}</p>
                <div class="ms-ev-time">⏰ ${ev.timeStr}</div>
                <p class="ms-ev-venue">📍 ${ev.place}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 6. 9-Photo 3D Coverflow Gallery -->
        <section class="coverflow-section ms-reveal" style="max-width:680px;">
          <h2 style="font-family:'Tiro Devanagari Marathi',serif;font-size:1.85rem;color:${maroon};margin:0 0 0.35rem;">
            ${t(invLang, 'galleryTitle')}
          </h2>
          <div class="ms-divider"><i>✦</i></div>
          <div class="coverflow-stage">
            <div class="cf-side-card cf-side-left" id="cf-left-click">${getSlide(prevIdx)}</div>
            <div class="cf-main-card" id="mp-gallery-card">${getSlide(photoIdx)}</div>
            <div class="cf-side-card cf-side-right" id="cf-right-click">${getSlide(nextIdx)}</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:center;gap:0.85rem;">
            <button type="button" id="mp-prev-photo" class="btn btn-outline btn-sm" style="border-color:${gold};color:${ink};">‹</button>
            <span style="font-size:0.88rem;font-weight:700;color:${maroon};">${toLangDigits(photoIdx + 1, invLang)} / ${toLangDigits(totalPhotos, invLang)}</span>
            <button type="button" id="mp-next-photo" class="btn btn-outline btn-sm" style="border-color:${gold};color:${ink};">›</button>
          </div>
        </section>

        <!-- 7. Illustrated SVG Vector Road Map -->
        <section style="padding:2rem 1rem 2.5rem;">
          <h2 class="ms-reveal" style="font-family:'Tiro Devanagari Marathi',serif;font-size:2rem;color:${maroon};margin:0 0 0.35rem;">
            ${t(invLang, 'venueTitle')}
          </h2>
          <div class="ms-divider ms-reveal"><i>✦</i></div>
          <a class="ms-mapcard ms-reveal" href="${mapsUrl}" target="_blank" rel="noopener">
            <svg viewBox="0 0 320 190" width="100%" style="display:block;background:#ece4cc;">
              <rect x="10" y="12" width="94" height="54" rx="10" fill="#d8e2bc"/>
              <rect x="120" y="10" width="70" height="38" rx="10" fill="#d8e2bc"/>
              <rect x="20" y="138" width="110" height="40" rx="10" fill="#d8e2bc"/>
              <path d="M-10 142 C80 122 150 102 330 55" fill="none" stroke="#cdb98c" stroke-width="15" stroke-linecap="round"/>
              <path d="M-10 142 C80 122 150 102 330 55" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/>
              <circle cx="195" cy="94" r="14" fill="${maroon}" opacity="0.22"/>
              <path transform="translate(195 94)" d="M0 0 C-10 -14 -14 -21 -14 -28 A14 14 0 1 1 14 -28 C14 -21 10 -14 0 0 Z" fill="${maroon}" stroke="#fff" stroke-width="2"/>
              <circle cx="195" cy="66" r="5" fill="#fff"/>
            </svg>
            <div style="padding:1rem 1.2rem 1.25rem;">
              <b style="display:block;font-size:1.15rem;color:${maroon};">${venue}</b>
              <span style="display:inline-block;margin-top:0.45rem;font-size:0.88rem;color:${maroon};text-decoration:underline;">
                📍 ${t(invLang, 'getDirections')}
              </span>
            </div>
          </a>
        </section>

        <!-- 8. Guestbook & Dual Groom/Bride QR Gift Box -->
        <section style="padding:1.5rem 1rem 3rem;max-width:480px;margin:0 auto;">
          <div class="guestbook-cream-card ms-reveal" style="margin-top:0;">
            <div style="font-family:'Tiro Devanagari Marathi',serif;font-size:1.35rem;color:${maroon};margin-bottom:0.85rem;">
              ${t(invLang, 'guestbookTitle')}
            </div>
            <form id="mp-wish-form">
              <div class="form-group">
                <input type="text" id="wish-author" class="form-input" required value="${guestName}" placeholder="${invLang === 'en' ? 'Your full name' : 'तुमचे पूर्ण नाव'}" style="background:#fff;color:${ink};" />
              </div>
              <div class="form-group">
                <textarea id="wish-message" class="form-textarea" rows="3" required placeholder="${invLang === 'en' ? 'Write your wishes...' : 'वधू-वरांसाठी शुभेच्छा लिहा...'}" style="background:#fff;color:${ink};"></textarea>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
                <button type="button" id="mp-ai-wish" class="btn btn-outline btn-sm" style="border-color:${gold};color:${maroon};background:#fff;">🪄</button>
                <button type="submit" class="btn btn-primary btn-sm" style="background:${maroon};">${t(invLang, 'sendWishBtn')}</button>
              </div>
            </form>
          </div>

          <div class="wish-stack-list">
            ${wishes.slice(0, 4).map((w) => `
              <div class="wish-card">
                <div style="display:flex;justify-content:space-between;margin-bottom:0.2rem;">
                  <strong style="font-size:0.85rem;color:${maroon};">${w.author}</strong>
                  <span style="font-size:0.72rem;opacity:0.65;">${w.time}</span>
                </div>
                <p style="margin:0;font-size:0.84rem;">${w.message}</p>
              </div>
            `).join('')}
          </div>

          <div class="ms-reveal" style="margin-top:1.75rem;">
            <div style="font-family:'Tiro Devanagari Marathi',serif;font-size:1.3rem;color:${maroon};margin-bottom:0.6rem;">
              ${t(invLang, 'giftTitle')}
            </div>
            <button type="button" id="mp-gift-open" style="background:none;border:none;cursor:pointer;">
              ${getWrappedGiftBoxSvg(maroon, gold)}
              <div style="font-size:0.84rem;font-weight:700;color:${maroon};margin-top:0.2rem;">${t(invLang, 'tapToOpenGift')}</div>
            </button>
          </div>
        </section>

        <!-- 9. Closing Note -->
        <section style="padding:1.8rem 1rem 4rem;background:linear-gradient(${paper}, ${hero2} 75%);">
          <div class="ms-divider"><i>❀</i></div>
          <p style="max-width:32ch;margin:0.5rem auto;font-size:1.05rem;">
            ${invLang === 'en' ? 'Your presence will multiply our joy!' : 'आपल्या उपस्थितीने आमचा आनंद द्विगुणित होईल.'}
          </p>
          <div style="font-size:0.8rem;opacity:0.7;margin-top:0.75rem;">
            ${invLang === 'en' ? '♡ MangalPatrika' : '♡ मंगलपत्रिका'}
          </div>
        </section>

        <div class="demo-floating-bar">
          <button type="button" id="mp-demo-lang" class="floating-pill-btn">🌐 ${invLang === 'mr' ? 'English' : 'मराठी'}</button>
          <button type="button" id="mp-music-toggle" class="floating-pill-btn">
            ${patrikaAudio.isPlaying ? '⏸️ ' + t(invLang, 'pauseMusic') : '🎵 ' + t(invLang, 'playMusic')}
          </button>
        </div>
      </div>
    `;

    // One-Way Scroll-Driven Unrolling Sheet: opens smoothly on scroll down, NEVER closes/rolls back on scroll up
    const wrapEl = container.querySelector('#ms-scroll-wrap');
    const sheetEl = container.querySelector('#ms-sheet');
    const sheetInEl = container.querySelector('#ms-sheet-in');
    function onScroll() {
      if (!wrapEl || !sheetEl || !sheetInEl || hasUnrolled) return;
      const r = wrapEl.getBoundingClientRect();
      const vh = window.innerHeight || 760;
      const raw = Math.min(1, Math.max(0, (vh * 0.86 - r.top) / Math.max(200, vh * 0.44)));
      if (raw > maxScrollProgress) {
        maxScrollProgress = raw;
      }
      if (maxScrollProgress >= 0.96 || r.top < vh * 0.25) {
        maxScrollProgress = 1;
        hasUnrolled = true;
        sheetEl.classList.add('is-unrolled');
        sheetEl.style.removeProperty('--scroll-h');
        return;
      }
      const fullH = Math.max(260, sheetInEl.scrollHeight + 8);
      sheetEl.style.setProperty('--scroll-h', `${Math.round(maxScrollProgress * fullH)}px`);
    }
    if (!hasUnrolled) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll);
      scrollCleanup = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    }

    // Scroll step-by-step reveal observer (0.02 threshold + reveal already-passed elements)
    observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } }),
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );
    const vhNow = window.innerHeight || 760;
    container.querySelectorAll('.ms-reveal').forEach((el) => {
      if (el.getBoundingClientRect().top < vhNow * 0.96) {
        el.classList.add('in');
      } else {
        observer.observe(el);
      }
    });

    // Countdown updater inside unified Reception Card (#mp-inline-countdown)
    function updateCountdown() {
      const diff = Math.max(0, new Date(data.dateIso).getTime() - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);
      const el = container.querySelector('#mp-inline-countdown');
      if (el) {
        el.textContent = invLang === 'en'
          ? `${d} days ${h} hours ${m} mins ${s} secs`
          : `${toLangDigits(d, 'mr')} दिवस ${toLangDigits(h, 'mr')} तास ${toLangDigits(m, 'mr')} मिनिटे ${toLangDigits(s, 'mr')} सेकंद`;
      }
    }
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);

    // Unified RSVP Modal button
    container.querySelector('#mp-confirm-rsvp-btn')?.addEventListener('click', () => {
      openRsvpModalDialog({ p, invLang, groomFull, brideFull, guestName });
    });

    // Gallery controls
    const flip = (delta) => {
      photoIdx = (photoIdx + delta + totalPhotos) % totalPhotos;
      render();
    };
    container.querySelector('#mp-prev-photo')?.addEventListener('click', () => flip(-1));
    container.querySelector('#mp-next-photo')?.addEventListener('click', () => flip(1));
    container.querySelector('#cf-left-click')?.addEventListener('click', () => flip(-1));
    container.querySelector('#cf-right-click')?.addEventListener('click', () => flip(1));

    // Guestbook
    container.querySelector('#mp-ai-wish')?.addEventListener('click', () => {
      const ta = container.querySelector('#wish-message');
      if (ta) ta.value = generateAiWish(invLang, groomFull, brideFull);
    });
    container.querySelector('#mp-wish-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      store.addWish(container.querySelector('#wish-author').value, container.querySelector('#wish-message').value);
      showToast(invLang === 'en' ? 'Blessings added!' : 'शुभेच्छा वहीत नोंदवल्या गेल्या! 💐');
      render();
    });

    // Dual QR Gift Box Modal
    container.querySelector('#mp-gift-open')?.addEventListener('click', () => {
      const modalRoot = document.getElementById('modal-root');
      if (!modalRoot) return;
      const groomUpi = data.groomUpiId || data.upiId || 'groom.family@upi';
      const brideUpi = data.brideUpiId || data.upiId || 'bride.family@upi';
      const gQr = data.groomQrImage
        ? `<img src="${data.groomQrImage}" alt="Groom QR" style="width:145px;height:145px;object-fit:contain;margin:0 auto;background:#fff;border-radius:10px;padding:6px;" />`
        : generateUpiQrSvg(groomUpi, maroon);
      const bQr = data.brideQrImage
        ? `<img src="${data.brideQrImage}" alt="Bride QR" style="width:145px;height:145px;object-fit:contain;margin:0 auto;background:#fff;border-radius:10px;padding:6px;" />`
        : generateUpiQrSvg(brideUpi, maroon);

      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="mp-gift-modal-bg">
          <div class="modal-box" role="dialog" aria-modal="true" style="text-align:center;max-width:660px;">
            <button type="button" id="mp-close-modal" style="position:absolute;top:0.9rem;right:1rem;background:none;border:none;font-size:1.3rem;cursor:pointer;color:var(--mp-text);">×</button>
            <h3 style="margin:0 0 0.75rem;color:${maroon};">${t(invLang, 'giftTitle')}</h3>
            <div class="form-grid-2" style="gap:1rem;">
              <div style="padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                <strong style="color:${maroon};">🤵 ${invLang === 'en' ? 'For Groom’s Guests' : 'वर पक्षाच्या पाहुण्यांसाठी'}</strong>
                <div style="margin:0.65rem 0;">${gQr}</div>
                <div style="font-size:0.78rem;margin-bottom:0.5rem;"><strong>${groomUpi}</strong></div>
                <button type="button" class="btn btn-primary btn-sm" data-copy-upi="${groomUpi}" style="width:100%;background:${maroon};">📋 ${invLang === 'en' ? 'Copy UPI' : 'यूपीआय कॉपी करा'}</button>
              </div>
              <div style="padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                <strong style="color:${maroon};">👰 ${invLang === 'en' ? 'For Bride’s Guests' : 'वधू पक्षाच्या पाहुण्यांसाठी'}</strong>
                <div style="margin:0.65rem 0;">${bQr}</div>
                <div style="font-size:0.78rem;margin-bottom:0.5rem;"><strong>${brideUpi}</strong></div>
                <button type="button" class="btn btn-primary btn-sm" data-copy-upi="${brideUpi}" style="width:100%;background:${maroon};">📋 ${invLang === 'en' ? 'Copy UPI' : 'यूपीआय कॉपी करा'}</button>
              </div>
            </div>
          </div>
        </div>
      `;
      const close = () => { modalRoot.innerHTML = ''; };
      modalRoot.querySelector('#mp-close-modal')?.addEventListener('click', close);
      modalRoot.querySelector('#mp-gift-modal-bg')?.addEventListener('click', (e) => { if (e.target.id === 'mp-gift-modal-bg') close(); });
      modalRoot.querySelectorAll('[data-copy-upi]').forEach((b) => {
        b.addEventListener('click', () => {
          navigator.clipboard?.writeText(b.dataset.copyUpi);
          showToast(invLang === 'en' ? `UPI Copied: ${b.dataset.copyUpi}` : `यूपीआय कॉपी झाला: ${b.dataset.copyUpi}`);
        });
      });
    });

    container.querySelector('#mp-demo-lang')?.addEventListener('click', () => { invLang = invLang === 'mr' ? 'en' : 'mr'; render(); });
    container.querySelector('#mp-music-toggle')?.addEventListener('click', async () => { await patrikaAudio.toggle(); render(); });
  }

  render();
  return () => {
    if (countdownInterval) clearInterval(countdownInterval);
    if (observer) observer.disconnect();
    if (scrollCleanup) scrollCleanup();
  };
}
