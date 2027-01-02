// Admin Panel (#/admin) — Merchant QR & ₹499 Charges Settings, Payment Approval, 500-View Recharge & Full Edit Control
import { authOrders } from '../auth-orders.js';
import { getTemplateBySlug } from '../templates-data.js';
import { generateUpiQrSvg } from '../svg-art.js';
import { isSupabaseConfigured } from '../supabase-sync.js';
import { store, showToast, buildInvitationSlug, encodeSharePayload, compressImageFile } from '../store.js';

const adminViewState = {
  fromDate: '',
  toDate: '',
  segment: 'all', // 'all' | 'live' | 'vip' | 'pending' | 'exhausted'
  showGst: false,
  search: ''
};

function toYmd(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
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
  const analytics = authOrders.getBusinessAnalytics(adminViewState.fromDate, adminViewState.toDate);
  const pendingCount = orders.filter((o) => !o.paymentReceived || o.status === 'pending_payment').length;
  const rechargePendingCount = orders.filter((o) => o.rechargePending).length;
  const pendingRequests = orders
    .filter((o) => !o.paymentReceived || o.rechargePending || o.status === 'pending_payment')
    .sort((a, b) => {
      const score = (o) => (o.rechargePending ? 3 : o.paymentScreenshot ? 2 : (o.utrNumber && o.utrNumber !== 'PENDING-UTR' ? 1 : 0));
      return score(b) - score(a);
    });
  const exhaustedCount = orders.filter((o) => o.paymentReceived && (o.viewCount || 0) >= (o.maxViews || cfg.viewsPerPack)).length;
  const rangeLabel = (adminViewState.fromDate || adminViewState.toDate)
    ? `${adminViewState.fromDate || 'सुरुवात'} → ${adminViewState.toDate || 'आज'}`
    : (lang === 'en' ? 'All Dates' : 'संपूर्ण कालावधी');
  const taxableVal = +(analytics.totalRevenue / 1.18).toFixed(2);
  const totalGst = +(analytics.totalRevenue - taxableVal).toFixed(2);
  const halfGst = +(totalGst / 2).toFixed(2);

  const enrichedOrders = orders.map((ord) => {
    const tpl = getTemplateBySlug(ord.templateSlug);
    const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
    const used = ord.viewCount || 0;
    const max = ord.maxViews || cfg.viewsPerPack;
    const remaining = Math.max(0, max - used);
    const history = Array.isArray(ord.paymentHistory) ? ord.paymentHistory : [];
    const freeBonusViews = history.filter((tx) => tx.type === 'bonus').reduce((s, tx) => s + (Number(tx.viewsAdded) || 0), 0);
    const rchViewsAdded = history.filter((tx) => tx.type === 'recharge').reduce((s, tx) => s + (Number(tx.viewsAdded) || 0), 0);
    const basePaid = ord.paymentReceived ? (ord.amount || 0) : 0;
    const rchPaid = ord.rechargeAmountTotal || 0;
    const totalPaid = basePaid + rchPaid;
    const dtIso = ord.paidAt || ord.createdAt;
    const dtObj = new Date(dtIso);
    const dtKey = !isNaN(dtObj.getTime()) ? toYmd(dtObj) : '';
    const isLiveNow = Boolean(ord.paymentReceived && ord.status === 'active' && used < max);
    const isExhausted = Boolean(ord.paymentReceived && used >= max);
    const isPending = Boolean(!ord.paymentReceived || ord.rechargePending || ord.status === 'pending_payment');
    const isVipBonus = freeBonusViews > 0;
    const searchBlob = `${ord.ownerName} ${ord.ownerEmail} ${ord.ownerPhone} ${tplName} ${ord.id}`.toLowerCase();
    return {
      ord, tpl, tplName, used, max, remaining, freeBonusViews, rchViewsAdded,
      basePaid, rchPaid, totalPaid, dtIso, dtKey,
      isLiveNow, isExhausted, isPending, isVipBonus, searchBlob
    };
  });

  const filteredCustomers = enrichedOrders.filter((item) => {
    if (adminViewState.segment === 'live' && !item.isLiveNow) return false;
    if (adminViewState.segment === 'vip' && !item.isVipBonus) return false;
    if (adminViewState.segment === 'pending' && !item.isPending) return false;
    if (adminViewState.segment === 'exhausted' && !item.isExhausted) return false;
    if (adminViewState.search && !item.searchBlob.includes(adminViewState.search)) return false;
    if (adminViewState.fromDate && item.dtKey && item.dtKey < adminViewState.fromDate) return false;
    if (adminViewState.toDate && item.dtKey && item.dtKey > adminViewState.toDate) return false;
    return true;
  });

  const filteredTx = analytics.transactions.filter((tx) => {
    if (!adminViewState.search) return true;
    const tpl = getTemplateBySlug(tx.templateSlug);
    const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
    const blob = `${tx.customerName} ${tx.customerEmail} ${tx.customerPhone} ${tplName} ${tx.utr} ${tx.orderId} ${tx.receiptNo}`.toLowerCase();
    return blob.includes(adminViewState.search);
  });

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
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
            <button type="button" id="adm-refresh-cloud" class="btn btn-outline btn-sm">🔄 ${lang === 'en' ? 'Sync Latest Requests' : 'नवीन विनंत्या तपासा'}</button>
            <a href="#/create" class="btn btn-primary">➕ ${lang === 'en' ? 'Create New Patrika' : 'नवीन पत्रिका तयार करा'}</a>
          </div>
        </div>

        <!-- Pending Customer Registration & Payment Screenshot (SS) Verification Queue -->
        <div class="studio-panel" style="margin-bottom:1.35rem;border:2px solid ${pendingRequests.length ? 'var(--mp-primary)' : 'var(--mp-border)'};background:${pendingRequests.length ? 'linear-gradient(135deg, rgba(107,18,40,0.03), rgba(201,151,44,0.08))' : '#fff'};">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.65rem;margin-bottom:0.85rem;">
            <div>
              <h3 style="margin:0;font-size:1.08rem;color:var(--mp-primary);">
                🔔 ${lang === 'en'
                  ? `Customer Registration & Payment SS Requests (${pendingRequests.length})`
                  : `नवीन ग्राहक नोंदणी व पेमेंट स्क्रीनशॉट (SS) मंजुरी विनंत्या (${pendingRequests.length})`}
              </h3>
              <small class="text-muted">
                ${lang === 'en'
                  ? 'Registered customers appear here immediately. Check customer Payment Screenshot (SS) or WhatsApp confirmation, then click Approve to unlock their access.'
                  : 'ग्राहकाने नोंदणी करताच विनंती इथे दिसेल. पेमेंट स्क्रीनशॉट (SS) किंवा WhatsApp खात्री तपासून "Approve" दाबताच ग्राहकाचा अ‍ॅक्सेस सुरू होईल.'}
              </small>
            </div>
          </div>

          ${pendingRequests.length === 0 ? `
            <div style="padding:0.75rem 1rem;border-radius:10px;background:rgba(22,163,74,0.08);color:#166534;font-weight:700;font-size:0.86rem;">
              ✅ ${lang === 'en' ? 'All customer registrations and payment requests are verified!' : 'सध्या सर्व ग्राहक नोंदणी व पेमेंट विनंत्या पूर्ण झाल्या आहेत.'}
            </div>
          ` : `
            <div style="display:grid;gap:0.85rem;">
              ${pendingRequests.map((req) => {
                const tpl = getTemplateBySlug(req.templateSlug);
                const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
                const ssKind = req.rechargePending ? 'recharge' : 'payment';
                const ssImg = req.rechargePending ? req.rechargeScreenshot : req.paymentScreenshot;
                const hasUtr = Boolean((req.rechargePending ? req.rechargeUtr : req.utrNumber) && !String(req.utrNumber || '').startsWith('PENDING'));
                const waDigits = String(req.ownerPhone || '').replace(/\D/g, '');
                const waHref = waDigits
                  ? `https://wa.me/${waDigits.length === 10 ? '91' + waDigits : waDigits}?text=${encodeURIComponent(`नमस्कार ${req.ownerName}, मंगलपत्रिका (${req.id}) संदर्भात तुमची नोंदणी व पेमेंट विनंती प्राप्त झाली आहे.`)}`
                  : '';

                const reqBadge = req.rechargePending
                  ? `<span class="badge badge-hot">🔋 ${lang === 'en' ? `Recharge Request (₹${cfg.rechargePrice})` : `रिचार्ज विनंती (₹${cfg.rechargePrice})`}</span>`
                  : ssImg || hasUtr
                  ? `<span class="badge badge-gold">📸 ${lang === 'en' ? 'Payment SS / UTR Received — Ready to Approve' : 'पेमेंट SS / UTR प्राप्त — तपासून मंजूर करा'}</span>`
                  : `<span class="badge badge-soft">📝 ${lang === 'en' ? 'Registered — Awaiting Payment SS' : 'नोंदणी पूर्ण — पेमेंट SS प्रतीक्षेत'}</span>`;

                return `
                  <div style="display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:center;padding:0.95rem 1.05rem;border-radius:12px;background:#fff;border:1.5px solid ${ssImg || req.rechargePending ? 'var(--mp-gold)' : 'var(--mp-border)'};">
                    <div>
                      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;margin-bottom:0.35rem;">
                        <strong style="font-size:1rem;color:var(--mp-primary);">${req.ownerName}</strong>
                        ${reqBadge}
                      </div>
                      <div style="font-size:0.82rem;color:var(--mp-text-muted);line-height:1.55;">
                        📱 <strong>${req.ownerPhone || '—'}</strong> • ✉️ ${req.ownerEmail}<br/>
                        🆔 Order: <strong>${req.id}</strong> • 🎨 ${tplName} • 💰 <strong>₹${req.rechargePending ? cfg.rechargePrice : req.amount}</strong> • 🧾 UTR: <code>${(req.rechargePending ? req.rechargeUtr : req.utrNumber) || (lang === 'en' ? 'Not submitted' : 'अजून नाही')}</code><br/>
                        🕒 ${lang === 'en' ? 'Registered:' : 'नोंदणी वेळ:'} ${formatAdminDate(req.createdAt, lang, true)}
                      </div>
                      <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.65rem;">
                        ${!req.paymentReceived ? `
                          <button type="button" class="btn btn-primary btn-sm" data-approve="${req.id}">
                            ✅ ${lang === 'en' ? 'Confirm SS & Approve Request' : 'SS तपासून विनंती मंजूर करा'}
                          </button>
                        ` : ''}
                        ${req.rechargePending ? `
                          <button type="button" class="btn btn-primary btn-sm" data-recharge="${req.id}">
                            🔋 ${lang === 'en' ? `Verify Recharge SS & Add +${cfg.viewsPerPack} Views` : `रिचार्ज SS तपासून +${cfg.viewsPerPack} व्ह्यूज द्या`}
                          </button>
                        ` : ''}
                        ${ssImg ? `
                          <button type="button" class="btn btn-royal btn-sm" data-view-ss="${req.id}" data-ss-kind="${ssKind}">
                            🔍 ${lang === 'en' ? 'View Payment SS' : 'पेमेंट SS पहा'}
                          </button>
                        ` : ''}
                        ${waHref ? `
                          <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
                            💬 ${lang === 'en' ? 'WhatsApp Customer' : 'ग्राहकाला WhatsApp'}
                          </a>
                        ` : ''}
                        <button type="button" class="btn btn-ghost btn-sm" data-del-ord="${req.id}" title="Remove request">🗑️</button>
                      </div>
                    </div>

                    <div style="text-align:center;">
                      ${ssImg ? `
                        <button type="button" data-view-ss="${req.id}" data-ss-kind="${ssKind}" style="border:2px solid var(--mp-gold);border-radius:10px;padding:3px;background:#fff;cursor:pointer;">
                          <img src="${ssImg}" alt="Customer Payment SS" style="width:84px;height:104px;object-fit:cover;border-radius:7px;display:block;" />
                          <span style="display:block;font-size:0.68rem;font-weight:700;color:var(--mp-primary);margin-top:2px;">🔍 Zoom SS</span>
                        </button>
                      ` : `
                        <div style="width:92px;padding:0.65rem 0.45rem;border-radius:10px;border:1px dashed var(--mp-border);background:var(--mp-bg-100);font-size:0.72rem;color:var(--mp-text-muted);">
                          ${lang === 'en' ? 'No SS uploaded yet (or sent on WhatsApp)' : 'SS अपलोड नाही (WhatsApp तपासा)'}
                        </div>
                      `}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <!-- CA / Auditor Date-Range Business Calculator & Export Bar -->
        <div class="studio-panel" style="margin-bottom:1.35rem;border:1.5px solid var(--mp-gold);background:var(--mp-bg-100);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">
            <div>
              <h3 style="margin:0;font-size:1.05rem;color:var(--mp-primary);">
                📅 ${lang === 'en' ? 'Monthly / Custom Date-Range Business Calculator & CA Audit Tools' : 'मासिक / ठराविक दिवसांचा व्यवसाय कॅल्क्युलेटर व CA ऑडिट टूल्स'}
              </h3>
              <small class="text-muted">${lang === 'en' ? `Showing financial summary for: ${rangeLabel}` : `निवडलेला कालावधी: ${rangeLabel}`}</small>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
              <button type="button" id="adm-export-csv" class="btn btn-primary btn-sm">📥 ${lang === 'en' ? 'Export CA Excel/CSV' : 'CA Excel / CSV डाउनलोड'}</button>
              <button type="button" id="adm-print-report" class="btn btn-outline btn-sm">🖨️ ${lang === 'en' ? 'Print / PDF' : 'प्रिंट / PDF'}</button>
              <button type="button" id="adm-backup-json" class="btn btn-outline btn-sm">💾 ${lang === 'en' ? 'Backup Data' : 'डेटा बॅकअप'}</button>
              <label class="btn btn-ghost btn-sm" style="cursor:pointer;margin:0;">
                📂 ${lang === 'en' ? 'Restore' : 'रिस्टोअर'}
                <input type="file" id="adm-restore-json" accept="application/json" style="display:none;" />
              </label>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:end;margin-bottom:0.85rem;">
            <div>
              <label class="form-label" style="font-size:0.75rem;">${lang === 'en' ? 'From Date' : 'दिनांक पासून'}</label>
              <input type="date" id="adm-range-from" class="form-input" value="${adminViewState.fromDate}" style="width:155px;padding:0.4rem 0.6rem;font-size:0.84rem;" />
            </div>
            <div>
              <label class="form-label" style="font-size:0.75rem;">${lang === 'en' ? 'To Date' : 'दिनांक पर्यंत'}</label>
              <input type="date" id="adm-range-to" class="form-input" value="${adminViewState.toDate}" style="width:155px;padding:0.4rem 0.6rem;font-size:0.84rem;" />
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
              <button type="button" class="filter-chip" data-preset="today">${lang === 'en' ? 'Today' : 'आज'}</button>
              <button type="button" class="filter-chip" data-preset="7d">${lang === 'en' ? 'Last 7 Days' : 'मागील ७ दिवस'}</button>
              <button type="button" class="filter-chip" data-preset="this_month">${lang === 'en' ? 'This Month' : 'हा महिना'}</button>
              <button type="button" class="filter-chip" data-preset="last_month">${lang === 'en' ? 'Last Month' : 'मागील महिना'}</button>
              <button type="button" class="filter-chip ${!adminViewState.fromDate && !adminViewState.toDate ? 'active' : ''}" data-preset="all">${lang === 'en' ? 'All Time' : 'सर्व कालावधी'}</button>
            </div>
            <label style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.82rem;font-weight:700;cursor:pointer;margin-left:auto;">
              <input type="checkbox" id="adm-gst-toggle" ${adminViewState.showGst ? 'checked' : ''} />
              📊 ${lang === 'en' ? 'CA GST 18% Breakup' : 'CA GST १८% हिशोब पहा'}
            </label>
          </div>

          <!-- Business KPI Stats for Selected Date Range -->
          <div class="stats-4grid" style="margin-bottom:0.75rem;">
            <div class="stat-card" style="border-color:var(--mp-gold);background:#fff;">
              <div class="stat-val" style="color:var(--mp-emerald);">₹${analytics.totalRevenue.toLocaleString('en-IN')}</div>
              <div class="text-muted" style="font-size:0.8rem;font-weight:700;">
                ${lang === 'en' ? 'Selected Period Business' : 'निवडलेल्या कालावधीचा एकूण व्यवसाय'}
              </div>
              <small class="text-muted">${lang === 'en' ? `Templates ₹${analytics.purchaseRevenue} + Recharge ₹${analytics.rechargeRevenue}` : `टेम्पलेट ₹${analytics.purchaseRevenue} + रिचार्ज ₹${analytics.rechargeRevenue}`}</small>
            </div>
            <div class="stat-card" style="background:#fff;">
              <div class="stat-val text-primary">${analytics.paidOrdersCount} <small style="font-size:0.9rem;">(₹${analytics.purchaseRevenue})</small></div>
              <div class="text-muted" style="font-size:0.8rem;font-weight:700;">
                ${lang === 'en' ? 'Templates Purchased' : 'विकलेली टेम्पलेट्स (खरेदी)'}
              </div>
              <small class="text-muted">${lang === 'en' ? `Pending Receivable: ₹${analytics.pendingReceivable}` : `प्रलंबित येणे बाकी: ₹${analytics.pendingReceivable}`}</small>
            </div>
            <div class="stat-card" style="background:#fff;">
              <div class="stat-val" style="color:var(--mp-gold);">${analytics.totalRechargeCount} <small style="font-size:0.9rem;">(₹${analytics.rechargeRevenue})</small></div>
              <div class="text-muted" style="font-size:0.8rem;font-weight:700;">
                ${lang === 'en' ? 'Recharges & Free Bonus Views' : 'रिचार्ज उत्पन्न व मोफत VIP व्ह्यूज'}
              </div>
              <small class="text-muted">${lang === 'en' ? `VIP Free Bonus: +${analytics.bonusViewsGiven} views (₹0)` : `मोफत VIP सवलत व्ह्यूज: +${analytics.bonusViewsGiven} (₹०)`}</small>
            </div>
            <div class="stat-card" style="background:#fff;">
              <div class="stat-val" style="color:#15803d;">🟢 ${analytics.liveActiveCount} <small style="font-size:0.85rem;color:var(--mp-text-muted);">(${analytics.totalViewsUsed}/${analytics.totalViewsRemaining})</small></div>
              <div class="text-muted" style="font-size:0.8rem;font-weight:700;">
                ${lang === 'en' ? 'Live Active Links (Used / Left)' : 'सध्या लाईव्ह ग्राहक (क्लिक्स / शिल्लक)'}
              </div>
              <small class="text-muted">${lang === 'en' ? `VIP Bonus Customers: ${analytics.vipCustomersCount}` : `मोफत व्ह्यूज दिलेले ग्राहक: ${analytics.vipCustomersCount}`}</small>
            </div>
          </div>

          ${adminViewState.showGst ? `
            <div style="padding:0.75rem 1rem;border-radius:10px;background:#fff;border:1px solid var(--mp-border);display:flex;flex-wrap:wrap;gap:1.25rem;font-size:0.84rem;">
              <span><strong>${lang === 'en' ? 'Gross Collected:' : 'एकूण जमा (Gross):'}</strong> ₹${analytics.totalRevenue.toFixed(2)}</span>
              <span><strong>${lang === 'en' ? 'Taxable Value (Excl. 18% GST):' : 'करपात्र मूल्य (Taxable):'}</strong> ₹${taxableVal.toFixed(2)}</span>
              <span><strong>CGST (9%):</strong> ₹${halfGst.toFixed(2)}</span>
              <span><strong>SGST (9%):</strong> ₹${halfGst.toFixed(2)}</span>
              <span><strong>${lang === 'en' ? 'Total GST (18%):' : 'एकूण GST (१८%):'}</strong> ₹${totalGst.toFixed(2)}</span>
            </div>
          ` : ''}
        </div>

        <!-- Date-Wise Sales & Business Summary (With Grand Total Row) -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <h3 style="margin:0 0 0.85rem;font-size:1.08rem;color:var(--mp-primary);">
            📆 ${lang === 'en' ? `Date-Wise Sales Breakdown (${rangeLabel})` : `तारीखानुसार दैनिक विक्री व व्यवसाय तक्ता (${rangeLabel})`}
          </h3>
          ${analytics.byDate.length === 0 ? `
            <p class="text-muted" style="font-size:0.88rem;margin:0;">
              ${lang === 'en' ? 'No verified transactions in the selected date range.' : 'निवडलेल्या तारखांमध्ये कोणताही मंजूर व्यवहार नाही.'}
            </p>
          ` : `
            <div style="overflow-x:auto;">
              <table style="width:100%;border-collapse:collapse;font-size:0.85rem;text-align:left;">
                <thead>
                  <tr style="border-bottom:2px solid var(--mp-border);color:var(--mp-primary);">
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Date' : 'तारीख'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Templates Sold' : 'टेम्पलेट खरेदी'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Template Amt (₹)' : 'टेम्पलेट रक्कम'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Recharges (+Views)' : 'रिचार्ज (+व्ह्यूज)'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Recharge Amt (₹)' : 'रिचार्ज रक्कम'}</th>
                    <th style="padding:0.55rem 0.6rem;">${lang === 'en' ? 'Free Bonus Views' : 'मोफत VIP व्ह्यूज'}</th>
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
                      <td style="padding:0.55rem 0.6rem;">${row.bonusViews ? `<span class="badge badge-soft">+${row.bonusViews}</span>` : '—'}</td>
                      <td style="padding:0.55rem 0.6rem;font-weight:800;color:var(--mp-emerald);">₹${row.totalRevenue}</td>
                    </tr>
                  `).join('')}
                </tbody>
                <tfoot>
                  <tr style="border-top:2px solid var(--mp-primary);background:var(--mp-bg-100);font-weight:800;">
                    <td style="padding:0.6rem;">${lang === 'en' ? 'TOTAL (Selected Period)' : 'एकूण बेरीज'}</td>
                    <td style="padding:0.6rem;">${analytics.paidOrdersCount}</td>
                    <td style="padding:0.6rem;">₹${analytics.purchaseRevenue}</td>
                    <td style="padding:0.6rem;">${analytics.totalRechargeCount}</td>
                    <td style="padding:0.6rem;">₹${analytics.rechargeRevenue}</td>
                    <td style="padding:0.6rem;">+${analytics.bonusViewsGiven}</td>
                    <td style="padding:0.6rem;color:var(--mp-emerald);">₹${analytics.totalRevenue}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          `}
        </div>

        <!-- Customer-Wise Clicks Used, Remaining Clicks, Free Bonus Views & Live Status -->
        <div class="studio-panel" style="margin-bottom:1.5rem;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">
            <h3 style="margin:0;font-size:1.08rem;color:var(--mp-primary);">
              📊 ${lang === 'en' ? 'Customer Accounts: Live Status, Free Views, Link Clicks & Payments' : 'ग्राहक खातेवही: सध्या लाईव्ह स्थिती, मोफत व्ह्यूज, लिंक क्लिक्स व पेमेंट'}
            </h3>
            <input type="text" id="adm-ledger-search" class="form-input" value="${adminViewState.search}" style="width:240px;padding:0.42rem 0.7rem;font-size:0.82rem;" placeholder="${lang === 'en' ? 'Search customer, phone, template, UTR...' : 'नाव, मोबाईल, टेम्पलेट, UTR शोधा...'}" />
          </div>

          <!-- Customer Segment Filter Pills -->
          <div class="filter-chips" style="margin-bottom:1rem;">
            <button type="button" class="filter-chip ${adminViewState.segment === 'all' ? 'active' : ''}" data-seg="all">
              ${lang === 'en' ? `All (${orders.length})` : `सर्व ग्राहक (${orders.length})`}
            </button>
            <button type="button" class="filter-chip ${adminViewState.segment === 'live' ? 'active' : ''}" data-seg="live">
              🟢 ${lang === 'en' ? `Live Active (${analytics.liveActiveCount})` : `सध्या लाईव्ह (${analytics.liveActiveCount})`}
            </button>
            <button type="button" class="filter-chip ${adminViewState.segment === 'vip' ? 'active' : ''}" data-seg="vip">
              🎁 ${lang === 'en' ? `Free Views Given (${analytics.vipCustomersCount})` : `मोफत व्ह्यूज दिलेले (${analytics.vipCustomersCount})`}
            </button>
            <button type="button" class="filter-chip ${adminViewState.segment === 'pending' ? 'active' : ''}" data-seg="pending">
              ⏳ ${lang === 'en' ? `Pending (${pendingCount + rechargePendingCount})` : `प्रलंबित (${pendingCount + rechargePendingCount})`}
            </button>
            <button type="button" class="filter-chip ${adminViewState.segment === 'exhausted' ? 'active' : ''}" data-seg="exhausted">
              🔋 ${lang === 'en' ? `Limit Reached (${exhaustedCount})` : `मर्यादा संपलेले (${exhaustedCount})`}
            </button>
          </div>

          <div style="overflow-x:auto;margin-bottom:1.25rem;">
            <table id="adm-customer-usage-table" style="width:100%;border-collapse:collapse;font-size:0.83rem;text-align:left;">
              <thead>
                <tr style="border-bottom:2px solid var(--mp-border);color:var(--mp-primary);">
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Status' : 'स्थिती'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Customer' : 'ग्राहक'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Template' : 'टेम्पलेट'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Purchase Date' : 'खरेदी तारीख'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Used' : 'झालेले क्लिक्स'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Remaining' : 'शिल्लक क्लिक्स'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Total Limit' : 'एकूण पॅक'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Free Bonus Views' : 'मोफत दिलेले व्ह्यूज'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Recharges' : 'रिचार्ज'}</th>
                  <th style="padding:0.55rem 0.5rem;">${lang === 'en' ? 'Total Paid' : 'एकूण पेमेंट'}</th>
                </tr>
              </thead>
              <tbody>
                ${filteredCustomers.length === 0 ? `
                  <tr><td colspan="10" style="padding:1rem;text-align:center;" class="text-muted">${lang === 'en' ? 'No customers match this filter.' : 'या फिल्टरमध्ये कोणताही ग्राहक नाही.'}</td></tr>
                ` : filteredCustomers.map((it) => {
                  const { ord, tplName, used, max, remaining, freeBonusViews, rchViewsAdded, basePaid, rchPaid, totalPaid, dtIso, isLiveNow, isExhausted } = it;
                  const livePill = isLiveNow
                    ? `<span class="badge" style="background:rgba(22,163,74,0.14);color:#15803d;">🟢 ${lang === 'en' ? 'Live' : 'लाईव्ह'}</span>`
                    : isExhausted
                    ? `<span class="badge badge-hot">🔋 ${lang === 'en' ? 'Limit Hit' : 'संपले'}</span>`
                    : ord.status === 'locked'
                    ? `<span class="badge badge-hot">🔒 ${lang === 'en' ? 'Locked' : 'लॉक'}</span>`
                    : `<span class="badge badge-soft">⏳ ${lang === 'en' ? 'Pending' : 'प्रलंबित'}</span>`;

                  return `
                    <tr style="border-bottom:1px solid var(--mp-border);">
                      <td style="padding:0.55rem 0.5rem;">${livePill}</td>
                      <td style="padding:0.55rem 0.5rem;">
                        <strong>${ord.ownerName}</strong><br/>
                        <small class="text-muted">${ord.ownerPhone || ord.ownerEmail}</small>
                      </td>
                      <td style="padding:0.55rem 0.5rem;">${tplName}</td>
                      <td style="padding:0.55rem 0.5rem;">${formatAdminDate(dtIso, lang)}</td>
                      <td style="padding:0.55rem 0.5rem;font-weight:700;">${used}</td>
                      <td style="padding:0.55rem 0.5rem;font-weight:800;color:${remaining === 0 ? '#dc2626' : '#15803d'};">${remaining} ${lang === 'en' ? 'left' : 'शिल्लक'}</td>
                      <td style="padding:0.55rem 0.5rem;font-weight:700;">${max}</td>
                      <td style="padding:0.55rem 0.5rem;">
                        ${freeBonusViews > 0
                          ? `<span class="badge badge-gold">🎁 +${freeBonusViews} Free</span>`
                          : `<span class="text-muted">—</span>`}
                      </td>
                      <td style="padding:0.55rem 0.5rem;">${ord.rechargeCount || 0} ${lang === 'en' ? 'x' : 'वेळा'} <small class="text-muted">(+${rchViewsAdded})</small></td>
                      <td style="padding:0.55rem 0.5rem;font-weight:800;color:var(--mp-primary);">
                        ${ord.paymentReceived ? `₹${totalPaid}` : `<span class="badge badge-soft">${lang === 'en' ? 'Pending' : 'प्रलंबित'}</span>`}
                        ${rchPaid > 0 ? `<br/><small class="text-muted">(₹${basePaid}+₹${rchPaid})</small>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <h4 style="margin:0 0 0.6rem;font-size:0.95rem;color:var(--mp-primary);">
            🧾 ${lang === 'en' ? `Audit Voucher Ledger (${rangeLabel})` : `CA पावती व व्यवहार खातेवही (${rangeLabel})`}
          </h4>
          ${filteredTx.length === 0 ? `
            <p class="text-muted" style="font-size:0.84rem;margin:0;">${lang === 'en' ? 'No payment transactions match this range/search.' : 'निवडलेल्या कालावधीत कोणतेही व्यवहार नाहीत.'}</p>
          ` : `
            <div style="overflow-x:auto;">
              <table id="adm-tx-table" style="width:100%;border-collapse:collapse;font-size:0.82rem;text-align:left;">
                <thead>
                  <tr style="border-bottom:1.5px solid var(--mp-border);color:var(--mp-text-muted);">
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Receipt #' : 'पावती क्र.'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Date & Time' : 'तारीख व वेळ'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Customer' : 'ग्राहक'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Template' : 'टेम्पलेट'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Type' : 'प्रकार'}</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Views' : 'व्ह्यूज'}</th>
                    <th style="padding:0.45rem 0.5rem;">UTR</th>
                    <th style="padding:0.45rem 0.5rem;">${lang === 'en' ? 'Amount (₹)' : 'रक्कम (₹)'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredTx.map((tx) => {
                    const tpl = getTemplateBySlug(tx.templateSlug);
                    const tplName = lang === 'en' ? tpl.nameEn : tpl.nameMr;
                    return `
                      <tr style="border-bottom:1px solid var(--mp-border);">
                        <td style="padding:0.45rem 0.5rem;"><code>${tx.receiptNo}</code></td>
                        <td style="padding:0.45rem 0.5rem;">${formatAdminDate(tx.dateIso, lang, true)}</td>
                        <td style="padding:0.45rem 0.5rem;"><strong>${tx.customerName}</strong></td>
                        <td style="padding:0.45rem 0.5rem;">${tplName}</td>
                        <td style="padding:0.45rem 0.5rem;">
                          <span class="badge ${tx.type === 'recharge' ? 'badge-gold' : tx.type === 'bonus' ? 'badge-soft' : 'badge-primary'}">
                            ${tx.type === 'recharge'
                              ? (lang === 'en' ? '🔋 Views Recharge' : '🔋 व्ह्यूज रिचार्ज')
                              : tx.type === 'bonus'
                              ? (lang === 'en' ? '🎁 Free VIP Views' : '🎁 मोफत VIP व्ह्यूज')
                              : (lang === 'en' ? '💳 Template Buy' : '💳 टेम्पलेट खरेदी')}
                          </span>
                        </td>
                        <td style="padding:0.45rem 0.5rem;font-weight:700;color:${tx.viewsAdded >= 0 ? '#15803d' : '#dc2626'};">${tx.viewsAdded >= 0 ? `+${tx.viewsAdded}` : tx.viewsAdded}</td>
                        <td style="padding:0.45rem 0.5rem;">
                          <code>${tx.utr}</code>
                          ${tx.isDupUtr ? `<span class="badge badge-hot" style="margin-left:4px;">⚠️ Duplicate UTR</span>` : ''}
                        </td>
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
                    <label class="form-label">${lang === 'en' ? 'Price Per Template (₹)' : 'वेब पत्रिका शुल्क (₹)'}</label>
                    <input type="number" id="adm-set-price" class="form-input" min="1" value="${cfg.templatePrice}" required />
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Premium Video Starting Price (₹)' : 'प्रीमियम व्हिडिओ सुरुवातीचा दर (₹)'}</label>
                    <input type="number" id="adm-set-premprice" class="form-input" min="1" value="${cfg.premiumBasePrice || 999}" required />
                  </div>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">${lang === 'en' ? 'Guest Opens Limit / Pack' : 'लिंक व्ह्यूज मर्यादा (ग्राहक)'}</label>
                  <input type="number" id="adm-set-views" class="form-input" min="1" value="${cfg.viewsPerPack}" required />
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
                <div class="form-grid-2" style="gap:0.75rem;">
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Merchant Display Name' : 'पेमेंट नाव (Merchant Name)'}</label>
                    <input type="text" id="adm-set-mname" class="form-input" value="${cfg.merchantName}" required />
                  </div>
                  <div class="form-group" style="margin:0;">
                    <label class="form-label">${lang === 'en' ? 'Support WhatsApp (with 91)' : 'सपोर्ट WhatsApp नंबर (91 सह)'}</label>
                    <input type="text" id="adm-set-wa" class="form-input" value="${cfg.supportWhatsapp || '919800000001'}" required />
                  </div>
                </div>
                <div class="form-group" style="margin:0;">
                  <label class="form-label">${lang === 'en' ? 'Support Email' : 'सपोर्ट ईमेल'}</label>
                  <input type="email" id="adm-set-supemail" class="form-input" value="${cfg.supportEmail || 'support@mangalpatrika.in'}" required />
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
                      ${ord.paymentScreenshot ? `
                        <button type="button" class="btn btn-outline btn-sm" data-view-ss="${ord.id}" data-ss-kind="payment">
                          🖼️ ${lang === 'en' ? 'Payment SS' : 'पेमेंट SS'}
                        </button>
                      ` : ''}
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
          <div style="padding:0.85rem;border-radius:10px;background:${isSupabaseConfigured() ? 'rgba(22,163,74,0.1)' : 'var(--mp-primary-soft)'};font-size:0.82rem;color:var(--mp-text);">
            ${isSupabaseConfigured()
              ? (lang === 'en'
                ? '🟢 <strong>Supabase Cloud Sync Active:</strong> Orders, 1-time edit locks, and 500-view quotas are synchronized across all customer & guest devices.'
                : '🟢 <strong>Supabase Cloud जोडलेले आहे:</strong> सर्व ऑर्डर्स, १-वेळ एडिट लॉक आणि ५०० व्ह्यूज काउंटर सर्व डिव्हाइसेसवर रिअल-टाइम सिंक होत आहेत.')
              : (lang === 'en'
                ? '☁️ <strong>Cloud Sync Ready (Local Mode Active):</strong> Paste your free Supabase URL & Anon Key in <code>js/supabase-config.js</code> and run <code>supabase-schema.sql</code> to sync across all phones globally.'
                : '☁️ <strong>Cloud डेटाबेस (Supabase) सेटअप तयार:</strong> सध्या स्थानिक ब्राउझर मोड सुरू आहे. सर्व ग्राहकांच्या मोबाईलवर रिअल-टाइम सिंक व ५०० व्ह्यूज मोजणीसाठी <code>supabase-schema.sql</code> चालवून <code>js/supabase-config.js</code> मध्ये Supabase URL व Key पेस्ट करा.')}
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelector('#admin-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    authOrders.adminUpdateSettings({
      templatePrice: Number(container.querySelector('#adm-set-price').value),
      premiumBasePrice: Number(container.querySelector('#adm-set-premprice').value),
      viewsPerPack: Number(container.querySelector('#adm-set-views').value),
      rechargePrice: Number(container.querySelector('#adm-set-recharge').value),
      merchantUpiId: container.querySelector('#adm-set-upi').value.trim(),
      merchantName: container.querySelector('#adm-set-mname').value.trim(),
      supportWhatsapp: container.querySelector('#adm-set-wa').value.trim(),
      supportEmail: container.querySelector('#adm-set-supemail').value.trim()
    });
    showToast(lang === 'en' ? 'Pricing, QR & Support Settings saved!' : '₹४९९ दर, QR व सपोर्ट सेटिंग्ज सेव्ह झाले! ✅');
    renderAdminPanelPage(container);
  });

  container.querySelector('#adm-qr-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUri = await compressImageFile(file, 520, 0.86);
    authOrders.adminUpdateSettings({ merchantQrImage: dataUri });
    showToast(lang === 'en' ? 'Merchant Payment QR uploaded!' : 'Admin पेमेंट QR फोटो अपलोड झाला! 📱');
    renderAdminPanelPage(container);
  });

  container.querySelector('#adm-qr-clear')?.addEventListener('click', () => {
    authOrders.adminUpdateSettings({ merchantQrImage: '' });
    renderAdminPanelPage(container);
  });

  container.querySelector('#adm-refresh-cloud')?.addEventListener('click', async () => {
    await authOrders.hydrateFromCloud();
    showToast(lang === 'en' ? 'Synced latest customer requests from cloud!' : 'नवीन ग्राहक नोंदणी व पेमेंट विनंत्या सिंक झाल्या! 🔄');
    renderAdminPanelPage(container);
  });

  // Payment Screenshot (SS) Lightbox Preview Modal
  container.querySelectorAll('[data-view-ss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ord = authOrders.getOrderById(btn.dataset.viewSs);
      if (!ord) return;
      const isRecharge = btn.dataset.ssKind === 'recharge';
      const imgSrc = isRecharge ? ord.rechargeScreenshot : ord.paymentScreenshot;
      if (!imgSrc) return;

      document.getElementById('adm-ss-modal')?.remove();
      const modal = document.createElement('div');
      modal.id = 'adm-ss-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,10,12,0.82);display:flex;align-items:center;justify-content:center;padding:1rem;';
      modal.innerHTML = `
        <div style="background:#fff;border-radius:16px;max-width:460px;width:100%;max-height:92vh;overflow:auto;padding:1.15rem;box-shadow:0 24px 60px rgba(0,0,0,0.4);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.7rem;">
            <strong style="color:var(--mp-primary);font-size:1rem;">
              📸 ${isRecharge ? (lang === 'en' ? 'Recharge Payment Screenshot' : 'रिचार्ज पेमेंट स्क्रीनशॉट') : (lang === 'en' ? 'Customer Payment Screenshot' : 'ग्राहक पेमेंट स्क्रीनशॉट (SS)')}
            </strong>
            <button type="button" id="adm-ss-close" class="btn btn-ghost btn-sm">✕</button>
          </div>
          <div style="font-size:0.82rem;color:var(--mp-text-muted);margin-bottom:0.75rem;line-height:1.5;">
            <strong>${ord.ownerName}</strong> (${ord.ownerPhone || ord.ownerEmail})<br/>
            Order: <code>${ord.id}</code> • ₹${isRecharge ? cfg.rechargePrice : ord.amount} • UTR: <code>${(isRecharge ? ord.rechargeUtr : ord.utrNumber) || '—'}</code>
          </div>
          <img src="${imgSrc}" alt="Payment Screenshot" style="width:100%;max-height:58vh;object-fit:contain;border-radius:10px;border:1px solid var(--mp-border);background:#f9f6f2;margin-bottom:0.85rem;" />
          <div style="display:flex;flex-wrap:wrap;gap:0.55rem;justify-content:flex-end;">
            ${!isRecharge && !ord.paymentReceived ? `
              <button type="button" id="adm-ss-approve-now" class="btn btn-primary btn-sm">
                ✅ ${lang === 'en' ? 'Confirm SS & Approve Request' : 'SS तपासून मंजूर करा'}
              </button>
            ` : ''}
            ${isRecharge && ord.rechargePending ? `
              <button type="button" id="adm-ss-recharge-now" class="btn btn-primary btn-sm">
                🔋 ${lang === 'en' ? `Confirm SS & Add +${cfg.viewsPerPack} Views` : `SS तपासून +${cfg.viewsPerPack} व्ह्यूज द्या`}
              </button>
            ` : ''}
            <button type="button" id="adm-ss-close-btn" class="btn btn-outline btn-sm">${lang === 'en' ? 'Close' : 'बंद करा'}</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const closeModal = () => modal.remove();
      modal.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });
      modal.querySelector('#adm-ss-close')?.addEventListener('click', closeModal);
      modal.querySelector('#adm-ss-close-btn')?.addEventListener('click', closeModal);
      modal.querySelector('#adm-ss-approve-now')?.addEventListener('click', () => {
        authOrders.adminApprovePayment(ord.id);
        closeModal();
        showToast(lang === 'en' ? 'SS confirmed & customer access unlocked! ✅' : 'SS तपासून ग्राहकाला अ‍ॅक्सेस मंजूर केला! ✅');
        renderAdminPanelPage(container);
      });
      modal.querySelector('#adm-ss-recharge-now')?.addEventListener('click', () => {
        authOrders.adminApproveRecharge(ord.id);
        closeModal();
        showToast(lang === 'en' ? `Added +${cfg.viewsPerPack} views recharge! 🔋` : `+${cfg.viewsPerPack} व्ह्यूज रिचार्ज मंजूर केले! 🔋`);
        renderAdminPanelPage(container);
      });
    });
  });

  // Date-Range Calculator & Presets
  container.querySelector('#adm-range-from')?.addEventListener('change', (e) => {
    adminViewState.fromDate = e.target.value;
    renderAdminPanelPage(container);
  });
  container.querySelector('#adm-range-to')?.addEventListener('change', (e) => {
    adminViewState.toDate = e.target.value;
    renderAdminPanelPage(container);
  });
  container.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const now = new Date();
      const p = btn.dataset.preset;
      if (p === 'today') {
        adminViewState.fromDate = toYmd(now);
        adminViewState.toDate = toYmd(now);
      } else if (p === '7d') {
        const d7 = new Date(now);
        d7.setDate(d7.getDate() - 6);
        adminViewState.fromDate = toYmd(d7);
        adminViewState.toDate = toYmd(now);
      } else if (p === 'this_month') {
        adminViewState.fromDate = toYmd(new Date(now.getFullYear(), now.getMonth(), 1));
        adminViewState.toDate = toYmd(new Date(now.getFullYear(), now.getMonth() + 1, 0));
      } else if (p === 'last_month') {
        adminViewState.fromDate = toYmd(new Date(now.getFullYear(), now.getMonth() - 1, 1));
        adminViewState.toDate = toYmd(new Date(now.getFullYear(), now.getMonth(), 0));
      } else {
        adminViewState.fromDate = '';
        adminViewState.toDate = '';
      }
      renderAdminPanelPage(container);
    });
  });

  container.querySelector('#adm-gst-toggle')?.addEventListener('change', (e) => {
    adminViewState.showGst = Boolean(e.target.checked);
    renderAdminPanelPage(container);
  });

  container.querySelectorAll('[data-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminViewState.segment = btn.dataset.seg;
      renderAdminPanelPage(container);
    });
  });

  container.querySelector('#adm-ledger-search')?.addEventListener('input', (e) => {
    adminViewState.search = e.target.value.trim().toLowerCase();
    renderAdminPanelPage(container);
    const inp = container.querySelector('#adm-ledger-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });

  container.querySelector('#adm-export-csv')?.addEventListener('click', () => {
    const headers = ['ReceiptNo', 'Date', 'OrderID', 'Customer', 'Phone', 'Template', 'Type', 'ViewsAdded', 'UTR', 'Taxable(INR)', 'GST_18%(INR)', 'Total(INR)'];
    const rows = analytics.transactions.map((tx) => {
      const tpl = getTemplateBySlug(tx.templateSlug);
      const base = +(tx.amount / 1.18).toFixed(2);
      const gst = +(tx.amount - base).toFixed(2);
      return [
        tx.receiptNo,
        tx.dateKey,
        tx.orderId,
        `"${String(tx.customerName || '').replace(/"/g, '""')}"`,
        `"${String(tx.customerPhone || '').replace(/"/g, '""')}"`,
        `"${String(tpl.nameEn).replace(/"/g, '""')}"`,
        tx.type,
        tx.viewsAdded,
        `"${String(tx.utr || '').replace(/"/g, '""')}"`,
        base,
        gst,
        tx.amount
      ].join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    downloadTextFile(`mangalpatrika-ca-ledger-${toYmd(new Date())}.csv`, csv, 'text/csv;charset=utf-8');
    showToast(lang === 'en' ? 'CA Ledger CSV downloaded!' : 'CA Excel / CSV खातेवही डाउनलोड झाली! 📥');
  });

  container.querySelector('#adm-print-report')?.addEventListener('click', () => window.print());

  container.querySelector('#adm-backup-json')?.addEventListener('click', () => {
    const json = authOrders.exportBackupJson();
    if (json) {
      downloadTextFile(`mangalpatrika-backup-${toYmd(new Date())}.json`, json, 'application/json;charset=utf-8');
      showToast(lang === 'en' ? 'Full backup saved!' : 'संपूर्ण डेटा बॅकअप सेव्ह झाला! 💾');
    }
  });

  container.querySelector('#adm-restore-json')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = authOrders.importBackupJson(String(reader.result || ''));
      if (res.ok) {
        showToast(lang === 'en' ? `Restored ${res.count} orders!` : `${res.count} ऑर्डर्स सुरक्षित रिस्टोअर झाले! 📂`);
        renderAdminPanelPage(container);
      } else {
        showToast(res.msg || 'Restore failed');
      }
    };
    reader.readAsText(file);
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
      const ord = authOrders.getOrderById(btn.dataset.delOrd);
      if (ord && ord.paymentReceived) {
        const ok = window.confirm(
          lang === 'en'
            ? `Order ${ord.id} has verified payment records (₹${ord.amount}). Delete anyway?`
            : `ऑर्डर ${ord.id} मध्ये मंजूर पेमेंट नोंद (₹${ord.amount}) आहे. नक्की काढून टाकायची का?`
        );
        if (!ok) return;
      }
      authOrders.adminDeleteOrder(btn.dataset.delOrd);
      showToast('Order removed.');
      renderAdminPanelPage(container);
    });
  });
}
