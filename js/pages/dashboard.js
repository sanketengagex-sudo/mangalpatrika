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
            ${lang === 'en' ? 'Create Free, Pay Only When You ' : 'मोफत तयार करा, आवडल्यावरच '}
            <span class="script-accent">${lang === 'en' ? 'Love It' : 'निर्णय घ्या'}</span>
          </h1>
          <p class="section-sub">
            ${lang === 'en'
              ? 'No monthly subscriptions. One-time affordable pricing for lifelong wedding memories.'
              : 'कोणतेही मासिक शुल्क नाही — एकदाच परवडणारी किंमत आणि आयुष्यभर आठवण!'}
          </p>
        </div>

        <div class="steps-3col" style="max-width:980px;margin:0 auto;">
          <div class="step-card">
            <span class="badge badge-soft" style="margin-bottom:0.75rem;">Free Trial</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? '३-Day Free Preview' : 'मोफत ट्रायल'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹0</div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'Try all 12 cultural templates' : 'सर्व १२ सांस्कृतिक टेम्पलेट्स मोफत वापरा'}</li>
              <li>✓ ${lang === 'en' ? 'Zero-retype theme switching' : 'माहिती न बदलता डिझाइन बदलता येते'}</li>
              <li>✓ ${lang === 'en' ? 'Up to 20 guest RSVPs' : '२० पाहुण्यांपर्यंत RSVP ट्रायल'}</li>
            </ul>
            <a href="#/create" class="btn btn-outline" style="width:100%;">${lang === 'en' ? 'Start Free' : 'मोफत सुरू करा'}</a>
          </div>

          <div class="step-card" style="border:2px solid var(--mp-primary);box-shadow:var(--mp-shadow-md);">
            <span class="badge badge-primary" style="margin-bottom:0.75rem;">Most Popular • शाही पॅक</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? 'Lifetime MangalPatrika' : 'कायमस्वरूपी शाही मंगलपत्रिका'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹499 <small style="font-size:0.8rem;font-weight:600;color:var(--mp-text-muted);">one-time</small></div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'Unlimited Guests & WhatsApp Personalized Links' : 'अमर्यादित पाहुणे व वैयक्तिक WhatsApp लिंक्स'}</li>
              <li>✓ ${lang === 'en' ? 'Marathi + English Bilingual Switch' : 'मराठी + English द्विभाषिक सुविधा'}</li>
              <li>✓ ${lang === 'en' ? 'UPI Aher QR Box + AI Guestbook' : 'UPI अहेर QR बॉक्स व AI शुभेच्छा वही'}</li>
              <li>✓ ${lang === 'en' ? 'Lifetime Hosting (Never Expires)' : 'आयुष्यभर होस्टिंग (कधीही बंद न होणारी लिंक)'}</li>
            </ul>
            <a href="#/create" class="btn btn-primary" style="width:100%;">✨ ${lang === 'en' ? 'Create Your Patrika' : 'आताच तयार करा'}</a>
          </div>

          <div class="step-card">
            <span class="badge badge-gold" style="margin-bottom:0.75rem;">Print Shops & Planners</span>
            <h3 style="margin:0 0 0.3rem;font-size:1.25rem;">${lang === 'en' ? 'Partner / Reseller Pack' : 'व्यावसायिक / प्रिंटर्स पॅक'}</h3>
            <div style="font-size:2rem;font-weight:800;color:var(--mp-primary);margin-bottom:0.85rem;">₹199 <small style="font-size:0.8rem;font-weight:600;color:var(--mp-text-muted);">/ invite (10+)</small></div>
            <ul style="padding-left:1.1rem;margin:0 0 1.4rem;color:var(--mp-text-muted);font-size:0.9rem;display:grid;gap:0.45rem;">
              <li>✓ ${lang === 'en' ? 'White-label your studio branding' : 'तुमच्या प्रिंटिंग प्रेस / स्टुडिओचे नाव'}</li>
              <li>✓ ${lang === 'en' ? 'Multi-client RSVP dashboard' : 'एकाच डॅशबोर्डवरून अनेक ग्राहकांची पत्रिका'}</li>
              <li>✓ ${lang === 'en' ? 'Priority WhatsApp support' : 'प्राधान्य सहाय्य'}</li>
            </ul>
            <a href="#/create" class="btn btn-royal" style="width:100%;">${lang === 'en' ? 'Try Studio Free' : 'स्टुडिओ तपासून पहा'}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
