// Renders 9:16 Template Preview Cards & Faithful Photo-1 (Gate) + Photo-2 (Scroll) Interactive Patrika
import { t } from '../i18n.js';
import {
  getGalleryPhotoSvg,
  generateUpiQrSvg,
  getFloralSpraySvg,
  getWrappedGiftBoxSvg,
  getSwastikSvg
} from '../svg-art.js';
import { buildDefaultCeremonies, getDefaultGalleryLabels } from '../templates-data.js';
import { renderDistinctTemplateArtwork } from './template-artwork.js';
import { mountMarathiScrollPatrika } from './marathi-scroll-renderer.js';
import { generateAiWish } from '../ai-wishes.js';
import { patrikaAudio } from '../audio.js';
import { store, showToast } from '../store.js';

function tplVarsStyle(palette) {
  return `--tpl-bg:${palette.bg};--tpl-outer-bg:${palette.outerBg};--tpl-surface:${palette.surface};--tpl-primary:${palette.primary};--tpl-card-dark:${palette.cardDark || palette.primary};--tpl-accent:${palette.accent};--tpl-accent-soft:${palette.accentSoft};--tpl-ink:${palette.ink};--tpl-border:${palette.border};`;
}

function firstWord(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
  return parts[0] || '';
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
function toLangDigits(val, lang) {
  const str = String(val);
  if (lang !== 'mr') return str;
  return str.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
}

export function renderTemplateMiniArtwork(tpl, dataOverride = null, lang = 'mr', compact = false) {
  const p = tpl.palette;
  const s = dataOverride || tpl.sample;
  const venue = lang === 'en' ? s.venueEn : s.venueMr;
  const story = lang === 'en' ? s.storyEn : s.storyMr;

  return `
    <div style="${tplVarsStyle(p)}background:${p.bg};color:${p.ink};min-height:100%;display:flex;flex-direction:column;font-size:0.74rem;">
      <div style="flex:1;">
        ${renderDistinctTemplateArtwork(tpl, dataOverride, lang, 'card')}
      </div>
      ${compact ? '' : `
      <div style="padding:0.65rem 0.6rem;text-align:center;background:${p.bg};border-top:1px dashed ${p.border};">
        <div style="font-weight:800;font-size:0.66rem;color:${p.primary};margin-bottom:0.2rem;">${t(lang, 'ceremonyTitle')}</div>
        <div style="font-size:0.6rem;opacity:0.84;line-height:1.35;margin-bottom:0.45rem;">${story}</div>
        <div style="font-size:0.58rem;opacity:0.78;margin-bottom:0.4rem;">📍 ${venue}</div>
        <div style="display:flex;justify-content:center;gap:0.28rem;">
          <span style="padding:0.16rem 0.42rem;border-radius:99px;background:${p.primary};color:#fff;font-size:0.56rem;font-weight:700;">
            ${lang === 'en' ? 'Haldi' : 'हळद'}
          </span>
          <span style="padding:0.16rem 0.42rem;border-radius:99px;background:${p.accent};color:#fff;font-size:0.56rem;font-weight:700;">
            ${lang === 'en' ? 'Muhurat' : 'मुहूर्त'}
          </span>
          <span style="padding:0.16rem 0.42rem;border-radius:99px;border:1px solid ${p.border};font-size:0.56rem;font-weight:700;">
            ${lang === 'en' ? 'RSVP' : 'निमंत्रण'}
          </span>
        </div>
      </div>
      `}
    </div>
  `;
}

export function renderTemplateGridCard(tpl, lang = 'mr', isPanning = false) {
  const name = lang === 'en' ? tpl.nameEn : tpl.nameMr;
  const altTag = lang === 'en' ? tpl.collection : tpl.colorTag;
  const badgeText = lang === 'en' ? tpl.badgeEn : tpl.badgeMr;
  const badgeClass =
    tpl.badgeType === 'gold'
      ? 'badge-gold'
      : tpl.badgeType === 'hot'
      ? 'badge-hot'
      : 'badge-primary';

  return `
    <article class="tpl-card ${isPanning ? 'is-panning' : ''}" role="article">
      <div class="tpl-preview-window">
        <a href="#/templates/${tpl.slug}" aria-label="${name}" style="position:absolute;inset:0;z-index:4;"></a>
        <div class="tpl-badges-overlay">
          <span class="badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="tpl-pan-inner">
          ${renderTemplateMiniArtwork(tpl, null, lang, false)}
        </div>
        <div class="tpl-hover-actions">
          <a href="#/demo/${tpl.slug}" class="btn btn-primary btn-sm" style="flex:1;padding:0.42rem 0.45rem;font-size:0.74rem;">
            ${t(lang, 'previewBtn')}
          </a>
          <a href="#/create?template=${tpl.slug}" class="btn btn-outline btn-sm" style="flex:1;padding:0.42rem 0.45rem;font-size:0.74rem;background:#fff;color:#22171b;border-color:#fff;">
            ${t(lang, 'useTplBtn')}
          </a>
        </div>
      </div>
      <div class="tpl-card-footer">
        <h3 class="tpl-card-title">
          <a href="#/templates/${tpl.slug}">${name}</a>
        </h3>
        <div class="tpl-card-meta">
          <span class="tpl-meta-pill">${lang === 'en' ? tpl.nameEn : tpl.nameMr}</span>
          ${lang === 'en' ? `<span class="tpl-meta-pill">${altTag}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}

function getDateParts(dateIso, lang) {
  const dt = new Date(dateIso);
  const valid = !isNaN(dt.getTime());
  const d = valid ? dt : new Date('2027-02-01T10:00:00');
  const monthsEn = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const monthsCapEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthsMr = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
  const weekdaysEn = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  const weekdaysMr = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];

  const day = d.getDate();
  const dayPad = toLangDigits(String(day).padStart(2, '0'), lang);
  const monthIdx = d.getMonth();
  const year = d.getFullYear();
  const yearLocalized = toLangDigits(year, lang);
  const hours = d.getHours();
  const mins = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 || 12;

  const mrPeriod = hours < 12 ? 'सकाळी' : hours < 16 ? 'दुपारी' : hours < 20 ? 'सायं.' : 'रात्री';
  const timeFormatted = lang === 'en'
    ? `${String(h12).padStart(2, '0')}:${mins} ${ampm}`
    : `${mrPeriod} ${toLangDigits(String(h12).padStart(2, '0'), 'mr')}:${toLangDigits(mins, 'mr')}`;

  return {
    day,
    dayPad,
    year,
    yearLocalized,
    monthIdx,
    monthUpper: lang === 'en' ? monthsEn[monthIdx] : monthsMr[monthIdx],
    monthCap: lang === 'en' ? monthsCapEn[monthIdx] : monthsMr[monthIdx],
    weekday: lang === 'en' ? weekdaysEn[d.getDay()] : weekdaysMr[d.getDay()],
    time12: timeFormatted,
    fullDateClean: lang === 'en'
      ? `${monthsCapEn[monthIdx]} ${day}, ${year}`
      : `${toLangDigits(day, 'mr')} ${monthsMr[monthIdx]} ${yearLocalized}`
  };
}

// Exact Calendar matching the uploaded reference image (Monday-first, bold header divider, SVG heart badge)
function buildEmbeddedCalendarHtml(dateIso, lang, primary) {
  const { year, yearLocalized, monthIdx, day, monthCap } = getDateParts(dateIso, lang);
  const daysHead = lang === 'en'
    ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
    : ['सो', 'मं', 'बु', 'गु', 'शु', 'श', 'र'];

  // Monday-first offset: Sun(0) -> 6, Mon(1) -> 0, Tue(2) -> 1 ...
  const firstDayOffset = (new Date(year, monthIdx, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

  let cells = '';
  for (let i = 0; i < firstDayOffset; i++) cells += `<div class="cal-cell"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const label = toLangDigits(d, lang);
    if (d === day) {
      cells += `
        <div class="cal-cell">
          <span class="cal-heart-badge" title="${lang === 'en' ? 'Wedding Day' : 'शुभविवाह दिन'}">
            <svg viewBox="0 0 32 30" width="32" height="30" style="position:absolute;inset:0;">
              <path d="M16 27.5C16 27.5 2.5 19.2 2.5 9.8C2.5 5.4 6 2 10.2 2C12.8 2 15 3.3 16 5.2C17 3.3 19.2 2 21.8 2C26 2 29.5 5.4 29.5 9.8C29.5 19.2 16 27.5 16 27.5Z" fill="${primary}"/>
            </svg>
            <span class="cal-heart-num">${label}</span>
          </span>
        </div>`;
    } else {
      cells += `<div class="cal-cell">${label}</div>`;
    }
  }

  return `
    <div class="p2-calendar-box">
      <div class="p2-cal-title">${monthCap} ${yearLocalized}</div>
      <div class="cal-head-row">
        ${daysHead.map((h) => `<div>${h}</div>`).join('')}
      </div>
      <div class="cal-grid">
        ${cells}
      </div>
    </div>
  `;
}

export function mountInteractivePatrika(container, { tpl, data, guestName = '', initiallyOpen = false, isPreviewFrame = false }) {
  if (tpl.layoutMode === 'marathi-scroll' && !isPreviewFrame) {
    return mountMarathiScrollPatrika(container, { tpl, data, guestName, initiallyOpen });
  }
  let invLang = store.state.lang;
  let isOpen = initiallyOpen;
  let photoIdx = 0;
  let countdownInterval = null;

  const ceremonies = buildDefaultCeremonies(data);
  const galleryLabels = getDefaultGalleryLabels();
  const customPhotos = Array.isArray(data.customPhotos) && data.customPhotos.length ? data.customPhotos : null;
  const totalPhotos = customPhotos ? customPhotos.length : galleryLabels.length;

  function openRsvpModal(p, groomFull, brideFull) {
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="mp-rsvp-modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="mp-rsvp-modal-title">
          <button type="button" id="mp-close-rsvp" aria-label="Close" style="position:absolute;top:0.9rem;right:1rem;background:none;border:none;font-size:1.35rem;cursor:pointer;color:var(--mp-text);">×</button>
          <h3 id="mp-rsvp-modal-title" style="margin:0 0 0.25rem;font-family:var(--font-editorial);font-size:1.55rem;color:${p.primary};">
            ${t(invLang, 'rsvpTitle')}
          </h3>
          <p class="text-muted" style="font-size:0.85rem;margin:0 0 1rem;">${groomFull} &amp; ${brideFull}</p>
          <form id="mp-rsvp-form" style="text-align:left;">
            <div class="form-group">
              <label class="form-label">${invLang === 'en' ? 'Your Full Name / Family Name' : 'तुमचे पूर्ण नाव / परिवाराचे नाव'}</label>
              <input type="text" id="rsvp-name" class="form-input" required value="${guestName}" placeholder="${invLang === 'en' ? 'e.g. Rajesh Deshmukh & Family' : 'उदा. श्री. राजेश देशमुख परिवार'}" />
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">${invLang === 'en' ? 'Attendance' : 'उपस्थिती'}</label>
                <select id="rsvp-status" class="form-select">
                  <option value="confirmed">${invLang === 'en' ? 'Joyfully Attending' : 'होय, नक्की येणार!'}</option>
                  <option value="declined">${invLang === 'en' ? 'Unable to Attend' : 'अडचणीमुळे शक्य नाही'}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${invLang === 'en' ? 'Total Guests' : 'एकूण पाहुणे'}</label>
                <input type="number" id="rsvp-count" class="form-input" min="1" max="15" value="2" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">${invLang === 'en' ? 'Ceremonies Joining' : 'कोणत्या विधीस उपस्थित राहणार?'}</label>
              <select id="rsvp-event" class="form-select">
                <option value="${invLang === 'en' ? 'All Ceremonies' : 'सर्व विधी'}">
                  ${invLang === 'en' ? 'All Ceremonies (Haldi to Reception)' : 'सर्व विधी (हळद ते स्वागत समारंभ)'}
                </option>
                <option value="${invLang === 'en' ? 'Wedding Muhurat Only' : 'फक्त मुख्य शुभविवाह मुहूर्त'}">
                  ${invLang === 'en' ? 'Wedding Muhurat Only' : 'फक्त मुख्य शुभविवाह मुहूर्त'}
                </option>
                <option value="${invLang === 'en' ? 'Reception Feast Only' : 'फक्त स्वागत समारंभ व स्नेहभोजन'}">
                  ${invLang === 'en' ? 'Reception Feast Only' : 'फक्त स्वागत समारंभ व स्नेहभोजन'}
                </option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;background:${p.primary};">
              ✅ ${t(invLang, 'rsvpBtn')}
            </button>
          </form>
        </div>
      </div>
    `;
    const close = () => { modalRoot.innerHTML = ''; };
    modalRoot.querySelector('#mp-close-rsvp')?.addEventListener('click', close);
    modalRoot.querySelector('#mp-rsvp-modal-bg')?.addEventListener('click', (e) => {
      if (e.target.id === 'mp-rsvp-modal-bg') close();
    });
    modalRoot.querySelector('#mp-rsvp-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      store.submitRsvp({
        name: modalRoot.querySelector('#rsvp-name').value,
        status: modalRoot.querySelector('#rsvp-status').value,
        count: modalRoot.querySelector('#rsvp-count').value,
        event: modalRoot.querySelector('#rsvp-event').value,
        note: invLang === 'en' ? 'Invitation Response' : 'पत्रिका नोंद'
      });
      close();
      showToast(invLang === 'en' ? 'Attendance Confirmed! Thank you.' : 'तुमची उपस्थिती नोंदवली गेली! धन्यवाद 🙏');
    });
  }

  function render() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    const p = tpl.palette;
    const groomFull = invLang === 'en' ? data.groomEn : data.groomMr;
    const brideFull = invLang === 'en' ? data.brideEn : data.brideMr;
    const groomFirst = firstWord(groomFull);
    const brideFirst = firstWord(brideFull);
    const groomParents = invLang === 'en' ? data.groomParentsEn : data.groomParentsMr;
    const brideParents = invLang === 'en' ? data.brideParentsEn : data.brideParentsMr;
    const venue = invLang === 'en' ? data.venueEn : data.venueMr;
    const dressCode = invLang === 'en' ? data.dressCodeEn : data.dressCodeMr;
    const story = invLang === 'en' ? data.storyEn : data.storyMr;
    const dParts = getDateParts(data.dateIso, invLang);
    const wishes = store.state.wishes;

    // =====================================================================
    // STAGE 1 (EXACT PHOTO 1): Heart Emblem -> Groom First Name & Bride First Name ->
    // Divider -> Function Date -> Invitation -> Open Button
    // Pure language separation: NO mixed English/Marathi!
    // =====================================================================
    if (!isOpen && !isPreviewFrame) {
      const particles = Array.from({ length: 12 }).map((_, i) => {
        const left = (i * 8.4) % 96;
        const dur = 7 + (i % 5) * 1.3;
        const delay = (i % 6) * -1.4;
        return `<span class="petal-particle" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;font-size:${10 + (i % 3) * 3}px;color:rgba(255,225,225,0.45);">♥</span>`;
      }).join('');

      container.innerHTML = `
        <div class="patrika-gate" style="${tplVarsStyle(p)}background:${p.gateBg};">
          <div class="petals-layer">${particles}</div>

          <div class="gate-photo1-card">
            <div class="gate-spray-left">${getFloralSpraySvg(p.primary, p.accent, false)}</div>
            <div class="gate-spray-right">${getFloralSpraySvg(p.primary, p.accent, true)}</div>

            <!-- 1. Circular Heart Emblem -->
            <div class="gate-heart-emblem" aria-hidden="true">♥</div>

            <!-- 2. First Word ONLY of Groom & Bride Name -->
            <h1 class="gate-names-stack">
              <span>${groomFirst}</span>
              <span class="gate-amp">${invLang === 'en' ? '&amp;' : getSwastikSvg(p.accent, 22)}</span>
              <span>${brideFirst}</span>
            </h1>

            <!-- 3. Delicate Divider -->
            <div class="gate-divider">
              <span class="gate-divider-line"></span>
              <span style="font-size:0.75rem;">❦</span>
              <span class="gate-divider-line"></span>
            </div>

            <!-- 4. Function Date -->
            <p class="gate-date-line">${dParts.fullDateClean}</p>

            <!-- 5. Invitation Line -->
            <p class="gate-invite-line">${t(invLang, 'cordiallyInvite')}</p>

            <!-- 6. Pure Language Open Button -->
            <button type="button" id="mp-open-btn" class="gate-open-pill">
              ${invLang === 'en' ? 'Open' : 'उघडा'}
            </button>
          </div>
        </div>
      `;

      container.querySelector('#mp-open-btn')?.addEventListener('click', () => {
        isOpen = true;
        patrikaAudio.start();
        render();
      });
      return;
    }

    // =====================================================================
    // STAGE 2 (EXACT PHOTO 2): Full Parchment Scroll Layout
    // Pure language separation: NO English in Marathi mode, NO Marathi in English mode!
    // =====================================================================
    const farPrevIdx = (photoIdx - 2 + totalPhotos) % totalPhotos;
    const prevIdx = (photoIdx - 1 + totalPhotos) % totalPhotos;
    const nextIdx = (photoIdx + 1) % totalPhotos;
    const farNextIdx = (photoIdx + 2) % totalPhotos;

    const getSlideHtml = (idx) => {
      if (customPhotos) {
        return `<img src="${customPhotos[idx]}" alt="${groomFirst} & ${brideFirst}" style="width:100%;height:100%;object-fit:cover;" />`;
      }
      const lbl = galleryLabels[idx % galleryLabels.length];
      return getGalleryPhotoSvg(
        idx,
        invLang === 'en' ? lbl.titleEn : lbl.titleMr,
        invLang === 'en' ? lbl.subEn : lbl.subMr,
        p.primary,
        p.accent,
        p.bg
      );
    };

    const gCalTitle = encodeURIComponent(`${groomFull} & ${brideFull}`);
    const gCalLoc = encodeURIComponent(venue);
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${gCalTitle}&location=${gCalLoc}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
    const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(venue)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
    const swatches = tpl.dressSwatches || [p.primary, p.accent, '#e8d8c3'];
    const headingFont = invLang === 'en' ? "'Viaoda Libre', var(--font-editorial)" : "'Tiro Devanagari Marathi', var(--font-editorial)";

    container.innerHTML = `
      <div class="patrika-wrapper" style="${tplVarsStyle(p)}${isPreviewFrame ? 'min-height:auto;' : ''}">
        <div class="patrika-arch-canvas">
          <div class="patrika-watermark-layer" aria-hidden="true"></div>
          <div class="patrika-arch-inner">

          <!-- 1. Top SAVE THE DATE + Open Back-Flap Envelope + Polaroid + First Names -->
          <section class="p2-envelope-hero">
            ${guestName ? `
              <div style="margin-bottom:0.75rem;">
                <span style="display:inline-block;padding:0.32rem 0.95rem;border-radius:99px;background:${p.accentSoft};border:1px solid ${p.border};font-size:0.8rem;font-weight:700;">
                  ${t(invLang, 'personalizedFor')} <strong style="color:${p.primary};">${guestName}</strong>
                </span>
              </div>
            ` : ''}

            <div class="p2-save-date-label" style="font-family:${headingFont};">
              ${invLang === 'en' ? 'SAVE THE DATE' : 'शुभविवाह सस्नेह निमंत्रण'}
            </div>

            <div class="p2-envelope-stage">
              <div class="p2-envelope-backflap"></div>
              <div class="p2-polaroid">
                <div class="p2-polaroid-img" style="height:124px;overflow:hidden;border-radius:2px;">
                  ${customPhotos
                    ? `<img src="${customPhotos[0]}" alt="${groomFirst} & ${brideFirst}" style="width:100%;height:100%;object-fit:cover;" />`
                    : getGalleryPhotoSvg(4, `${groomFirst} & ${brideFirst}`, dParts.fullDateClean, p.primary, p.accent, p.bg)}
                </div>
              </div>
              <div class="p2-envelope-floral">${getFloralSpraySvg(p.primary, p.accent, false)}</div>
              <div class="p2-envelope-pocket"></div>
              <div class="p2-gold-seal">♥</div>
            </div>

            <h1 class="p2-hero-names" style="font-family:${headingFont};">
              ${groomFirst}<br/>${brideFirst}
            </h1>
          </section>

          <!-- 2. Dark Card #1: CEREMONY INFO (with Full Groom & Bride Names) -->
          <section class="dark-info-card">
            <div class="spray-overlap-right">${getFloralSpraySvg(p.primary, p.accent, true)}</div>
            <div class="p2-card-kicker" style="font-family:${headingFont};">${invLang === 'en' ? 'CEREMONY INFO' : 'शुभविवाह सोहळा माहिती'}</div>

            <div class="p2-parents-grid">
              <div>
                <div style="font-size:0.66rem;opacity:0.72;margin-bottom:0.2rem;">${t(invLang, 'groomFamily')}</div>
                <div style="font-weight:600;">${groomParents}</div>
              </div>
              <div>
                <div style="font-size:0.66rem;opacity:0.72;margin-bottom:0.2rem;">${t(invLang, 'brideFamily')}</div>
                <div style="font-weight:600;">${brideParents}</div>
              </div>
            </div>

            <p style="font-size:0.78rem;opacity:0.88;max-width:295px;margin:0 auto 0.9rem;">${story}</p>

            <div style="font-family:${headingFont};font-size:clamp(1.38rem,3.6vw,1.72rem);line-height:1.25;margin-bottom:1.1rem;">
              <div>${groomFull}</div>
              <div style="font-size:1rem;font-style:italic;opacity:0.85;margin:0.15rem 0;">${invLang === 'en' ? '&amp;' : getSwastikSvg(p.accent, 20)}</div>
              <div>${brideFull}</div>
            </div>

            <div style="font-size:0.68rem;letter-spacing:0.14em;opacity:0.78;">${invLang === 'en' ? 'WEDDING CEREMONY' : 'विवाह स्थळ व मुहूर्त'}</div>
            <div style="font-size:0.84rem;font-weight:600;margin:0.2rem 0 0.75rem;">${venue}</div>

            <div style="font-size:0.72rem;letter-spacing:0.08em;opacity:0.86;">${dParts.time12} &nbsp;|&nbsp; ${dParts.weekday}</div>
            <div class="p2-date-lockup">
              <div class="p2-date-day">${dParts.dayPad}</div>
              <div style="text-align:left;font-family:${headingFont};line-height:1.15;">
                <div style="font-size:0.96rem;letter-spacing:0.08em;">${dParts.monthUpper}</div>
                <div style="font-size:0.92rem;opacity:0.88;">${dParts.yearLocalized}</div>
              </div>
            </div>
          </section>

          <!-- 3. PHOTO GALLERY — 5-Card 3D Perspective Coverflow Strip -->
          <section class="coverflow-section">
            <div style="font-family:${headingFont};font-size:0.86rem;letter-spacing:0.16em;color:${p.primary};">${t(invLang, 'galleryTitle')}</div>
            <div class="coverflow-stage">
              <div class="cf-far-card cf-far-left" data-cf-jump="-2">
                ${getSlideHtml(farPrevIdx)}
              </div>
              <div class="cf-side-card cf-side-left" id="cf-left-click" title="${t(invLang, 'prevPhoto')}">
                ${getSlideHtml(prevIdx)}
              </div>
              <div class="cf-main-card" id="mp-gallery-card">
                ${getSlideHtml(photoIdx)}
              </div>
              <div class="cf-side-card cf-side-right" id="cf-right-click" title="${t(invLang, 'nextPhoto')}">
                ${getSlideHtml(nextIdx)}
              </div>
              <div class="cf-far-card cf-far-right" data-cf-jump="2">
                ${getSlideHtml(farNextIdx)}
              </div>
            </div>
            <div style="display:flex;align-items:center;justify-content:center;gap:0.85rem;">
              <button type="button" id="mp-prev-photo" class="btn btn-outline btn-sm" style="border-color:${p.border};color:${p.ink};padding:0.25rem 0.65rem;">‹</button>
              <span style="font-size:0.78rem;font-weight:700;color:${p.primary};">
                ${toLangDigits(photoIdx + 1, invLang)} / ${toLangDigits(totalPhotos, invLang)}
              </span>
              <button type="button" id="mp-next-photo" class="btn btn-outline btn-sm" style="border-color:${p.border};color:${p.ink};padding:0.25rem 0.65rem;">›</button>
            </div>
          </section>

          <!-- 4. Dark Card #2: RECEPTION INFO + Countdown + Exact Heart Calendar + CONFIRM ATTENDANCE -->
          <section class="dark-info-card">
            <div class="spray-overlap-left">${getFloralSpraySvg(p.primary, p.accent, false)}</div>
            <div class="p2-card-kicker" style="font-family:${headingFont};">${invLang === 'en' ? 'RECEPTION INFO' : 'स्वागत समारंभ व दिनदर्शिका'}</div>
            <div style="font-size:0.68rem;letter-spacing:0.1em;opacity:0.8;margin-bottom:0.55rem;">
              ${invLang === 'en' ? 'THE RECEPTION WILL TAKE PLACE AT' : 'शुभ मुहूर्त आणि स्नेहभोजन'}
            </div>

            <div style="font-size:0.74rem;opacity:0.85;">${dParts.time12} &nbsp;|&nbsp; ${dParts.weekday}</div>
            <div class="p2-date-lockup">
              <div class="p2-date-day">${dParts.dayPad}</div>
              <div style="text-align:left;font-family:${headingFont};line-height:1.15;">
                <div style="font-size:0.96rem;letter-spacing:0.08em;">${dParts.monthUpper}</div>
                <div style="font-size:0.92rem;opacity:0.88;">${dParts.yearLocalized}</div>
              </div>
            </div>

            <div class="p2-parents-grid" style="max-width:250px;margin:0.5rem auto 0.85rem;">
              <div>
                <div style="font-size:0.62rem;opacity:0.72;">${invLang === 'en' ? 'WELCOME' : 'स्वागत'}</div>
                <div style="font-weight:700;font-size:0.9rem;">${invLang === 'en' ? '17:30' : '१७:३०'}</div>
              </div>
              <div>
                <div style="font-size:0.62rem;opacity:0.72;">${invLang === 'en' ? 'RECEPTION' : 'स्नेहभोजन'}</div>
                <div style="font-weight:700;font-size:0.9rem;">${invLang === 'en' ? '20:00' : '२०:००'}</div>
              </div>
            </div>

            <div style="font-size:0.72rem;opacity:0.8;">${t(invLang, 'countdownTitle')}</div>
            <div id="mp-inline-countdown" style="font-family:${headingFont};font-size:1.05rem;font-weight:500;margin:0.2rem 0 0.75rem;">
              --
            </div>

            ${buildEmbeddedCalendarHtml(data.dateIso, invLang, p.primary)}

            <div style="margin:0.65rem 0 0.35rem;">
              <a href="${gCalUrl}" target="_blank" rel="noopener" style="font-size:0.76rem;text-decoration:underline;color:#fdebd2;">
                📆 ${t(invLang, 'addToCalendar')}
              </a>
            </div>
            <button type="button" id="mp-confirm-rsvp-btn" class="p2-white-pill">
              ${invLang === 'en' ? 'CONFIRM ATTENDANCE' : 'उपस्थिती नोंदवा'}
            </button>
          </section>

          <!-- 5. WEDDING RECEPTION VENUE & Embedded Map -->
          <section class="p2-venue-section">
            <div style="font-family:${headingFont};font-size:0.98rem;letter-spacing:0.15em;color:${p.primary};margin-bottom:0.35rem;">
              ${t(invLang, 'venueTitle')}
            </div>
            <p style="font-size:0.95rem;font-weight:600;margin:0 0 0.95rem;">${venue}</p>
            <div style="border-radius:10px;overflow:hidden;border:1px solid ${p.border};background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
              <iframe
                title="${venue}"
                src="${mapsEmbedUrl}"
                class="p2-map-iframe"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div style="margin-top:0.65rem;">
              <a href="${mapsUrl}" target="_blank" rel="noopener" style="font-size:0.9rem;font-weight:700;color:${p.primary};">
                📍 ${t(invLang, 'getDirections')}
              </a>
            </div>
          </section>

          <!-- 6. DRESS CODE with 3 Swatch Circles -->
          <section style="text-align:center;margin:2rem auto;">
            <div style="font-family:${headingFont};font-size:0.86rem;letter-spacing:0.16em;color:${p.primary};">
              ${invLang === 'en' ? 'DRESS CODE' : 'पारंपरिक वेशभूषा'}
            </div>
            <p style="font-size:0.82rem;opacity:0.82;margin:0.25rem 0 0;">${dressCode}</p>
            <div class="dress-swatches">
              ${swatches.map((hex) => `<span class="dress-swatch-dot" style="background:${hex};" title="${hex}"></span>`).join('')}
            </div>
          </section>

          <!-- 7. Dark Card #3: WEDDING DAY SCHEDULE Vertical Timeline -->
          <section class="dark-info-card">
            <div class="spray-overlap-right" style="top:14%;">${getFloralSpraySvg(p.primary, p.accent, true)}</div>
            <div class="p2-card-kicker" style="font-family:${headingFont};">${t(invLang, 'scheduleTitle')}</div>
            <div class="p2-timeline">
              ${ceremonies.map((c) => `
                <div class="p2-tl-row">
                  <div class="p2-tl-time">${invLang === 'en' ? c.time : (c.timeMr || toLangDigits(c.time, 'mr'))}</div>
                  <div class="p2-tl-dot"></div>
                  <div class="p2-tl-title">
                    <span>${c.icon}</span>
                    <span>${invLang === 'en' ? c.titleEn : c.titleMr}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 8. GUESTBOOK Card + Full-Width Wishes List -->
          <section>
            <div class="guestbook-cream-card">
              <div class="guestbook-spray-bl">${getFloralSpraySvg(p.primary, p.accent, false)}</div>
              <div style="text-align:center;font-family:${headingFont};font-size:0.86rem;letter-spacing:0.16em;color:${p.primary};margin-bottom:0.9rem;">
                ${t(invLang, 'guestbookTitle')}
              </div>
              <form id="mp-wish-form" style="position:relative;z-index:2;">
                <div class="form-group">
                  <input type="text" id="wish-author" class="form-input" required value="${guestName}" placeholder="${invLang === 'en' ? 'Your full name' : 'तुमचे पूर्ण नाव'}" style="background:#fff;color:#3a1418;" />
                </div>
                <div class="form-group">
                  <textarea id="wish-message" class="form-textarea" rows="3" required placeholder="${invLang === 'en' ? 'Write your wishes...' : 'वधू-वरांसाठी शुभेच्छा लिहा...'}" style="background:#fff;color:#3a1418;"></textarea>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;">
                  <button type="button" id="mp-ai-wish" class="btn btn-outline btn-sm" title="${t(invLang, 'aiWishBtn')}" style="border-color:${p.border};color:${p.primary};background:#fff;padding:0.42rem 0.65rem;">
                    🪄
                  </button>
                  <button type="submit" class="btn btn-primary btn-sm" style="background:${p.primary};padding:0.5rem 1.35rem;">
                    ${t(invLang, 'sendWishBtn')}
                  </button>
                </div>
              </form>
            </div>

            <div class="wish-stack-list">
              ${wishes.slice(0, 6).map((w) => `
                <div class="wish-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.2rem;">
                    <strong style="font-size:0.84rem;color:${p.primary};">${w.author}</strong>
                    <span style="font-size:0.7rem;opacity:0.65;">${w.time}</span>
                  </div>
                  <p style="margin:0;font-size:0.82rem;line-height:1.42;">${w.message}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 9. GIFT BOX (Tap to open) -->
          <section style="text-align:center;margin:2rem auto 1.5rem;">
            <div style="font-family:${headingFont};font-size:0.86rem;letter-spacing:0.16em;color:${p.primary};margin-bottom:0.75rem;">
              ${invLang === 'en' ? 'GIFT BOX' : t(invLang, 'giftTitle')}
            </div>
            <button type="button" id="mp-gift-open" style="background:none;border:none;cursor:pointer;padding:0.25rem;" aria-label="${t(invLang, 'giftTitle')}">
              ${getWrappedGiftBoxSvg(p.primary, p.accent)}
              <div style="font-size:0.76rem;font-weight:700;color:${p.primary};margin-top:0.25rem;">
                ${t(invLang, 'tapToOpenGift')}
              </div>
            </button>
          </section>

          <!-- 10. Footer -->
          <footer style="text-align:center;padding-top:1.5rem;border-top:1px dashed ${p.border};">
            <div style="font-family:${headingFont};font-size:1.05rem;color:${p.primary};margin-bottom:0.25rem;">
              ${t(invLang, 'footerNote')}
            </div>
            <div style="font-size:0.74rem;opacity:0.7;">
              ${invLang === 'en' ? '♡ MangalPatrika' : '♡ मंगलपत्रिका'}
            </div>
          </footer>
          </div>
        </div>

        ${isPreviewFrame ? '' : `
          <div class="demo-floating-bar">
            <button type="button" id="mp-demo-lang" class="floating-pill-btn">
              🌐 ${invLang === 'mr' ? 'English' : 'मराठी'}
            </button>
            <button type="button" id="mp-music-toggle" class="floating-pill-btn">
              ${patrikaAudio.isPlaying
                ? '⏸️ ' + t(invLang, 'pauseMusic')
                : '🎵 ' + t(invLang, 'playMusic')}
            </button>
          </div>
        `}
      </div>
    `;

    // Live Inline Countdown (Pure Marathi or Pure English!)
    function updateCountdown() {
      const target = new Date(data.dateIso).getTime();
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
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

    // 3D Coverflow Gallery Controls
    const flipPhoto = (delta) => {
      const card = container.querySelector('#mp-gallery-card');
      if (card) card.classList.add('flipping');
      setTimeout(() => {
        photoIdx = (photoIdx + delta + totalPhotos) % totalPhotos;
        render();
      }, 190);
    };
    container.querySelector('#mp-prev-photo')?.addEventListener('click', () => flipPhoto(-1));
    container.querySelector('#mp-next-photo')?.addEventListener('click', () => flipPhoto(1));
    container.querySelector('#cf-left-click')?.addEventListener('click', () => flipPhoto(-1));
    container.querySelector('#cf-right-click')?.addEventListener('click', () => flipPhoto(1));
    container.querySelectorAll('[data-cf-jump]').forEach((el) => {
      el.addEventListener('click', () => flipPhoto(Number(el.dataset.cfJump)));
    });

    // RSVP Modal Button
    container.querySelector('#mp-confirm-rsvp-btn')?.addEventListener('click', () => {
      openRsvpModal(p, groomFull, brideFull);
    });

    // AI Wish Generator
    container.querySelector('#mp-ai-wish')?.addEventListener('click', () => {
      const textarea = container.querySelector('#wish-message');
      if (textarea) textarea.value = generateAiWish(invLang, groomFull, brideFull);
    });

    // Wish Submit
    container.querySelector('#mp-wish-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = container.querySelector('#wish-author').value;
      const message = container.querySelector('#wish-message').value;
      store.addWish(author, message);
      showToast(invLang === 'en' ? 'Blessings added to Guestbook!' : 'तुमच्या शुभेच्छा वहीत नोंदवल्या गेल्या! 💐');
      render();
    });

    // Gift / Dual UPI & QR Modal (Groom's Guests + Bride's Guests — Pure Marathi or Pure English!)
    container.querySelector('#mp-gift-open')?.addEventListener('click', () => {
      const modalRoot = document.getElementById('modal-root');
      if (!modalRoot) return;
      const groomUpi = data.groomUpiId || data.upiId || 'groom.family@upi';
      const brideUpi = data.brideUpiId || data.upiId || 'bride.family@upi';
      const groomQrHtml = data.groomQrImage
        ? `<img src="${data.groomQrImage}" alt="${invLang === 'en' ? 'Groom QR' : 'वर पक्ष QR'}" style="width:150px;height:150px;object-fit:contain;margin:0 auto;background:#fff;border-radius:12px;padding:6px;border:1px solid rgba(0,0,0,0.08);" />`
        : generateUpiQrSvg(groomUpi, p.primary);
      const brideQrHtml = data.brideQrImage
        ? `<img src="${data.brideQrImage}" alt="${invLang === 'en' ? 'Bride QR' : 'वधू पक्ष QR'}" style="width:150px;height:150px;object-fit:contain;margin:0 auto;background:#fff;border-radius:12px;padding:6px;border:1px solid rgba(0,0,0,0.08);" />`
        : generateUpiQrSvg(brideUpi, p.primary);

      modalRoot.innerHTML = `
        <div class="modal-backdrop" id="mp-gift-modal-bg">
          <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="mp-gift-modal-title" style="text-align:center;max-width:660px;">
            <button type="button" id="mp-close-modal" aria-label="${invLang === 'en' ? 'Close' : 'बंद करा'}" style="position:absolute;top:0.9rem;right:1rem;background:none;border:none;font-size:1.3rem;cursor:pointer;color:var(--mp-text);">×</button>
            <div style="font-size:2rem;margin-bottom:0.2rem;">🪷</div>
            <h3 id="mp-gift-modal-title" style="margin:0 0 0.25rem;font-family:var(--font-editorial);font-size:1.55rem;color:${p.primary};">${t(invLang, 'giftTitle')}</h3>
            <p style="font-size:0.84rem;color:var(--mp-text-muted);margin:0 0 1.15rem;">
              ${groomFull} ${invLang === 'en' ? '&amp;' : 'आणि'} ${brideFull}
            </p>

            <div class="form-grid-2" style="gap:1rem;">
              <!-- Groom's Guests QR Card -->
              <div style="padding:1rem;border-radius:14px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                <div style="font-weight:800;font-size:0.92rem;color:${p.primary};margin-bottom:0.2rem;">
                  🤵 ${invLang === 'en' ? 'For Groom’s Guests' : 'वर पक्षाच्या पाहुण्यांसाठी'}
                </div>
                <div style="font-size:0.74rem;color:var(--mp-text-muted);margin-bottom:0.75rem;">${groomFirst}</div>
                ${groomQrHtml}
                <div style="font-size:0.78rem;margin:0.65rem 0 0.55rem;word-break:break-all;">
                  <strong>${groomUpi}</strong>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-copy-upi="${groomUpi}" style="width:100%;background:${p.primary};">
                  📋 ${invLang === 'en' ? 'Copy UPI' : 'यूपीआय कॉपी करा'}
                </button>
              </div>

              <!-- Bride's Guests QR Card -->
              <div style="padding:1rem;border-radius:14px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                <div style="font-weight:800;font-size:0.92rem;color:${p.primary};margin-bottom:0.2rem;">
                  👰 ${invLang === 'en' ? 'For Bride’s Guests' : 'वधू पक्षाच्या पाहुण्यांसाठी'}
                </div>
                <div style="font-size:0.74rem;color:var(--mp-text-muted);margin-bottom:0.75rem;">${brideFirst}</div>
                ${brideQrHtml}
                <div style="font-size:0.78rem;margin:0.65rem 0 0.55rem;word-break:break-all;">
                  <strong>${brideUpi}</strong>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-copy-upi="${brideUpi}" style="width:100%;background:${p.primary};">
                  📋 ${invLang === 'en' ? 'Copy UPI' : 'यूपीआय कॉपी करा'}
                </button>
              </div>
            </div>

            <div style="margin-top:1.15rem;">
              <button type="button" id="mp-close-modal-2" class="btn btn-outline btn-sm">
                ${invLang === 'en' ? 'Close' : 'बंद करा'}
              </button>
            </div>
          </div>
        </div>
      `;
      const closeModal = () => { modalRoot.innerHTML = ''; };
      modalRoot.querySelector('#mp-close-modal')?.addEventListener('click', closeModal);
      modalRoot.querySelector('#mp-close-modal-2')?.addEventListener('click', closeModal);
      modalRoot.querySelector('#mp-gift-modal-bg')?.addEventListener('click', (ev) => {
        if (ev.target.id === 'mp-gift-modal-bg') closeModal();
      });
      modalRoot.querySelectorAll('[data-copy-upi]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.copyUpi;
          navigator.clipboard?.writeText(val);
          showToast(invLang === 'en' ? `UPI Copied: ${val}` : `यूपीआय आयडी कॉपी झाला: ${val}`);
        });
      });
    });

    // Floating Language & Music Toggle
    container.querySelector('#mp-demo-lang')?.addEventListener('click', () => {
      invLang = invLang === 'mr' ? 'en' : 'mr';
      render();
    });

    container.querySelector('#mp-music-toggle')?.addEventListener('click', async () => {
      await patrikaAudio.toggle();
      render();
    });
  }

  render();
  return () => {
    if (countdownInterval) clearInterval(countdownInterval);
  };
}
