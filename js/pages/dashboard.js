// Guest Manager, Personalized WhatsApp Link Generator, RSVP Tracker & Indian Pricing Page
import { generateWhatsAppInvite } from '../ai-wishes.js';
import { store, showToast, buildInvitationSlug, buildShareInviteUrl } from '../store.js';
import { authOrders } from '../auth-orders.js';

export function renderDashboardPage(container) {
  const lang = store.state.lang;
  const guests = store.state.guests;
  const c = store.state.custom;

  const confirmedCount = guests.filter((g) => g.status === 'confirmed').length;
  const pendingCount = guests.filter((g) => g.status === 'pending').length;
  const totalHeadcount = guests
    .filter((g) => g.status !== 'declined')
    .reduce((acc, g) => acc + (Number(g.count) || 1), 0);

  container.innerHTML = `
    <section class="section" style="padding-top:2.2rem;">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.5rem;">
          <div>
            <span class="badge badge-soft" style="margin-bottom:0.4rem;">📋 Guest & RSVP Hub</span>
            <h1 class="section-title" style="text-align:left;margin:0;font-size:clamp(1.5rem,3vw,2.1rem);">
              ${lang === 'en' ? 'Guest List & Personalized WhatsApp Invites' : 'पाहुण्यांची यादी व WhatsApp निमंत्रण ट्रॅकर'}
            </h1>
          </div>
          <a href="#/${buildInvitationSlug(c)}" class="btn btn-primary">👁️ ${lang === 'en' ? 'Preview Live Patrika' : 'माझी पत्रिका पहा'}</a>
        </div>

        <!-- Stats -->
        <div class="stats-4grid">
          <div class="stat-card">
            <div class="stat-val text-primary">${guests.length}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Invited Families' : 'एकूण निमंत्रित कुटुंबे'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:var(--mp-emerald);">${confirmedCount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Confirmed RSVPs' : 'निश्चित उपस्थिती'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:var(--mp-gold);">${pendingCount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Awaiting Reply' : 'प्रतीक्षेत'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${totalHeadcount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Expected Guests' : 'अंदाजे एकूण पाहुणे'}</div>
          </div>
        </div>

        <div class="studio-layout" style="grid-template-columns:1fr;">
          <!-- Add Guest Form -->
          <div class="studio-panel">
            <h3 style="margin:0 0 0.85rem;font-size:1.05rem;">➕ ${lang === 'en' ? 'Add New Guest / Family' : 'नवीन पाहुणे जोडा (वैयक्तिक लिंकसाठी)'}</h3>
            <form id="dash-add-guest" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:0.75rem;align-items:end;">
              <div>
                <label class="form-label">${lang === 'en' ? 'Guest / Family Name' : 'पाहुण्यांचे / परिवाराचे नाव'}</label>
                <input type="text" id="dg-name" class="form-input" required placeholder="${lang === 'en' ? 'e.g. Deshmukh Family' : 'उदा. श्री. देशमुख परिवार'}" />
              </div>
              <div>
                <label class="form-label">${lang === 'en' ? 'WhatsApp Number' : 'मोबाईल / WhatsApp'}</label>
                <input type="text" id="dg-phone" class="form-input" placeholder="+91 98..." />
              </div>
              <div>
                <label class="form-label">${lang === 'en' ? 'Members' : 'सदस्य संख्या'}</label>
                <input type="number" id="dg-count" class="form-input" min="1" max="20" value="3" />
              </div>
              <button type="submit" class="btn btn-primary">${lang === 'en' ? 'Add Guest' : 'यादीत जोडा'}</button>
            </form>
          </div>

          <!-- Guests Table / Cards -->
          <div class="studio-panel">
            <h3 style="margin:0 0 1rem;font-size:1.05rem;">📨 ${lang === 'en' ? 'Send Personalized WhatsApp Links' : 'प्रत्येक पाहुण्यासाठी वैयक्तिक WhatsApp मेसेज'}</h3>
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              ${guests.map((g) => {
                const statusBadge =
                  g.status === 'confirmed'
                    ? `<span class="badge badge-gold">✓ ${lang === 'en' ? 'Confirmed' : 'निश्चित'}</span>`
                    : g.status === 'declined'
                    ? `<span class="badge badge-hot">${lang === 'en' ? 'Declined' : 'असमर्थ'}</span>`
                    : `<span class="badge badge-soft">${lang === 'en' ? 'Pending' : 'प्रतीक्षेत'}</span>`;

                return `
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;padding:0.9rem 1rem;border-radius:14px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                    <div>
                      <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                        <strong style="font-size:0.98rem;">${g.name}</strong>
                        ${statusBadge}
                      </div>
                      <div style="font-size:0.8rem;color:var(--mp-text-muted);margin-top:0.2rem;">
                        ${g.phone ? `${g.phone} • ` : ''}${g.count} Guests • ${g.event}
                      </div>
                    </div>
                    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                      <button type="button" class="btn ${authOrders.canShareWhatsApp() ? 'btn-primary' : 'btn-outline'} btn-sm" data-wa-guest="${g.name}">
                        ${authOrders.canShareWhatsApp() ? '💬' : '🔒'} ${lang === 'en' ? 'Copy WhatsApp Msg' : 'WhatsApp मेसेज कॉपी'}
                      </button>
                      <a href="#/${buildInvitationSlug(c)}?guest=${encodeURIComponent(g.name)}" class="btn btn-outline btn-sm">
                        🔗 ${lang === 'en' ? 'Open Link' : 'लिंक उघडा'}
                      </a>
                      <button type="button" class="btn btn-ghost btn-sm" data-del-guest="${g.id}" title="Remove">🗑️</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelector('#dash-add-guest')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#dg-name').value;
    const phone = container.querySelector('#dg-phone').value;
    const count = container.querySelector('#dg-count').value;
    store.addGuest({ name, phone, count });
    showToast(lang === 'en' ? 'Guest added!' : 'पाहुणे यादीत जोडले गेले! ✨');
    renderDashboardPage(container);
  });

  container.querySelectorAll('[data-wa-guest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!authOrders.canShareWhatsApp()) {
        showToast(lang === 'en'
          ? '🔒 Admin approval & payment verification required to share on WhatsApp!'
          : '🔒 Admin कडून पेमेंट व परवानगी मिळाल्याशिवाय WhatsApp वर शेअर करता येणार नाही!');
        return;
      }
      const guestName = btn.dataset.waGuest;
      const ord = authOrders.getMyLatestOrder();
      const personalUrl = buildShareInviteUrl(c, guestName, true) + (ord?.id ? `&oid=${ord.id}` : '');
      const msg = generateWhatsAppInvite({
        lang,
        guestName,
        groom: lang === 'en' ? c.groomEn : c.groomMr,
        bride: lang === 'en' ? c.brideEn : c.brideMr,
        dateText: lang === 'en' ? c.dateDisplayEn : c.dateDisplayMr,
        venue: lang === 'en' ? c.venueEn : c.venueMr,
        inviteUrl: personalUrl
      });
      navigator.clipboard?.writeText(msg);
      showToast(`"${guestName}" साठी WhatsApp निमंत्रण कॉपी झाले! 💬`);
    });
  });

  container.querySelectorAll('[data-del-guest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteGuest(btn.dataset.delGuest);
      renderDashboardPage(container);
    });
  });
}

export function renderPricingPage(container) {
  const lang = store.state.lang;
  container.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="badge badge-gold" style="margin-bottom:0.6rem;">💎 Simple Indian Pricing</span>
          <h1 class="section-title">
            ${lang === 'en' ? 'Free Sample Preview, Pay ₹499 to ' : 'मोफत नमुना पहा, ₹४९९ मध्ये '}
            <span class="script-accent">${lang === 'en' ? 'Activate' : 'पत्रिका सुरू करा'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? 'View samples free. Pay via Merchant QR before 1-time customization & 500 guest opens.'
              : 'डेमो मोफत पहा; स्वतःची पत्रिका बनवण्यापूर्वी QR वर ₹४९९ पेमेंट करा व ५०० व्ह्यूज मिळवा.'}
          </p>
        </div>

        <div class="steps-3col" style="max-width:980px;margin:0 auto;">
          <div class="step-card">
            <span class="badge badge-soft" style="margin-bottom:0.75rem;">Sample Only</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? 'Free Demo Preview' : 'मोफत नमुना (फक्त पाहण्यासाठी)'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹0</div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'Preview all 130 cultural templates live' : 'सर्व १३० सांस्कृतिक टेम्पलेट्स नमुना स्वरूपात पहा'}</li>
              <li>✓ ${lang === 'en' ? 'Test Marathi/English & instrumental music' : 'मराठी/English व राग यमन संगीत ऐका'}</li>
              <li>✕ ${lang === 'en' ? 'No custom editing or WhatsApp sharing' : 'स्वतःचे नाव एडिट व लिंक शेअर बंद'}</li>
            </ul>
            <a href="#/templates" class="btn btn-outline" style="width:100%;">${lang === 'en' ? 'View Free Samples' : 'मोफत नमुने पहा'}</a>
          </div>

          <div class="step-card" style="border:2px solid var(--mp-primary);box-shadow:var(--mp-shadow-md);">
            <span class="badge badge-primary" style="margin-bottom:0.75rem;">Most Popular • प्रति टेम्पलेट</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? 'Standard Patrika Pack' : 'संपूर्ण मंगलपत्रिका पॅक'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹499 <small style="font-size:0.8rem;font-weight:600;color:var(--mp-text-muted);">/ template</small></div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'Pay first via Merchant QR -> Unlock 1-time edit' : 'आधी QR पेमेंट -> मग १ वेळा संपूर्ण एडिट'}</li>
              <li>✓ ${lang === 'en' ? 'Up to 500 guest link opens included' : '५०० ग्राहकांपर्यंत लिंक ओपन मर्यादा'}</li>
              <li>✓ ${lang === 'en' ? 'UPI आहेर QR Box + 9 Photos + Music' : 'UPI आहेर QR बॉक्स + ९ फोटो + संगीत'}</li>
              <li>✓ ${lang === 'en' ? 'Future edits managed securely by Admin' : 'त्यानंतरचे सर्व बदल व नियंत्रण Admin कडे'}</li>
            </ul>
            <a href="#/create" class="btn btn-primary" style="width:100%;">💳 ${lang === 'en' ? 'Buy Template (₹499)' : '₹४९९ मध्ये खरेदी करा'}</a>
          </div>

          <div class="step-card">
            <span class="badge badge-gold" style="margin-bottom:0.75rem;">Views Recharge</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? '+500 Guest Views Top-up' : 'अतिरिक्त ५०० व्ह्यूज रिचार्ज'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹199 <small style="font-size:0.8rem;font-weight:600;color:var(--mp-text-muted);">/ +500 opens</small></div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'Re-opens link after 500th visitor limit' : '५०० व्ह्यूज पूर्ण झाल्यावर ५०१+ साठी लिंक पुन्हा सुरू'}</li>
              <li>✓ ${lang === 'en' ? 'Adds +500 fresh guest opens instantly' : 'तत्काळ +५०० अतिरिक्त व्ह्यूज जोडले जातात'}</li>
              <li>✓ ${lang === 'en' ? 'QR payment & Admin top-up approval' : 'QR पेमेंट व Admin कडून रिचार्ज मंजुरी'}</li>
            </ul>
            <a href="#/create" class="btn btn-royal" style="width:100%;">🔋 ${lang === 'en' ? 'Recharge Views' : 'व्ह्यूज रिचार्ज करा'}</a>
          </div>
        </div>

        <!-- Separate Premium ₹999+ Video Section Card -->
        <div class="studio-panel" style="max-width:980px;margin:1.75rem auto 0;border:2px solid var(--mp-gold);background:linear-gradient(135deg, rgba(201,151,44,0.12), rgba(107,18,40,0.04));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.25rem;">
          <div style="flex:1;min-width:260px;">
            <span class="badge badge-gold" style="margin-bottom:0.45rem;">🎬 Premium Video Invitations Section</span>
            <h2 style="margin:0 0 0.35rem;font-size:1.35rem;color:var(--mp-primary);">
              ${lang === 'en' ? 'Caricature, 3D Palace Walkthrough & AI Cartoon Videos' : 'कॅरिकेचर, ३D महाल वॉकथ्रू व AI कार्टून व्हिडिओ पत्रिका'}
            </h2>
            <p class="text-muted" style="margin:0;font-size:0.9rem;line-height:1.55;">
              ${lang === 'en'
                ? 'Starts at ₹999/- per template (9:16 WhatsApp Reel video with Ganesh/Shiv AI openings, animated doors, luxury 3D halls & couple caricatures).'
                : 'प्रति टेम्पलेट फक्त ₹९९९/- पासून सुरू! उभ्या (9:16) WhatsApp रील स्वरूपातील गणपती/शिव AI अ‍ॅनिमेशन, ३D महाल व कॅरिकेचर व्हिडिओ.'}
            </p>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.75rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.4rem;">₹999/- <small style="font-size:0.78rem;color:var(--mp-text-muted);">onwards</small></div>
            <a href="#/premium" class="btn btn-primary">🎬 ${lang === 'en' ? 'Browse ₹999+ Video Samples' : '₹९९९+ व्हिडिओ सॅम्पल पहा'}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
