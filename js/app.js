// मंगलपत्रिका (MangalPatrika) — Application Shell & Hash Router
import { t } from './i18n.js';
import { getBrandLogoSvg } from './svg-art.js';
import { getTemplateBySlug } from './templates-data.js';
import { store, decodeSharePayload } from './store.js';
import { patrikaAudio } from './audio.js';
import { mountInteractivePatrika } from './components/invitation-renderer.js';
import { renderHomePage } from './pages/home.js';
import { renderTemplatesGalleryPage, renderTemplateDetailPage } from './pages/templates.js';
import { renderCreateStudioPage } from './pages/create.js';
import { renderDashboardPage, renderPricingPage } from './pages/dashboard.js';

let activeCleanup = null;

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart;
  const params = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => {
      params[k] = v;
    });
  }
  return { path, params };
}

function renderShell(currentPath) {
  const lang = store.state.lang;
  const theme = store.state.theme;

  // Geo / Festive Banner
  const bannerEl = document.getElementById('geo-banner');
  if (bannerEl) {
    bannerEl.innerHTML = store.state.bannerDismissed
      ? ''
      : `
      <div class="top-notice-bar">
        <span>🪷 ${t(lang, 'geoNotice')}</span>
        <a href="#/create" style="font-weight:800;color:var(--mp-primary);text-decoration:underline;">
          ${t(lang, 'createNow')} →
        </a>
        <button type="button" id="mp-dismiss-banner" class="top-notice-close" aria-label="Dismiss">×</button>
      </div>`;
    bannerEl.querySelector('#mp-dismiss-banner')?.addEventListener('click', () => {
      store.dismissBanner();
      renderShell(currentPath);
    });
  }

  // Sticky Navbar
  const navEl = document.getElementById('site-navbar');
  if (navEl) {
    const navItems = [
      { href: '#/', label: t(lang, 'navHome'), match: (p) => p === '/' },
      { href: '#/templates', label: t(lang, 'navTemplates'), match: (p) => p.startsWith('/templates') || p.startsWith('/demo') },
      { href: '#/create', label: t(lang, 'navCreate'), match: (p) => p.startsWith('/create') },
      { href: '#/dashboard', label: t(lang, 'navDashboard'), match: (p) => p.startsWith('/dashboard') },
      { href: '#/pricing', label: t(lang, 'navPricing'), match: (p) => p.startsWith('/pricing') }
    ];

    navEl.className = 'navbar';
    navEl.innerHTML = `
      <div class="container navbar-inner">
        <a href="#/" class="brand-lockup">
          <div class="brand-mark">${getBrandLogoSvg()}</div>
          <div>
            <div class="brand-name">${t(lang, 'brandName')}</div>
            <div class="brand-sub">${t(lang, 'brandSub')}</div>
          </div>
        </a>

        <nav class="nav-links" aria-label="Main navigation">
          ${navItems.map((item) => `
            <a href="${item.href}" class="nav-link ${item.match(currentPath) ? 'active' : ''}">${item.label}</a>
          `).join('')}
        </nav>

        <div class="nav-actions">
          <button type="button" id="mp-lang-btn" class="lang-pill-btn" title="Switch Language">
            🌐 ${lang === 'mr' ? 'EN' : 'मराठी'}
          </button>
          <button type="button" id="mp-theme-btn" class="icon-btn" aria-label="Toggle Dark Mode" title="Theme">
            ${theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a href="#/create" class="btn btn-primary btn-sm" style="display:none;" id="nav-create-cta">
            ${t(lang, 'createNow')}
          </a>
        </div>
      </div>
    `;

    // Show CTA on wider viewports via inline check
    const cta = navEl.querySelector('#nav-create-cta');
    if (cta && window.innerWidth >= 560) cta.style.display = 'inline-flex';

    navEl.querySelector('#mp-lang-btn')?.addEventListener('click', () => {
      store.setLang(lang === 'mr' ? 'en' : 'mr');
      route();
    });
    navEl.querySelector('#mp-theme-btn')?.addEventListener('click', () => {
      store.toggleTheme();
      renderShell(currentPath);
    });
  }

  // Mobile Fixed Bottom Navigation Bar
  const mobileNav = document.getElementById('mobile-bottom-nav');
  if (mobileNav) {
    mobileNav.className = 'mobile-bottom-nav';
    mobileNav.innerHTML = `
      <a href="#/" class="mobile-nav-item ${currentPath === '/' ? 'active' : ''}">
        <span>🏠</span><span>${t(lang, 'navHome')}</span>
      </a>
      <a href="#/templates" class="mobile-nav-item ${currentPath.startsWith('/templates') ? 'active' : ''}">
        <span>🪷</span><span>${t(lang, 'navTemplates')}</span>
      </a>
      <a href="#/create" class="mobile-nav-item ${currentPath.startsWith('/create') ? 'active' : ''}">
        <span>✏️</span><span>${t(lang, 'navCreate')}</span>
      </a>
      <a href="#/dashboard" class="mobile-nav-item ${currentPath.startsWith('/dashboard') ? 'active' : ''}">
        <span>📋</span><span>RSVP</span>
      </a>
    `;
  }

  // Footer (hidden inside full-screen demo pages for pure card immersion)
  const footerEl = document.getElementById('site-footer');
  const isImmersive = currentPath.startsWith('/demo/') || currentPath.startsWith('/invite/') || currentPath.endsWith('-invitation');
  if (footerEl) {
    if (isImmersive) {
      footerEl.innerHTML = '';
      footerEl.className = '';
    } else {
      footerEl.className = 'site-footer';
      footerEl.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-lockup" style="margin-bottom:0.75rem;">
                <div class="brand-mark">${getBrandLogoSvg()}</div>
                <div>
                  <div class="brand-name">${t(lang, 'brandName')}</div>
                  <div class="brand-sub">${t(lang, 'brandSub')}</div>
                </div>
              </div>
              <p class="text-muted" style="font-size:0.88rem;max-width:300px;margin:0;">
                ${lang === 'en'
                  ? 'Crafted for unforgettable Indian weddings — blending heritage Paithani, Rajwada, and Vedic traditions with modern digital convenience.'
                  : 'भारतातील प्रत्येक लग्नसोहळ्यासाठी शाही, सुंदर आणि आधुनिक डिजिटल मंगलपत्रिका व पाहुणे व्यवस्थापन प्लॅटफॉर्म.'}
              </p>
            </div>
            <div class="footer-col">
              <h4>${lang === 'en' ? 'Product' : 'सुविधा'}</h4>
              <ul class="footer-links">
                <li><a href="#/templates">${t(lang, 'navTemplates')}</a></li>
                <li><a href="#/create">${t(lang, 'navCreate')}</a></li>
                <li><a href="#/dashboard">${t(lang, 'navDashboard')}</a></li>
                <li><a href="#/pricing">${t(lang, 'navPricing')}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${lang === 'en' ? 'Popular Demos' : 'लोकप्रिय डेमो'}</h4>
              <ul class="footer-links">
                <li><a href="#/demo/peshwai-paithani">पेशवाई पैठणी (Paithani)</a></li>
                <li><a href="#/demo/rajwada-maroon">राजवाडा शाही (Rajwada)</a></li>
                <li><a href="#/demo/udaipur-lotus">उदयपूर कमल (Lotus)</a></li>
                <li><a href="#/demo/haldi-marigold">हळद झेंडू (Haldi)</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${lang === 'en' ? 'Language' : 'भाषा निवडा'}</h4>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="filter-chip ${lang === 'mr' ? 'active' : ''}" id="ft-lang-mr">मराठी</button>
                <button type="button" class="filter-chip ${lang === 'en' ? 'active' : ''}" id="ft-lang-en">English</button>
              </div>
            </div>
          </div>
          <div style="border-top:1px solid var(--mp-border);padding-top:1.25rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;font-size:0.82rem;color:var(--mp-text-muted);">
            <span>© 2026 मंगलपत्रिका (MangalPatrika). All rights reserved.</span>
            <span>Made with ❤️ for Indian Weddings</span>
          </div>
        </div>
      `;
      footerEl.querySelector('#ft-lang-mr')?.addEventListener('click', () => {
        store.setLang('mr');
        route();
      });
      footerEl.querySelector('#ft-lang-en')?.addEventListener('click', () => {
        store.setLang('en');
        route();
      });
    }
  }
}

function route() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  const { path, params } = parseHashRoute();
  const isInvitationRoute = path.startsWith('/demo/') || path.startsWith('/invite/') || path.endsWith('-invitation');
  if (!isInvitationRoute) {
    patrikaAudio.stop();
  }

  document.documentElement.setAttribute('data-theme', store.state.theme);
  document.documentElement.lang = store.state.lang === 'en' ? 'en' : 'mr';
  renderShell(path);

  const pageRoot = document.getElementById('page-root');
  if (!pageRoot) return;
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (path === '/' || path === '') {
    renderHomePage(pageRoot);
  } else if (path === '/templates') {
    renderTemplatesGalleryPage(pageRoot);
  } else if (path.startsWith('/templates/')) {
    const slug = path.replace('/templates/', '').split('/')[0];
    renderTemplateDetailPage(pageRoot, slug);
  } else if (path.startsWith('/demo/')) {
    const slug = path.replace('/demo/', '').split('/')[0];
    const tpl = getTemplateBySlug(slug);
    activeCleanup = mountInteractivePatrika(pageRoot, {
      tpl,
      data: tpl.sample,
      guestName: params.guest || '',
      initiallyOpen: params.open === '1'
    });
  } else if (path === '/invite/custom' || path.endsWith('-invitation')) {
    const sharedPatch = params.d ? decodeSharePayload(params.d) : null;
    const custom = sharedPatch ? { ...store.state.custom, ...sharedPatch } : store.state.custom;
    const tpl = getTemplateBySlug(custom.templateSlug);
    const gFirst = (custom.groomEn || custom.groomMr || '').trim().split(/\s+/)[0];
    const bFirst = (custom.brideEn || custom.brideMr || '').trim().split(/\s+/)[0];
    if (gFirst && bFirst) {
      document.title = store.state.lang === 'en'
        ? `${gFirst} & ${bFirst} — Wedding Invitation`
        : `${gFirst} आणि ${bFirst} — शुभविवाह निमंत्रण`;
    }
    activeCleanup = mountInteractivePatrika(pageRoot, {
      tpl,
      data: custom,
      guestName: params.guest || '',
      initiallyOpen: params.open === '1'
    });
  } else if (path === '/create') {
    document.title = 'मंगलपत्रिका — डिजिटल भारतीय लग्नपत्रिका | MangalPatrika';
    renderCreateStudioPage(pageRoot, params);
  } else {
    document.title = 'मंगलपत्रिका — डिजिटल भारतीय लग्नपत्रिका | MangalPatrika';
    if (path === '/' || path === '') {
      renderHomePage(pageRoot);
    } else if (path === '/dashboard') {
      renderDashboardPage(pageRoot);
    } else if (path === '/pricing') {
      renderPricingPage(pageRoot);
    } else {
      renderHomePage(pageRoot);
    }
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);
if (document.readyState !== 'loading') {
  route();
}
