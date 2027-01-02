// Premium Video, 3D Palace Walkthrough, Caricature & AI Cartoon Invitations (#/premium) — Starts ₹999/-
import { PREMIUM_CATEGORIES, PREMIUM_VIDEO_TEMPLATES, getPremiumTemplateBySlug } from '../premium-videos-data.js';
import { patrikaAudio } from '../audio.js';
import { authOrders } from '../auth-orders.js';
import { store, showToast } from '../store.js';

function getSceneSvgBackdrop(item, sceneIdx) {
  const { bg, primary, accent, gold } = item.palette;
  const isDark = item.category === '3d-walkthrough' || item.slug === 'portfolio-dark-palace-jaali' || item.slug === 'portfolio-leather-gold-book' || item.slug === 'ai-wooden-studded-gate-p4';
  const strokeMain = isDark ? gold : primary;

  if (item.revealStyle === '3d-courtyard' || item.revealStyle === '3d-violet-palace') {
    return `
      <svg viewBox="0 0 270 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;">
        <defs>
          <radialGradient id="cg-${item.slug}-${sceneIdx}" cx="50%" cy="34%" r="72%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
            <stop offset="65%" stop-color="${bg}"/>
            <stop offset="100%" stop-color="#060919"/>
          </radialGradient>
        </defs>
        <rect width="270" height="480" fill="url(#cg-${item.slug}-${sceneIdx})"/>
        <circle cx="135" cy="86" r="${sceneIdx % 2 === 0 ? 52 : 64}" fill="${gold}" opacity="0.13"/>
        <path d="M18 470 L18 190 Q135 55 252 190 L252 470 Z" fill="none" stroke="${gold}" stroke-width="2" opacity="0.8"/>
        <path d="M38 470 L38 205 Q135 88 232 205 L232 470 Z" fill="none" stroke="${gold}" stroke-width="1" stroke-dasharray="4 4" opacity="0.55"/>
        <path d="M90 120 L135 45 L180 120 M135 30 L135 65" stroke="${gold}" stroke-width="1.8" fill="none" opacity="0.8"/>
        <ellipse cx="135" cy="430" rx="95" ry="18" fill="${accent}" opacity="0.22"/>
        <ellipse cx="135" cy="430" rx="60" ry="9" fill="${gold}" opacity="0.28"/>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 270 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;">
      <rect width="270" height="480" fill="${bg}"/>
      <path d="M14 466 L14 148 Q135 36 256 148 L256 466 Z" fill="none" stroke="${gold}" stroke-width="2" opacity="0.8"/>
      <path d="M26 456 L26 156 Q135 54 244 156 L244 456 Z" fill="none" stroke="${strokeMain}" stroke-width="1" opacity="0.35"/>
      <circle cx="52" cy="80" r="18" fill="${accent}" opacity="0.16"/>
      <circle cx="218" cy="80" r="18" fill="${accent}" opacity="0.16"/>
      <path d="M40 30 Q52 60 40 90 M230 30 Q218 60 230 90" stroke="${gold}" stroke-width="1.5" fill="none" opacity="0.7"/>
      <circle cx="135" cy="52" r="14" fill="none" stroke="${gold}" stroke-width="1.4" opacity="0.75"/>
    </svg>
  `;
}

function getCenterMotifHtml(item, sceneIdx) {
  const { primary, accent, gold } = item.palette;
  if (sceneIdx === 0) {
    if (item.deityType === 'shiv') {
      return `
        <div class="reel-motif-badge" style="border-color:${gold};color:${primary};">
          <div style="font-size:2.1rem;line-height:1;">🔱</div>
          <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.06em;margin-top:0.2rem;">ॐ नमः शिवाय</div>
        </div>
      `;
    }
    if (item.deityType === 'kalash') {
      return `
        <div class="reel-motif-badge" style="border-color:${gold};color:${primary};">
          <div style="font-size:2.1rem;line-height:1;">🪔</div>
          <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.06em;margin-top:0.2rem;">मंगल कलश</div>
        </div>
      `;
    }
    return `
      <div class="reel-motif-badge" style="border-color:${gold};color:${primary};">
        <div style="font-size:2.1rem;line-height:1;">${item.deityType === 'ai-ganesh' ? '🪷🐘' : '🙏'}</div>
        <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.06em;margin-top:0.2rem;">॥ श्री गणेशाय नमः ॥</div>
      </div>
    `;
  }
  if (sceneIdx === 2) {
    // Illustrated Couple Caricature Emblem
    return `
      <svg viewBox="0 0 140 86" width="128" height="78" style="margin:0.15rem auto;display:block;">
        <circle cx="48" cy="30" r="14" fill="${gold}" opacity="0.9"/>
        <path d="M28 74 C28 52 68 52 68 74 Z" fill="${primary}" opacity="0.92"/>
        <circle cx="92" cy="32" r="13" fill="#f5b841" opacity="0.95"/>
        <path d="M72 74 C72 52 112 52 112 74 Z" fill="${accent}" opacity="0.9"/>
        <path d="M62 28 Q70 20 78 28" stroke="${gold}" stroke-width="2" fill="none"/>
        <text x="70" y="20" text-anchor="middle" font-size="11" fill="${gold}">❦</text>
      </svg>
    `;
  }
  return `
    <div style="font-size:1.7rem;margin:0.2rem 0;">${sceneIdx === 1 ? '💌' : '✨'}</div>
  `;
}

export function renderPremiumPosterArt(item, lang = 'mr', showPlayBadge = true) {
  const { primary, accent, gold } = item.palette;
  const isDark = item.category === '3d-walkthrough' || item.slug === 'portfolio-dark-palace-jaali' || item.slug === 'portfolio-leather-gold-book' || item.slug === 'ai-wooden-studded-gate-p4';
  const textCol = isDark ? '#fef3c7' : primary;
  const s0 = item.scenes[0];

  return `
    <div class="video-poster-stage" style="color:${textCol};">
      ${getSceneSvgBackdrop(item, 0)}
      <div class="reel-floating-petals" aria-hidden="true">
        <span>🌸</span><span>✨</span><span>🌼</span>
      </div>
      <div class="video-poster-top-tags">
        <span class="reel-code-pill">${item.code}</span>
        <span class="reel-dur-pill">🎬 ${item.duration}</span>
      </div>
      <div class="video-poster-center">
        ${getCenterMotifHtml(item, 0)}
        <div style="font-size:0.68rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;opacity:0.88;margin-top:0.35rem;">
          ${lang === 'en' ? s0.tagEn : s0.tagMr}
        </div>
        <div style="font-family:'Tiro Devanagari Marathi','Cinzel',serif;font-size:0.88rem;font-weight:700;line-height:1.35;margin:0.35rem 0;">
          ${lang === 'en' ? s0.titleEn : s0.titleMr}
        </div>
        <div style="width:46px;height:1.5px;background:${gold};margin:0.35rem auto;"></div>
        <div style="font-size:0.74rem;font-weight:700;color:${isDark ? '#fde68a' : accent};">
          ${lang === 'en' ? 'Aditya ❤ Priya' : 'आदित्य ❤️ प्रिया'}
        </div>
      </div>
      ${showPlayBadge ? `
        <div class="reel-play-overlay-btn" title="${lang === 'en' ? 'Play Animated Video Sample' : 'अ‍ॅनिमेटेड व्हिडिओ नमुना पहा'}">
          ▶
        </div>
      ` : ''}
      <div class="video-poster-price-ribbon">
        ${lang === 'en' ? `₹${item.price}/-` : `₹${item.price}/- पासून`}
      </div>
    </div>
  `;
}

export function renderPremiumVideosPage(container) {
  const lang = store.state.lang;
  const cfg = authOrders.getSettings();
  const baseStart = Number(cfg.premiumBasePrice) || 999;
  let activeCat = 'all';
  let searchQ = '';
  let playerTimer = null;

  function stopPlayerTimer() {
    if (playerTimer) {
      clearInterval(playerTimer);
      playerTimer = null;
    }
  }

  function openAnimatedVideoModal(item) {
    stopPlayerTimer();
    document.getElementById('mp-video-player-modal')?.remove();

    const scenes = item.scenes;
    let sceneIdx = 0;
    let isPlaying = true;
    const isDark = item.category === '3d-walkthrough' || item.slug === 'portfolio-dark-palace-jaali' || item.slug === 'portfolio-leather-gold-book' || item.slug === 'ai-wooden-studded-gate-p4';
    const textCol = isDark ? '#fef3c7' : item.palette.primary;

    const modal = document.createElement('div');
    modal.id = 'mp-video-player-modal';
    modal.className = 'reel-modal-backdrop';
    modal.innerHTML = `
      <div class="reel-modal-shell">
        <div class="reel-modal-header">
          <div>
            <span class="badge badge-gold">${item.code} · ${item.aspect}</span>
            <h3 style="margin:0.25rem 0 0;font-size:1rem;color:#fff;">
              ${lang === 'en' ? item.nameEn : item.nameMr}
            </h3>
          </div>
          <button type="button" id="reel-modal-close" class="btn btn-ghost btn-sm" style="color:#fff;font-size:1.1rem;">✕</button>
        </div>

        <div class="reel-stage-9x16" id="reel-stage-box" style="color:${textCol};"></div>

        <div class="reel-player-controls">
          <div style="display:flex;gap:0.45rem;align-items:center;">
            <button type="button" id="reel-play-pause" class="btn btn-primary btn-sm">⏸ ${lang === 'en' ? 'Pause' : 'थांबवा'}</button>
            <button type="button" id="reel-prev-scene" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">⏮</button>
            <button type="button" id="reel-next-scene" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">⏭</button>
            <button type="button" id="reel-music-btn" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">🎵 ${lang === 'en' ? 'Music' : 'संगीत'}</button>
          </div>
          <a href="#/create?premium=${item.slug}" id="reel-book-cta" class="btn btn-primary btn-sm" style="background:linear-gradient(135deg,#c9972c,#a67518);color:#1a090d;">
            💳 ${lang === 'en' ? `Order This Video (₹${item.price}/-)` : `₹${item.price}/- मध्ये बुक करा`}
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    function renderScene() {
      const stage = modal.querySelector('#reel-stage-box');
      if (!stage) return;
      const sc = scenes[sceneIdx];
      const coupleGroom = lang === 'en' ? (store.state.custom.groomEn || 'Aditya Rajesh Deshmukh') : (store.state.custom.groomMr || 'आदित्य राजेश देशमुख');
      const coupleBride = lang === 'en' ? (store.state.custom.brideEn || 'Priya Vivek Kulkarni') : (store.state.custom.brideMr || 'प्रिया विवेक कुलकर्णी');
      const dateStr = lang === 'en' ? (store.state.custom.dateDisplayEn || 'Sunday, 14 Feb 2027') : (store.state.custom.dateDisplayMr || 'रविवार, १४ फेब्रुवारी २०२७');
      const venueStr = lang === 'en' ? (store.state.custom.venueEn || 'Royal Heritage Palace') : (store.state.custom.venueMr || 'रॉयल पॅलेस लॉन्स, पुणे');

      stage.innerHTML = `
        ${getSceneSvgBackdrop(item, sceneIdx)}
        <div class="reel-floating-petals" aria-hidden="true">
          <span>🌸</span><span>✨</span><span>🌺</span><span>🌼</span>
        </div>
        <div class="reel-timeline-bars">
          ${scenes.map((_, idx) => `
            <div class="reel-bar-track">
              <div class="reel-bar-fill ${idx < sceneIdx ? 'done' : idx === sceneIdx ? 'active' : ''}"></div>
            </div>
          `).join('')}
        </div>
        <div class="reel-scene-body" key="${sceneIdx}">
          <span class="reel-scene-step">${lang === 'en' ? `Scene ${sceneIdx + 1} / ${scenes.length}` : `दृश्य ${sceneIdx + 1} / ${scenes.length}`} · ${item.duration}</span>
          ${getCenterMotifHtml(item, sceneIdx)}
          <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;opacity:0.9;margin-top:0.4rem;">
            ${lang === 'en' ? sc.tagEn : sc.tagMr}
          </div>
          <h4 style="font-family:'Tiro Devanagari Marathi','Cinzel',serif;font-size:1.25rem;line-height:1.35;margin:0.45rem 0 0.5rem;">
            ${lang === 'en' ? sc.titleEn : sc.titleMr}
          </h4>
          <div style="width:64px;height:2px;background:${item.palette.gold};margin:0.4rem auto 0.65rem;"></div>
          <div style="font-size:0.98rem;font-weight:800;">
            ${coupleGroom}<br/>
            <span style="color:${item.palette.gold};font-size:0.86rem;">卐 ${lang === 'en' ? '&' : 'आणि'} 卐</span><br/>
            ${coupleBride}
          </div>
          <div style="font-size:0.78rem;opacity:0.92;margin-top:0.65rem;line-height:1.45;">
            📅 ${dateStr}<br/>📍 ${venueStr}
          </div>
        </div>
      `;
    }

    renderScene();

    function startTicker() {
      stopPlayerTimer();
      playerTimer = setInterval(() => {
        if (!isPlaying) return;
        sceneIdx = (sceneIdx + 1) % scenes.length;
        renderScene();
      }, 3200);
    }
    startTicker();

    const closeModal = () => {
      stopPlayerTimer();
      patrikaAudio.stop();
      modal.remove();
    };

    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    modal.querySelector('#reel-modal-close')?.addEventListener('click', closeModal);
    modal.querySelector('#reel-book-cta')?.addEventListener('click', () => {
      stopPlayerTimer();
      patrikaAudio.stop();
      modal.remove();
    });
    modal.querySelector('#reel-play-pause')?.addEventListener('click', (e) => {
      isPlaying = !isPlaying;
      e.target.textContent = isPlaying
        ? (lang === 'en' ? '⏸ Pause' : '⏸ थांबवा')
        : (lang === 'en' ? '▶ Play' : '▶ सुरू करा');
    });
    modal.querySelector('#reel-prev-scene')?.addEventListener('click', () => {
      sceneIdx = (sceneIdx - 1 + scenes.length) % scenes.length;
      renderScene();
    });
    modal.querySelector('#reel-next-scene')?.addEventListener('click', () => {
      sceneIdx = (sceneIdx + 1) % scenes.length;
      renderScene();
    });
    modal.querySelector('#reel-music-btn')?.addEventListener('click', async (e) => {
      const on = await patrikaAudio.toggle();
      e.target.textContent = on ? '🔊 On' : `🎵 ${lang === 'en' ? 'Music' : 'संगीत'}`;
    });
  }

  function renderGrid() {
    const q = searchQ.trim().toLowerCase();
    const filtered = PREMIUM_VIDEO_TEMPLATES.filter((item) => {
      const matchCat = activeCat === 'all' || item.category === activeCat;
      const matchQ =
        !q ||
        item.nameMr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.descMr.toLowerCase().includes(q) ||
        item.descEn.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const gridEl = container.querySelector('#mp-premium-grid');
    const countEl = container.querySelector('#mp-prem-count');
    if (countEl) {
      countEl.textContent = lang === 'en'
        ? `Showing ${filtered.length} Premium Video Samples (Starts ₹${baseStart}/-)`
        : `${filtered.length} प्रीमियम व्हिडिओ सॅम्पल्स (सुरुवात ₹${baseStart}/- पासून)`;
    }
    if (!gridEl) return;

    gridEl.innerHTML = filtered.length
      ? filtered.map((item) => `
        <article class="video-poster-card">
          <div class="video-poster-frame" data-play-video="${item.slug}">
            ${renderPremiumPosterArt(item, lang, true)}
          </div>
          <div class="video-card-info">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.35rem;">
              <span class="badge badge-gold">${lang === 'en' ? item.badgeEn : item.badgeMr}</span>
              <strong style="color:var(--mp-primary);font-size:0.98rem;">₹${item.price}/-</strong>
            </div>
            <h3 style="margin:0 0 0.35rem;font-size:0.98rem;line-height:1.35;">
              ${lang === 'en' ? item.nameEn : item.nameMr}
            </h3>
            <p class="text-muted" style="font-size:0.8rem;line-height:1.48;margin:0 0 0.75rem;">
              ${lang === 'en' ? item.descEn : item.descMr}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:auto;">
              <button type="button" class="btn btn-outline btn-sm" style="flex:1;" data-play-video="${item.slug}">
                ▶ ${lang === 'en' ? 'Play Sample' : 'सॅम्पल पहा'}
              </button>
              <a href="#/create?premium=${item.slug}" class="btn btn-primary btn-sm" style="flex:1;">
                💳 ${lang === 'en' ? `Book ₹${item.price}` : `₹${item.price} बुक करा`}
              </a>
            </div>
          </div>
        </article>
      `).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:3rem;" class="text-muted">
           ${lang === 'en' ? 'No video templates match your search.' : 'या शोधासाठी कोणताही व्हिडिओ सॅम्पल सापडला नाही.'}
         </div>`;

    gridEl.querySelectorAll('[data-play-video]').forEach((el) => {
      el.addEventListener('click', () => {
        const chosen = getPremiumTemplateBySlug(el.dataset.playVideo);
        openAnimatedVideoModal(chosen);
      });
    });
  }

  container.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="badge badge-gold" style="margin-bottom:0.65rem;">
            🎬 ${lang === 'en' ? `Premium Video Collection • Starts ₹${baseStart}/- per template` : `प्रीमियम व्हिडिओ संग्रह • प्रति टेम्पलेट ₹${baseStart}/- पासून सुरू`}
          </span>
          <h1 class="section-title">
            ${lang === 'en' ? 'Caricature, 3D Palace & AI Cartoon ' : 'कॅरिकेचर, ३D महाल व AI कार्टून '}
            <span class="script-accent">${lang === 'en' ? 'Video Invitations' : 'व्हिडिओ आमंत्रण सॅम्पल्स'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? `Vertical 9:16 WhatsApp & Instagram Reel wedding videos crafted with caricatures, 3D palace CGI walkthroughs, temple gates & AI cartoon Ganesha/Shiv openings — starting at ₹${baseStart}/- per template.`
              : `WhatsApp व Reels साठी खास उभ्या (9:16) आकारातले कार्टून कॅरिकेचर, ३D महाल वॉकथ्रू, मंदिराचे उघडणारे दार आणि AI बाळगणेश/शिव व्हिडिओ आमंत्रणे — प्रति टेम्पलेट ₹${baseStart}/- पासून पुढे!`}
          </p>
        </div>

        <!-- Highlights Bar comparing ₹499 Web Card vs ₹999+ Premium Video Section -->
        <div class="studio-panel" style="margin-bottom:1.5rem;border:1.5px solid var(--mp-gold);background:linear-gradient(135deg, rgba(201,151,44,0.12), rgba(107,18,40,0.04));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
          <div style="font-size:0.88rem;line-height:1.55;">
            <strong style="color:var(--mp-primary);font-size:0.96rem;">
              ✨ ${lang === 'en' ? `4 Premium Video Styles Included (₹${baseStart}/- to ₹1,499/-)` : `४ विशेष व्हिडिओ प्रकार उपलब्ध (₹${baseStart}/- ते ₹१,४९९/- पर्यंत)`}
            </strong><br/>
            <span class="text-muted">
              ${lang === 'en'
                ? '1) With Caricature (₹999+) · 2) Royal Caricature Stories (₹1,099+) · 3) 3D CGI Palace Walkthrough (₹1,499/-) · 4) AI Cartoon & Gate Reveals (₹999+)'
                : '१) कॅरिकेचर व्हिडिओ (₹९९९+) · २) शाही कस्टम कॅरिकेचर (₹१,०९९+) · ३) ३D महाल वॉकथ्रू (₹१,४९९/-) · ४) AI कार्टून व दार उघडणारे (₹९९९+)'}
            </span>
          </div>
          <a href="#/templates" class="btn btn-outline btn-sm">
            🪷 ${lang === 'en' ? 'Looking for ₹499 Web Patrika?' : '₹४९९ वेब पत्रिका पहायच्या आहेत?'}
          </a>
        </div>

        <!-- Filter & Search -->
        <div class="filter-bar">
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;align-items:center;">
            <input type="search" id="mp-prem-search" class="form-input" style="max-width:360px;"
              placeholder="${lang === 'en' ? 'Search Caricature, 3D Palace, Ganesh, Shiv, Sikh...' : 'शोधा: कॅरिकेचर, ३D महाल, गणेश, शिव, झेंडू...'}" />
            <span id="mp-prem-count" class="text-muted" style="font-size:0.86rem;font-weight:700;"></span>
          </div>
          <div class="filter-chips" id="mp-prem-cats">
            ${PREMIUM_CATEGORIES.map((cat) => `
              <button type="button" class="filter-chip ${cat.id === 'all' ? 'active' : ''}" data-prem-cat="${cat.id}">
                ${lang === 'en' ? cat.nameEn : cat.nameMr}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="premium-video-grid" id="mp-premium-grid"></div>
      </div>
    </section>
  `;

  renderGrid();

  container.querySelector('#mp-prem-search')?.addEventListener('input', (e) => {
    searchQ = e.target.value;
    renderGrid();
  });

  const chips = container.querySelectorAll('#mp-prem-cats .filter-chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.dataset.premCat;
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      renderGrid();
    });
  });

  return () => stopPlayerTimer();
}
