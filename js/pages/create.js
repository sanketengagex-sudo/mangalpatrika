// Live Split-Screen Indian Wedding Invitation Customizer Studio (with Full Names + Music Upload)
import { TEMPLATES, getTemplateBySlug } from '../templates-data.js';
import { getPremiumTemplateBySlug } from '../premium-videos-data.js';
import { renderTemplateMiniArtwork } from '../components/invitation-renderer.js';
import { generateUpiQrSvg } from '../svg-art.js';
import { generateWhatsAppInvite } from '../ai-wishes.js';
import { saveCustomMusic, loadCustomMusic, clearCustomMusic } from '../music-storage.js';
import { patrikaAudio } from '../audio.js';
import { store, showToast, buildInvitationSlug, buildShareInviteUrl, compressImageFile } from '../store.js';
import { authOrders } from '../auth-orders.js';

export function renderCreateStudioPage(container, queryParams = {}) {
  const lang = store.state.lang;
  const currentUser = authOrders.getCurrentUser();
  const isAdmin = authOrders.isAdmin();
  const editingOrderId = isAdmin && queryParams.orderId ? queryParams.orderId : null;
  const editingOrder = editingOrderId ? authOrders.getOrderById(editingOrderId) : null;

  if (editingOrder && editingOrder.data) {
    store.updateCustom(editingOrder.data);
  } else if (queryParams.template) {
    store.applyTemplateToCustom(queryParams.template);
  }

  const cfg = authOrders.getSettings();
  const premiumItem = queryParams.premium ? getPremiumTemplateBySlug(queryParams.premium) : null;
  const activePrice = premiumItem ? Math.max(Number(cfg.premiumBasePrice) || 999, Number(premiumItem.price) || 999) : cfg.templatePrice;
  const activePackageLabel = premiumItem
    ? `🎬 ${premiumItem.code} (${lang === 'en' ? premiumItem.nameEn : premiumItem.nameMr})`
    : '';
  const myOrder = authOrders.getMyLatestOrder();
  const canEdit = authOrders.canCustomerEdit();
  const canShareWa = authOrders.canShareWhatsApp();
  const editRemaining = !isAdmin && myOrder && myOrder.paymentReceived && canEdit;
  const viewUsed = myOrder ? (myOrder.viewCount || 0) : 0;
  const viewMax = myOrder ? (myOrder.maxViews || cfg.viewsPerPack) : cfg.viewsPerPack;
  const limitHit = Boolean(myOrder && myOrder.paymentReceived && viewUsed >= viewMax);
  const qrHtml = cfg.merchantQrImage
    ? `<img src="${cfg.merchantQrImage}" alt="Payment QR" style="width:138px;height:138px;object-fit:contain;border-radius:10px;background:#fff;padding:6px;border:1px solid var(--mp-border);" />`
    : `<div style="width:138px;height:138px;margin:0 auto;">${generateUpiQrSvg(cfg.merchantUpiId, '#6b1228')}</div>`;

  function updateLivePreview() {
    const c = store.state.custom;
    const tpl = getTemplateBySlug(c.templateSlug);
    const previewEl = container.querySelector('#studio-phone-preview');
    if (previewEl) {
      previewEl.innerHTML = renderTemplateMiniArtwork(tpl, c, lang, false);
    }
    const badgeEl = container.querySelector('#studio-preview-badge');
    if (badgeEl) {
      badgeEl.textContent = `${lang === 'en' ? tpl.nameEn : tpl.nameMr} • ${lang === 'en' ? 'Live Preview' : 'थेट नमुना'}`;
    }
    const activeOid = editingOrder?.id || myOrder?.id || '';
    const shareUrl = buildShareInviteUrl(c, '', canShareWa) + (activeOid ? `&oid=${activeOid}` : '');
    const shareInput = container.querySelector('#studio-share-url-input');
    if (shareInput) shareInput.value = canShareWa ? shareUrl : (lang === 'en' ? '🔒 Locked until Admin approves payment' : '🔒 Admin परवानगी व पेमेंटनंतर लिंक सक्रिय होईल');
    const hashRoute = `#/${buildInvitationSlug(c)}${activeOid ? `?oid=${activeOid}` : ''}`;
    container.querySelectorAll('[data-open-custom]').forEach((a) => {
      a.setAttribute('href', hashRoute);
    });
  }

  const c = store.state.custom;
  const activeTpl = getTemplateBySlug(c.templateSlug);
  const activeOid = editingOrder?.id || myOrder?.id || '';
  const initialSlug = `${buildInvitationSlug(c)}${activeOid ? `?oid=${activeOid}` : ''}`;
  const initialShareUrl = canShareWa
    ? buildShareInviteUrl(c, '', true) + (activeOid ? `&oid=${activeOid}` : '')
    : (lang === 'en' ? '🔒 Locked until Admin approves payment' : '🔒 Admin परवानगी व पेमेंटनंतर लिंक सक्रिय होईल');

  container.innerHTML = `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.1rem;">
          <div>
            <span class="badge ${isAdmin ? 'badge-gold' : 'badge-primary'}" style="margin-bottom:0.4rem;">
              ${isAdmin && editingOrder ? `🛡️ Admin Editing Order: ${editingOrder.id}` : '✨ Live Studio'}
            </span>
            <h1 class="section-title" style="text-align:left;margin:0;font-size:clamp(1.5rem,3vw,2.1rem);">
              ${lang === 'en' ? 'Customize Your MangalPatrika' : 'तुमची मंगलपत्रिका तयार करा'}
            </h1>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            ${isAdmin && editingOrder ? `
              <button type="button" id="studio-admin-save-order" class="btn btn-royal">💾 ${lang === 'en' ? 'Save Order (Admin)' : 'Admin बदल सेव्ह करा'}</button>
            ` : ''}
            <a href="#/${initialSlug}" data-open-custom class="btn btn-royal">👁️ ${lang === 'en' ? 'Open Full Live Patrika' : 'पूर्ण लाइव्ह पत्रिका उघडा'}</a>
            <button type="button" id="studio-copy-wa" class="btn ${canShareWa ? 'btn-primary' : 'btn-outline'}">
              ${canShareWa ? '💬' : '🔒'} ${lang === 'en' ? 'Copy WhatsApp Invite' : 'WhatsApp निमंत्रण कॉपी करा'}
            </button>
          </div>
        </div>

        <!-- Permission, ₹499 QR Checkout, 1-Time Customer Edit & 500-View Recharge Flow -->
        ${!currentUser ? `
          <div class="studio-panel" style="margin-bottom:1.15rem;border-color:var(--mp-primary);background:var(--mp-primary-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
            <div>
              <div style="font-size:0.95rem;font-weight:800;color:var(--mp-primary);">
                🔐 ${lang === 'en'
                  ? `Free Samples Only — ₹${cfg.templatePrice} / Template Required to Customize & Publish`
                  : `मोफत नमुना पहा • टेम्पलेट वापरण्यासाठी लॉगिन व ₹${cfg.templatePrice} QR पेमेंट आवश्यक`}
              </div>
              <div class="text-muted" style="font-size:0.82rem;margin-top:0.2rem;">
                ${lang === 'en'
                  ? `After payment verification, you get 1-time full edit + ${cfg.viewsPerPack} guest link opens.`
                  : `पेमेंट मिळाल्यावर तुम्हाला १ वेळा पूर्ण एडिट व ${cfg.viewsPerPack} ग्राहकांसाठी लिंक सुरू होईल; त्यानंतर सर्व अधिकार Admin कडे राहतील.`}
              </div>
            </div>
            <a href="#/login?next=/create" class="btn btn-primary btn-sm">${lang === 'en' ? 'Login / Register' : 'लॉगिन / नोंदणी करा'}</a>
          </div>
        ` : (!isAdmin && (!myOrder || !myOrder.paymentReceived)) ? `
          <div class="studio-panel" style="margin-bottom:1.15rem;border:2px solid var(--mp-gold);background:var(--mp-gold-soft);">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.25rem;align-items:center;">
              <div>
                <span class="badge ${premiumItem ? 'badge-gold' : 'badge-primary'}" style="margin-bottom:0.45rem;">
                  ${premiumItem
                    ? `🎬 ${premiumItem.code} · ₹${activePrice}/- (${lang === 'en' ? 'Starts ₹' + (cfg.premiumBasePrice || 999) : 'सुरुवात ₹' + (cfg.premiumBasePrice || 999) + '/-'})`
                    : `💳 ₹${cfg.templatePrice} ${lang === 'en' ? 'Per Template' : 'प्रति टेम्पलेट'} • ${cfg.viewsPerPack} ${lang === 'en' ? 'Views' : 'व्ह्यूज'}`}
                </span>
                <div style="font-weight:800;font-size:1.02rem;color:var(--mp-primary);">
                  ${(myOrder && (myOrder.paymentScreenshot || (myOrder.utrNumber && myOrder.utrNumber !== 'PENDING-UTR')))
                    ? (lang === 'en' ? `Request ${myOrder.id}: Payment SS Sent — Awaiting Admin Approval` : `विनंती ${myOrder.id}: पेमेंट स्क्रीनशॉट पाठवला आहे — Admin मंजुरीच्या प्रतीक्षेत`)
                    : (lang === 'en' ? `Pay ₹${activePrice} on QR & Upload Payment Screenshot (SS)` : `नोंदणी पूर्ण! आता QR वर ₹${activePrice} भरून पेमेंट स्क्रीनशॉट (SS) अपलोड करा`)}
                </div>
                <p class="text-muted" style="font-size:0.84rem;line-height:1.6;margin:0.45rem 0 0.75rem;">
                  ${lang === 'en'
                    ? `${activePackageLabel ? `Selected Video Pack: <strong>${activePackageLabel}</strong><br>` : ''}1. Scan the QR or pay ₹${activePrice} to <strong>${cfg.merchantUpiId}</strong>.<br>2. Upload your <strong>Payment Screenshot (SS)</strong> below (and UTR if handy).<br>3. Once Admin confirms receipt, your 1-time template edit unlocks automatically!`
                    : `${activePackageLabel ? `निवडलेला व्हिडिओ पॅक: <strong>${activePackageLabel}</strong><br>` : ''}१. बाजूचा QR स्कॅन करून <strong>${cfg.merchantUpiId}</strong> वर ₹${activePrice} भरा.<br>२. खाली <strong>पेमेंट स्क्रीनशॉट (SS)</strong> अपलोड करा (आणि असल्यास UTR टाका).<br>३. Admin ने स्क्रीनशॉट तपासून मंजुरी देताच तुम्हाला <strong>१ वेळा एडिट</strong> व ${cfg.viewsPerPack} ग्राहक व्ह्यूज सुरू होतील!`}
                </p>
                <form id="studio-submit-payment-form" style="display:grid;gap:0.6rem;">
                  <div style="display:flex;flex-wrap:wrap;gap:0.55rem;align-items:center;">
                    <label class="btn btn-outline btn-sm" style="background:#fff;cursor:pointer;margin:0;">
                      📸 ${lang === 'en' ? 'Upload Payment SS (Image)' : 'पेमेंट स्क्रीनशॉट (SS) निवडा'}
                      <input type="file" id="studio-pay-ss-input" accept="image/*" style="display:none;" />
                    </label>
                    <input type="text" id="studio-utr-input" class="form-input" style="width:205px;background:#fff;" value="${myOrder?.utrNumber && myOrder.utrNumber !== 'SS-UPLOADED' ? myOrder.utrNumber : ''}" placeholder="${lang === 'en' ? 'UTR / Ref No. (Optional)' : 'UPI / UTR नंबर (ऐच्छिक)'}" />
                  </div>
                  <div id="studio-pay-ss-preview-wrap" style="display:${myOrder?.paymentScreenshot ? 'flex' : 'none'};align-items:center;gap:0.6rem;background:#fff;padding:0.45rem 0.65rem;border-radius:10px;border:1px solid var(--mp-border);">
                    <img id="studio-pay-ss-preview" src="${myOrder?.paymentScreenshot || ''}" alt="Payment SS" style="width:52px;height:52px;object-fit:cover;border-radius:6px;border:1px solid var(--mp-border);" />
                    <span style="font-size:0.78rem;font-weight:700;color:#15803d;">✅ ${lang === 'en' ? 'Payment Screenshot Ready' : 'पेमेंट स्क्रीनशॉट अपलोड झाला'}</span>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
                    <button type="submit" class="btn btn-primary btn-sm">
                      📤 ${lang === 'en' ? 'Submit SS & Request Approval' : 'पेमेंट SS व विनंती पाठवा'}
                    </button>
                    <button type="button" id="studio-check-approval" class="btn btn-outline btn-sm" style="background:#fff;">
                      🔄 ${lang === 'en' ? 'Check Approval Status' : 'मंजुरी तपासा'}
                    </button>
                    <a id="studio-wa-ss-link" href="https://wa.me/${String(cfg.supportWhatsapp || '919800000001').replace(/\D/g, '')}?text=${encodeURIComponent(`नमस्कार, मी मंगलपत्रिका साठी ₹${activePrice} पेमेंट केले आहे.${activePackageLabel ? `\nपॅक: ${activePackageLabel}` : ''}\nनाव: ${currentUser.name}\nEmail: ${currentUser.email}\nOrder ID: ${myOrder?.id || 'New'}\nUTR: ${myOrder?.utrNumber || 'SS Attached'}\nकृपया पेमेंट स्क्रीनशॉट तपासून माझी विनंती मंजूर करा.`)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">
                      💬 ${lang === 'en' ? 'Also Send SS on WhatsApp' : 'WhatsApp वरही SS पाठवा'}
                    </a>
                  </div>
                </form>
              </div>
              <div style="text-align:center;background:#fff;padding:0.9rem;border-radius:12px;border:1px solid var(--mp-border);max-width:220px;margin:0 auto;">
                ${qrHtml}
                <div style="font-size:0.74rem;color:var(--mp-text-muted);margin:0.45rem 0 0.45rem;">${cfg.merchantUpiId}</div>
                <button type="button" id="studio-copy-merchant-upi" class="btn btn-outline btn-sm" style="width:100%;">📋 ${lang === 'en' ? 'Copy UPI ID' : 'UPI आयडी कॉपी करा'}</button>
              </div>
            </div>
          </div>
        ` : editRemaining ? `
          <div class="studio-panel" style="margin-bottom:1.15rem;border:2px solid #15803d;background:rgba(22,163,74,0.08);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
            <div>
              <div style="font-weight:800;font-size:0.98rem;color:#166534;">
                ✅ ${lang === 'en'
                  ? 'Payment Verified! 1-Time Edit Unlocked (Save Once to Publish)'
                  : '₹४९९ पेमेंट मंजूर! आता तुमचे टेम्पलेट १ वेळा एडिट करा (नंतर सर्व अधिकार Admin कडे राहतील)'}
              </div>
              <div class="text-muted" style="font-size:0.82rem;margin-top:0.2rem;">
                ${lang === 'en'
                  ? `Fill all bride/groom, parent, venue, photo & QR details carefully, then click "Save Final 1-Time Edit". Quota: ${viewUsed}/${viewMax} views.`
                  : `कृपया नावे, तारीख, स्थळ, फोटो व QR काळजीपूर्वक भरा आणि "माझी अंतिम पत्रिका सेव्ह व लॉक करा" बटण दाबा. व्ह्यूज मर्यादा: ${viewUsed}/${viewMax}.`}
              </div>
            </div>
            <button type="button" id="studio-save-onetime-top" class="btn btn-primary btn-sm" style="background:#15803d;">
              ✅ ${lang === 'en' ? 'Save Final 1-Time Edit' : 'अंतिम सेव्ह व लॉक करा (१ वेळा)'}
            </button>
          </div>
        ` : ''}

        ${!isAdmin && myOrder && myOrder.paymentReceived && !canEdit ? `
          <div class="studio-panel" style="margin-bottom:1.15rem;border-color:${limitHit ? '#dc2626' : 'var(--mp-primary)'};">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;align-items:center;">
              <div>
                <div style="font-size:0.94rem;font-weight:800;color:${limitHit ? '#b91c1c' : 'var(--mp-primary)'};">
                  ${limitHit
                    ? (lang === 'en' ? `🔋 ${viewMax}-View Limit Reached — Recharge Needed to Re-open Link` : `🔋 ${viewMax} ग्राहकांची व्ह्यूज मर्यादा पूर्ण झाली — लिंक पुन्हा सुरू करण्यासाठी रिचार्ज करा`)
                    : (lang === 'en' ? '🔒 1-Time Edit Completed — All Edit Rights Belong to Admin' : '🔒 तुमचे १-वेळचे एडिट पूर्ण झाले आहे — यापुढे सर्व अधिकार Admin कडे आहेत')}
                </div>
                <div class="text-muted" style="font-size:0.82rem;margin:0.3rem 0 0.7rem;">
                  ${lang === 'en'
                    ? `Link Opens Used: <strong>${viewUsed} / ${viewMax}</strong> guests. ${myOrder.rechargePending ? `⏳ Recharge request (UTR: ${myOrder.rechargeUtr}) pending Admin approval.` : `Need more than ${viewMax} opens? Scan the QR to recharge ₹${cfg.rechargePrice} for +${cfg.viewsPerPack} more views.`}`
                    : `वापरलेले ग्राहक व्ह्यूज: <strong>${viewUsed} / ${viewMax}</strong>. ${myOrder.rechargePending ? `⏳ तुमची रिचार्ज विनंती (UTR: ${myOrder.rechargeUtr}) Admin मंजुरीच्या प्रतीक्षेत आहे.` : `${viewMax} नंतर पुढेही लिंक सुरू ठेवण्यासाठी बाजूचा QR स्कॅन करून ₹${cfg.rechargePrice} रिचार्ज (+${cfg.viewsPerPack} व्ह्यूज) करा.`}`}
                </div>
                <form id="studio-recharge-form" style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
                  <label class="btn btn-outline btn-sm" style="cursor:pointer;margin:0;">
                    📸 ${lang === 'en' ? 'Upload Recharge SS' : 'रिचार्ज SS निवडा'}
                    <input type="file" id="studio-recharge-ss-input" accept="image/*" style="display:none;" />
                  </label>
                  <input type="text" id="studio-recharge-utr" class="form-input" style="width:175px;" placeholder="${lang === 'en' ? `UTR (Optional)` : `UTR (ऐच्छिक)`}" />
                  <button type="submit" class="btn btn-primary btn-sm">🔋 ${lang === 'en' ? `Submit ₹${cfg.rechargePrice} Recharge` : `₹${cfg.rechargePrice} रिचार्ज सबमिट करा`}</button>
                  <button type="button" id="studio-check-approval" class="btn btn-ghost btn-sm">🔄 ${lang === 'en' ? 'Refresh Status' : 'स्थिती तपासा'}</button>
                </form>
                <div id="studio-recharge-ss-preview-wrap" style="display:${myOrder?.rechargeScreenshot ? 'flex' : 'none'};align-items:center;gap:0.5rem;margin-top:0.5rem;">
                  <img id="studio-recharge-ss-preview" src="${myOrder?.rechargeScreenshot || ''}" alt="Recharge SS" style="width:44px;height:44px;object-fit:cover;border-radius:6px;border:1px solid var(--mp-border);" />
                  <span style="font-size:0.76rem;color:#15803d;font-weight:700;">✅ ${lang === 'en' ? 'Recharge SS Ready' : 'रिचार्ज स्क्रीनशॉट तयार'}</span>
                </div>
              </div>
              <div style="text-align:center;background:var(--mp-bg-100);padding:0.75rem;border-radius:10px;border:1px solid var(--mp-border);max-width:190px;margin:0 auto;">
                ${qrHtml}
                <div style="font-size:0.72rem;color:var(--mp-text-muted);margin-top:0.35rem;">${cfg.merchantUpiId} • ₹${cfg.rechargePrice}</div>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Clean Shareable Groom+Bride Invitation Link Bar (Gated by Admin Permission!) -->
        <div class="studio-panel" style="padding:0.9rem 1.15rem;margin-bottom:1.4rem;display:flex;flex-wrap:wrap;gap:0.7rem;align-items:center;justify-content:space-between;">
          <div style="font-size:0.84rem;font-weight:700;color:var(--mp-primary);">
            🔗 ${lang === 'en' ? 'Shareable Live Link:' : 'शेअर करण्यायोग्य लाइव्ह लिंक:'}
          </div>
          <input type="text" id="studio-share-url-input" class="form-input" readonly value="${initialShareUrl}" style="flex:1;min-width:240px;font-size:0.82rem;" />
          <button type="button" id="studio-copy-link-btn" class="btn btn-outline btn-sm">
            ${canShareWa ? '📋' : '🔒'} ${lang === 'en' ? 'Copy Link' : 'लिंक कॉपी करा'}
          </button>
        </div>

        <div class="studio-layout">
          <!-- Left: Form Controls (Locked if !canEdit) -->
          <div class="studio-panel" style="${!canEdit ? 'opacity:0.65;pointer-events:none;' : ''}">
            <!-- 1. Instant Template Switcher (All 124 Templates) -->
            <div style="margin-bottom:1.5rem;">
              <label class="form-label" style="display:block;margin-bottom:0.5rem;">
                🎨 ${lang === 'en' ? `Select Any of ${TEMPLATES.length} Templates (Zero-Retype!)` : `सर्व ${TEMPLATES.length} टेम्पलेट्स मधून निवडा (माहिती तशीच राहील!)`}
              </label>
              <select id="studio-tpl-select" class="form-select" style="margin-bottom:0.65rem;">
                ${TEMPLATES.map((tItem) => `
                  <option value="${tItem.slug}" ${tItem.slug === c.templateSlug ? 'selected' : ''}>
                    ${lang === 'en' ? tItem.nameEn : `${tItem.nameMr} (${tItem.nameEn})`}
                  </option>
                `).join('')}
              </select>
              <div class="filter-chips" id="studio-tpl-chips">
                ${TEMPLATES.slice(0, 12).map((tItem) => `
                  <button type="button" class="filter-chip ${tItem.slug === c.templateSlug ? 'active' : ''}" data-slug="${tItem.slug}">
                    ${lang === 'en' ? tItem.nameEn : tItem.nameMr}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- 2. Full Bride & Groom Names (Never short names!) -->
            <h3 style="margin:0 0 0.75rem;font-size:1rem;color:var(--mp-primary);">
              💑 ${lang === 'en' ? '1. Bride & Groom Full Names' : '१. वर व वधूचे पूर्ण नाव'}
            </h3>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">वराचे पूर्ण नाव (मराठी)</label>
                <input type="text" data-field="groomMr" class="form-input" value="${c.groomMr}" placeholder="उदा. आदित्य राजेश देशमुख" />
              </div>
              <div class="form-group">
                <label class="form-label">वधूचे पूर्ण नाव (मराठी)</label>
                <input type="text" data-field="brideMr" class="form-input" value="${c.brideMr}" placeholder="उदा. प्रिया विवेक कुलकर्णी" />
              </div>
              <div class="form-group">
                <label class="form-label">Groom Full Name (English)</label>
                <input type="text" data-field="groomEn" class="form-input" value="${c.groomEn}" placeholder="e.g. Aditya Rajesh Deshmukh" />
              </div>
              <div class="form-group">
                <label class="form-label">Bride Full Name (English)</label>
                <input type="text" data-field="brideEn" class="form-input" value="${c.brideEn}" placeholder="e.g. Priya Vivek Kulkarni" />
              </div>
            </div>

            <!-- 3. Family Inviters -->
            <h3 style="margin:1rem 0 0.75rem;font-size:1rem;color:var(--mp-primary);">
              🙏 ${lang === 'en' ? '2. Parents & Family Inviters' : '२. आई-वडील व निमंत्रक'}
            </h3>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">वर पक्ष (मराठी)</label>
                <input type="text" data-field="groomParentsMr" class="form-input" value="${c.groomParentsMr}" />
              </div>
              <div class="form-group">
                <label class="form-label">वधू पक्ष (मराठी)</label>
                <input type="text" data-field="brideParentsMr" class="form-input" value="${c.brideParentsMr}" />
              </div>
              <div class="form-group">
                <label class="form-label">Groom Parents (English)</label>
                <input type="text" data-field="groomParentsEn" class="form-input" value="${c.groomParentsEn}" />
              </div>
              <div class="form-group">
                <label class="form-label">Bride Parents (English)</label>
                <input type="text" data-field="brideParentsEn" class="form-input" value="${c.brideParentsEn}" />
              </div>
            </div>

            <!-- 4. Muhurat & Venue -->
            <h3 style="margin:1rem 0 0.75rem;font-size:1rem;color:var(--mp-primary);">
              📅 ${lang === 'en' ? '3. Muhurat, Venue & UPI Aher' : '३. शुभ मुहूर्त, स्थळ आणि UPI आहेर'}
            </h3>
            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">शुभ मुहूर्त तारीख व वेळ (मराठी)</label>
                <input type="text" data-field="dateDisplayMr" class="form-input" value="${c.dateDisplayMr}" />
              </div>
              <div class="form-group">
                <label class="form-label">Wedding Date & Time (English)</label>
                <input type="text" data-field="dateDisplayEn" class="form-input" value="${c.dateDisplayEn}" />
              </div>
              <div class="form-group">
                <label class="form-label">${lang === 'en' ? 'Countdown Date (ISO)' : 'काउंटडाउन तारीख व वेळ'}</label>
                <input type="datetime-local" data-field="dateIso" class="form-input" value="${(c.dateIso || '2027-02-01T10:00').slice(0, 16)}" />
              </div>
              <div class="form-group">
                <label class="form-label">${lang === 'en' ? 'Primary UPI ID (Optional)' : 'मुख्य यूपीआय आयडी (ऐच्छिक)'}</label>
                <input type="text" data-field="upiId" class="form-input" value="${c.upiId}" placeholder="name@okicici" />
              </div>
            </div>

            <!-- Dual QR Upload: Groom Guests & Bride Guests -->
            <div style="margin:0.95rem 0;padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);">
              <h4 style="margin:0 0 0.75rem;font-size:0.92rem;color:var(--mp-primary);">
                🎁 ${lang === 'en' ? 'Aher / Gift QR Codes (Groom & Bride Guests)' : 'आहेर / भेटवस्तू QR कोड अपलोड (वर पक्ष व वधू पक्ष)'}
              </h4>
              <div class="form-grid-2">
                <!-- Groom QR -->
                <div style="padding:0.75rem;border-radius:10px;background:var(--mp-card);border:1px solid var(--mp-border);">
                  <div style="font-weight:800;font-size:0.84rem;color:var(--mp-primary);margin-bottom:0.45rem;">
                    🤵 ${lang === 'en' ? 'For Groom’s Guests' : 'वर पक्षाच्या पाहुण्यांसाठी'}
                  </div>
                  <div class="form-group" style="margin-bottom:0.55rem;">
                    <label class="form-label">${lang === 'en' ? 'Groom Family UPI ID' : 'वर पक्ष यूपीआय आयडी'}</label>
                    <input type="text" data-field="groomUpiId" class="form-input" value="${c.groomUpiId || c.upiId}" placeholder="groom@okicici" />
                  </div>
                  <label class="form-label">${lang === 'en' ? 'Upload Groom QR Image' : 'वर पक्ष QR फोटो अपलोड करा'}</label>
                  <input type="file" id="studio-qr-groom-upload" accept="image/*" class="form-input" style="margin-top:0.25rem;" />
                  ${c.groomQrImage ? `
                    <div style="display:flex;align-items:center;gap:0.6rem;margin-top:0.5rem;">
                      <img src="${c.groomQrImage}" alt="Groom QR" style="width:54px;height:54px;object-fit:contain;border-radius:6px;background:#fff;border:1px solid var(--mp-border);" />
                      <button type="button" id="studio-qr-groom-clear" class="btn btn-ghost btn-sm">✕ ${lang === 'en' ? 'Remove' : 'काढा'}</button>
                    </div>
                  ` : ''}
                </div>

                <!-- Bride QR -->
                <div style="padding:0.75rem;border-radius:10px;background:var(--mp-card);border:1px solid var(--mp-border);">
                  <div style="font-weight:800;font-size:0.84rem;color:var(--mp-primary);margin-bottom:0.45rem;">
                    👰 ${lang === 'en' ? 'For Bride’s Guests' : 'वधू पक्षाच्या पाहुण्यांसाठी'}
                  </div>
                  <div class="form-group" style="margin-bottom:0.55rem;">
                    <label class="form-label">${lang === 'en' ? 'Bride Family UPI ID' : 'वधू पक्ष यूपीआय आयडी'}</label>
                    <input type="text" data-field="brideUpiId" class="form-input" value="${c.brideUpiId || c.upiId}" placeholder="bride@okicici" />
                  </div>
                  <label class="form-label">${lang === 'en' ? 'Upload Bride QR Image' : 'वधू पक्ष QR फोटो अपलोड करा'}</label>
                  <input type="file" id="studio-qr-bride-upload" accept="image/*" class="form-input" style="margin-top:0.25rem;" />
                  ${c.brideQrImage ? `
                    <div style="display:flex;align-items:center;gap:0.6rem;margin-top:0.5rem;">
                      <img src="${c.brideQrImage}" alt="Bride QR" style="width:54px;height:54px;object-fit:contain;border-radius:6px;background:#fff;border:1px solid var(--mp-border);" />
                      <button type="button" id="studio-qr-bride-clear" class="btn btn-ghost btn-sm">✕ ${lang === 'en' ? 'Remove' : 'काढा'}</button>
                    </div>
                  ` : ''}
                </div>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label class="form-label">विवाह स्थळ (मराठी)</label>
                <input type="text" data-field="venueMr" class="form-input" value="${c.venueMr}" />
              </div>
              <div class="form-group">
                <label class="form-label">Venue Address (English)</label>
                <input type="text" data-field="venueEn" class="form-input" value="${c.venueEn}" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">पोशाख / Dress Code (मराठी)</label>
              <input type="text" data-field="dressCodeMr" class="form-input" value="${c.dressCodeMr}" />
            </div>

            <div class="form-group">
              <label class="form-label">स्नेहसंदेश / Story (मराठी)</label>
              <textarea data-field="storyMr" class="form-textarea" rows="2">${c.storyMr}</textarea>
            </div>

            <!-- 4B. Custom Deity Photos (Upload Image OR Paste Image URL Link) -->
            <div style="margin:0.85rem 0;padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);">
              <h4 style="margin:0 0 0.35rem;font-size:0.92rem;color:var(--mp-primary);">
                🙏 ${lang === 'en' ? '3B. Deity / Devotional Photos (Upload File or Paste Image URL)' : '३ब. देवाचे फोटो आणि मंत्र (फोटो अपलोड करा किंवा फोटो लिंक टाका)'}
              </h4>
              <p class="text-muted" style="font-size:0.78rem;margin:0 0 0.75rem;">
                ${lang === 'en'
                  ? 'Customize the left & right sacred arch photos (e.g. Ganpati Bappa & Shambhu Mahadev or your Kuldaivat) by uploading a file or pasting an image URL.'
                  : 'वरच्या दोन सोनेरी कमानींसाठी तुमचे आवडते देवाचे फोटो (गणपती बाप्पा, शंभू महादेव किंवा कुलदैवत) अपलोड करा किंवा थेट फोटोची लिंक पेस्ट करा.'}
              </p>
              <div class="form-grid-2">
                <!-- Deity 1 -->
                <div style="padding:0.75rem;border-radius:10px;background:var(--mp-card);border:1px solid var(--mp-border);">
                  <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.55rem;">
                    <img id="studio-deity1-preview" src="${c.deity1Image || './assets/deity-ganpati.jpg'}" alt="Deity 1" style="width:46px;height:60px;object-fit:cover;border-radius:999px 999px 4px 4px;border:1.5px solid var(--mp-gold);" />
                    <div>
                      <div style="font-weight:800;font-size:0.84rem;color:var(--mp-primary);">${lang === 'en' ? 'Left Deity Arch (Deity 1)' : 'डावा देव फोटो (गणपती / इष्टदेव)'}</div>
                      ${c.deity1Image ? `<button type="button" id="studio-deity1-clear" class="btn btn-ghost btn-sm" style="padding:0.15rem 0.45rem;font-size:0.72rem;margin-top:0.2rem;">✕ ${lang === 'en' ? 'Reset Default' : 'मूळ फोटो ठेवा'}</button>` : `<small class="text-muted" style="font-size:0.72rem;">${lang === 'en' ? 'Default: Ganpati Bappa' : 'सध्या: मूळ गणपती बाप्पा'}</small>`}
                    </div>
                  </div>
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Upload Photo File' : 'फोटो अपलोड करा'}</label>
                  <input type="file" id="studio-deity1-upload" accept="image/*" class="form-input" style="margin-bottom:0.45rem;" />
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Or Paste Image Link (URL)' : 'किंवा फोटोची लिंक (URL) टाका'}</label>
                  <input type="url" data-field="deity1Image" id="studio-deity1-url" class="form-input" value="${c.deity1Image && !c.deity1Image.startsWith('data:') ? c.deity1Image : ''}" placeholder="https://.../ganpati.jpg" style="margin-bottom:0.45rem;" />
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Caption Below Arch' : 'प्रतिमेखालील मंत्र (मराठी)'}</label>
                  <input type="text" data-field="deity1CaptionMr" class="form-input" value="${c.deity1CaptionMr || ''}" placeholder="॥ श्री गणेशाय नमः ॥" />
                </div>

                <!-- Deity 2 -->
                <div style="padding:0.75rem;border-radius:10px;background:var(--mp-card);border:1px solid var(--mp-border);">
                  <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.55rem;">
                    <img id="studio-deity2-preview" src="${c.deity2Image || './assets/deity-shambhu.jpg'}" alt="Deity 2" style="width:46px;height:60px;object-fit:cover;border-radius:999px 999px 4px 4px;border:1.5px solid var(--mp-gold);" />
                    <div>
                      <div style="font-weight:800;font-size:0.84rem;color:var(--mp-primary);">${lang === 'en' ? 'Right Deity Arch (Deity 2)' : 'उजवा देव फोटो (शंभू महादेव / कुलदैवत)'}</div>
                      ${c.deity2Image ? `<button type="button" id="studio-deity2-clear" class="btn btn-ghost btn-sm" style="padding:0.15rem 0.45rem;font-size:0.72rem;margin-top:0.2rem;">✕ ${lang === 'en' ? 'Reset Default' : 'मूळ फोटो ठेवा'}</button>` : `<small class="text-muted" style="font-size:0.72rem;">${lang === 'en' ? 'Default: Shambhu Mahadev' : 'सध्या: मूळ शंभू महादेव'}</small>`}
                    </div>
                  </div>
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Upload Photo File' : 'फोटो अपलोड करा'}</label>
                  <input type="file" id="studio-deity2-upload" accept="image/*" class="form-input" style="margin-bottom:0.45rem;" />
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Or Paste Image Link (URL)' : 'किंवा फोटोची लिंक (URL) टाका'}</label>
                  <input type="url" data-field="deity2Image" id="studio-deity2-url" class="form-input" value="${c.deity2Image && !c.deity2Image.startsWith('data:') ? c.deity2Image : ''}" placeholder="https://.../shambhu.jpg" style="margin-bottom:0.45rem;" />
                  <label class="form-label" style="font-size:0.76rem;">${lang === 'en' ? 'Caption Below Arch' : 'प्रतिमेखालील मंत्र (मराठी)'}</label>
                  <input type="text" data-field="deity2CaptionMr" class="form-input" value="${c.deity2CaptionMr || ''}" placeholder="॥ ॐ नमः शिवाय ॥" />
                </div>
              </div>
            </div>

            <!-- 5. Upload Background Music (MP3 / WAV / M4A) -->
            <div class="form-group" style="margin-top:0.85rem;padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);">
              <label class="form-label" style="color:var(--mp-primary);font-size:0.9rem;">
                🎵 ${lang === 'en' ? '4. Upload Wedding Background Music (MP3 / WAV / M4A)' : '४. लग्नपत्रिकेसाठी आवडते संगीत अपलोड करा'}
              </label>
              <input type="file" id="studio-music-upload" accept="audio/*" class="form-input" style="margin-top:0.35rem;" />
              <div id="studio-music-status" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-top:0.55rem;">
                <small class="text-muted" id="studio-music-label">
                  ${c.customMusicName
                    ? `🎶 ${lang === 'en' ? 'Selected:' : 'निवडलेले संगीत:'} ${c.customMusicName}`
                    : (lang === 'en' ? 'Using built-in Shehnai chimes (or upload your own song)' : 'सध्या अंगभूत मंगल संगीत चालू आहे (किंवा स्वतःचे गाणे निवडा)')}
                </small>
                <div style="display:flex;gap:0.4rem;">
                  <button type="button" id="studio-music-test" class="btn btn-outline btn-sm">▶ ${lang === 'en' ? 'Test Play' : 'ऐकून पहा'}</button>
                  <button type="button" id="studio-music-clear" class="btn btn-ghost btn-sm" style="display:${c.customMusicName ? 'inline-flex' : 'none'};">✕ ${lang === 'en' ? 'Remove' : 'काढून टाका'}</button>
                </div>
              </div>
            </div>

            <!-- 6. Optional Custom Photo Upload (Up to 9 Photos) -->
            <div class="form-group" style="margin-top:0.75rem;padding:1rem;border-radius:12px;background:var(--mp-bg-100);border:1px dashed var(--mp-border);">
              <label class="form-label" style="color:var(--mp-primary);font-size:0.9rem;">
                📸 ${lang === 'en' ? '5. Photo Gallery (Upload up to 9 Photos)' : '५. फोटो गॅलरी (कमाल ९ फोटो अपलोड करा)'}
              </label>
              <input type="file" id="studio-photo-upload" accept="image/*" multiple class="form-input" style="margin-top:0.35rem;" />
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.45rem;">
                <small class="text-muted">
                  ${c.customPhotos?.length
                    ? (lang === 'en' ? `${c.customPhotos.length} / 9 photos uploaded` : `${c.customPhotos.length} / ९ फोटो अपलोड केले`)
                    : (lang === 'en' ? 'Using 9 illustrated ceremony cards by default' : 'सध्या ९ सुंदर समारंभ कार्ड्स गॅलरीत आहेत')}
                </small>
                ${c.customPhotos?.length ? `<button type="button" id="studio-clear-photos" class="btn btn-ghost btn-sm">${lang === 'en' ? 'Clear All' : 'सर्व काढा'}</button>` : ''}
              </div>
              ${c.customPhotos?.length ? `
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:0.45rem;margin-top:0.65rem;">
                  ${c.customPhotos.map((src, i) => `
                    <div style="position:relative;aspect-ratio:1/1;border-radius:8px;overflow:hidden;border:1px solid var(--mp-border);">
                      <img src="${src}" alt="Photo ${i + 1}" style="width:100%;height:100%;object-fit:cover;" />
                      <button type="button" data-del-photo="${i}" aria-label="Remove photo" style="position:absolute;top:2px;right:2px;width:18px;height:18px;border-radius:50%;border:none;background:rgba(0,0,0,0.72);color:#fff;font-size:11px;line-height:1;cursor:pointer;">×</button>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
              ${editRemaining ? `
                <button type="button" id="studio-save-onetime-bottom" class="btn btn-primary" style="background:#15803d;">
                  ✅ ${lang === 'en' ? 'Save Final 1-Time Edit & Lock' : 'माझी अंतिम पत्रिका सेव्ह व लॉक करा (१ वेळा)'}
                </button>
              ` : `
                <a href="#/${initialSlug}" data-open-custom class="btn btn-primary">✨ ${lang === 'en' ? 'Launch My Patrika' : 'माझी मंगलपत्रिका पहा'}</a>
              `}
              <button type="button" id="studio-load-sample" class="btn btn-outline btn-sm">↺ ${lang === 'en' ? 'Load Template Sample Text' : 'टेम्पलेट नमुना मजकूर भरा'}</button>
            </div>
          </div>

          <!-- Right: Sticky Live Mobile Preview -->
          <div class="studio-preview-sticky" style="text-align:center;">
            <div style="margin-bottom:0.75rem;">
              <span id="studio-preview-badge" class="badge badge-gold">${lang === 'en' ? activeTpl.nameEn : activeTpl.nameMr} • Live Preview</span>
            </div>
            <div class="phone-frame" style="width:290px;max-width:100%;height:540px;margin:0 auto;transform:none;">
              <div class="phone-notch"></div>
              <div class="phone-screen" id="studio-phone-preview" style="overflow-y:auto;"></div>
            </div>
            <p class="text-muted" style="font-size:0.8rem;margin-top:0.75rem;">
              ${lang === 'en' ? 'Changes save automatically in your browser.' : 'सर्व बदल आपोआप सेव्ह होत आहेत.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  `;

  updateLivePreview();

  // Check IndexedDB for persisted uploaded music
  loadCustomMusic().then((rec) => {
    const lbl = container.querySelector('#studio-music-label');
    const clr = container.querySelector('#studio-music-clear');
    if (rec && rec.name) {
      store.updateCustom({ customMusicName: rec.name });
      if (lbl) lbl.textContent = `🎶 Uploaded: ${rec.name}`;
      if (clr) clr.style.display = 'inline-flex';
    }
  });

  // Bind all form inputs for instant live preview
  container.querySelectorAll('[data-field]').forEach((el) => {
    el.addEventListener('input', (e) => {
      const field = e.target.dataset.field;
      store.updateCustom({ [field]: e.target.value });
      updateLivePreview();
    });
  });

  // Template chips & 124-template dropdown
  const chips = container.querySelectorAll('#studio-tpl-chips .filter-chip');
  const tplSelect = container.querySelector('#studio-tpl-select');
  function selectTemplate(slug) {
    store.applyTemplateToCustom(slug);
    chips.forEach((ch) => ch.classList.toggle('active', ch.dataset.slug === slug));
    if (tplSelect) tplSelect.value = slug;
    updateLivePreview();
    showToast(lang === 'en' ? 'Design switched without losing text!' : 'माहिती न बदलता डिझाइन बदलले!');
  }
  chips.forEach((chip) => {
    chip.addEventListener('click', () => selectTemplate(chip.dataset.slug));
  });
  tplSelect?.addEventListener('change', (e) => selectTemplate(e.target.value));

  // Music Upload
  container.querySelector('#studio-music-upload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await saveCustomMusic(file);
      await patrikaAudio.syncCustomTrack();
      store.updateCustom({ customMusicName: file.name });
      const lbl = container.querySelector('#studio-music-label');
      const clr = container.querySelector('#studio-music-clear');
      if (lbl) lbl.textContent = `🎶 Uploaded: ${file.name}`;
      if (clr) clr.style.display = 'inline-flex';
      showToast(`संगीत अपलोड झाले: ${file.name} 🎵`);
    } catch (err) {
      showToast('संगीत अपलोड करण्यात अडचण आली. कृपया लहान MP3 फाइल निवडा.');
    }
  });

  container.querySelector('#studio-music-test')?.addEventListener('click', async (e) => {
    const playing = await patrikaAudio.toggle();
    e.target.textContent = playing ? (lang === 'en' ? '⏸ Pause' : '⏸ थांबवा') : (lang === 'en' ? '▶ Test Play' : '▶ ऐकून पहा');
  });

  container.querySelector('#studio-music-clear')?.addEventListener('click', async () => {
    patrikaAudio.stop();
    await clearCustomMusic();
    await patrikaAudio.syncCustomTrack();
    store.updateCustom({ customMusicName: '' });
    const lbl = container.querySelector('#studio-music-label');
    const clr = container.querySelector('#studio-music-clear');
    if (lbl) lbl.textContent = lang === 'en' ? 'Using built-in Shehnai chimes' : 'अंगभूत मंगल संगीत वापरले जात आहे';
    if (clr) clr.style.display = 'none';
    showToast('कस्टम संगीत काढले गेले.');
  });

  // Reset from current template sample
  container.querySelector('#studio-load-sample')?.addEventListener('click', () => {
    store.resetCustomFromTemplate(store.state.custom.templateSlug);
    renderCreateStudioPage(container);
    showToast(lang === 'en' ? 'Template sample loaded!' : 'नमुना माहिती भरली गेली!');
  });

  // Groom & Bride QR Image Uploads
  function bindQrUpload(inputId, clearId, fieldName, labelText) {
    container.querySelector(inputId)?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const compressed = await compressImageFile(file, 520);
      store.updateCustom({ [fieldName]: compressed });
      showToast(`${labelText} QR अपलोड झाला!`);
      renderCreateStudioPage(container);
    });
    container.querySelector(clearId)?.addEventListener('click', () => {
      store.updateCustom({ [fieldName]: '' });
      renderCreateStudioPage(container);
    });
  }
  bindQrUpload('#studio-qr-groom-upload', '#studio-qr-groom-clear', 'groomQrImage', lang === 'en' ? 'Groom' : 'वर पक्ष');
  bindQrUpload('#studio-qr-bride-upload', '#studio-qr-bride-clear', 'brideQrImage', lang === 'en' ? 'Bride' : 'वधू पक्ष');

  // Deity 1 & 2 Photo File Upload + Link Preview
  function bindDeityControls(fileId, clearId, urlId, prevId, fieldName, defaultSrc, labelText) {
    container.querySelector(fileId)?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const compressed = await compressImageFile(file, 720);
      store.updateCustom({ [fieldName]: compressed });
      showToast(lang === 'en' ? `${labelText} photo uploaded!` : `${labelText} फोटो अपलोड झाला! 🙏`);
      renderCreateStudioPage(container, queryParams);
    });
    container.querySelector(urlId)?.addEventListener('input', (e) => {
      const prevEl = container.querySelector(prevId);
      if (prevEl) prevEl.src = e.target.value.trim() || defaultSrc;
    });
    container.querySelector(clearId)?.addEventListener('click', () => {
      store.updateCustom({ [fieldName]: '' });
      renderCreateStudioPage(container, queryParams);
    });
  }
  bindDeityControls('#studio-deity1-upload', '#studio-deity1-clear', '#studio-deity1-url', '#studio-deity1-preview', 'deity1Image', './assets/deity-ganpati.jpg', lang === 'en' ? 'Deity 1' : 'डावा देव');
  bindDeityControls('#studio-deity2-upload', '#studio-deity2-clear', '#studio-deity2-url', '#studio-deity2-preview', 'deity2Image', './assets/deity-shambhu.jpg', lang === 'en' ? 'Deity 2' : 'उजवा देव');

  container.querySelector('#studio-photo-upload')?.addEventListener('change', (e) => {
    const existing = Array.isArray(store.state.custom.customPhotos) ? store.state.custom.customPhotos : [];
    const remainingSlots = Math.max(0, 9 - existing.length);
    const files = Array.from(e.target.files || []).slice(0, remainingSlots || 9);
    if (!files.length) return;
    Promise.all(files.map((f) => compressImageFile(f, 900))).then((imgs) => {
      const merged = (remainingSlots > 0 ? [...existing, ...imgs] : imgs).slice(0, 9);
      store.updateCustom({ customPhotos: merged });
      showToast(lang === 'en' ? `${merged.length} / 9 gallery photos saved!` : `${merged.length} / ९ फोटो गॅलरीत जोडले गेले! 📸`);
      renderCreateStudioPage(container);
    });
  });

  container.querySelectorAll('[data-del-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delPhoto);
      const next = (store.state.custom.customPhotos || []).filter((_, i) => i !== idx);
      store.updateCustom({ customPhotos: next });
      renderCreateStudioPage(container);
    });
  });

  container.querySelector('#studio-clear-photos')?.addEventListener('click', () => {
    store.updateCustom({ customPhotos: [] });
    renderCreateStudioPage(container);
  });

  // Copy Merchant UPI ID
  container.querySelector('#studio-copy-merchant-upi')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(cfg.merchantUpiId);
    showToast(lang === 'en' ? `UPI Copied: ${cfg.merchantUpiId}` : `UPI आयडी कॉपी झाला: ${cfg.merchantUpiId}`);
  });

  // Payment Screenshot (SS) Upload & Submission for Admin Confirmation
  let pendingPayScreenshot = myOrder?.paymentScreenshot || '';
  container.querySelector('#studio-pay-ss-input')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingPayScreenshot = await compressImageFile(file, 900, 0.82);
    const wrap = container.querySelector('#studio-pay-ss-preview-wrap');
    const img = container.querySelector('#studio-pay-ss-preview');
    if (img) img.src = pendingPayScreenshot;
    if (wrap) wrap.style.display = 'flex';
    showToast(lang === 'en' ? 'Payment screenshot attached! Now click Submit.' : 'पेमेंट स्क्रीनशॉट निवडला! आता पाठवा बटण दाबा. 📸');
  });

  container.querySelector('#studio-submit-payment-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const utr = container.querySelector('#studio-utr-input')?.value?.trim() || '';
    if (!utr && !pendingPayScreenshot) {
      showToast(lang === 'en'
        ? 'Please upload Payment Screenshot (SS) or enter UTR number.'
        : 'कृपया पेमेंट स्क्रीनशॉट (SS) अपलोड करा किंवा UTR नंबर टाका.');
      return;
    }
    const ord = authOrders.submitOrderForApproval(store.state.custom, utr, pendingPayScreenshot, activePrice, activePackageLabel);
    if (ord) {
      showToast(lang === 'en'
        ? `Payment SS & Request sent to Admin (${ord.id}). Waiting for Admin approval.`
        : `पेमेंट स्क्रीनशॉट व विनंती Admin कडे पाठवली (${ord.id}). Admin कडून मंजुरी मिळताच पत्रिका सुरू होईल.`);
      renderCreateStudioPage(container, queryParams);
    }
  });

  container.querySelector('#studio-check-approval')?.addEventListener('click', async () => {
    await authOrders.hydrateFromCloud();
    const latest = authOrders.getMyLatestOrder();
    if (latest?.paymentReceived && !latest?.rechargePending) {
      showToast(lang === 'en' ? 'Approved! Your access is now unlocked! ✅' : 'मंजुरी मिळाली! आता तुमचा अ‍ॅक्सेस सुरू झाला आहे! ✅');
    } else {
      showToast(lang === 'en' ? 'Still awaiting Admin SS verification.' : 'अजून Admin कडून पेमेंट SS तपासणी सुरू आहे.');
    }
    renderCreateStudioPage(container, queryParams);
  });

  // Customer 1-Time Final Save & Lock to Admin
  const handleOneTimeSave = () => {
    const res = authOrders.customerSaveOneTimeEdit(store.state.custom);
    if (res.ok) {
      showToast(lang === 'en'
        ? 'Patrika saved & locked! Future edit rights now belong to Admin.'
        : 'पत्रिका सेव्ह झाली! यापुढे सर्व एडिट अधिकार Admin कडे राहतील.');
      renderCreateStudioPage(container, queryParams);
    } else {
      showToast(lang === 'en' ? 'Edit limit reached or payment pending.' : 'एडिट मर्यादा पूर्ण झाली आहे किंवा पेमेंट प्रलंबित आहे.');
    }
  };
  container.querySelector('#studio-save-onetime-top')?.addEventListener('click', handleOneTimeSave);
  container.querySelector('#studio-save-onetime-bottom')?.addEventListener('click', handleOneTimeSave);

  // Customer Recharge Request with SS/UTR after 500 views
  let pendingRechargeScreenshot = myOrder?.rechargeScreenshot || '';
  container.querySelector('#studio-recharge-ss-input')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingRechargeScreenshot = await compressImageFile(file, 900, 0.82);
    const wrap = container.querySelector('#studio-recharge-ss-preview-wrap');
    const img = container.querySelector('#studio-recharge-ss-preview');
    if (img) img.src = pendingRechargeScreenshot;
    if (wrap) wrap.style.display = 'flex';
    showToast(lang === 'en' ? 'Recharge SS attached!' : 'रिचार्ज स्क्रीनशॉट निवडला! 📸');
  });

  container.querySelector('#studio-recharge-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const rUtr = container.querySelector('#studio-recharge-utr')?.value?.trim() || '';
    if (!rUtr && !pendingRechargeScreenshot) {
      showToast(lang === 'en' ? 'Please attach Recharge SS or enter UTR.' : 'कृपया रिचार्ज SS किंवा UTR टाका.');
      return;
    }
    const ord = authOrders.submitRechargeRequest(myOrder?.id, rUtr, pendingRechargeScreenshot);
    if (ord) {
      showToast(lang === 'en'
        ? `Recharge request submitted! Admin will add +${cfg.viewsPerPack} views after SS check.`
        : `रिचार्ज SS व विनंती सबमिट झाली! Admin कडून +${cfg.viewsPerPack} व्ह्यूज जोडले जातील.`);
      renderCreateStudioPage(container, queryParams);
    }
  });

  // Admin Save Edited Order
  container.querySelector('#studio-admin-save-order')?.addEventListener('click', () => {
    if (editingOrder && authOrders.adminUpdateOrderData(editingOrder.id, store.state.custom)) {
      showToast(lang === 'en' ? `Order ${editingOrder.id} saved by Admin!` : `Admin कडून ऑर्डर ${editingOrder.id} अपडेट केली!`);
    }
  });

  // Copy Direct Shareable Link (Gated by Admin Permission!)
  container.querySelector('#studio-copy-link-btn')?.addEventListener('click', () => {
    if (!authOrders.canShareWhatsApp()) {
      showToast(lang === 'en'
        ? '🔒 Admin approval & payment verification required before sharing!'
        : '🔒 Admin कडून पेमेंट व परवानगी मिळाल्याशिवाय लिंक शेअर करता येणार नाही!');
      return;
    }
    const shareUrl = buildShareInviteUrl(store.state.custom, '', true) + (activeOid ? `&oid=${activeOid}` : '');
    navigator.clipboard?.writeText(shareUrl);
    showToast(lang === 'en' ? 'Clean invitation link copied!' : 'तुमची लाइव्ह निमंत्रण लिंक कॉपी झाली! 🔗');
  });

  // Copy WhatsApp Message (Gated by Admin Permission!)
  container.querySelector('#studio-copy-wa')?.addEventListener('click', () => {
    if (!authOrders.canShareWhatsApp()) {
      showToast(lang === 'en'
        ? '🔒 Admin permission required to share on WhatsApp!'
        : '🔒 Admin परवानगीशिवाय WhatsApp वर लिंक शेअर होणार नाही!');
      return;
    }
    const cur = store.state.custom;
    const shareUrl = buildShareInviteUrl(cur, '', true) + (activeOid ? `&oid=${activeOid}` : '');
    const msg = generateWhatsAppInvite({
      lang,
      groom: lang === 'en' ? cur.groomEn : cur.groomMr,
      bride: lang === 'en' ? cur.brideEn : cur.brideMr,
      dateText: lang === 'en' ? cur.dateDisplayEn : cur.dateDisplayMr,
      venue: lang === 'en' ? cur.venueEn : cur.venueMr,
      inviteUrl: shareUrl
    });
    navigator.clipboard?.writeText(msg);
    showToast(lang === 'en' ? 'Shareable WhatsApp invite copied!' : 'शेअर करण्यायोग्य WhatsApp निमंत्रण कॉपी झाले! 💬');
  });
}
