// Homepage — Elevated 12-Section Indian Wedding Patrika Landing Page
import { t } from '../i18n.js';
import { TEMPLATES } from '../templates-data.js';
import { PREMIUM_VIDEO_TEMPLATES } from '../premium-videos-data.js';
import { renderTemplateMiniArtwork, renderTemplateGridCard } from '../components/invitation-renderer.js';
import { renderPremiumPosterArt } from './premium.js';
import { store } from '../store.js';

export function renderHomePage(container) {
  const lang = store.state.lang;
  const phoneLeftTpl = TEMPLATES[0];  // Peshwai Paithani
  const phoneRightTpl = TEMPLATES[1]; // Rajwada Maroon
  const switcherTemplates = [TEMPLATES[0], TEMPLATES[1], TEMPLATES[2], TEMPLATES[4], TEMPLATES[5]];
  const carouselList = [
    TEMPLATES[0], TEMPLATES[1], TEMPLATES[2], TEMPLATES[3],
    ...TEMPLATES.filter((x) => [
      'peshwai-paithani', 'rajwada-maroon', 'minimalism-dark-red', 'mahal-gold',
      'mandap-darkred', 'qasr-blue'
    ].includes(x.slug))
  ].slice(0, 10);
  let switcherIdx = 0;

  const faqs = lang === 'en' ? [
    {
      q: 'How is MangalPatrika better than regular PDF or image wedding cards?',
      a: 'PDF cards get zoomed awkwardly on phones and lack live updates. MangalPatrika gives you an interactive web patrika with 1-click Google Maps directions, live countdown, 3D photo album, multi-day Haldi/Mehendi/Muhurat schedule, bilingual Marathi/English switch, RSVP tracking, and UPI Aher QR!'
    },
    {
      q: 'Can I switch between Paithani, Rajwada, Lotus or Minimalist templates after entering my details?',
      a: 'Yes! Your wedding details, ceremonies, photos, and guestbook stay intact. You can switch across any of our 12+ cultural designs in one click without retyping.'
    },
    {
      q: 'Can I send personalized invitations with each guest’s family name on WhatsApp?',
      a: 'Absolutely! In the Guests & RSVP dashboard, add your guests and generate custom links (like ?guest=Deshmukh+Family) along with ready-to-send Marathi & English WhatsApp invitation messages.'
    },
    {
      q: 'Do I need to pay before customizing and sharing my invitation?',
      a: 'You can browse and test all live demo samples free of charge. To customize and launch your own patrika link, scan the ₹499 Merchant QR first. Once Admin receives payment, you can edit once (with 500 guest opens included), and Admin handles future edits or 500-view recharges.'
    }
  ] : [
    {
      q: 'साध्या PDF किंवा फोटो लग्नपत्रिकेपेक्षा डिजिटल मंगलपत्रिका का उत्तम आहे?',
      a: 'साधी PDF मोबाईलवर झूम करावी लागते आणि त्यात बदल करता येत नाहीत. मंगलपत्रिकेत थेट Google Maps लोकेशन, हळद-मेहंदी-संगीत वेळापत्रक, ३D फोटो अल्बम, मराठी/English भाषा बदल, RSVP आणि UPI आहेर QR बॉक्स एकाच लिंकवर मिळतो!'
    },
    {
      q: 'सर्व माहिती भरल्यानंतर मला टेम्पलेट डिझाइन बदलता येईल का?',
      a: 'होय! एकदा भरलेली माहिती, फोटो आणि विधी तसेच राहतात — तुम्ही एका क्लिकवर पैठणी, राजवाडा, उदयपूर कमल किंवा मिनिमल अशा कोणत्याही डिझाइनमध्ये पत्रिका बदलू शकता.'
    },
    {
      q: 'प्रत्येक पाहुण्याला त्यांच्या नावाने वैयक्तिक WhatsApp निमंत्रण पाठवता येते का?',
      a: 'नक्कीच! "पाहुणे व RSVP" डॅशबोर्डमध्ये पाहुण्यांचे नाव टाकताच त्यांच्यासाठी खास वैयक्तिक लिंक (?guest=श्री.+देशमुख+परिवार) आणि तयार मराठी/English WhatsApp मेसेज तयार होतो.'
    },
    {
      q: 'पत्रिका तयार करण्यासाठी सुरुवातीला पैसे भरावे लागतात का?',
      a: 'सर्व नमुने (डेमो) मोफत पाहता येतात. मात्र स्वतःच्या नावाची पत्रिका बनवून लिंक शेअर करण्यासाठी आधी QR वर ₹४९९ पेमेंट करावे लागते. पेमेंट मिळाल्यावर ग्राहकाला १ वेळा एडिट आणि ५०० व्ह्यूज मिळतात; त्यानंतर सर्व अधिकार Admin कडे राहतात आणि ५०० नंतर पुन्हा रिचार्ज करावा लागतो.'
    }
  ];

  container.innerHTML = `
    <!-- 1. Hero Section with Dual 3D Tilted Phones -->
    <section class="hero-section">
      <div class="hero-collage-bg"></div>
      <div class="container hero-grid">
        <div>
          <div class="hero-eyebrow">🪷 ${t(lang, 'heroEyebrow')}</div>
          <h1 class="hero-title">
            ${t(lang, 'heroTitlePrefix')}<span class="script-accent">${t(lang, 'heroTitleScript')}</span>
          </h1>
          <p class="hero-quote">${t(lang, 'heroQuote')}</p>
          <p class="hero-subtitle">${t(lang, 'heroSubtitle')}</p>
          <p class="hero-micro">✨ ${t(lang, 'heroMicro')}</p>
          <div class="hero-cta-row">
            <a href="#/create" class="btn btn-primary btn-lg">🪷 ${t(lang, 'createNow')}</a>
            <a href="#/templates" class="btn btn-outline btn-lg">${t(lang, 'browseTemplates')}</a>
          </div>
        </div>

        <div class="hero-phones-stage" aria-label="Live Invitation Previews">
          <div class="phone-frame phone-left">
            <div class="phone-notch"></div>
            <div class="phone-screen" style="overflow-y:auto;">
              ${renderTemplateMiniArtwork(phoneLeftTpl, null, lang, false)}
            </div>
          </div>
          <div class="phone-frame phone-right">
            <div class="phone-notch"></div>
            <div class="phone-screen" style="overflow-y:auto;">
              ${renderTemplateMiniArtwork(phoneRightTpl, null, lang, false)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 3D Popular Templates Carousel with Smooth Vertical Auto-Pan -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">
            ${t(lang, 'popularTitle')}<span class="script-accent">${t(lang, 'popularTitleScript')}</span>
          </h2>
          <p class="section-sub">${t(lang, 'popularSub')}</p>
        </div>

        <div class="carousel-wrapper">
          <div class="carousel-track" id="mp-home-carousel">
            ${carouselList.map((tpl) => `
              <div class="carousel-slide">
                ${renderTemplateGridCard(tpl, lang, true)}
              </div>
            `).join('')}
          </div>

          <div class="carousel-controls">
            <button type="button" id="car-prev" class="icon-btn" aria-label="Previous templates">←</button>
            <div class="carousel-dots" id="car-dots">
              ${carouselList.map((_, idx) => `
                <button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-idx="${idx}" aria-label="Slide ${idx + 1}"></button>
              `).join('')}
            </div>
            <button type="button" id="car-next" class="icon-btn" aria-label="Next templates">→</button>
          </div>
        </div>

        <div style="text-align:center;margin-top:1.5rem;">
          <a href="#/templates" class="btn btn-royal">${t(lang, 'browseTemplates')} (${TEMPLATES.length}) →</a>
        </div>
      </div>
    </section>

    <!-- 2B. Separate Premium Video Section (Caricature, 3D Palace & AI Cartoon — Starting ₹999/-) -->
    <section class="section" style="padding-top:1rem;">
      <div class="container">
        <div class="studio-panel" style="border:2px solid var(--mp-gold);background:linear-gradient(135deg, rgba(201,151,44,0.09), rgba(107,18,40,0.04));">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1rem;margin-bottom:1.35rem;">
            <div>
              <span class="badge badge-gold" style="margin-bottom:0.45rem;">🎬 ${lang === 'en' ? 'New Premium Section · Starts ₹999/- per template' : 'नवीन प्रीमियम विभाग · प्रति टेम्पलेट ₹९९९/- पासून'}</span>
              <h2 class="section-title" style="text-align:left;margin:0;font-size:clamp(1.35rem,2.5vw,1.9rem);">
                ${lang === 'en' ? 'Caricature, 3D Palace & AI Cartoon Video Invites' : 'कॅरिकेचर, ३D महाल व AI कार्टून व्हिडिओ लग्नपत्रिका'}
              </h2>
              <p class="text-muted" style="margin:0.35rem 0 0;font-size:0.9rem;">
                ${lang === 'en'
                  ? 'Vertical 9:16 WhatsApp Reels with Ganesh/Shiv AI openings, temple doors, 3D CGI halls & illustrated couple caricatures.'
                  : 'WhatsApp व Reels साठी ९:१६ उभ्या आकारातील बाळगणेश/शिव अ‍ॅनिमेशन, दार उघडणारे महाल, ३D वॉकथ्रू व जोडीचे कॅरिकेचर व्हिडिओ.'}
              </p>
            </div>
            <a href="#/premium" class="btn btn-primary">🎬 ${lang === 'en' ? `Explore All ${PREMIUM_VIDEO_TEMPLATES.length} Video Samples (₹999+)` : `सर्व ${PREMIUM_VIDEO_TEMPLATES.length} व्हिडिओ सॅम्पल पहा (₹९९९+) →`}</a>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;">
            ${[
              PREMIUM_VIDEO_TEMPLATES.find((v) => v.slug === 'caricature-dr-floral-101'),
              PREMIUM_VIDEO_TEMPLATES.find((v) => v.slug === 'portfolio-dark-palace-jaali'),
              PREMIUM_VIDEO_TEMPLATES.find((v) => v.slug === '3d-twilight-palace-fountain'),
              PREMIUM_VIDEO_TEMPLATES.find((v) => v.slug === 'ai-cartoon-ganesh-lace-p1')
            ].filter(Boolean).map((v) => `
              <a href="#/premium" class="video-poster-card" style="text-decoration:none;color:inherit;">
                <div class="video-poster-frame" style="aspect-ratio:9/12;">
                  ${renderPremiumPosterArt(v, lang, true)}
                </div>
                <div style="padding:0.7rem 0.85rem;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.35rem;margin-bottom:0.25rem;">
                    <span class="badge badge-soft" style="font-size:0.68rem;">${v.code}</span>
                    <strong style="color:var(--mp-primary);font-size:0.9rem;">₹${v.price}/-</strong>
                  </div>
                  <div style="font-weight:700;font-size:0.86rem;line-height:1.3;">${lang === 'en' ? v.nameEn : v.nameMr}</div>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 3-Step Creation Guide -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">${t(lang, 'stepsTitle')}</h2>
          <p class="section-sub">${t(lang, 'stepsSub')}</p>
        </div>
        <div class="steps-3col">
          <div class="step-card">
            <div class="step-num">१</div>
            <h3 style="margin:0 0 0.5rem;font-size:1.12rem;">${t(lang, 'step1Title')}</h3>
            <p class="text-muted" style="margin:0;font-size:0.92rem;">${t(lang, 'step1Desc')}</p>
          </div>
          <div class="step-card">
            <div class="step-num">२</div>
            <h3 style="margin:0 0 0.5rem;font-size:1.12rem;">${t(lang, 'step2Title')}</h3>
            <p class="text-muted" style="margin:0;font-size:0.92rem;">${t(lang, 'step2Desc')}</p>
          </div>
          <div class="step-card">
            <div class="step-num">३</div>
            <h3 style="margin:0 0 0.5rem;font-size:1.12rem;">${t(lang, 'step3Title')}</h3>
            <p class="text-muted" style="margin:0;font-size:0.92rem;">${t(lang, 'step3Desc')}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Live Zero-Retype Design Switcher (ChungDoi signature interactive feature) -->
    <section class="section">
      <div class="container split-grid">
        <div>
          <span class="badge badge-soft" style="margin-bottom:0.8rem;">✨ Zero-Retype Engine</span>
          <h2 class="section-title" style="text-align:left;">${t(lang, 'switcherTitle')}</h2>
          <p class="text-muted" style="font-size:1rem;margin-bottom:1.25rem;">${t(lang, 'switcherSub')}</p>

          <div class="filter-chips" id="mp-switcher-pills" style="margin-bottom:1.35rem;">
            ${switcherTemplates.map((tpl, idx) => `
              <button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-sw-idx="${idx}">
                ${lang === 'en' ? tpl.nameEn : tpl.nameMr}
              </button>
            `).join('')}
          </div>

          <a href="#/create" class="btn btn-primary">🎨 ${lang === 'en' ? 'Try Live Studio' : 'लाइव्ह कस्टमायझर उघडा'}</a>
        </div>

        <div style="display:flex;justify-content:center;">
          <div class="phone-frame" style="width:270px;height:490px;transform:none;">
            <div class="phone-notch"></div>
            <div class="phone-screen" id="mp-switcher-screen" style="overflow-y:auto;">
              ${renderTemplateMiniArtwork(switcherTemplates[0], store.state.custom, lang, false)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Bilingual + Guest Manager Showcase -->
    <section class="section section-alt">
      <div class="container split-grid">
        <div class="studio-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
            <strong style="font-size:1.05rem;">📋 ${lang === 'en' ? 'Live Guest & RSVP Tracker' : 'पाहुणे व RSVP ट्रॅकर'}</strong>
            <span class="badge badge-primary">${store.state.guests.length} Families</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${store.state.guests.slice(0, 3).map((g) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0.9rem;border-radius:12px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                <div>
                  <div style="font-weight:700;font-size:0.9rem;">${g.name}</div>
                  <div style="font-size:0.75rem;color:var(--mp-text-muted);">${g.event} • ${g.count} Guests</div>
                </div>
                <span class="badge ${g.status === 'confirmed' ? 'badge-gold' : 'badge-soft'}">
                  ${g.status === 'confirmed' ? '✓ Confirmed' : 'Pending'}
                </span>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:1rem;">
            <a href="#/dashboard" class="btn btn-outline btn-sm" style="width:100%;">
              ${lang === 'en' ? 'Open Guest Manager →' : 'संपूर्ण पाहुणे यादी व WhatsApp लिंक्स पहा →'}
            </a>
          </div>
        </div>

        <div>
          <span class="badge badge-gold" style="margin-bottom:0.8rem;">🌐 मराठी + English</span>
          <h2 class="section-title" style="text-align:left;">${t(lang, 'bilingualTitle')}</h2>
          <p class="text-muted" style="font-size:1rem;margin-bottom:1.25rem;">${t(lang, 'bilingualSub')}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="#/demo/peshwai-paithani" class="btn btn-royal">🪷 ${lang === 'en' ? 'Open Royal Paithani Demo' : 'पेशवाई पैठणी डेमो पहा'}</a>
            <a href="#/demo/rajwada-maroon" class="btn btn-outline">${lang === 'en' ? 'Open Rajwada Demo' : 'राजवाडा शाही डेमो'}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Everything You Need (6-Card Feature Grid) -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">${t(lang, 'featuresTitle')}</h2>
          <p class="section-sub">${t(lang, 'featuresSub')}</p>
        </div>

        <div class="feature-6grid">
          ${[
            { icon: '🪔', titleMr: 'संपूर्ण विधी वेळापत्रक', titleEn: 'Multi-Ceremony Timeline', descMr: 'हळद, मेहंदी, संगीत, वरात, सप्तपदी मुहूर्त आणि रिसेप्शन प्रत्येक कार्यक्रमाची वेळ व ड्रेस कोड.', descEn: 'Dedicated timeline cards for Haldi, Mehendi, Sangeet, Muhurat & Reception.' },
            { icon: '📍', titleMr: 'Google Maps थेट दिशा', titleEn: '1-Click Venue Navigation', descMr: 'बाहेरगावाहून येणाऱ्या पाहुण्यांना लग्नमंडपाचा अचूक पत्ता व थेट गुगल मॅप दिशा.', descEn: 'Instant Google Maps routing so outstation guests arrive effortlessly.' },
            { icon: '📸', titleMr: '३D फ्लिप फोटो अल्बम', titleEn: '3D Flip Photo Gallery', descMr: 'साखरपुडा आणि प्री-वेडिंग फोटोसाठी आकर्षक ३D फ्लिप होणारा डिजिटल अल्बम.', descEn: 'Interactive 3D card-flip gallery for pre-wedding and engagement memories.' },
            { icon: '✨', titleMr: 'AI मराठी शुभेच्छा वही', titleEn: 'AI Bilingual Guestbook', descMr: 'पाहुणे एका क्लिकवर सुंदर मराठी किंवा English शुभेच्छा तयार करून वहीत लिहू शकतात.', descEn: 'Built-in AI wish assistant generating poetic Marathi & English blessings.' },
            { icon: '🎁', titleMr: 'डिजिटल आहेर व UPI QR', titleEn: 'UPI Shagun / Aher Box', descMr: 'आहेर व शुभेच्छा स्वीकारण्यासाठी सुरक्षित UPI ID व स्कॅन करता येण्याजोगा QR बॉक्स.', descEn: 'Interactive tap-to-open gift box revealing scannable UPI QR & copy button.' },
            { icon: '💬', titleMr: 'WhatsApp वैयक्तिक लिंक', titleEn: 'Personalized WhatsApp Invites', descMr: 'प्रत्येक कुटुंबाच्या नावाने खास लिंक व तयार मराठी/English WhatsApp मेसेज जनरेटर.', descEn: 'Auto-personalized invite URLs (?guest=Name) with 1-click WhatsApp copy.' }
          ].map((f) => `
            <div class="feature-card">
              <div class="feature-icon">${f.icon}</div>
              <h3 style="margin:0 0 0.45rem;font-size:1.08rem;">${lang === 'en' ? f.titleEn : f.titleMr}</h3>
              <p class="text-muted" style="margin:0;font-size:0.9rem;">${lang === 'en' ? f.descEn : f.descMr}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 7. FAQ Section -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">${t(lang, 'faqTitle')}</h2>
        </div>
        <div class="faq-list">
          ${faqs.map((f, idx) => `
            <div class="faq-item ${idx === 0 ? 'open' : ''}">
              <button type="button" class="faq-trigger">
                <span>${f.q}</span>
                <span class="faq-chevron">▾</span>
              </button>
              <div class="faq-body">${f.a}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 8. Final Conversion CTA -->
    <section class="section" style="text-align:center;">
      <div class="container">
        <div class="studio-panel" style="background:linear-gradient(135deg, rgba(107,18,40,0.95), rgba(217,43,107,0.9));color:#fff8ea;padding:3rem 1.5rem;border:none;">
          <div style="font-size:2rem;margin-bottom:0.5rem;">🪷</div>
          <h2 style="font-size:clamp(1.6rem,3.5vw,2.35rem);margin:0 0 0.75rem;">
            ${lang === 'en' ? 'Ready to Craft Your Royal MangalPatrika?' : 'आजच तुमची शाही डिजिटल मंगलपत्रिका तयार करा!'}
          </h2>
          <p style="max-width:560px;margin:0 auto 1.5rem;opacity:0.9;">
            ${lang === 'en' ? 'View any template demo free, then pay ₹499 on QR for 1-time edit + 500 guest link opens.' : 'पसंतीचे टेम्पलेट नमुन्यात पहा, QR वर ₹४९९ पेमेंट करा आणि ५०० पाहुण्यांसाठी तुमची शाही पत्रिका सुरू करा.'}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.8rem;justify-content:center;">
            <a href="#/create" class="btn btn-lg" style="background:#fff8ea;color:#6b1228;">✨ ${t(lang, 'createNow')}</a>
            <a href="#/templates" class="btn btn-lg btn-outline" style="border-color:rgba(255,248,234,0.5);color:#fff8ea;">${t(lang, 'browseTemplates')}</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // Carousel controls
  const track = container.querySelector('#mp-home-carousel');
  const dots = container.querySelectorAll('.carousel-dot');
  const scrollByCard = (dir) => {
    if (!track) return;
    track.scrollBy({ left: dir * 270, behavior: 'smooth' });
  };
  container.querySelector('#car-prev')?.addEventListener('click', () => scrollByCard(-1));
  container.querySelector('#car-next')?.addEventListener('click', () => scrollByCard(1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.idx);
      track?.scrollTo({ left: idx * 260, behavior: 'smooth' });
      dots.forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  // Live Zero-Retype Switcher
  const swPills = container.querySelectorAll('#mp-switcher-pills .filter-chip');
  const swScreen = container.querySelector('#mp-switcher-screen');
  swPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      switcherIdx = Number(pill.dataset.swIdx);
      swPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (swScreen) {
        swScreen.innerHTML = renderTemplateMiniArtwork(switcherTemplates[switcherIdx], store.state.custom, lang, false);
      }
    });
  });

  // FAQ Accordions
  container.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.faq-item')?.classList.toggle('open');
    });
  });
}
