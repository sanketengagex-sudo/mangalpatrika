// मंगलपत्रिका (MangalPatrika) — Application Shell & Hash Router
import { t } from './i18n.js';
import { getBrandLogoSvg } from './svg-art.js';
import { getTemplateBySlug } from './templates-data.js';
import { store, decodeSharePayload } from './store.js';
import { authOrders } from './auth-orders.js';
import { patrikaAudio } from './audio.js';
import { mountInteractivePatrika } from './components/invitation-renderer.js';
import { renderHomePage } from './pages/home.js';
import { renderTemplatesGalleryPage, renderTemplateDetailPage } from './pages/templates.js';
import { renderPremiumVideosPage } from './pages/premium.js';
import { renderCreateStudioPage } from './pages/create.js';
import { renderDashboardPage, renderPricingPage } from './pages/dashboard.js';
import { renderLoginPage } from './pages/login.js';
import { renderAdminPanelPage } from './pages/admin.js';
import { renderLegalPage } from './pages/legal.js';
import { isSupabaseConfigured, cloudIncrementOrderView } from './supabase-sync.js';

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
      { href: '#/premium', label: t(lang, 'navPremium'), match: (p) => p.startsWith('/premium') },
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
          ${(() => {
            const u = authOrders.getCurrentUser();
            if (!u) {
              return `<a href="#/login" class="btn btn-outline btn-sm">🔐 ${lang === 'en' ? 'Login' : 'लॉगिन'}</a>`;
            }
            return `
              ${u.role === 'admin' ? `<a href="#/admin" class="btn btn-royal btn-sm">🛡️ Admin</a>` : ''}
              <a href="#/login" class="btn btn-outline btn-sm" title="${u.email}">👤 ${u.name.split(' ')[0]}</a>
            `;
          })()}
        </div>
      </div>
    `;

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
      <a href="#/premium" class="mobile-nav-item ${currentPath.startsWith('/premium') ? 'active' : ''}">
        <span>🎬</span><span>₹999+</span>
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
                <li><a href="#/premium">🎬 ${t(lang, 'navPremium')}</a></li>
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
              <h4>${lang === 'en' ? 'Support & Legal' : 'मदत व नियम'}</h4>
              <ul class="footer-links">
                <li><a href="#/terms">${lang === 'en' ? 'Terms & Conditions' : 'अटी व नियम'}</a></li>
                <li><a href="#/refund">${lang === 'en' ? 'Payment & Refund Policy' : 'पेमेंट व परतावा धोरण'}</a></li>
                <li><a href="#/privacy">${lang === 'en' ? 'Privacy Policy' : 'गोपनीयता धोरण'}</a></li>
                <li>
                  <a href="https://wa.me/${String(authOrders.getSettings().supportWhatsapp || '919800000001').replace(/\D/g, '')}" target="_blank" rel="noopener" style="font-weight:700;color:var(--mp-primary);">
                    💬 ${lang === 'en' ? 'WhatsApp Support' : 'WhatsApp सपोर्ट'}
                  </a>
                </li>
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
            <span>© 2027 मंगलपत्रिका (MangalPatrika). All rights reserved.</span>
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
  } else if (path === '/premium') {
    document.title = 'प्रीमियम व्हिडिओ ₹९९९+ — मंगलपत्रिका | Premium Video Invitations';
    activeCleanup = renderPremiumVideosPage(pageRoot);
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
  } else if (path === '/login') {
    document.title = 'लॉगिन — मंगलपत्रिका | Login';
    renderLoginPage(pageRoot, params.next || '');
  } else if (path === '/admin') {
    document.title = 'Admin Panel — मंगलपत्रिका';
    renderAdminPanelPage(pageRoot);
  } else if (path === '/terms' || path === '/privacy' || path === '/refund') {
    document.title = 'नियम व सहाय्य — मंगलपत्रिका | MangalPatrika';
    renderLegalPage(pageRoot, path.slice(1));
  } else if (path === '/invite/custom' || path.endsWith('-invitation')) {
    (async () => {
      const orderById = params.oid ? await authOrders.fetchOrderByIdCloud(params.oid) : null;
      const myOrder = orderById || authOrders.getMyLatestOrder();
      const sharedPatch = params.d ? decodeSharePayload(params.d) : null;
      const isLocallyUnlocked = Boolean(myOrder && myOrder.paymentReceived && myOrder.status === 'active');
      const isShareUnlocked = Boolean(sharedPatch && sharedPatch.approved && (!myOrder || isLocallyUnlocked));

      // Gate 1: Payment Verification
      if (!authOrders.isAdmin() && !isLocallyUnlocked && !isShareUnlocked) {
        const l = store.state.lang;
        const cfg = authOrders.getSettings();
        pageRoot.innerHTML = `
          <section class="section">
            <div class="container" style="max-width:540px;text-align:center;">
              <div class="studio-panel">
                <div style="font-size:2.5rem;margin-bottom:0.5rem;">🔒</div>
                <h1 class="section-title" style="font-size:1.55rem;margin-bottom:0.5rem;">
                  ${l === 'en' ? 'Template Payment Verification Pending' : 'पत्रिका पेमेंट पडताळणी प्रलंबित आहे'}
                </h1>
                <p class="text-muted" style="font-size:0.92rem;margin-bottom:1.25rem;">
                  ${l === 'en'
                    ? `Please complete QR payment of ₹${cfg.templatePrice} first. Once Admin verifies payment, you get 1-time edit access and 500 guest link opens.`
                    : `कृपया आधी QR वर ₹${cfg.templatePrice} पेमेंट पूर्ण करा. Admin कडून पेमेंट मंजूर झाल्यावर तुम्हाला १ वेळा एडिट व ${cfg.viewsPerPack} पाहुण्यांसाठी लिंक उघडेल.`}
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:0.7rem;justify-content:center;">
                  <a href="#/create" class="btn btn-primary">💳 ${l === 'en' ? `Pay ₹${cfg.templatePrice} & Customize` : `₹${cfg.templatePrice} पेमेंट करा`}</a>
                  <a href="#/login" class="btn btn-outline">🛡️ ${l === 'en' ? 'Admin Login' : 'Admin लॉगिन'}</a>
                </div>
              </div>
            </div>
          </section>
        `;
        return;
      }

      // Gate 2: 500-Open Guest Quota Enforcement (atomic Supabase RPC + local fallback)
      const shareKey = `${path}|${(params.d || '').slice(0, 32)}`;
      const viewCheck = await authOrders.checkAndRecordOpenAsync(orderById?.id || myOrder?.id || '', shareKey);
      if (!viewCheck.allowed) {
        const l = store.state.lang;
        const cfg = authOrders.getSettings();
        pageRoot.innerHTML = `
          <section class="section">
            <div class="container" style="max-width:560px;text-align:center;">
              <div class="studio-panel" style="border-color:#dc2626;">
                <div style="font-size:2.6rem;margin-bottom:0.5rem;">🔋</div>
                <h1 class="section-title" style="font-size:1.55rem;margin-bottom:0.5rem;color:#b91c1c;">
                  ${l === 'en'
                    ? `${viewCheck.maxViews}-Guest View Limit Reached!`
                    : `पत्रिका पाहण्याची ${viewCheck.maxViews} ग्राहकांची मर्यादा पूर्ण झाली आहे!`}
                </h1>
                <p class="text-muted" style="font-size:0.93rem;line-height:1.65;margin-bottom:1.25rem;">
                  ${l === 'en'
                    ? `This wedding invitation link has already been opened ${viewCheck.viewCount} times (limit: ${viewCheck.maxViews}). Visitor #${viewCheck.viewCount + 1} onward requires the patrika buyer to recharge (₹${cfg.rechargePrice} for +${cfg.viewsPerPack} more opens).`
                    : `ही लग्नपत्रिका ${viewCheck.viewCount} वेळा ओपन झाली आहे (मर्यादा: ${viewCheck.maxViews}). ${viewCheck.maxViews + 1} व्या क्रमांकापासून पुढे ही लिंक पाहण्यासाठी पत्रिका खरेदीदाराने ₹${cfg.rechargePrice} चे रिचार्ज (+${cfg.viewsPerPack} व्ह्यूज) करणे आवश्यक आहे.`}
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:center;">
                  <a href="#/create" class="btn btn-primary">💳 ${l === 'en' ? `Buyer Recharge (₹${cfg.rechargePrice})` : `खरेदीदाराने रिचार्ज करा (₹${cfg.rechargePrice})`}</a>
                  <a href="#/login" class="btn btn-outline">🛡️ ${l === 'en' ? 'Admin Approve Recharge' : 'Admin लॉगिन'}</a>
                </div>
              </div>
            </div>
          </section>
        `;
        return;
      }

      const baseData = orderById?.data || store.state.custom;
      const custom = sharedPatch ? { ...baseData, ...sharedPatch } : baseData;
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
    })();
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
if (isSupabaseConfigured()) {
  authOrders.hydrateFromCloud().then((changed) => {
    const { path } = parseHashRoute();
    const isInvite = path.startsWith('/demo/') || path.startsWith('/invite/') || path.endsWith('-invitation');
    if (changed && !isInvite) route();
  });
}
