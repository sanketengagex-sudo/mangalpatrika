// Admin Panel (#/admin) — Merchant QR & ₹499 Charges Settings, Payment Approval, 500-View Recharge & Full Edit Control
import { authOrders } from '../auth-orders.js';
import { getTemplateBySlug } from '../templates-data.js';
import { generateUpiQrSvg } from '../svg-art.js';
import { store, showToast, buildInvitationSlug, encodeSharePayload } from '../store.js';

function compressAdminQrFile(file, maxDim = 520) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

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
                ? 'Please login with an Administrator account to manage QR charges, approve payments, approve 500-view recharges, and edit customer patrikas.'
                : 'QR शुल्क सेटिंग्ज, पेमेंट मंजुरी, ५०० व्ह्यूज रिचार्ज आणि पत्रिका एडिट करण्यासाठी Admin लॉगिन आवश्यक आहे.'}
            </p>
            <a href="#/login" class="btn btn-royal">🔐 ${lang === 'en' ? 'Go to Admin Login' : 'Admin लॉगिन करा'}</a>
          </div>
        </div>
      </section>
    `;
    return;
  }

  const cfg = authOrders.getSettings();
  const orders = authOrders.getOrders();
  const users = authOrders.state.users;
  const pendingCount = orders.filter((o) => !o.paymentReceived || o.status === 'pending_payment').length;
  const rechargePendingCount = orders.filter((o) => o.rechargePending).length;
  const activeCount = orders.filter((o) => o.paymentReceived && o.status === 'active').length;

  const merchantQrPreview = cfg.merchantQrImage
    ? `<img src="${cfg.merchantQrImage}" alt="Admin Merchant QR" style="width:128px;height:128px;object-fit:contain;border-radius:10px;background:#fff;padding:6px;border:1px solid var(--mp-border);" />`
    : `<div style="width:128px;height:128px;">${generateUpiQrSvg(cfg.merchantUpiId, '#6b1228')}</div>`;

  container.innerHTML = `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.5rem;">
          <div>
            <span class="badge badge-gold" style="margin-bottom:0.4rem;">🛡️ Admin Control Center</span>
            <h1 class="section-title" style="text-align:left;margin:0;font-size:clamp(1.5rem,3vw,2.1rem);">
              ${lang === 'en' ? 'Admin Panel — Charges, QR, 500-View Quota & Edits' : 'Admin Panel — ₹४९९ दर, QR, ५०० व्ह्यूज व पूर्ण एडिट नियंत्रण'}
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
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Paid & Active' : 'पेड व सक्रिय'}</div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:${rechargePendingCount ? '#dc2626' : 'var(--mp-primary)'};">${rechargePendingCount}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">${lang === 'en' ? 'Recharge Requests' : 'रिचार्ज विनंत्या'}</div>
          </div>
        </div>

        <!-- Website Charges, View Limit & Admin Merchant QR Settings -->
        <div class="studio-panel" style="margin-bottom:1.5rem;border-color:var(--mp-gold);">
          <h3 style="margin:0 0 0.85rem;font-size:1.08rem;color:var(--mp-primary);">
            ⚙️ ${lang === 'en' ? 'Template Pricing, 500-View Limit & Admin Payment QR Settings' : 'वेबसाइट दर (₹४९९), ५०० व्ह्यूज मर्यादा व Admin QR सेटिंग्ज'}
          </h3>
          <form id="admin-settings-form">
            <div class="form-grid-2" style="gap:1rem;align-items:start;">
              <div style="display:grid;gap:0.75rem;">
                <div class="form-grid-2" style="gap:0.75rem;">
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Price Per Template (₹)' : 'प्रति टेम्पलेट शुल्क (₹)'}</label>
                    <input type="number" id="adm-set-price" class="form-input" min="1" value="${cfg.templatePrice}" required />
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Guest Opens Limit / Pack' : 'लिंक व्ह्यूज मर्यादा (ग्राहक)'}</label>
                    <input type="number" id="adm-set-views" class="form-input" min="1" value="${cfg.viewsPerPack}" required />
                  </div>
                </div>
                <div class="form-grid-2" style="gap:0.75rem;">
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Recharge Price (₹ for +500 views)' : 'रिचार्ज शुल्क (₹ / +५०० व्ह्यूज)'}</label>
                    <input type="number" id="adm-set-recharge" class="form-input" min="1" value="${cfg.rechargePrice}" required />
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Admin UPI ID' : 'Admin UPI आयडी'}</label>
                    <input type="text" id="adm-set-upi" class="form-input" value="${cfg.merchantUpiId}" required />
                  </div>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">${lang === 'en' ? 'Merchant Display Name' : 'पेमेंट नाव (Merchant Name)'}</label>
                  <input type="text" id="adm-set-mname" class="form-input" value="${cfg.merchantName}" required />
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
                  <button type="submit" class="btn btn-primary btn-sm">💾 ${lang === 'en' ? 'Save Charges & Settings' : 'दर व QR सेटिंग्ज सेव्ह करा'}</button>
                  ${cfg.merchantQrImage ? `<button type="button" id="adm-qr-clear" class="btn btn-ghost btn-sm">✕ ${lang === 'en' ? 'Remove Custom QR' : 'अपलोड केलेला QR काढा'}</button>` : ''}
                </div>
              </div>

              <div style="display:flex;flex-direction:column;align-items:center;padding:0.85rem;border-radius:12px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);gap:0.6rem;">
                <div style="font-size:0.82rem;font-weight:700;color:var(--mp-primary);">
                  📱 ${lang === 'en' ? 'Customer Payment QR Preview' : 'ग्राहकांना दिसणारा पेमेंट QR'}
                </div>
                ${merchantQrPreview}
                <div style="width:100%;">
                  <label class="form-label" style="font-size:0.75rem;">${lang === 'en' ? 'Upload Your Own Payment QR Image (PhonePe / GPay / Paytm)' : 'तुमचा PhonePe / GPay QR फोटो अपलोड करा'}</label>
                  <input type="file" id="adm-qr-upload" accept="image/*" class="form-input" />
                </div>
              </div>
            </div>
          </form>
        </div>

        <!-- Orders Management -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <h3 style="margin:0 0 1rem;font-size:1.08rem;">
            💳 ${lang === 'en' ? 'Customer Orders, 1-Time Edit Status & 500-View Quota' : 'ग्राहक ऑर्डर्स, १-वेळ एडिट स्थिती व ५०० व्ह्यूज नियंत्रण'}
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

                const viewPct = Math.min(100, Math.round(((ord.viewCount || 0) / Math.max(1, ord.maxViews || cfg.viewsPerPack)) * 100));
                const limitHit = (ord.viewCount || 0) >= (ord.maxViews || cfg.viewsPerPack);

                const statusBadge = ord.status === 'locked'
                  ? `<span class="badge badge-hot">🔒 ${lang === 'en' ? 'Locked' : 'लॉक'}</span>`
                  : ord.paymentReceived
                  ? `<span class="badge badge-gold">✅ ${lang === 'en' ? 'Paid & Active' : 'पेमेंट पूर्ण व सक्रिय'}</span>`
                  : `<span class="badge badge-soft">⏳ ${lang === 'en' ? 'Payment Pending' : 'पेमेंट प्रतीक्षेत'}</span>`;

                const editBadge = !ord.paymentReceived
                  ? `<span class="badge" style="background:var(--mp-bg-200);color:var(--mp-text-muted);">🔒 ${lang === 'en' ? 'Edit Locked (Unpaid)' : 'पेमेंटनंतर १ एडिट'}</span>`
                  : ord.adminOnlyEdit
                  ? `<span class="badge badge-primary">🛡️ ${lang === 'en' ? '1-Time Edit Used · Admin Only' : '१ एडिट पूर्ण · Admin अधिकार'}</span>`
                  : `<span class="badge badge-gold">✏️ ${lang === 'en' ? '1 Customer Edit Remaining' : 'ग्राहकाकडे १ एडिट शिल्लक'}</span>`;

                const viewsBadge = `<span class="badge ${limitHit ? 'badge-hot' : 'badge-soft'}">👁️ ${ord.viewCount || 0} / ${ord.maxViews || cfg.viewsPerPack} ${lang === 'en' ? 'Views' : 'व्ह्यूज'}</span>`;

                const rechargeBadge = ord.rechargePending
                  ? `<span class="badge badge-hot">🔋 ${lang === 'en' ? `Recharge Req (UTR: ${ord.rechargeUtr})` : `रिचार्ज विनंती (UTR: ${ord.rechargeUtr})`}</span>`
                  : '';

                return `
                  <div style="padding:1rem;border-radius:14px;background:var(--mp-bg-100);border:1px solid ${ord.rechargePending ? '#dc2626' : 'var(--mp-border)'};">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;margin-bottom:0.6rem;">
                      <div>
                        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-bottom:0.35rem;">
                          <strong style="font-size:1.02rem;">${groom} &amp; ${bride}</strong>
                          ${statusBadge}
                          ${editBadge}
                          ${viewsBadge}
                          ${rechargeBadge}
                        </div>
                        <div style="font-size:0.82rem;color:var(--mp-text-muted);">
                          Order: <strong>${ord.id}</strong> • User: ${ord.ownerName} (${ord.ownerEmail}) •
                          Template: <strong>${lang === 'en' ? tpl.nameEn : tpl.nameMr}</strong> •
                          UTR: <strong>${ord.utrNumber || '—'}</strong> (₹${ord.amount})
                        </div>
                      </div>
                    </div>

                    <!-- Progress Bar for 500 Views -->
                    <div style="height:6px;border-radius:99px;background:rgba(0,0,0,0.08);overflow:hidden;margin-bottom:0.75rem;">
                      <div style="width:${viewPct}%;height:100%;background:${limitHit ? '#dc2626' : 'var(--mp-primary)'};"></div>
                    </div>

                    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                      ${!ord.paymentReceived ? `
                        <button type="button" class="btn btn-primary btn-sm" data-approve="${ord.id}">
                          💰 ${lang === 'en' ? 'Payment Received — Unlock 1-Time Edit & Link' : 'पेमेंट मिळाले — १ वेळा एडिट व लिंक सुरू करा'}
                        </button>
                      ` : ''}
                      <button type="button" class="btn ${ord.rechargePending || limitHit ? 'btn-primary' : 'btn-outline'} btn-sm" data-recharge="${ord.id}">
                        🔋 ${lang === 'en' ? `Add +${cfg.viewsPerPack} Views Recharge` : `+${cfg.viewsPerPack} व्ह्यूज रिचार्ज मंजूर करा`}
                      </button>
                      <a href="#/create?orderId=${ord.id}" class="btn btn-royal btn-sm">
                        ✏️ ${lang === 'en' ? 'Edit Patrika (Admin)' : 'पत्रिका एडिट करा (Admin)'}
                      </a>
                      ${ord.paymentReceived && ord.adminOnlyEdit ? `
                        <button type="button" class="btn btn-outline btn-sm" data-allow-edit="${ord.id}">
                          🔓 ${lang === 'en' ? 'Grant +1 Edit' : 'पुन्हा १ एडिट द्या'}
                        </button>
                      ` : ''}
                      <button type="button" class="btn btn-outline btn-sm" data-toggle-wa="${ord.id}">
                        💬 ${ord.whatsappAllowed ? (lang === 'en' ? 'Revoke WhatsApp' : 'WhatsApp बंद') : (lang === 'en' ? 'Allow WhatsApp' : 'WhatsApp सुरू')}
                      </button>
                      <a href="${liveLink}" class="btn btn-outline btn-sm">
                        👁️ ${lang === 'en' ? 'View Live' : 'पत्रिका पहा'}
                      </a>
                      <button type="button" class="btn btn-ghost btn-sm" data-test-limit="${ord.id}" title="Set viewCount = maxViews to test 501st block">
                        🧪 ${lang === 'en' ? `Test ${ord.maxViews || cfg.viewsPerPack} Limit` : `${ord.maxViews || cfg.viewsPerPack} मर्यादा तपासा`}
                      </button>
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

        <!-- Admin Login & Security Credentials Change Card -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <h3 style="margin:0 0 0.75rem;font-size:1.05rem;color:var(--mp-primary);">
            🔐 ${lang === 'en' ? 'Change Admin Login & Password' : 'Admin लॉगिन, ईमेल व पासवर्ड बदला'}
          </h3>
          <form id="admin-cred-form">
            <div class="form-grid-2" style="gap:0.75rem;">
              <div class="form-group" style="margin:0;">
                <label class="form-label">${lang === 'en' ? 'Admin Name' : 'Admin नाव'}</label>
                <input type="text" id="adm-cred-name" class="form-input" value="${authOrders.getCurrentUser()?.name || ''}" required />
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">${lang === 'en' ? 'Admin User ID / Email' : 'Admin User ID / ईमेल'}</label>
                <input type="text" id="adm-cred-email" class="form-input" value="${authOrders.getCurrentUser()?.email || ''}" required placeholder="e.g. sanket_admin or email@..." />
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">${lang === 'en' ? 'Admin Mobile Number' : 'Admin मोबाईल नंबर'}</label>
                <input type="text" id="adm-cred-phone" class="form-input" value="${authOrders.getCurrentUser()?.phone || ''}" />
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">${lang === 'en' ? 'Current Password (Required)' : 'सध्याचा पासवर्ड (आवश्यक)'}</label>
                <input type="password" id="adm-cred-curpass" class="form-input" required placeholder="••••••••" />
              </div>
              <div class="form-group" style="margin:0;">
                <label class="form-label">${lang === 'en' ? 'New Password (min 4 chars, optional)' : 'नवीन पासवर्ड (किमान ४ अक्षरे, ऐच्छिक)'}</label>
                <input type="password" id="adm-cred-newpass" class="form-input" minlength="4" placeholder="${lang === 'en' ? 'Leave blank to keep same' : 'बदल नको असल्यास रिकामे ठेवा'}" />
              </div>
              <div style="display:flex;align-items:flex-end;">
                <button type="submit" class="btn btn-royal btn-sm">🔑 ${lang === 'en' ? 'Update Admin Login' : 'Admin लॉगिन अपडेट करा'}</button>
              </div>
            </div>
            <div id="adm-cred-msg" style="font-size:0.82rem;margin-top:0.6rem;display:none;"></div>
          </form>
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
              ? 'Static GitHub Pages Mode: Settings, 1-time edit locks, and the 500-view quota counter are persisted locally in browser storage. Connect a backend database (e.g. Supabase) to synchronize global guest open counts across 500 separate guest phones.'
              : 'सूचना: सध्या ही साईट GitHub Pages वर स्टॅटिक असल्याने पेमेंट मंजुरी, १-वेळ एडिट लॉक आणि ५०० व्ह्यूजचा काउंटर ब्राउझरमध्ये सेव्ह होतो. ५०० वेगवेगळ्या ग्राहकांच्या मोबाईलवरून एकत्रित मोजणीसाठी पुढे Supabase बॅकएंड जोडता येईल.'}
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelector('#admin-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    authOrders.adminUpdateSettings({
      templatePrice: Number(container.querySelector('#adm-set-price').value),
      viewsPerPack: Number(container.querySelector('#adm-set-views').value),
      rechargePrice: Number(container.querySelector('#adm-set-recharge').value),
      merchantUpiId: container.querySelector('#adm-set-upi').value.trim(),
      merchantName: container.querySelector('#adm-set-mname').value.trim()
    });
    showToast(lang === 'en' ? 'Pricing & QR Settings saved!' : '₹४९९ दर, ५०० व्ह्यूज व QR सेटिंग्ज सेव्ह झाले! ✅');
    renderAdminPanelPage(container);
  });

  container.querySelector('#adm-qr-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUri = await compressAdminQrFile(file, 520);
    authOrders.adminUpdateSettings({ merchantQrImage: dataUri });
    showToast(lang === 'en' ? 'Merchant Payment QR uploaded!' : 'Admin पेमेंट QR फोटो अपलोड झाला! 📱');
    renderAdminPanelPage(container);
  });

  container.querySelector('#adm-qr-clear')?.addEventListener('click', () => {
    authOrders.adminUpdateSettings({ merchantQrImage: '' });
    renderAdminPanelPage(container);
  });

  container.querySelector('#admin-cred-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = authOrders.adminUpdateCredentials({
      name: container.querySelector('#adm-cred-name').value,
      email: container.querySelector('#adm-cred-email').value,
      phone: container.querySelector('#adm-cred-phone').value,
      currentPassword: container.querySelector('#adm-cred-curpass').value,
      newPassword: container.querySelector('#adm-cred-newpass').value
    });
    const msgEl = container.querySelector('#adm-cred-msg');
    if (!res.ok) {
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = '#dc2626';
        msgEl.textContent = lang === 'en' ? res.errorEn : res.errorMr;
      }
      return;
    }
    showToast(lang === 'en' ? 'Admin login credentials updated!' : 'Admin लॉगिन व पासवर्ड यशस्वीरीत्या बदलले! 🔐');
    renderAdminPanelPage(container);
  });

  container.querySelectorAll('[data-approve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminApprovePayment(btn.dataset.approve);
      showToast(lang === 'en'
        ? 'Payment verified! Customer 1-time edit & live link unlocked.'
        : 'पेमेंट मंजूर! ग्राहकाला १ वेळा एडिट व लिंक सुरू झाली! ✅');
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-recharge]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminApproveRecharge(btn.dataset.recharge);
      showToast(lang === 'en'
        ? `Added +${cfg.viewsPerPack} views recharge!`
        : `+${cfg.viewsPerPack} व्ह्यूज रिचार्ज मंजूर केले! 🔋`);
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-allow-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      authOrders.adminAllowExtraEdit(btn.dataset.allowEdit);
      showToast(lang === 'en' ? 'Granted +1 customer edit.' : 'ग्राहकाला पुन्हा १ एडिट परवानगी दिली.');
      renderAdminPanelPage(container);
    });
  });

  container.querySelectorAll('[data-test-limit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ord = authOrders.getOrderById(btn.dataset.testLimit);
      if (ord) {
        authOrders.adminSetViewCount(ord.id, ord.maxViews || cfg.viewsPerPack);
        showToast(lang === 'en'
          ? `Set ${ord.maxViews} views — next non-Admin open will require recharge!`
          : `${ord.maxViews} व्ह्यूज सेट केले — आता पुढची लिंक उघडल्यास रिचार्ज लॉक दिसेल!`);
        renderAdminPanelPage(container);
      }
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
