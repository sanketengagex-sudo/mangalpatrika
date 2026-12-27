// Templates Gallery (with Instant Search + Collection Filters) & Template Detail View
import { COLLECTIONS, TEMPLATES, getTemplateBySlug } from '../templates-data.js';
import { renderTemplateGridCard, renderTemplateMiniArtwork } from '../components/invitation-renderer.js';
import { store } from '../store.js';

export function renderTemplatesGalleryPage(container) {
  const lang = store.state.lang;
  let activeCollection = 'all';
  let searchQuery = '';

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
        tpl.colorTag.toLowerCase().includes(q);
      return matchCol && matchSearch;
    });

    const gridEl = container.querySelector('#mp-tpl-grid');
    const countEl = container.querySelector('#mp-tpl-count');
    if (countEl) {
      countEl.textContent = lang === 'en'
        ? `Showing ${filtered.length} of ${TEMPLATES.length} templates`
        : `${TEMPLATES.length} पैकी ${filtered.length} टेम्पलेट्स`;
    }
    if (gridEl) {
      gridEl.innerHTML = filtered.length
        ? filtered.map((tpl) => renderTemplateGridCard(tpl, lang, true)).join('')
        : `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--mp-text-muted);">
             ${lang === 'en' ? 'No templates match your search.' : 'या शोधासाठी कोणतेही टेम्पलेट आढळले नाही.'}
           </div>`;
    }
  }

  container.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="badge badge-soft" style="margin-bottom:0.6rem;">🪷 ${TEMPLATES.length} Cultural Designs</span>
          <h1 class="section-title">
            ${lang === 'en' ? 'Indian Wedding ' : 'भारतीय लग्नपत्रिका '}
            <span class="script-accent">${lang === 'en' ? 'Invitation Templates' : 'टेम्पलेट्स संग्रह'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? 'Hover any card to preview live interactive demo or customize immediately without signing up.'
              : 'कोणत्याही कार्डवर जाऊन लाइव्ह डेमो पहा किंवा लगेच स्वतःची पत्रिका बनवायला सुरुवात करा.'}
          </p>
        </div>

        <!-- Instant Filter & Search Bar (Direct upgrade over ChungDoi's static gallery) -->
        <div class="filter-bar">
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;align-items:center;">
            <input type="search" id="mp-tpl-search" class="form-input" style="max-width:340px;"
              placeholder="${lang === 'en' ? 'Search Paithani, Rajwada, Lotus, Gold...' : 'शोधा: पैठणी, राजवाडा, हळद, गोल्ड...'}" />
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

        <!-- ChungDoi-style Bottom Collections Pills + CTA Cards -->
        <div class="studio-panel" style="margin-top:3rem;text-align:center;">
          <h2 style="margin:0 0 0.4rem;font-size:1.35rem;">
            ${lang === 'en' ? 'Browse by Cultural Collection' : 'सांस्कृतिक संग्रहानुसार निवडा'}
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
            <a href="#/create" class="btn btn-primary">✨ ${lang === 'en' ? 'Create Your Patrika Free' : 'मोफत मंगलपत्रिका तयार करा'}</a>
            <a href="#/pricing" class="btn btn-outline">${lang === 'en' ? 'View Pricing & Features' : 'किंमत व सुविधा पहा'}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  renderGrid();

  container.querySelector('#mp-tpl-search')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderGrid();
  });

  const chips = container.querySelectorAll('#mp-col-chips .filter-chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCollection = chip.dataset.col;
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderGrid();
    });
  });

  container.querySelectorAll('[data-col-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCollection = btn.dataset.colJump;
      chips.forEach((c) => {
        c.classList.toggle('active', c.dataset.col === activeCollection);
      });
      renderGrid();
      window.scrollTo({ top: 180, behavior: 'smooth' });
    });
  });
}

export function renderTemplateDetailPage(container, slug) {
  const lang = store.state.lang;
  const tpl = getTemplateBySlug(slug);
  const related = TEMPLATES.filter((tItem) => tItem.slug !== tpl.slug).slice(0, 3);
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
              <span class="badge badge-primary">${lang === 'en' ? tpl.badgeEn : tpl.badgeMr}</span>
              <span class="badge badge-soft">${tpl.colorTag}</span>
            </div>
            <h1 class="section-title" style="text-align:left;margin-bottom:0.4rem;">${title}</h1>
            <p class="text-muted" style="font-size:1rem;margin-bottom:1.25rem;">
              ${lang === 'en' ? tpl.sample.storyEn : tpl.sample.storyMr}
            </p>

            <!-- Color Swatches -->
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
                ✏️ ${lang === 'en' ? 'Customize This Template' : 'या डिझाइनमध्ये पत्रिका बनवा'}
              </a>
              <a href="#/demo/${tpl.slug}" class="btn btn-outline btn-lg">
                👁️ ${lang === 'en' ? 'Open Interactive Demo' : 'लाइव्ह डेमो पहा'}
              </a>
            </div>

            <div class="studio-panel">
              <h3 style="margin:0 0 0.75rem;font-size:1rem;">${lang === 'en' ? 'Included Interactive Sections' : 'या टेम्पलेटमधील समाविष्ट फीचर्स'}</h3>
              <ul style="margin:0;padding-left:1.15rem;display:grid;gap:0.4rem;font-size:0.9rem;color:var(--mp-text-muted);">
                <li>${lang === 'en' ? 'Royal Wax-Seal Envelope Opening Animation' : 'शाही लिफाफा व सील उघडण्याचे अ‍ॅनिमेशन'}</li>
                <li>${lang === 'en' ? 'Bilingual Marathi & English Switcher' : 'मराठी आणि English द्विभाषिक पर्याय'}</li>
                <li>${lang === 'en' ? 'Haldi, Mehendi, Sangeet, Muhurat & Reception Timeline' : 'हळद, मेहंदी, संगीत, मुहूर्त आणि रिसेप्शन वेळापत्रक'}</li>
                <li>${lang === 'en' ? '3D Flip Photo Gallery + Live Countdown + Calendar' : '३D फोटो गॅलरी + लाइव्ह काउंटडाउन + कॅलेंडर'}</li>
                <li>${lang === 'en' ? 'RSVP Form, AI Guestbook & UPI Aher Gift Box' : 'RSVP फॉर्म, AI शुभेच्छा वही आणि UPI अहेर बॉक्स'}</li>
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
