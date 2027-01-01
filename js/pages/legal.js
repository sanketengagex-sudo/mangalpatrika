// Legal, Payment Terms, Privacy, Refund & WhatsApp Support Pages (#/terms, #/privacy, #/refund)
import { authOrders } from '../auth-orders.js';
import { store } from '../store.js';

export function renderLegalPage(container, activeTab = 'terms') {
  const lang = store.state.lang;
  const cfg = authOrders.getSettings();
  const waNum = String(cfg.supportWhatsapp || '919800000001').replace(/\D/g, '') || '919800000001';
  const waHelpUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
    lang === 'en'
      ? 'Hello MangalPatrika Support, I need assistance with my wedding invitation.'
      : 'नमस्कार मंगलपत्रिका सपोर्ट, मला माझ्या लग्नपत्रिकेबाबत मदत हवी आहे.'
  )}`;

  const tabs = [
    { id: 'terms', href: '#/terms', mr: '📜 अटी व नियम', en: '📜 Terms & Conditions' },
    { id: 'refund', href: '#/refund', mr: '💳 पेमेंट व परतावा धोरण', en: '💳 Payment & Refund Policy' },
    { id: 'privacy', href: '#/privacy', mr: '🔒 गोपनीयता धोरण', en: '🔒 Privacy Policy' }
  ];

  const bodyHtml = activeTab === 'refund' ? (lang === 'en' ? `
    <h2 style="margin-top:0;">Payment, 500-View Quota & Refund Policy</h2>
    <ul style="line-height:1.8;padding-left:1.25rem;">
      <li><strong>Free Demo Samples:</strong> All 130+ templates are completely free to preview as live demos before purchase.</li>
      <li><strong>Template Purchase (₹${cfg.templatePrice}):</strong> Customization unlocks after Merchant QR payment verification by Admin. Once activated, the customer receives <strong>1-time full edit access</strong> and <strong>${cfg.viewsPerPack} guest link opens</strong>.</li>
      <li><strong>Views Recharge (₹${cfg.rechargePrice}):</strong> After ${cfg.viewsPerPack} link opens, the buyer may recharge via QR to add +${cfg.viewsPerPack} opens (or contact Admin).</li>
      <li><strong>No-Refund Policy:</strong> Because this is a custom digital invitation product, payments once verified and activated are <strong>non-refundable</strong>. For any technical or typo support, Admin provides direct assistance via WhatsApp.</li>
    </ul>
  ` : `
    <h2 style="margin-top:0;">पेमेंट, ५०० व्ह्यूज आणि परतावा (Refund) धोरण</h2>
    <ul style="line-height:1.85;padding-left:1.25rem;">
      <li><strong>मोफत नमुने (Free Demo):</strong> खरेदी करण्यापूर्वी सर्व १३०+ टेम्पलेट्स नमुन्यासाठी मोफत पाहता येतात.</li>
      <li><strong>टेम्पलेट शुल्क (₹${cfg.templatePrice}):</strong> QR वर पेमेंट व Admin पडताळणी झाल्यानंतर ग्राहकाला <strong>१ वेळा संपूर्ण एडिट</strong> आणि <strong>${cfg.viewsPerPack} ग्राहकांपर्यंत लिंक ओपन</strong> मिळतात.</li>
      <li><strong>अतिरिक्त व्ह्यूज रिचार्ज (₹${cfg.rechargePrice}):</strong> ${cfg.viewsPerPack} व्ह्यूज पूर्ण झाल्यावर पुढील ग्राहकांसाठी ₹${cfg.rechargePrice} रिचार्ज (+${cfg.viewsPerPack} व्ह्यूज) करता येते.</li>
      <li><strong>परतावा धोरण (Non-Refundable):</strong> डिजिटल लग्नपत्रिका सेवा एकदा सक्रिय (Activate) झाल्यावर भरलेली रक्कम परत (Refund) मिळणार नाही; परंतु पत्रिकेत काही बदल किंवा तांत्रिक मदत हवी असल्यास Admin कडून WhatsApp वर पूर्ण सहकार्य केले जाईल.</li>
    </ul>
  `) : activeTab === 'privacy' ? (lang === 'en' ? `
    <h2 style="margin-top:0;">Privacy Policy</h2>
    <ul style="line-height:1.8;padding-left:1.25rem;">
      <li><strong>Wedding Details & Media:</strong> Couple names, parent names, venue, photos, QR images, and uploaded wedding songs are used solely to display your digital wedding invitation.</li>
      <li><strong>Guest RSVPs & Wishes:</strong> Guestbook messages and RSVP confirmations are visible only within your invitation and Guest Dashboard.</li>
      <li><strong>Payment Security:</strong> Payments occur directly on our Merchant UPI QR; we only record your UTR reference number for Admin verification and audit accounting.</li>
    </ul>
  ` : `
    <h2 style="margin-top:0;">गोपनीयता धोरण (Privacy Policy)</h2>
    <ul style="line-height:1.85;padding-left:1.25rem;">
      <li><strong>माहिती व फोटो सुरक्षा:</strong> वर-वधू व पालकांची नावे, फोटो, देवाचे फोटो, QR कोड आणि संगीत हे फक्त तुमची डिजिटल मंगलपत्रिका दाखवण्यासाठीच वापरले जातात.</li>
      <li><strong>पाहुण्यांचा डेटा:</strong> शुभेच्छा वही व उपस्थिती (RSVP) नोंदी इतर कोणासोबतही शेअर केल्या जात नाहीत.</li>
      <li><strong>सुरक्षित पेमेंट:</strong> पेमेंट थेट अधिकृत Merchant UPI QR वर होते; आम्ही कोणत्याही बँक पासवर्ड किंवा पिनची मागणी करत नाही — फक्त पडताळणीसाठी UTR क्रमांक नोंदवला जातो.</li>
    </ul>
  `) : (lang === 'en' ? `
    <h2 style="margin-top:0;">Terms & Conditions of Service</h2>
    <ul style="line-height:1.8;padding-left:1.25rem;">
      <li><strong>Account & Usage:</strong> Customers must verify payment (₹${cfg.templatePrice} per template) before editing and sharing a live invitation link.</li>
      <li><strong>1-Time Edit Lock:</strong> After Admin payment verification, customers get one complete edit & save opportunity. Post-submission, all editing rights belong exclusively to the Admin Panel to prevent link tampering.</li>
      <li><strong>View Limit Enforcement:</strong> Each standard template includes ${cfg.viewsPerPack} opens. Beyond ${cfg.viewsPerPack} opens, access pauses until recharged.</li>
      <li><strong>Content Responsibility:</strong> Customers are responsible for verifying spelling, muhurat date/time, venue map location, and uploaded UPI QR details before locking their final patrika.</li>
    </ul>
  ` : `
    <h2 style="margin-top:0;">सेवेच्या अटी व नियम (Terms & Conditions)</h2>
    <ul style="line-height:1.85;padding-left:1.25rem;">
      <li><strong>नोंदणी व पेमेंट:</strong> सर्व नमुने मोफत पाहता येतात. स्वतःचे नाव व तपशील टाकण्यासाठी प्रति टेम्पलेट ₹${cfg.templatePrice} QR पेमेंट व Admin मंजुरी आवश्यक आहे.</li>
      <li><strong>१-वेळ संपादन व Admin नियंत्रण:</strong> पेमेंट मंजूर झाल्यावर ग्राहकाला फक्त १ वेळा संपूर्ण पत्रिका एडिट व सेव्ह करता येईल. त्यानंतर सर्व बदल व सुरक्षा अधिकार Admin Panel कडे राहतील.</li>
      <li><strong>५०० व्ह्यूज मर्यादा:</strong> एका पॅकमध्ये लिंक ${cfg.viewsPerPack} वेळा उघडता येते; त्यानंतर पुढील पाहुण्यांसाठी रिचार्ज करणे आवश्यक असेल.</li>
      <li><strong>माहितीची अचूकता:</strong> अंतिम सेव्ह करण्यापूर्वी नावे, मुहूर्त तारीख-वेळ, स्थळ व आहेर QR कोड बरोबर असल्याची खात्री ग्राहकाने करावी.</li>
    </ul>
  `);

  container.innerHTML = `
    <section class="section" style="padding-top:2.25rem;">
      <div class="container" style="max-width:860px;">
        <div class="section-head" style="margin-bottom:1.5rem;">
          <span class="badge badge-gold" style="margin-bottom:0.5rem;">🛡️ ${lang === 'en' ? 'Trust, Terms & Support' : 'विश्वास, नियम व ग्राहक सहाय्य'}</span>
          <h1 class="section-title" style="margin-bottom:0.35rem;">
            ${lang === 'en' ? 'MangalPatrika ' : 'मंगलपत्रिका '}
            <span class="script-accent">${lang === 'en' ? 'Policies & Support' : 'नियम व सहाय्य'}</span>
          </h1>
        </div>

        <div class="filter-chips" style="justify-content:center;margin-bottom:1.5rem;">
          ${tabs.map((tb) => `
            <a href="${tb.href}" class="filter-chip ${activeTab === tb.id ? 'active' : ''}">${lang === 'en' ? tb.en : tb.mr}</a>
          `).join('')}
        </div>

        <div class="studio-panel" style="padding:1.75rem;">
          ${bodyHtml}
        </div>

        <!-- Direct WhatsApp & Email Customer Support Card -->
        <div class="studio-panel" style="margin-top:1.5rem;border-color:var(--mp-gold);background:var(--mp-gold-soft);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
          <div>
            <h3 style="margin:0 0 0.25rem;font-size:1.05rem;color:var(--mp-primary);">
              💬 ${lang === 'en' ? 'Need Help with Payment, Edits, or Recharge?' : 'पेमेंट, एडिट किंवा रिचार्जसाठी थेट मदत हवी आहे का?'}
            </h3>
            <p class="text-muted" style="margin:0;font-size:0.86rem;">
              WhatsApp: <strong>+${waNum}</strong> • Email: <strong>${cfg.supportEmail || 'support@mangalpatrika.in'}</strong>
            </p>
          </div>
          <a href="${waHelpUrl}" target="_blank" rel="noopener" class="btn btn-primary">
            💬 ${lang === 'en' ? 'Chat on WhatsApp Support' : 'WhatsApp सपोर्टवर मेसेज करा'}
          </a>
        </div>
      </div>
    </section>
  `;
}
