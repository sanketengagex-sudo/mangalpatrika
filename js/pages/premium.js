// Premium Video, 3D Palace Walkthrough, Caricature & AI Cartoon Invitations (#/premium) — Starts ₹999/-
import { PREMIUM_CATEGORIES, PREMIUM_VIDEO_TEMPLATES, getPremiumTemplateBySlug } from '../premium-videos-data.js';
import { patrikaAudio } from '../audio.js';
import { authOrders } from '../auth-orders.js';
import { store } from '../store.js';

export function renderPremiumPosterArt(item, lang = 'mr', showPlayBadge = true) {
  const s0 = item.scenes[0];
  const coupleDisplay = lang === 'en' ? 'Aditya ❤ Priya' : 'आदित्य ❤️ प्रिया';

  return `
    <div class="video-poster-stage">
      <img src="${item.posterImage}" alt="${lang === 'en' ? item.nameEn : item.nameMr}" class="video-poster-photo ken-poster-slow" loading="lazy" />
      <div class="video-poster-scrim ${s0.lightCard ? 'light-scrim' : 'dark-scrim'}"></div>

      <div class="video-poster-top-tags">
        <span class="reel-code-pill">${item.code}</span>
        <span class="reel-dur-pill">▶ ${item.duration} · 9:16 HD</span>
      </div>

      ${showPlayBadge ? `
        <div class="reel-play-center-btn" title="${lang === 'en' ? 'Watch Video Sample' : 'व्हिडिओ सॅम्पल पहा'}">
          ▶
        </div>
      ` : ''}

      <div class="video-poster-lower-card ${s0.lightCard ? 'glass-light' : 'glass-dark'}">
        <div class="video-poster-tag">${lang === 'en' ? s0.tagEn : s0.tagMr}</div>
        <div class="video-poster-title">${lang === 'en' ? s0.titleEn : s0.titleMr}</div>
        <div class="video-poster-couple">${coupleDisplay}</div>
      </div>

      <div class="video-poster-price-ribbon">
        ${lang === 'en' ? `Starts ₹${item.price}/- · Play Video` : `₹${item.price}/- पासून · व्हिडिओ पहा`}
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

    const modal = document.createElement('div');
    modal.id = 'mp-video-player-modal';
    modal.className = 'reel-modal-backdrop';
    modal.innerHTML = `
      <div class="reel-modal-shell">
        <div class="reel-modal-header">
          <div>
            <span class="badge badge-gold">${item.code} · ${item.aspect}</span>
            <h3 style="margin:0.2rem 0 0;font-size:0.96rem;color:#fff;">
              ${lang === 'en' ? item.nameEn : item.nameMr}
            </h3>
          </div>
          <button type="button" id="reel-modal-close" class="btn btn-ghost btn-sm" style="color:#fff;font-size:1.1rem;">✕</button>
        </div>

        <div class="reel-stage-9x16" id="reel-stage-box"></div>

        <div class="reel-player-controls">
          <div style="display:flex;gap:0.4rem;align-items:center;">
            <button type="button" id="reel-play-pause" class="btn btn-primary btn-sm">⏸ ${lang === 'en' ? 'Pause' : 'थांबवा'}</button>
            <button type="button" id="reel-prev-scene" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">⏮</button>
            <button type="button" id="reel-next-scene" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">⏭</button>
            <button type="button" id="reel-music-btn" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.35);">🎵 ${lang === 'en' ? 'Music' : 'संगीत'}</button>
          </div>
          <a href="#/create?premium=${item.slug}" id="reel-book-cta" class="btn btn-primary btn-sm" style="background:linear-gradient(135deg,#f5b841,#c9972c);color:#1a090d;font-weight:800;">
            💳 ${lang === 'en' ? `Order This Video (₹${item.price}/-)` : `₹${item.price}/- मध्ये बुक करा`}
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    function renderScene() {
      const stage = modal.querySelector('#reel-stage-box');
      if (!stage) return;

      if (item.videoUrl) {
        stage.innerHTML = `<video src="${item.videoUrl}" controls autoplay playsinline loop style="width:100%;height:100%;object-fit:cover;border-radius:16px;"></video>`;
        return;
      }

      const sc = scenes[sceneIdx];
      const coupleGroom = lang === 'en' ? (store.state.custom.groomEn || 'Aditya Rajesh Deshmukh') : (store.state.custom.groomMr || 'आदित्य राजेश देशमुख');
      const coupleBride = lang === 'en' ? (store.state.custom.brideEn || 'Priya Vivek Kulkarni') : (store.state.custom.brideMr || 'प्रिया विवेक कुलकर्णी');
      const dateStr = lang === 'en' ? (store.state.custom.dateDisplayEn || 'Sun, 14 Feb 2027') : (store.state.custom.dateDisplayMr || 'रविवार, १४ फेब्रुवारी २०२७');
      const venueStr = lang === 'en' ? (store.state.custom.venueEn || 'Royal Heritage Palace') : (store.state.custom.venueMr || 'रॉयल पॅलेस लॉन्स, पुणे');

      stage.innerHTML = `
        <img src="${sc.image}" alt="${lang === 'en' ? sc.tagEn : sc.tagMr}" class="reel-bg-photo ${sc.motion || 'ken-zoom-in'}" />
        <div class="reel-cinematic-vignette ${sc.lightCard ? 'light-vignette' : 'dark-vignette'}"></div>
        <div class="reel-gold-sparkles" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>

        <div class="reel-timeline-bars">
          ${scenes.map((_, idx) => `
            <div class="reel-bar-track">
              <div class="reel-bar-fill ${idx < sceneIdx ? 'done' : idx === sceneIdx ? 'active' : ''}"></div>
            </div>
          `).join('')}
        </div>

        <div class="reel-top-counter">
          <span class="reel-scene-step">${lang === 'en' ? `Scene ${sceneIdx + 1}/${scenes.length}` : `दृश्य ${sceneIdx + 1}/${scenes.length}`} · ${item.duration}</span>
        </div>

        <div class="reel-lower-overlay ${sc.lightCard ? 'glass-light' : 'glass-dark'}">
          <div class="reel-overlay-tag">${lang === 'en' ? sc.tagEn : sc.tagMr}</div>
          <h4 class="reel-overlay-title">${lang === 'en' ? sc.titleEn : sc.titleMr}</h4>
          <div class="reel-overlay-divider"></div>
          <div class="reel-overlay-couple">
            ${coupleGroom} <span class="reel-swastik">卐</span> ${coupleBride}
          </div>
          <div class="reel-overlay-meta">
            📅 ${dateStr} · 📍 ${venueStr}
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
      }, 3600);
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
        ? `Showing ${filtered.length} Studio Video Samples (Starts ₹${baseStart}/-)`
        : `${filtered.length} स्टुडिओ-दर्जाचे व्हिडिओ सॅम्पल्स (सुरुवात ₹${baseStart}/- पासून)`;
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
              <strong style="color:var(--mp-primary);font-size:1rem;">₹${item.price}/-</strong>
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
            🎬 ${lang === 'en' ? `Cinema-Grade Studio Videos • Starts ₹${baseStart}/- per template` : `सिनेमॅटिक स्टुडिओ व्हिडिओ संग्रह • प्रति टेम्पलेट ₹${baseStart}/- पासून सुरू`}
          </span>
          <h1 class="section-title">
            ${lang === 'en' ? 'Caricature, 3D Palace & AI Cartoon ' : 'कॅरिकेचर, ३D महाल व AI कार्टून '}
            <span class="script-accent">${lang === 'en' ? 'Video Invitations' : 'व्हिडिओ आमंत्रण सॅम्पल्स'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? `Vertical 9:16 photorealistic 3D CGI walkthroughs, Pixar-grade couple caricatures, sunlit temple gates & devotional Ganesh/Shiv openings — starting at ₹${baseStart}/-.`
              : `WhatsApp व Reels साठी ९:१६ उभ्या आकारातील ३D CGI राजवाडा वॉकथ्रू, आकर्षक ३D कॅरिकेचर जोडी, सूर्य-नक्षीदार मंदिराची दारे आणि बाळगणेश/शिव व्हिडिओ आमंत्रणे — प्रति टेम्पलेट ₹${baseStart}/- पासून!`}
          </p>
        </div>

        <div class="studio-panel" style="margin-bottom:1.5rem;border:1.5px solid var(--mp-gold);background:linear-gradient(135deg, rgba(201,151,44,0.12), rgba(107,18,40,0.04));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
          <div style="font-size:0.88rem;line-height:1.55;">
            <strong style="color:var(--mp-primary);font-size:0.96rem;">
              ✨ ${lang === 'en' ? `4 Luxury Video Categories (₹${baseStart}/- to ₹1,499/-)` : `४ विशेष प्रीमियम व्हिडिओ प्रकार (₹${baseStart}/- ते ₹१,४९९/- पर्यंत)`}
            </strong><br/>
            <span class="text-muted">
              ${lang === 'en'
                ? '1) With Caricature (₹999+) · 2) Royal Caricature (₹1,099+) · 3) 3D Palace CGI Walkthrough (₹1,499/-) · 4) AI Cartoon & Door Reveals (₹999+)'
                : '१) कॅरिकेचर व्हिडिओ (₹९९९+) · २) शाही कस्टम कॅरिकेचर (₹१,०९९+) · ३) ३D महाल वॉकथ्रू (₹१,४९९/-) · ४) AI कार्टून व दार उघडणारे (₹९९९+)'}
            </span>
          </div>
          <a href="#/templates" class="btn btn-outline btn-sm">
            🪷 ${lang === 'en' ? 'Looking for ₹499 Web Patrika?' : '₹४९९ वेब पत्रिका पहायच्या आहेत?'}
          </a>
        </div>

        <div class="filter-bar">
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;align-items:center;">
            <input type="search" id="mp-prem-search" class="form-input" style="max-width:360px;"
              placeholder="${lang === 'en' ? 'Search Caricature, 3D Palace, Ganesh, Shiv, Temple...' : 'शोधा: कॅरिकेचर, ३D महाल, गणेश, शिव, मंदिर...'}" />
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

  return () => {
    stopPlayerTimer();
    patrikaAudio.stop();
    document.getElementById('mp-video-player-modal')?.remove();
  };
}
