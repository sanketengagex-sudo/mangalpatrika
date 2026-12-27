// Admin Panel (#/admin) — Payment Verification, WhatsApp Share Permission & Exclusive Patrika Edit Control
import { authOrders } from '../auth-orders.js';
import { getTemplateBySlug } from '../templates-data.js';
import { store, showToast, buildInvitationSlug, encodeSharePayload } from '../store.js';

export function renderAdminPanelPage(container) {
  const lang = store.state.lang;

  if (!authOrders.isAdmin()) {
    container.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:500px;text-align:center;">
          <div class="studio-panel">
            <div style="font-size:2.4rem;margin-bottom:0.5rem;">🛡️</div>
            <h1 class="section-title" style="font-size:1.6rem;margin-bottom:0.4rem;">
              ${lang === 'en' ? 'Admin Access Required' : 'फक्त Admin साठी प्रवेश'}
            </h1>
            <p class="text-muted" style="font-size:0.9rem;margin-bottom:1.25rem;">
              ${lang === 'en'
                ? 'Please login with an Administrator account to approve payments, grant WhatsApp share permission, and edit customer patrikas.'
                : 'पेमेंट मंजुरी, व्हॉट्सअॅप शेअर परवानगी आणि पत्रिका एडिट करण्यासाठी Admin लॉगिन आवश्यक आहे.'}
            </p>
            <a href="#/login" class="btn btn-royal">🔐 ${lang === 'en' ? 'Go to Admin Login' : 'Admin लॉगिन करा'}</a>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const orders = authOrders.getOrders();
  const users = authOrders.state.users;
  const pendingCount = orders.filter((o) => !o.paymentReceived || o.status === 'pending_payment').length;
  const activeCount = orders.filter((o) => o.paymentReceived && o.status === 'active').length;

  container.innerHTML = `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.5rem;">
          <div>
            <span class="badge badge-gold" style="margin-bottom:0.4rem;">🛡️ Admin Control Center</span>
            <h1 class="section-title" style="text-align:left;margin:0;font-size:clamp(1.5rem,3vw,2.1rem);">
              ${lang === 'en' ? 'Admin Panel — Payments, Permissions & Edits' : 'Admin Panel — पेमेंट मंजुरी, परवानगी व एडिट नियंत्रण'}
            </h1>
          </div>
          <a href="#/create" class="btn btn-primary">➕ ${lang === 'en' ? 'Create New Patrika' : 'नवीन पत्रिका तयार करा'}</a>
        </div>

        <!-- Stats -->
        <div class="stats-4grid">
          <div class="stat-card">
            <div class="stat-val text-primary">${orders.length}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Total Orders' : 'एकूण पत्रिका ऑर्डर्स'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:var(--mp-gold);">${pendingCount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Pending Payment' : 'पेमेंट प्रलंबित'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:var(--mp-emerald);">${activeCount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Paid & Active' : 'पेड व सक्रिय पत्रिका'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${users.length}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Registered Users' : 'नोंदणीकृत वापरकर्ते'}</div>
          </div>
        </div>

        <!-- Orders Management -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <h3 style="margin:0 0 1rem;font-size:1.08rem;">
            💳 ${lang === 'en' ? 'Customer Patrika Orders & Permissions' : 'ग्राहक पत्रिका ऑर्डर्स, पेमेंट व परवानग्या'}
          </h3>

          ${orders.length === 0 ? `
            <p class="text-muted">${lang === 'en' ? 'No orders submitted yet.' : 'अद्याप कोणतीही ऑर्डर नाही.'}</p>
          ` : `
            <div style="display:flex;flex-direction:column;gap:0.9rem;">
              ${orders.map((ord) => {
                const tpl = getTemplateBySlug(ord.templateSlug);
                const d = ord.data || tpl.sample;
                const groom = lang === 'en' ? d.groomEn : d.groomMr;
                const bride = lang === 'en' ? d.brideEn : d.brideMr;
                const slug = buildInvitationSlug(d);
                const enc = encodeSharePayload(d, Boolean(ord.paymentReceived && ord.whatsappAllowed));
                const liveLink = `#/${slug}?oid=${ord.id}${enc ? `&d=${enc}` : ''}`;

                const statusBadge = ord.status === 'locked'
                  ? `<span class="badge badge-hot">🔒 ${lang === 'en' ? 'Locked' : 'लॉक'}</span>`
                  : ord.paymentReceived
                  ? `<span class="badge badge-gold">✅ ${lang === 'en' ? 'Paid & Active' : 'पेमेंट पूर्ण व सक्रिय'}</span>`
                  : `<span class="badge badge-soft">⏳ ${lang === 'en' ? 'Payment Pending' : 'पेमेंट प्रतीक्षेत'}</span>`;

                const waBadge = ord.whatsappAllowed
                  ? `<span class="badge badge-primary">💬 ${lang === 'en' ? 'WhatsApp Allowed' : 'WhatsApp शेअर सुरू'}</span>`
                  : `<span class="badge" style="background:var(--mp-bg-200);color:var(--mp-text-muted);">🚫 ${lang === 'en' ? 'WhatsApp Locked' : 'WhatsApp बंद'}</span>`;

                return `
                  <div style="padding:1rem;border-radius:14px;background:var(--mp-bg-100);border:1px solid var(--mp-border);">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;margin-bottom:0.75rem;">
                      <div>
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-bottom:0.25rem;">
                          <strong style="font-size:1.02rem;">${groom} &amp; ${bride}</strong>
                          ${statusBadge}
                          ${waBadge}
                        </div>
                        <div style="font-size:0.82rem;color:var(--mp-text-muted);">
                          Order: <strong>${ord.id}</strong> • User: ${ord.ownerName} (${ord.ownerEmail}) •
                          Template: <strong>${lang === 'en' ? tpl.nameEn : tpl.nameMr}</strong> •
                          UTR: <strong>${ord.utrNumber || '—'}</strong> (₹${ord.amount})
                        </div>
                      </div>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                      ${!ord.paymentReceived ? `
                        <button type="button" class="btn btn-primary btn-sm" data-approve="${ord.id}">
                          💰 ${lang === 'en' ? 'Mark Payment Received & Activate' : 'पेमेंट मिळाले — पत्रिका व WhatsApp सुरू करा'}
                        </button>
                      ` : ''}
                      <button type="button" class="btn btn-outline btn-sm" data-toggle-wa="${ord.id}">
                        💬 ${ord.whatsappAllowed ? (lang === 'en' ? 'Revoke WhatsApp' : 'WhatsApp बंद करा') : (lang === 'en' ? 'Allow WhatsApp' : 'WhatsApp परवानगी द्या')}
                      </button>
                      <a href="#/create?orderId=${ord.id}" class="btn btn-royal btn-sm">
                        ✏️ ${lang === 'en' ? 'Edit Patrika (Admin)' : 'पत्रिका एडिट करा (Admin)'}
                      </a>
                      <a href="${liveLink}" class="btn btn-outline btn-sm">
                        👁️ ${lang === 'en' ? 'View Live' : 'पत्रिका पहा'}
                      </a>
                      <button type="button" class="btn btn-ghost btn-sm" data-toggle-lock="${ord.id}">
                        ${ord.status === 'locked' ? '🔓 Unlock' : '🔒 Lock'}
                      </button>
                      <button type="button" class="btn btn-ghost btn-sm" data-del-ord="${ord.id}">🗑️</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <!-- Registered Users & Architecture Info -->
        <div class="studio-panel">
          <h3 style="margin:0 0 0.75rem;font-size:1rem;">
            👥 ${lang === 'en' ? 'Registered Users' : 'नोंदणीकृत वापरकर्ते'} (${users.length})
          </h3>
          <div style="display:grid;gap:0.5rem;margin-bottom:1rem;">
            ${users.map((u) => `
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;padding:0.6rem 0.85rem;border-radius:10px;background:var(--mp-bg-100);border:1px solid var(--mp-border);font-size:0.86rem;">
                <span><strong>${u.name}</strong> (${u.email}) • ${u.phone || '—'}</span>
                <span class="badge ${u.role === 'admin' ? 'badge-gold' : 'badge-soft'}">${u.role.toUpperCase()}</span>
              </div>
            `).join('')}
          </div>
          <div style="padding:0.85rem;border-radius:10px;background:var(--mp-primary-soft);font-size:0.82rem;color:var(--mp-text);">
            ℹ️ ${lang === 'en'
              ? 'Static GitHub Pages Mode: User accounts, payment approvals, and edit locks are stored in browser localStorage. To sync approvals across separate customer phones globally, connect a backend database (e.g. Supabase).'
              : 'सूचना: सध्या ही साईट GitHub Pages वर स्टॅटिक असल्याने लॉगिन, पेमेंट मंजुरी व एडिट लॉक तुमच्या ब्राउझरमध्ये सेव्ह होतात. वेगवेगळ्या मोबाईलवर ग्राहक व Admin मध्ये रिअल-टाइम सिंक हवे असल्यास पुढे Supabase बॅकएंड जोडता येईल.'}
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-approve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminApprovePayment(btn.dataset.approve);
      showToast(lang === 'en' ? 'Payment verified! Patrika & WhatsApp share activated.' : 'पेमेंट मंजूर! पत्रिका आणि WhatsApp शेअर सुरू झाले! ✅');
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-toggle-wa]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminToggleWhatsApp(btn.dataset.toggleWa);
      showToast(lang === 'en' ? 'WhatsApp permission updated.' : 'WhatsApp परवानगी बदलली.');
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-toggle-lock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminToggleLock(btn.dataset.toggleLock);
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-del-ord]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminDeleteOrder(btn.dataset.delOrd);
      showToast('Order removed.');
      renderAdminPanelPage(container);
    });
  });
}
