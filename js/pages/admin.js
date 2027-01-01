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

function formatAdminDate(val, lang = 'mr', withTime = false) {
  if (!val || val === 'Unknown') return '—';
  const d = /^\d{4}-\d{2}-\d{2}$/.test(val) ? new Date(`${val}T12:00:00`) : new Date(val);
  if (isNaN(d.getTime())) return String(val);
  const locale = lang === 'en' ? 'en-IN' : 'mr-IN';
  const opts = withTime
    ? { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { day: '2-digit', month: 'short', year: 'numeric' };
  return d.toLocaleDateString(locale, opts);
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
  const analytics = authOrders.getBusinessAnalytics();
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

        <!-- Business KPI Stats -->
        <div class="stats-4grid" style="margin-bottom:1.5rem;">
          <div class="stat-card" style="border-color:var(--mp-gold);">
            <div class="stat-val" style="color:var(--mp-emerald);">₹${analytics.totalRevenue.toLocaleString('en-IN')}</div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">
              ${lang === 'en' ? 'Total Business (Templates + Recharge)' : 'एकूण व्यवसाय (टेम्पलेट + रिचार्ज)'}
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-val text-primary">${analytics.paidOrdersCount} <small style="font-size:0.9rem;">(₹${analytics.purchaseRevenue})</small></div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">
              ${lang === 'en' ? 'Paid Templates Sold' : 'विकलेली टेम्पलेट्स (खरेदी)'}
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-val" style="color:var(--mp-gold);">${analytics.totalRechargeCount} <small style="font-size:0.9rem;">(₹${analytics.rechargeRevenue})</small></div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">
              ${lang === 'en' ? 'Views Recharges Revenue' : 'व्ह्यूज रिचार्ज उत्पन्न'}
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-val">${analytics.totalViewsUsed} <small style="font-size:0.9rem;color:var(--mp-emerald);">/ ${analytics.totalViewsRemaining} ${lang === 'en' ? 'left' : 'शिल्लक'}</small></div>
            <div class="text-muted" style="font-size:0.82rem;font-weight:700;">
              ${lang === 'en' ? `Link Clicks Used · Pending: ${pendingCount}/${rechargePendingCount}` : `वापरलेले / शिल्लक क्लिक्स • प्रलंबित: ${pendingCount}/${rechargePendingCount}`}
            </div>
          </div>
        </div>

        <!-- Date-Wise Sales & Business Summary -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <h3 style="margin:0 0 0.85rem;font-size:1.08rem;color:var(--mp-primary);">
            📅 ${lang === 'en' ? 'Date-Wise Template Purchases & Daily Business' : 'तारीखानुसार टेम्पलेट विक्री व एकूण व्यवसाय अहवाल'}
          </h3>
          ${analytics.byDate.length === 0 ? `
            <p class="text-muted" style="font-size:0.88rem;margin:0;">
              ${lang === 'en' ? 'No verified paid purchases recorded yet. Approve a payment below to view daily analytics.' : 'अद्याप कोणतेही पेमेंट मंजूर झालेले नाही. खालील ऑर्डर मंजूर करताच तारीखानुसार व्यवसाय दिसेल.'}
            </p>
          ` : `
            <div style="overflow-x:auto;">
              <table style="width:100%;border-collapse:collapse;font-size:0.86rem;text-align:left;">
                <thead>
                  <tr style="border-bottom:2px solid var(--mp-border);color:var(--mp-primary);">
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Date' : 'तारीख'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Templates Sold' : 'टेम्पलेट खरेदी'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Template Sales (₹)' : 'टेम्पलेट रक्कम'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Recharges (+Views)' : 'रिचार्ज (+व्ह्यूज)'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Recharge Amt (₹)' : 'रिचार्ज रक्कम'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Daily Total (₹)' : 'दिवसाचा एकूण व्यवसाय'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${analytics.byDate.map((row) => `
                    <tr style="border-bottom:1px solid var(--mp-border);">
                      <td style="padding:0.55rem 0.6rem;font-weight:700;">${formatAdminDate(row.dateKey, lang)} <small class="text-muted">(${row.dateKey})</small></td>
                      <td style="padding:0.55rem 0.6rem;"><strong>${row.purchaseCount}</strong></td>
                      <td style="padding:0.55rem 0.6rem;">₹${row.purchaseRevenue}</td>
                      <td style="padding:0.55rem 0.6rem;">${row.rechargeCount} <small class="text-muted">(+${row.rechargeViews})</small></td>
                      <td style="padding:0.55rem 0.6rem;">₹${row.rechargeRevenue}</td>
                      <td style="padding:0.55rem 0.6rem;font-weight:800;color:var(--mp-emerald);">₹${row.totalRevenue}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>

        <!-- Customer-Wise Clicks Used, Remaining Clicks & Payment Ledger -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">
            <h3 style="margin:0;font-size:1.08rem;color:var(--mp-primary);">
              📊 ${lang === 'en' ? 'Customer Purchases, Link Clicks Used, Remaining & Recharges' : 'ग्राहकनिहाय लिंक क्लिक्स, शिल्लक क्लिक्स व रिचार्ज तपशील'}
            </h3>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <input type="text" id="adm-ledger-search" class="form-input" style="width:210px;padding:0.4rem 0.65rem;font-size:0.82rem;" placeholder="${lang === 'en' ? 'Search customer / template...' : 'ग्राहक किंवा टेम्पलेट शोधा...'}" />
              <input type="date" id="adm-ledger-date" class="form-input" style="width:155px;padding:0.4rem 0.65rem;font-size:0.82rem;" />
            </div>
          </div>

          <div style="overflow-x:auto;margin-bottom:1.25rem;">
            <table id="adm-customer-usage-table" style="width:100%;border-collapse:collapse;font-size:0.84rem;text-align:left;">
              <thead>
                <tr style="border-bottom:2px solid var(--mp-border);color:var(--mp-primary);">
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Customer' : 'ग्राहक'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Template' : 'टेम्पलेट'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Purchase Date' : 'खरेदी तारीख'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Link Clicks Used' : 'लिंक क्लिक्स झाले'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Clicks Remaining' : 'शिल्लक क्लिक्स'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Total Limit' : 'एकूण पॅक'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Recharges' : 'रिचार्ज (+व्ह्यूज)'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Total Paid' : 'एकूण पेमेंट'}</th>
                </tr>
              </thead>
              <tbody>
                ${orders.map((ord) => {
                  const tpl = getTemplateBySlug(ord.templateSlug);
                  const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
                  const used = ord.viewCount || 0;
                  const max = ord.maxViews || cfg.viewsPerPack;
                  const remaining = Math.max(0, max - used);
                  const basePaid = ord.paymentReceived ? (ord.amount || 0) : 0;
                  const rchPaid = ord.rechargeAmountTotal || 0;
                  const totalPaid = basePaid + rchPaid;
                  const rchViewsAdded = (ord.paymentHistory || []).filter((tx) => tx.type === 'recharge').reduce((s, tx) => s + (tx.viewsAdded || 0), 0);
                  const dtIso = ord.paidAt || ord.createdAt;
                  const dtObj = new Date(dtIso);
                  const dtKey = !isNaN(dtObj.getTime()) ? `${dtObj.getFullYear()}-${String(dtObj.getMonth() + 1).padStart(2, '0')}-${String(dtObj.getDate()).padStart(2, '0')}` : '';
                  const searchBlob = `${ord.ownerName} ${ord.ownerEmail} ${ord.ownerPhone} ${tplName} ${ord.id}`.toLowerCase();

                  return `
                    <tr class="adm-cust-row" data-search="${searchBlob}" data-date="${dtKey}" style="border-bottom:1px solid var(--mp-border);">
                      <td style="padding:0.55rem 0.5rem;">
                        <strong>${ord.ownerName}</strong><br/>
                        <small class="text-muted">${ord.ownerPhone || ord.ownerEmail}</small>
                      </td>
                      <td style="padding:0.55rem 0.5rem;">${tplName}</td>
                      <td style="padding:0.55rem 0.5rem;">${formatAdminDate(dtIso, lang)}</td>
                      <td style="padding:0.55rem 0.5rem;font-weight:700;">${used}</td>
                      <td style="padding:0.55rem 0.5rem;font-weight:800;color:${remaining === 0 ? '#dc2626' : '#15803d'};">${remaining} ${lang === 'en' ? 'left' : 'शिल्लक'}</td>
                      <td style="padding:0.55rem 0.5rem;">${max}</td>
                      <td style="padding:0.55rem 0.5rem;">${ord.rechargeCount || 0} ${lang === 'en' ? 'times' : 'वेळा'} <small class="text-muted">(+${rchViewsAdded})</small></td>
                      <td style="padding:0.55rem 0.5rem;font-weight:800;color:var(--mp-primary);">
                        ${ord.paymentReceived ? `₹${totalPaid}` : `<span class="badge badge-soft">${lang === 'en' ? 'Pending' : 'प्रलंबित'}</span>`}
                        ${rchPaid > 0 ? `<br/><small class="text-muted">(₹${basePaid} + ₹${rchPaid})</small>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <h4 style="margin:0 0 0.6rem;font-size:0.95rem;color:var(--mp-primary);">
            🧾 ${lang === 'en' ? 'Payment & Recharge Transaction History (Who Paid What)' : 'प्रत्येक ग्राहकाच्या पेमेंट व रिचार्ज व्यवहारांचा सविस्तर तपशील'}
          </h4>
          ${analytics.transactions.length === 0 ? `
            <p class="text-muted" style="font-size:0.84rem;margin:0;">${lang === 'en' ? 'No payment transactions yet.' : 'अद्याप कोणतेही पेमेंट व्यवहार नोंदवलेले नाहीत.'}</p>
          ` : `
            <div style="overflow-x:auto;">
              <table id="adm-tx-table" style="width:100%;border-collapse:collapse;font-size:0.82rem;text-align:left;">
                <thead>
                  <tr style="border-bottom:1.5px solid var(--mp-border);color:var(--mp-text-muted);">
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Date & Time' : 'तारीख व वेळ'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Customer' : 'ग्राहक'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Template' : 'टेम्पलेट'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Payment Type' : 'प्रकार'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Views Added' : 'वाढवलेले व्ह्यूज'}</th>
                    <th style="padding:0.45rem 0.5rem;">UTR</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Amount (₹)' : 'रक्कम (₹)'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${analytics.transactions.map((tx) => {
                    const tpl = getTemplateBySlug(tx.templateSlug);
                    const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
                    const blob = `${tx.customerName} ${tx.customerEmail} ${tx.customerPhone} ${tplName} ${tx.utr} ${tx.orderId}`.toLowerCase();
                    return `
                      <tr class="adm-tx-row" data-search="${blob}" data-date="${tx.dateKey}" style="border-bottom:1px solid var(--mp-border);">
                        <td style="padding:0.45rem 0.5rem;">${formatAdminDate(tx.dateIso, lang, true)}</td>
                        <td style="padding:0.45rem 0.5rem;"><strong>${tx.customerName}</strong></td>
                        <td style="padding:0.45rem 0.5rem;">${tplName}</td>
                        <td style="padding:0.45rem 0.5rem;">
                          <span class="badge ${tx.type === 'recharge' ? 'badge-gold' : tx.type === 'bonus' ? 'badge-soft' : 'badge-primary'}">
                            ${tx.type === 'recharge'
                              ? (lang === 'en' ? '🔋 Views Recharge' : '🔋 व्ह्यूज रिचार्ज')
                              : tx.type === 'bonus'
                              ? (lang === 'en' ? '🎁 Admin VIP Limit' : '🎁 Admin सवलत (VIP)')
                              : (lang === 'en' ? '💳 Template Buy' : '💳 टेम्पलेट खरेदी')}
                          </span>
                        </td>
                        <td style="padding:0.45rem 0.5rem;font-weight:700;color:${tx.viewsAdded >= 0 ? '#15803d' : '#dc2626'};">${tx.viewsAdded >= 0 ? `+${tx.viewsAdded}` : tx.viewsAdded}</td>
                        <td style="padding:0.45rem 0.5rem;"><code>${tx.utr}</code></td>
                        <td style="padding:0.45rem 0.5rem;font-weight:800;">₹${tx.amount}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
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

                const usedViews = ord.viewCount || 0;
                const totalPackViews = ord.maxViews || cfg.viewsPerPack;
                const remViews = Math.max(0, totalPackViews - usedViews);
                const viewsBadge = `<span class="badge ${limitHit ? 'badge-hot' : 'badge-soft'}">👁️ ${lang === 'en' ? `Used: ${usedViews} · Left: ${remViews} / ${totalPackViews}` : `क्लिक्स: ${usedViews} · शिल्लक: ${remViews} / ${totalPackViews}`}</span>`;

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

                    <!-- Progress Bar for Views -->
                    <div style="height:6px;border-radius:99px;background:rgba(0,0,0,0.08);overflow:hidden;margin-bottom:0.75rem;">
                      <div style="width:${viewPct}%;height:100%;background:${limitHit ? '#dc2626' : 'var(--mp-primary)'};"></div>
                    </div>

                    <!-- Admin Custom View Quota Control (VIP / Close Customer: 800, 900, 1000+ within ₹499) -->
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;padding:0.55rem 0.7rem;border-radius:10px;background:var(--mp-card);border:1px dashed var(--mp-gold);margin-bottom:0.7rem;">
                      <span style="font-size:0.78rem;font-weight:700;color:var(--mp-primary);">
                        🎯 ${lang === 'en' ? 'Custom Views Limit (₹0 extra):' : 'जवळच्या ग्राहकासाठी व्ह्यूज मर्यादा वाढवा (₹० अतिरिक्त):'}
                      </span>
                      <input type="number" min="1" step="50" value="${totalPackViews}" data-maxviews-input="${ord.id}" class="form-input" style="width:92px;padding:0.28rem 0.5rem;font-size:0.8rem;" />
                      <button type="button" class="btn btn-royal btn-sm" data-set-maxviews="${ord.id}">
                        ✅ ${lang === 'en' ? 'Set Limit' : 'मर्यादा सेट करा'}
                      </button>
                      <button type="button" class="btn btn-outline btn-sm" data-quick-max="${ord.id}" data-val="800">800</button>
                      <button type="button" class="btn btn-outline btn-sm" data-quick-max="${ord.id}" data-val="900">900</button>
                      <button type="button" class="btn btn-outline btn-sm" data-quick-max="${ord.id}" data-val="1000">1000</button>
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

  // Live Search & Date Filter for Customer Usage & Transaction Ledger Tables
  const applyLedgerFilters = () => {
    const q = (container.querySelector('#adm-ledger-search')?.value || '').trim().toLowerCase();
    const d = container.querySelector('#adm-ledger-date')?.value || '';
    container.querySelectorAll('.adm-cust-row, .adm-tx-row').forEach((tr) => {
      const matchSearch = !q || (tr.dataset.search || '').includes(q);
      const matchDate = !d || tr.dataset.date === d;
      tr.style.display = matchSearch && matchDate ? '' : 'none';
    });
  };
  container.querySelector('#adm-ledger-search')?.addEventListener('input', applyLedgerFilters);
  container.querySelector('#adm-ledger-date')?.addEventListener('change', applyLedgerFilters);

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

  container.querySelectorAll('[data-set-maxviews]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.setMaxviews;
      const inp = container.querySelector(`[data-maxviews-input="${id}"]`);
      const val = Number(inp?.value);
      if (val >= 1 && authOrders.adminSetMaxViews(id, val)) {
        showToast(lang === 'en'
          ? `View limit updated to ${val} (₹0 extra)!`
          : `या ग्राहकाची व्ह्यूज मर्यादा ${val} केली आहे (अतिरिक्त शुल्क नाही)! 🎯`);
        renderAdminPanelPage(container);
      }
    });
  });

  container.querySelectorAll('[data-quick-max]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.quickMax;
      const val = Number(btn.dataset.val);
      if (authOrders.adminSetMaxViews(id, val)) {
        showToast(lang === 'en'
          ? `VIP View limit set to ${val}!`
          : `खास ग्राहकासाठी व्ह्यूज मर्यादा ${val} सेट केली! 🎯`);
        renderAdminPanelPage(container);
      }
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
