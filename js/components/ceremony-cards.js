// Shared Ceremony Info, Reception + Heart-Centered Calendar & RSVP Helpers for All Templates
import { t } from '../i18n.js';
import { getSwastikSvg, getFloralSpraySvg } from '../svg-art.js';
import { store, showToast } from '../store.js';

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export function toLangDigits(val, lang) {
  const str = String(val);
  if (lang !== 'mr') return str;
  return str.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
}

export function getDateParts(dateIso, lang) {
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

// Monthly Calendar with program date centered mathematically inside the Love / Heart icon
export function buildEmbeddedCalendarHtml(dateIso, lang, primary) {
  const { year, yearLocalized, monthIdx, day, monthCap } = getDateParts(dateIso, lang);
  const daysHead = lang === 'en'
    ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
    : ['सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'];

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
            <svg viewBox="0 0 36 34" width="100%" height="100%" style="display:block;">
              <path d="M18 31.5 C18 31.5 2.5 22 2.5 11.2 C2.5 6 6.6 2 11.6 2 C14.5 2 16.9 3.6 18 5.8 C19.1 3.6 21.5 2 24.4 2 C29.4 2 33.5 6 33.5 11.2 C33.5 22 18 31.5 18 31.5 Z" fill="${primary}"/>
              <text x="18" y="15.2" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-weight="700" font-size="13.5">${label}</text>
            </svg>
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

function formatParentWithCity(text) {
  const s = String(text || '').trim();
  const m = s.match(/^(.*?)\s*(\([^()]+\))\s*$/);
  if (!m || !m[1]) return `<span>${s}</span>`;
  return `<span>${m[1]}</span><span style="display:block;font-size:0.92em;opacity:0.9;margin-top:0.12rem;">${m[2]}</span>`;
}

export function buildCeremonyInfoCardHtml({ p, invLang, headingFont, groomParents, brideParents, story, groomFull, brideFull, venue, dParts }) {
  return `
    <section class="dark-info-card">
      <div class="spray-overlap-right">${getFloralSpraySvg(p.primary, p.accent, true)}</div>
      <div class="p2-card-kicker" style="font-family:${headingFont};">${invLang === 'en' ? 'CEREMONY INFO' : 'शुभविवाह सोहळा माहिती'}</div>

      <div class="p2-parents-grid" style="align-items:start;">
        <div style="text-wrap:balance;">
          <div style="font-size:0.66rem;opacity:0.72;margin-bottom:0.2rem;">${t(invLang, 'groomFamily')}</div>
          <div style="font-weight:600;line-height:1.42;">${formatParentWithCity(groomParents)}</div>
        </div>
        <div style="text-wrap:balance;">
          <div style="font-size:0.66rem;opacity:0.72;margin-bottom:0.2rem;">${t(invLang, 'brideFamily')}</div>
          <div style="font-weight:600;line-height:1.42;">${formatParentWithCity(brideParents)}</div>
        </div>
      </div>

      <p style="font-size:0.78rem;opacity:0.88;max-width:295px;margin:0 auto 0.9rem;">${story}</p>

      <div style="font-family:${headingFont};font-size:clamp(1.38rem,3.6vw,1.72rem);line-height:1.25;margin-bottom:1.1rem;">
        <div>${groomFull}</div>
        <div style="font-size:1rem;font-style:italic;opacity:0.85;margin:0.15rem 0;display:flex;justify-content:center;">${invLang === 'en' ? '&amp;' : getSwastikSvg(p.accent, 20)}</div>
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
  `;
}

export function buildReceptionCalendarCardHtml({ p, invLang, headingFont, dateIso, dParts, gCalUrl }) {
  return `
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

      <div class="p2-parents-grid" style="max-width:290px;margin:0.5rem auto 0.85rem;">
        <div>
          <div style="font-size:0.62rem;opacity:0.72;">${invLang === 'en' ? 'WELCOME' : 'स्वागत'}</div>
          <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;">${invLang === 'en' ? '05:30 PM' : 'सायं. ०५:३०'}</div>
        </div>
        <div>
          <div style="font-size:0.62rem;opacity:0.72;">${invLang === 'en' ? 'RECEPTION' : 'स्नेहभोजन'}</div>
          <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;">${invLang === 'en' ? '08:00 PM' : 'रात्री ०८:००'}</div>
        </div>
      </div>

      <div style="font-size:0.72rem;opacity:0.8;">${t(invLang, 'countdownTitle')}</div>
      <div id="mp-inline-countdown" style="font-family:${headingFont};font-size:1.05rem;font-weight:500;margin:0.2rem 0 0.75rem;">
        --
      </div>

      ${buildEmbeddedCalendarHtml(dateIso, invLang, p.primary)}

      <div style="margin:0.65rem 0 0.35rem;">
        <a href="${gCalUrl}" target="_blank" rel="noopener" style="font-size:0.76rem;text-decoration:underline;color:#fdebd2;">
          📆 ${t(invLang, 'addToCalendar')}
        </a>
      </div>
      <button type="button" id="mp-confirm-rsvp-btn" class="p2-white-pill">
        ${invLang === 'en' ? 'CONFIRM ATTENDANCE' : 'उपस्थिती नोंदवा'}
      </button>
    </section>
  `;
}

export function openRsvpModalDialog({ p, invLang, groomFull, brideFull, guestName = '' }) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  const pairJoin = invLang === 'en' ? '&amp;' : 'आणि';
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="mp-rsvp-modal-bg">
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="mp-rsvp-modal-title">
        <button type="button" id="mp-close-rsvp" aria-label="Close" style="position:absolute;top:0.9rem;right:1rem;background:none;border:none;font-size:1.35rem;cursor:pointer;color:var(--mp-text);">×</button>
        <h3 id="mp-rsvp-modal-title" style="margin:0 0 0.25rem;font-family:var(--font-editorial);font-size:1.55rem;color:${p.primary};">
          ${t(invLang, 'rsvpTitle')}
        </h3>
        <p class="text-muted" style="font-size:0.85rem;margin:0 0 1rem;">${groomFull} ${pairJoin} ${brideFull}</p>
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
