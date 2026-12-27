// 12 Completely Distinct Visual Compositions for MangalPatrika Templates
// Every template has its own bespoke layout, illustrations, frames, and typography — zero repetition!
import { t } from '../i18n.js';

function coupleSceneIllustration(id, primary, accent, bg = '#fff') {
  return `
    <svg viewBox="0 0 200 135" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cs-${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0.22"/>
        </linearGradient>
      </defs>
      <rect width="200" height="135" fill="url(#cs-${id})"/>
      <circle cx="100" cy="68" r="46" fill="${accent}" opacity="0.16"/>
      <circle cx="80" cy="52" r="15" fill="${primary}"/>
      <circle cx="120" cy="55" r="14" fill="${accent}"/>
      <path d="M56 125 C58 82, 102 82, 104 125 Z" fill="${primary}"/>
      <path d="M96 125 C98 85, 142 85, 144 125 Z" fill="${accent}"/>
      <path d="M74 74 Q100 98 126 74" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 5"/>
      <circle cx="32" cy="28" r="6" fill="${accent}" opacity="0.45"/>
      <circle cx="168" cy="30" r="5" fill="${primary}" opacity="0.35"/>
    </svg>`;
}

export function renderDistinctTemplateArtwork(tpl, dataOverride = null, lang = 'mr', mode = 'card') {
  const p = tpl.palette;
  const s = dataOverride || tpl.sample;
  const groomFull = lang === 'en' ? s.groomEn : s.groomMr;
  const brideFull = lang === 'en' ? s.brideEn : s.brideMr;
  const groom = groomFull.trim().split(/\s+/)[0] || groomFull;
  const bride = brideFull.trim().split(/\s+/)[0] || brideFull;
  const dateShort = (lang === 'en' ? s.dateDisplayEn : s.dateDisplayMr).split('•')[0].trim();
  const dateTime = (lang === 'en' ? s.dateDisplayEn : s.dateDisplayMr).split('•')[1]?.trim() || '';
  const venue = lang === 'en' ? s.venueEn : s.venueMr;
  const story = lang === 'en' ? s.storyEn : s.storyMr;
  const isHero = mode === 'hero';
  const padScale = isHero ? 'padding:1.8rem 1.4rem;' : 'padding:0.85rem 0.7rem;';

  switch (tpl.slug) {
    // 1. PESHWA PAITHANI — Deep Maroon Zari Header + Overlapping Medallion + Vertical Silk Borders
    case 'peshwai-paithani':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;position:relative;overflow:hidden;text-align:center;border-left:6px solid ${p.primary};border-right:6px solid ${p.primary};">
          <div style="background:linear-gradient(160deg,#5b0933,#8d1450);color:#fde6a8;padding:${isHero ? '1.8rem 1.2rem 2.8rem' : '0.9rem 0.6rem 1.8rem'};position:relative;">
            <div style="font-size:${isHero ? '0.78rem' : '0.58rem'};letter-spacing:0.12em;opacity:0.9;">${t(lang, 'ganeshInvocation')}</div>
            <svg viewBox="0 0 180 34" width="${isHero ? 150 : 105}" style="margin:0.35rem auto 0;">
              <path d="M10 28 Q50 4 90 20 Q130 4 170 28" fill="none" stroke="#e5b85c" stroke-width="2"/>
              <circle cx="90" cy="14" r="6" fill="#e5b85c"/>
              <circle cx="45" cy="18" r="3" fill="#fde6a8"/>
              <circle cx="135" cy="18" r="3" fill="#fde6a8"/>
            </svg>
            <div style="font-size:${isHero ? '0.8rem' : '0.6rem'};text-transform:uppercase;letter-spacing:0.15em;margin-top:0.2rem;">${t(lang, 'cordiallyInvite')}</div>
          </div>

          <div style="width:${isHero ? 104 : 68}px;height:${isHero ? 104 : 68}px;margin:${isHero ? '-52px' : '-34px'} auto 0.6rem;border-radius:50%;border:3px solid ${p.accent};overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.22);background:#fff;position:relative;z-index:3;">
            ${coupleSceneIllustration('pp', p.primary, p.accent, '#fff5ea')}
          </div>

          <div style="${padScale}padding-top:0.2rem;">
            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.4rem' : '1.35rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom} <span style="color:${p.accent};font-size:0.75em;">&amp;</span> ${bride}
            </h2>
            <div style="height:2px;width:64px;background:linear-gradient(90deg,transparent,${p.accent},transparent);margin:0.55rem auto;"></div>
            <div style="font-size:${isHero ? '0.92rem' : '0.64rem'};font-weight:700;color:${p.ink};">${dateShort}</div>
            ${dateTime ? `<div style="font-size:${isHero ? '0.82rem' : '0.58rem'};opacity:0.78;">${dateTime}</div>` : ''}
            <div style="margin-top:0.65rem;padding:0.45rem 0.6rem;border:1px solid ${p.border};border-radius:8px;background:rgba(201,151,44,0.08);font-size:${isHero ? '0.82rem' : '0.58rem'};">
              📍 ${venue}
            </div>
          </div>
          <div style="height:8px;background:repeating-linear-gradient(90deg,${p.primary} 0 12px,${p.accent} 12px 24px);"></div>
        </div>
      `;

    // 2. RAJWADA MAROON — Wax-Sealed Burgundy Envelope + Tilted Couple Photo + Deep Crimson Footer Block
    case 'rajwada-maroon':
      return `
        <div style="background:#fbf4e9;color:#2b0b12;min-height:100%;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
          <div style="padding:${isHero ? '1.6rem 1.2rem 0.5rem' : '0.75rem 0.55rem 0.25rem'};">
            <div style="font-size:${isHero ? '0.75rem' : '0.56rem'};letter-spacing:0.22em;font-weight:800;color:${p.accent};text-transform:uppercase;">
              ${lang === 'en' ? 'SAVE THE DATE' : 'शुभविवाह निमंत्रण'} • ${t(lang, 'ganeshInvocation')}
            </div>

            <!-- Envelope & Tilted Polaroid Collage -->
            <div style="position:relative;max-width:${isHero ? 260 : 152}px;margin:${isHero ? '1.2rem' : '0.65rem'} auto 0.5rem;">
              <div style="background:#fff;padding:5px 5px 14px;border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,0.16);transform:rotate(-6deg);width:78%;margin:0 auto ${isHero ? '-38px' : '-24px'};position:relative;z-index:2;border:1px solid #eadcc9;">
                <div style="height:${isHero ? 110 : 62}px;overflow:hidden;border-radius:3px;">
                  ${coupleSceneIllustration('rw', p.primary, p.accent, '#fff1e6')}
                </div>
              </div>
              <div style="background:linear-gradient(155deg,#6f0e23,#460614);height:${isHero ? 112 : 66}px;border-radius:6px 6px 12px 12px;position:relative;z-index:3;clip-path:polygon(0 0,50% 34%,100% 0,100% 100%,0 100%);box-shadow:0 12px 24px rgba(70,6,20,0.32);">
              </div>
              <div style="width:${isHero ? 42 : 26}px;height:${isHero ? 42 : 26}px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#e8c266,#a8761c);border:2px solid #fff3cf;color:#460614;font-weight:800;font-size:${isHero ? '0.78rem' : '0.52rem'};display:flex;align-items:center;justify-content:center;margin:${isHero ? '-72px' : '-44px'} auto ${isHero ? '36px' : '22px'};position:relative;z-index:4;box-shadow:0 4px 10px rgba(0,0,0,0.3);">
                ${groom[0] || 'र'}&amp;${bride[0] || 'अ'}
              </div>
            </div>

            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.25rem' : '1.3rem'};color:${p.primary};margin:0.2rem 0;line-height:1.1;">
              ${groom}<br/><span style="font-size:0.7em;color:${p.accent};font-style:italic;">&amp;</span><br/>${bride}
            </h2>
          </div>

          <div style="background:#5a0c1c;color:#fbead0;padding:${isHero ? '1.25rem 1.2rem' : '0.6rem 0.5rem'};">
            <div style="font-size:${isHero ? '0.78rem' : '0.56rem'};letter-spacing:0.12em;color:#e8c266;font-weight:800;">
              ${lang === 'en' ? 'CEREMONY INFO' : 'शुभविवाह माहिती'}
            </div>
            <div style="font-size:${isHero ? '0.95rem' : '0.64rem'};font-weight:700;margin-top:0.2rem;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.78rem' : '0.55rem'};opacity:0.86;margin-top:0.15rem;">${venue}</div>
          </div>
        </div>
      `;

    // 3. UDAIPUR LOTUS — Scalloped Pichwai Sage Arch + Floating Pink Lotuses + Delicate Vine
    case 'udaipur-lotus':
      return `
        <div style="background:linear-gradient(180deg,#e9f2eb 0%,#fcfaf5 52%,#f4e6ec 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.25rem' : '0.65rem 0.5rem'};text-align:center;position:relative;overflow:hidden;">
          <!-- Botanical top leaves SVG -->
          <svg viewBox="0 0 220 42" width="100%" style="opacity:0.78;margin-bottom:-6px;">
            <path d="M10 4 Q55 34 110 8 Q165 34 210 4" fill="none" stroke="#4d7c66" stroke-width="1.8"/>
            <ellipse cx="38" cy="18" rx="9" ry="4" transform="rotate(-22 38 18)" fill="#6da086"/>
            <ellipse cx="182" cy="18" rx="9" ry="4" transform="rotate(22 182 18)" fill="#6da086"/>
            <circle cx="110" cy="12" r="5" fill="#d95384"/>
          </svg>

          <div style="border:2px solid #7ea992;border-radius:140px 140px 18px 18px;background:rgba(255,255,255,0.82);padding:${isHero ? '2rem 1.25rem 1.5rem' : '0.85rem 0.55rem 0.7rem'};box-shadow:inset 0 0 0 4px #fcfaf5, inset 0 0 0 5px rgba(158,42,91,0.22);">
            <div style="font-size:${isHero ? '0.75rem' : '0.55rem'};color:#4d7c66;font-weight:800;letter-spacing:0.1em;">${t(lang, 'ganeshInvocation')}</div>
            <h2 style="font-family:var(--font-script);font-size:${isHero ? '2.4rem' : '1.3rem'};color:${p.primary};margin:0.35rem 0;line-height:1.2;">
              ${groom}<br/><span style="font-size:0.75em;color:#4d7c66;">&amp;</span> ${bride}
            </h2>
            <p style="font-size:${isHero ? '0.88rem' : '0.58rem'};color:#4d6357;margin:0.35rem auto;max-width:340px;line-height:1.4;">${story}</p>
            <div style="margin-top:0.5rem;font-size:${isHero ? '0.86rem' : '0.6rem'};font-weight:700;color:${p.primary};">${dateShort}</div>
            <div style="font-size:${isHero ? '0.78rem' : '0.54rem'};opacity:0.8;">${venue}</div>
          </div>

          <!-- Pichwai Lotus Pond Base -->
          <svg viewBox="0 0 240 52" width="100%" style="margin-top:0.45rem;">
            <path d="M55 44 C62 24, 72 24, 79 44 Z" fill="#c94b7a"/>
            <path d="M44 44 C52 28, 60 32, 66 44 Z" fill="#e287a8"/>
            <path d="M70 44 C78 28, 86 32, 92 44 Z" fill="#e287a8"/>
            <path d="M162 44 C169 24, 179 24, 186 44 Z" fill="#c94b7a"/>
            <path d="M150 44 C158 28, 166 32, 172 44 Z" fill="#e287a8"/>
            <path d="M174 44 C182 28, 190 32, 196 44 Z" fill="#e287a8"/>
            <line x1="20" y1="45" x2="220" y2="45" stroke="#4d7c66" stroke-width="2" opacity="0.6"/>
          </svg>
        </div>
      `;

    // 4. SAHYADRI IVORY — Vertical Satin Maroon Ribbon + Bow + Asymmetric Editorial Typography
    case 'sahyadri-ivory':
      return `
        <div style="background:#fbf8f3;color:#2c181b;min-height:100%;position:relative;display:flex;text-align:left;">
          <!-- Left Satin Silk Ribbon -->
          <div style="width:${isHero ? '44px' : '22px'};background:linear-gradient(180deg,#5d1421,#882236);position:relative;flex-shrink:0;">
            <div style="position:absolute;top:${isHero ? '28px' : '18px'};left:50%;transform:translateX(-50%);width:${isHero ? '30px' : '16px'};height:${isHero ? '30px' : '16px'};border-radius:50%;background:#c99a3b;border:2px solid #fff8eb;box-shadow:0 4px 10px rgba(0,0,0,0.25);"></div>
          </div>

          <div style="flex:1;padding:${isHero ? '2rem 1.6rem' : '0.85rem 0.7rem'};display:flex;flex-direction:column;justify-content:space-between;position:relative;">
            <!-- Watermark Monogram -->
            <div style="position:absolute;right:8px;top:8px;font-family:var(--font-editorial);font-size:${isHero ? '4.8rem' : '2.7rem'};font-weight:700;color:rgba(93,20,33,0.06);line-height:1;pointer-events:none;">
              ${groom[0] || 'ओ'}${bride[0] || 'स'}
            </div>

            <div>
              <div style="font-size:${isHero ? '0.75rem' : '0.54rem'};font-weight:800;letter-spacing:0.14em;color:#a97c38;text-transform:uppercase;">
                ${t(lang, 'ganeshInvocation')}
              </div>
              <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.5rem' : '1.35rem'};font-weight:700;color:#5d1421;margin:0.4rem 0 0.25rem;line-height:1.1;">
                ${groom}<br/><span style="font-weight:400;font-style:italic;color:#a97c38;">&amp;</span> ${bride}
              </h2>
              <p style="font-size:${isHero ? '0.85rem' : '0.57rem'};color:#6c5458;margin:0.35rem 0 0.7rem;">${story}</p>
            </div>

            <div style="border-radius:8px;overflow:hidden;height:${isHero ? '130px' : '72px'};border:1px solid rgba(93,20,33,0.16);margin-bottom:0.65rem;">
              ${coupleSceneIllustration('si', '#5d1421', '#a97c38', '#f5ede0')}
            </div>

            <div style="border-top:1px solid rgba(93,20,33,0.2);padding-top:0.5rem;">
              <div style="font-size:${isHero ? '0.88rem' : '0.62rem'};font-weight:800;color:#5d1421;">${dateShort}</div>
              <div style="font-size:${isHero ? '0.76rem' : '0.54rem'};color:#6c5458;">📍 ${venue}</div>
            </div>
          </div>
        </div>
      `;

    // 5. HALDI MARIGOLD — Hanging Marigold & Mango Leaf Toran + Diagonal Terracotta Ribbon
    case 'haldi-marigold':
      return `
        <div style="background:linear-gradient(180deg,#fef08a 0%,#fffbeb 48%,#ffedd5 100%);color:#451a03;min-height:100%;position:relative;overflow:hidden;text-align:center;">
          <!-- Marigold Toran Garland -->
          <svg viewBox="0 0 220 50" width="100%" style="display:block;">
            <path d="M0 8 Q55 42 110 12 Q165 42 220 8" fill="none" stroke="#15803d" stroke-width="2.5"/>
            ${[18, 46, 76, 110, 144, 174, 202].map((x, idx) => `
              <circle cx="${x}" cy="${idx === 3 ? 16 : 24}" r="${idx % 2 === 0 ? 10 : 8}" fill="${idx % 2 === 0 ? '#f59e0b' : '#ea580c'}" stroke="#fef9c3" stroke-width="1.5"/>
            `).join('')}
          </svg>

          <div style="${padScale}padding-top:0.2rem;">
            <div style="font-size:${isHero ? '0.76rem' : '0.55rem'};font-weight:800;color:#c2410c;">${t(lang, 'ganeshInvocation')}</div>
            <div style="width:${isHero ? 98 : 60}px;height:${isHero ? 98 : 60}px;margin:0.45rem auto;border-radius:50%;border:3px dashed #ea580c;overflow:hidden;box-shadow:0 6px 16px rgba(234,88,12,0.2);">
              ${coupleSceneIllustration('hm', '#b45309', '#ea580c', '#fef3c7')}
            </div>

            <div style="background:#ea580c;color:#fffbeb;padding:${isHero ? '0.5rem 1.1rem' : '0.28rem 0.5rem'};border-radius:99px;display:inline-block;font-weight:800;font-size:${isHero ? '0.82rem' : '0.56rem'};margin-bottom:0.35rem;box-shadow:0 4px 10px rgba(234,88,12,0.25);">
              🌼 ${lang === 'en' ? 'Haldi & Wedding Celebration' : 'हळदी व शुभविवाह सोहळा'}
            </div>

            <h2 style="font-family:var(--font-script);font-size:${isHero ? '2.3rem' : '1.28rem'};color:#9a3412;margin:0.2rem 0;line-height:1.15;">
              ${groom} &amp; ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.88rem' : '0.6rem'};font-weight:700;margin-top:0.3rem;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.78rem' : '0.54rem'};opacity:0.84;">📍 ${venue}</div>
          </div>
        </div>
      `;

    // 6. KANJEEVARAM EMERALD — Full-Bleed Dark Temple Emerald + Hanging Brass Lamps + Zari Filigree
    case 'kanjeevaram-emerald':
      return `
        <div style="background:radial-gradient(circle at 50% 25%,#14634e 0%,#082920 85%);color:#fdf6e3;min-height:100%;padding:${isHero ? '1.6rem 1.3rem' : '0.7rem 0.55rem'};text-align:center;position:relative;border:2px solid #c7932e;">
          <div style="border:1px solid rgba(199,147,46,0.55);border-radius:14px;padding:${isHero ? '1.5rem 1rem' : '0.75rem 0.5rem'};position:relative;">
            <!-- Hanging Brass Lamps -->
            <svg viewBox="0 0 200 44" width="100%" style="margin-bottom:0.25rem;">
              <line x1="28" y1="0" x2="28" y2="24" stroke="#e5b85c" stroke-width="1.5"/>
              <polygon points="20,24 36,24 28,36" fill="#e5b85c"/>
              <circle cx="28" cy="20" r="3" fill="#fde047"/>
              <line x1="172" y1="0" x2="172" y2="24" stroke="#e5b85c" stroke-width="1.5"/>
              <polygon points="164,24 180,24 172,36" fill="#e5b85c"/>
              <circle cx="172" cy="20" r="3" fill="#fde047"/>
              <!-- Temple Gopuram Center -->
              <polygon points="100,4 116,24 84,24" fill="#c7932e"/>
              <rect x="78" y="24" width="44" height="8" rx="2" fill="#e5b85c"/>
            </svg>

            <div style="font-size:${isHero ? '0.76rem' : '0.54rem'};color:#e5b85c;letter-spacing:0.1em;font-weight:700;">
              ${t(lang, 'ganeshInvocation')}
            </div>
            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.35rem' : '1.3rem'};color:#fff3cf;margin:0.35rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:#e5b85c;font-size:0.75em;">&amp;</span><br/>${bride}
            </h2>
            <div style="width:52px;height:1px;background:#e5b85c;margin:0.5rem auto;"></div>
            <div style="font-size:${isHero ? '0.88rem' : '0.6rem'};font-weight:700;color:#fde6a8;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.76rem' : '0.54rem'};color:rgba(253,246,227,0.82);margin-top:0.25rem;">${venue}</div>
          </div>
        </div>
      `;

    // 7. JAIPUR PINK — Terracotta Hawa Mahal Scalloped Domes + Jharokha Window
    case 'jaipur-pink':
      return `
        <div style="background:#ffeef1;color:#3a1420;min-height:100%;position:relative;text-align:center;">
          <!-- Pink City Scalloped Rooftop -->
          <div style="background:linear-gradient(135deg,#be3455,#d95374);color:#fff;padding:${isHero ? '1.3rem 1rem 1.8rem' : '0.65rem 0.5rem 1.1rem'};clip-path:polygon(0 0,100% 0,100% 82%,50% 100%,0 82%);">
            <div style="font-size:${isHero ? '0.74rem' : '0.54rem'};letter-spacing:0.12em;color:#ffe6b3;">${t(lang, 'ganeshInvocation')}</div>
            <div style="font-family:var(--font-editorial);font-size:${isHero ? '1.15rem' : '0.72rem'};font-weight:700;margin-top:0.2rem;">
              🏰 ${lang === 'en' ? 'ROYAL WEDDING • JAIPUR' : 'शाही विवाह सोहळा • जयपूर'}
            </div>
          </div>

          <div style="${padScale}padding-top:0.45rem;">
            <div style="border:2px solid #be3455;border-radius:46% 46% 12px 12px / 30% 30% 12px 12px;background:#fff;padding:${isHero ? '1rem' : '0.5rem'};margin:0 auto 0.55rem;max-width:${isHero ? '230px' : '135px'};">
              <div style="height:${isHero ? '115px' : '64px'};border-radius:42% 42% 6px 6px / 28% 28% 6px 6px;overflow:hidden;">
                ${coupleSceneIllustration('jp', '#be3455', '#e5a93c', '#fff0f3')}
              </div>
            </div>
            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.2rem' : '1.25rem'};color:#be3455;margin:0.2rem 0;line-height:1.15;">
              ${groom} &amp; ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.74rem' : '0.52rem'};opacity:0.78;">📍 ${venue}</div>
          </div>
        </div>
      `;

    // 8. BANARASI CRIMSON — Full-Bleed Sindoor Red + Giant Concentric Gold Brocade Mandala
    case 'banarasi-crimson':
      return `
        <div style="background:radial-gradient(circle at 50% 42%,#9b111e 0%,#52060e 90%);color:#ffefc2;min-height:100%;padding:${isHero ? '1.8rem 1.2rem' : '0.75rem 0.55rem'};text-align:center;position:relative;overflow:hidden;">
          <!-- Concentric Gold Mandala -->
          <svg viewBox="0 0 200 200" width="${isHero ? 210 : 130}" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-52%);opacity:0.22;pointer-events:none;">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#ffd275" stroke-width="2" stroke-dasharray="6 4"/>
            <circle cx="100" cy="100" r="70" fill="none" stroke="#ffd275" stroke-width="1.5"/>
            <circle cx="100" cy="100" r="48" fill="none" stroke="#ffd275" stroke-width="2" stroke-dasharray="3 5"/>
            <polygon points="100,14 122,78 186,100 122,122 100,186 78,122 14,100 78,78" fill="none" stroke="#ffd275" stroke-width="1.5"/>
          </svg>

          <div style="position:relative;z-index:2;border:1.5px solid rgba(255,210,117,0.5);padding:${isHero ? '1.6rem 1rem' : '0.75rem 0.5rem'};border-radius:10px;">
            <div style="font-size:${isHero ? '0.76rem' : '0.55rem'};color:#ffd275;font-weight:800;">${t(lang, 'ganeshInvocation')}</div>
            <div style="display:inline-block;margin:0.45rem auto;padding:0.28rem 0.7rem;border:1px solid #ffd275;border-radius:99px;font-size:${isHero ? '0.74rem' : '0.54rem'};letter-spacing:0.1em;color:#ffd275;">
              ${lang === 'en' ? 'ROYAL WEDDING INVITE' : 'शुभ विवाह पत्रिका'}
            </div>
            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.45rem' : '1.32rem'};color:#ffffff;margin:0.35rem 0;line-height:1.18;">
              ${groom}<br/><span style="color:#ffd275;">♥</span><br/>${bride}
            </h2>
            <div style="font-size:${isHero ? '0.88rem' : '0.6rem'};font-weight:700;color:#ffe6a7;margin-top:0.5rem;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.76rem' : '0.52rem'};opacity:0.85;margin-top:0.2rem;">${venue}</div>
          </div>
        </div>
      `;

    // 9. VEDIC SANDALWOOD — Washi-Tape Polaroid + Minimalist Grid Info Table
    case 'vedic-sandalwood':
      return `
        <div style="background:#f8f2e6;color:#311a08;min-height:100%;padding:${isHero ? '1.6rem 1.3rem' : '0.7rem 0.55rem'};text-align:center;position:relative;">
          <div style="font-size:${isHero ? '0.75rem' : '0.54rem'};font-weight:800;letter-spacing:0.14em;color:#8c3b0c;">
            ${t(lang, 'ganeshInvocation')}
          </div>

          <!-- Washi Tape Polaroid -->
          <div style="position:relative;max-width:${isHero ? '220px' : '128px'};margin:${isHero ? '1rem' : '0.5rem'} auto 0.65rem;background:#ffffff;padding:6px 6px 14px;border-radius:4px;box-shadow:0 8px 20px rgba(49,26,8,0.14);transform:rotate(2.5deg);">
            <div style="position:absolute;top:-7px;left:50%;transform:translateX(-50%) rotate(-3deg);width:${isHero ? '56px' : '34px'};height:${isHero ? '14px' : '10px'};background:rgba(194,136,40,0.45);"></div>
            <div style="height:${isHero ? '110px' : '60px'};overflow:hidden;">
              ${coupleSceneIllustration('vs', '#8c3b0c', '#c28828', '#fdf8ee')}
            </div>
            <div style="font-family:var(--font-script);font-size:${isHero ? '1rem' : '0.68rem'};color:#8c3b0c;margin-top:4px;">
              ${groom} &amp; ${bride}
            </div>
          </div>

          <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.1rem' : '1.18rem'};color:#8c3b0c;margin:0.2rem 0;">
            ${groom} ♥ ${bride}
          </h2>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;border-top:1px solid rgba(140,59,12,0.28);border-bottom:1px solid rgba(140,59,12,0.28);padding:0.4rem 0;margin-top:0.45rem;font-size:${isHero ? '0.78rem' : '0.54rem'};font-weight:700;">
            <div>📅 ${dateShort}</div>
            <div>📍 ${s.city || 'Pune'}</div>
          </div>
        </div>
      `;

    // 10. MUGHAL QASR GOLD — Midnight Navy & Champagne Pointed Dome Arch + Hanging Lanterns
    case 'qasr-ivory-gold':
      return `
        <div style="background:#faf7ef;color:#172330;min-height:100%;position:relative;text-align:center;">
          <!-- Starry Navy Mughal Header -->
          <div style="background:linear-gradient(180deg,#122234,#1f3a52);color:#e7c675;padding:${isHero ? '1.5rem 1rem 2.2rem' : '0.7rem 0.5rem 1.25rem'};border-bottom:3px solid #c49a3a;position:relative;">
            <svg viewBox="0 0 180 34" width="${isHero ? 150 : 105}" style="margin:0 auto;">
              <line x1="35" y1="0" x2="35" y2="18" stroke="#e7c675" stroke-width="1.2"/>
              <rect x="30" y="18" width="10" height="12" rx="3" fill="#e7c675"/>
              <line x1="145" y1="0" x2="145" y2="18" stroke="#e7c675" stroke-width="1.2"/>
              <rect x="140" y="18" width="10" height="12" rx="3" fill="#e7c675"/>
              <path d="M84 18 A10 10 0 1 0 98 28 A8 8 0 1 1 84 18Z" fill="#e7c675"/>
            </svg>
            <div style="font-size:${isHero ? '0.74rem' : '0.54rem'};letter-spacing:0.18em;margin-top:0.2rem;">
              ${lang === 'en' ? 'NIKAH & WALIMA' : 'निकाह व वलीमा'}
            </div>
          </div>

          <!-- Champagne Pointed Arch overlapping -->
          <div style="background:#ffffff;border:2px solid #c49a3a;border-radius:120px 120px 14px 14px;margin:${isHero ? '-1.4rem 1.5rem 1rem' : '-0.8rem 0.7rem 0.5rem'};padding:${isHero ? '1.4rem 1rem' : '0.65rem 0.45rem'};position:relative;z-index:2;box-shadow:0 8px 20px rgba(18,34,52,0.12);">
            <h2 style="font-family:var(--font-editorial);font-size:${isHero ? '2.2rem' : '1.22rem'};color:#1f3a52;margin:0.15rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:#c49a3a;font-size:0.75em;">&amp;</span><br/>${bride}
            </h2>
            <div style="font-size:${isHero ? '0.84rem' : '0.57rem'};font-weight:700;color:#c49a3a;margin-top:0.35rem;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.74rem' : '0.52rem'};color:#4c5d70;margin-top:0.15rem;">${venue}</div>
          </div>
        </div>
      `;

    // 11. KONKAN COASTAL — Circular Palm & Mogra Wreath + Terracotta Sunset Horizon
    case 'konkan-coastal':
      return `
        <div style="background:linear-gradient(180deg,#eef8f2 0%,#ffffff 60%,#fde8df 100%);color:#172e24;min-height:100%;padding:${isHero ? '1.7rem 1.2rem' : '0.75rem 0.55rem'};text-align:center;position:relative;overflow:hidden;">
          <div style="font-size:${isHero ? '0.75rem' : '0.54rem'};font-weight:800;color:#1f6349;">${t(lang, 'ganeshInvocation')}</div>

          <!-- Circular Botanical Wreath Ring -->
          <div style="width:${isHero ? 190 : 114}px;height:${isHero ? 190 : 114}px;margin:${isHero ? '1rem' : '0.5rem'} auto;border-radius:50%;border:2px dashed #1f6349;background:rgba(255,255,255,0.85);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.5rem;box-shadow:0 0 0 6px rgba(31,99,73,0.08);">
            <div style="font-size:${isHero ? '1.15rem' : '0.82rem'};">🌴🌺</div>
            <h2 style="font-family:var(--font-script);font-size:${isHero ? '1.7rem' : '1.02rem'};color:#1f6349;margin:0.15rem 0;line-height:1.15;">
              ${groom}<br/>&amp; ${bride}
            </h2>
          </div>

          <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;color:#d96b43;">${dateShort}</div>
          <div style="font-size:${isHero ? '0.75rem' : '0.52rem'};opacity:0.82;">🌊 ${venue}</div>

          <svg viewBox="0 0 220 26" width="100%" style="margin-top:0.5rem;">
            <path d="M0 16 Q55 4 110 16 T220 16 L220 26 L0 26 Z" fill="#1f6349" opacity="0.2"/>
          </svg>
        </div>
      `;

    // 12. MIDNIGHT SANGEET — Starlit Indigo + Art-Deco Golden Sunburst Octagon
    case 'midnight-sangeet':
    default:
      return `
        <div style="background:radial-gradient(circle at 50% 30%,#232b47 0%,#0d1221 90%);color:#f5f2ea;min-height:100%;padding:${isHero ? '1.7rem 1.2rem' : '0.75rem 0.55rem'};text-align:center;position:relative;overflow:hidden;">
          <!-- Starfield dots -->
          <svg viewBox="0 0 200 180" width="100%" style="position:absolute;inset:0;opacity:0.55;pointer-events:none;">
            <circle cx="24" cy="26" r="1.5" fill="#e5b85c"/><circle cx="170" cy="34" r="1.8" fill="#f472b6"/>
            <circle cx="48" cy="70" r="1.2" fill="#fff"/><circle cx="162" cy="86" r="1.4" fill="#e5b85c"/>
            <circle cx="30" cy="140" r="1.5" fill="#f472b6"/><circle cx="180" cy="148" r="1.5" fill="#fff"/>
          </svg>

          <div style="position:relative;z-index:2;border:1.5px solid #e5b85c;padding:${isHero ? '1.5rem 1rem' : '0.75rem 0.45rem'};clip-path:polygon(10% 0,90% 0,100% 10%,100% 90%,90% 100%,10% 100%,0 90%,0 10%);background:rgba(15,21,38,0.65);">
            <div style="font-size:${isHero ? '0.74rem' : '0.54rem'};letter-spacing:0.18em;color:#f472b6;font-weight:800;">
              ✨ ${lang === 'en' ? 'SANGEET & WEDDING' : 'संगीत व शुभविवाह'}
            </div>
            <h2 style="font-family:var(--font-script);font-size:${isHero ? '2.35rem' : '1.3rem'};color:#e5b85c;margin:0.4rem 0;line-height:1.15;">
              ${groom}<br/><span style="font-size:0.7em;color:#f472b6;">&amp;</span> ${bride}
            </h2>
            <div style="width:48px;height:1px;background:linear-gradient(90deg,transparent,#e5b85c,transparent);margin:0.45rem auto;"></div>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;color:#fff;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.74rem' : '0.52rem'};color:#cbd5e1;margin-top:0.2rem;">🎶 ${venue}</div>
          </div>
        </div>
      `;
  }
}
