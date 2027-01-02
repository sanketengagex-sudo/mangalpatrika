// 124-Template Gallery (5-Col ChungDoi Grid + Instant Filter/Search + Progressive Load) & Detail View
import { COLLECTIONS, TEMPLATES, getTemplateBySlug } from '../templates-data.js';
import { renderTemplateGridCard, renderTemplateMiniArtwork } from '../components/invitation-renderer.js';
import { store } from '../store.js';

export function renderTemplatesGalleryPage(container) {
  const lang = store.state.lang;
  let activeCollection = 'all';
  let searchQuery = '';
  let visibleLimit = 35;

  function renderGrid() {
    const filtered = TEMPLATES.filter((tpl) => {
      const matchCol =
        activeCollection === 'all' ||
        tpl.collection === activeCollection ||
        tpl.tags.includes(activeCollection);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        tpl.nameMr.toLowerCase().includes(q) ||
        tpl.nameEn.toLowerCase().includes(q) ||
        tpl.slug.toLowerCase().includes(q) ||
        tpl.colorTag.toLowerCase().includes(q);
      return matchCol && matchSearch;
    });

    const visibleItems = filtered.slice(0, visibleLimit);
    const gridEl = container.querySelector('#mp-tpl-grid');
    const countEl = container.querySelector('#mp-tpl-count');
    const moreWrap = container.querySelector('#mp-tpl-more-wrap');

    if (countEl) {
      countEl.textContent = lang === 'en'
        ? `Showing ${visibleItems.length} of ${filtered.length} templates (Total ${TEMPLATES.length})`
        : `${filtered.length} पैकी ${visibleItems.length} टेम्पलेट्स (एकूण ${TEMPLATES.length})`;
    }
    if (gridEl) {
      gridEl.innerHTML = visibleItems.length
        ? visibleItems.map((tpl) => renderTemplateGridCard(tpl, lang, true)).join('')
        : `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--mp-text-muted);">
             ${lang === 'en' ? 'No templates match your search.' : 'या शोधासाठी कोणतेही टेम्पलेट आढळले नाही.'}
           </div>`;
    }
    if (moreWrap) {
      moreWrap.style.display = filtered.length > visibleLimit ? 'flex' : 'none';
    }
  }

  container.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="badge badge-soft" style="margin-bottom:0.6rem;">🪷 ${TEMPLATES.length} ${lang === 'en' ? 'Handcrafted Designs' : 'शाही व आधुनिक डिझाइन्स'}</span>
          <h1 class="section-title">
            ${lang === 'en' ? 'Wedding ' : 'लग्नपत्रिका '}
            <span class="script-accent">${lang === 'en' ? 'Invitation Templates' : 'टेम्पलेट्स संग्रह'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? 'All 112 ChungDoi styles + 12 Indian Marathi originals. Hover to preview live demo or customize instantly.'
              : 'ChungDoi मधील सर्व ११२ डिझाइन्स व १२ विशेष भारतीय मराठी टेम्पलेट्स — एकूण १२४ डिझाइन्स एकाच ठिकाणी!'}
          </p>
        </div>

        <!-- Cross-link to Separate ₹999+ Premium Video Invitations Section -->
        <div class="studio-panel" style="margin-bottom:1.25rem;border:1.5px solid var(--mp-gold);background:var(--mp-gold-soft);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
          <div style="font-size:0.88rem;">
            <strong style="color:var(--mp-primary);">🎬 ${lang === 'en' ? 'Looking for Animated Video, 3D Palace, Caricature or AI Cartoon Invites?' : 'कॅरिकेचर, ३D महाल किंवा AI कार्टून व्हिडिओ पत्रिका हव्या आहेत का?'}</strong>
            <span class="text-muted"> — ${lang === 'en' ? 'Starting from ₹999/- per template in our Premium Video Section.' : 'स्वतंत्र प्रीमियम विभागात प्रति टेम्पलेट ₹९९९/- पासून उपलब्ध!'}</span>
          </div>
          <a href="#/premium" class="btn btn-royal btn-sm">🎬 ${lang === 'en' ? 'Open ₹999+ Video Samples →' : '₹९९९+ व्हिडिओ सॅम्पल पहा →'}</a>
        </div>

        <!-- Instant Search & 14 Collection Filter Chips -->
        <div class="filter-bar">
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;align-items:center;">
            <input type="search" id="mp-tpl-search" class="form-input" style="max-width:360px;"
              placeholder="${lang === 'en' ? 'Search Minimalism, Mahal, Mandap, Qasr, Paithani...' : 'शोधा: पैठणी, महल, मंडप, मिनिमलिझम, कसर...'}" />
            <span id="mp-tpl-count" class="text-muted" style="font-size:0.86rem;font-weight:700;"></span>
          </div>
          <div class="filter-chips" id="mp-col-chips">
            ${COLLECTIONS.map((col) => `
              <button type="button" class="filter-chip ${col.id === 'all' ? 'active' : ''}" data-col="${col.id}">
                ${lang === 'en' ? col.nameEn : col.nameMr}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="templates-grid" id="mp-tpl-grid"></div>

        <!-- Progressive Load More / Show All -->
        <div id="mp-tpl-more-wrap" style="display:none;justify-content:center;gap:0.85rem;margin-top:2rem;">
          <button type="button" id="mp-load-more-btn" class="btn btn-primary">
            ${lang === 'en' ? 'Load More Templates (+35)' : 'आणखी टेम्पलेट्स पहा (+३५)'}
          </button>
          <button type="button" id="mp-load-all-btn" class="btn btn-outline">
            ${lang === 'en' ? `Show All (${TEMPLATES.length})` : `सर्व पहा (${TEMPLATES.length})`}
          </button>
        </div>

        <!-- Bottom Collections Index -->
        <div class="studio-panel" style="margin-top:3rem;text-align:center;">
          <h2 style="margin:0 0 0.4rem;font-size:1.35rem;">
            ${lang === 'en' ? 'Browse by Cultural & Color Collection' : 'रंग व सांस्कृतिक संग्रहानुसार निवडा'}
          </h2>
          <p class="text-muted" style="font-size:0.9rem;margin:0 0 1.1rem;">
            ${lang === 'en'
              ? 'Each design adapts your wedding details automatically without retyping.'
              : 'प्रत्येक डिझाइनमध्ये तुमचा लग्नाचा तपशील पुन्हा टाईप न करता आपोआप बसतो.'}
          </p>
          <div class="filter-chips" style="justify-content:center;" id="mp-bottom-cols">
            ${COLLECTIONS.filter((c) => c.id !== 'all').map((col) => `
              <button type="button" class="filter-chip" data-col-jump="${col.id}">
                🪷 ${lang === 'en' ? col.nameEn : col.nameMr}
              </button>
            `).join('')}
          </div>
          <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.85rem;justify-content:center;">
            <a href="#/create" class="btn btn-primary">✨ ${lang === 'en' ? 'Buy & Customize (₹499)' : '₹४९९ मध्ये पत्रिका तयार करा'}</a>
            <a href="#/pricing" class="btn btn-outline">${lang === 'en' ? 'View Pricing & Features' : 'किंमत व सुविधा पहा'}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  renderGrid();

  container.querySelector('#mp-tpl-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    visibleLimit = 45;
    renderGrid();
  });

  const chips = container.querySelectorAll('#mp-col-chips .filter-chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCollection = chip.dataset.col;
      visibleLimit = 45;
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderGrid();
    });
  });

  container.querySelector('#mp-load-more-btn')?.addEventListener('click', () => {
    visibleLimit += 35;
    renderGrid();
  });

  container.querySelector('#mp-load-all-btn')?.addEventListener('click', () => {
    visibleLimit = TEMPLATES.length;
    renderGrid();
  });

  container.querySelectorAll('[data-col-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCollection = btn.dataset.colJump;
      visibleLimit = 45;
      chips.forEach((c) => c.classList.toggle('active', c.dataset.col === activeCollection));
      renderGrid();
      window.scrollTo({ top: 180, behavior: 'smooth' });
    });
  });
}

export function renderTemplateDetailPage(container, slug) {
  const lang = store.state.lang;
  const tpl = getTemplateBySlug(slug);
  const sameCol = TEMPLATES.filter((tItem) => tItem.slug !== tpl.slug && (tItem.collection === tpl.collection || tItem.tags.includes(tpl.collection)));
  const related = (sameCol.length >= 4 ? sameCol : TEMPLATES.filter((tItem) => tItem.slug !== tpl.slug)).slice(0, 4);
  const title = lang === 'en' ? tpl.nameEn : tpl.nameMr;

  container.innerHTML = `
    <section class="section">
      <div class="container">
        <div style="margin-bottom:1.25rem;font-size:0.86rem;color:var(--mp-text-muted);">
          <a href="#/">${lang === 'en' ? 'Home' : 'मुख्यपृष्ठ'}</a> /
          <a href="#/templates">${lang === 'en' ? 'Templates' : 'टेम्पलेट्स'}</a> /
          <strong style="color:var(--mp-primary);">${title}</strong>
        </div>

        <div class="split-grid" style="align-items:start;">
          <div style="display:flex;justify-content:center;">
            <div class="phone-frame" style="width:280px;height:510px;transform:none;">
              <div class="phone-notch"></div>
              <div class="phone-screen" style="overflow-y:auto;">
                ${renderTemplateMiniArtwork(tpl, null, lang, false)}
              </div>
            </div>
          </div>

          <div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              ${(lang === 'en' ? tpl.badgeEn : tpl.badgeMr) ? `<span class="badge badge-primary">${lang === 'en' ? tpl.badgeEn : tpl.badgeMr}</span>` : ''}
              <span class="badge badge-soft">${tpl.colorTag}</span>
            </div>
            <h1 class="section-title" style="text-align:left;margin-bottom:0.4rem;">${title}</h1>
            <p class="text-muted" style="font-size:1rem;margin-bottom:1.25rem;">
              ${lang === 'en' ? tpl.sample.storyEn : tpl.sample.storyMr}
            </p>

            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:1.5rem;">
              <span style="font-size:0.84rem;font-weight:700;color:var(--mp-text-muted);">
                ${lang === 'en' ? 'Color Palette:' : 'रंगसंगती:'}
              </span>
              ${[tpl.palette.primary, tpl.palette.accent, tpl.palette.bg].map((hex) => `
                <span title="${hex}" style="width:24px;height:24px;border-radius:50%;background:${hex};border:2px solid var(--mp-border);display:inline-block;"></span>
              `).join('')}
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.85rem;margin-bottom:1.75rem;">
              <a href="#/create?template=${tpl.slug}" class="btn btn-primary btn-lg">
                💳 ${lang === 'en' ? 'Buy & Customize (₹499)' : 'हे टेम्पलेट ₹४९९ मध्ये खरेदी करा'}
              </a>
              <a href="#/demo/${tpl.slug}" class="btn btn-outline btn-lg">
                👁️ ${lang === 'en' ? 'Open Interactive Demo' : 'लाइव्ह डेमो पहा'}
              </a>
            </div>

            <div class="studio-panel">
              <h3 style="margin:0 0 0.75rem;font-size:1rem;">${lang === 'en' ? 'Included Interactive Sections' : 'या टेम्पलेटमधील समाविष्ट फीचर्स'}</h3>
              <ul style="margin:0;padding-left:1.15rem;display:grid;gap:0.4rem;font-size:0.9rem;color:var(--mp-text-muted);">
                <li>${lang === 'en' ? 'Closed Envelope Gate with Floral Sprays & Heart Emblem' : 'फुलांच्या सजावटीसह शाही लिफाफा गेट'}</li>
                <li>${lang === 'en' ? 'Bilingual Marathi & English Switcher' : 'शुद्ध मराठी आणि इंग्रजी द्विभाषिक पर्याय'}</li>
                <li>${lang === 'en' ? '9-Photo 3D Coverflow Gallery & Custom Music Upload' : '९-फोटो ३D गॅलरी व आवडते संगीत अपलोड'}</li>
                <li>${lang === 'en' ? 'Monday-First Heart Calendar, Schedule & Embedded Map' : 'सोमवार-प्रथम हृदय दिनदर्शिका, वेळापत्रक व थेट नकाशा'}</li>
                <li>${lang === 'en' ? 'RSVP Modal, AI Guestbook & Dual Groom/Bride QR Aher' : 'उपस्थिती नोंदणी, शुभेच्छा वही व वर-वधू दोन्ही QR आहेर'}</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="margin-top:3.5rem;">
          <h2 class="section-title" style="font-size:1.5rem;margin-bottom:1.25rem;">
            ${lang === 'en' ? 'Related Wedding Templates' : 'अशीच आणखी सुंदर टेम्पलेट्स'}
          </h2>
          <div class="templates-grid">
            ${related.map((r) => renderTemplateGridCard(r, lang, false)).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}
