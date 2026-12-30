// 16 Distinct Visual Archetypes for All 124 Templates (12 Indian + 112 ChungDoi Imports)
import { t } from '../i18n.js';
import { getGanpatiBappaSvg, getSecondDeitySvg, getSwastikSvg } from '../svg-art.js';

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
  const padScale = isHero ? 'padding:1.8rem 1.4rem;' : 'padding:0.82rem 0.65rem;';
  const arch = tpl.archetype || 'botanical-arch';
  const uid = tpl.slug.replace(/[^a-z0-9]/g, '');
  const sepStacked = lang === 'en' ? '&amp;' : getSwastikSvg(p.accent, isHero ? 26 : 14);
  const sepInline = lang === 'en' ? '&amp;' : 'आणि';

  switch (arch) {
    // 0. GANPATI BAPPA MARATHI SCROLL ARCHETYPE (Inspired by kaveri-nikhil-wedding-invitation)
    case 'ganpati-scroll': {
      const ms = tpl.marathiTheme || {};
      const h1 = ms.hero1 || '#9fc3e0';
      const h2 = ms.hero2 || '#f2d9b8';
      return `
        <div style="background:linear-gradient(180deg,${h1} 0%,${h2} 55%,${p.bg} 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.3rem 1rem' : '0.62rem 0.45rem'};text-align:center;position:relative;">
          <div style="display:flex;justify-content:center;gap:0.55rem;margin-bottom:0.45rem;">
            <div style="width:${isHero ? 76 : 46}px;aspect-ratio:3/4;border:1.5px solid ${p.accent};border-radius:999px 999px 6px 6px;overflow:hidden;box-shadow:0 0 14px rgba(232,185,122,0.5);">
              ${getGanpatiBappaSvg(p.primary, p.accent, s.deity1Image || '')}
            </div>
            <div style="width:${isHero ? 76 : 46}px;aspect-ratio:3/4;border:1.5px solid ${p.accent};border-radius:999px 999px 6px 6px;overflow:hidden;box-shadow:0 0 14px rgba(232,185,122,0.5);">
              ${getSecondDeitySvg(p.primary, p.accent, ms.deity2Variant || 'shiva', s.deity2Image || '')}
            </div>
          </div>
          <div style="font-size:${isHero ? '0.72rem' : '0.48rem'};font-weight:700;color:${p.primary};">${lang === 'en' ? (s.deity1CaptionEn || t(lang, 'ganeshInvocation')) : (s.deity1CaptionMr || t(lang, 'ganeshInvocation'))}</div>
          <h2 style="font-family:'Tiro Devanagari Marathi',serif;font-size:${isHero ? '2rem' : '1.16rem'};color:${p.primary};margin:0.2rem 0;line-height:1.18;">
            ${bride}<br/><span style="color:${p.accent};font-size:0.7em;display:inline-flex;align-items:center;justify-content:center;">${sepStacked}</span><br/>${groom}
          </h2>
          <div style="margin:0.4rem auto 0;max-width:${isHero ? '220px' : '128px'};">
            <div style="height:6px;border-radius:99px;background:linear-gradient(#e6c777,#a97c2c);"></div>
            <div style="background:${p.primary};color:#f6e7c1;padding:0.28rem 0.35rem;font-size:${isHero ? '0.72rem' : '0.48rem'};border-inline:2px solid ${p.accent};">
              ${dateShort}
            </div>
            <div style="height:6px;border-radius:99px;background:linear-gradient(#e6c777,#a97c2c);"></div>
          </div>
        </div>
      `;
    }

    // 1. ENVELOPE + POLAROID (Minimalism, Rajwada, Vedic Sandalwood, Silk Flora)
    case 'envelope-polaroid':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">
          <div style="padding:${isHero ? '1.6rem 1.2rem 0.5rem' : '0.72rem 0.55rem 0.25rem'};">
            <div style="font-size:${isHero ? '0.75rem' : '0.54rem'};letter-spacing:0.2em;font-weight:800;color:${p.accent};text-transform:uppercase;">
              ${lang === 'en' ? 'SAVE THE DATE' : 'शुभविवाह निमंत्रण'}
            </div>
            <div style="position:relative;max-width:${isHero ? 250 : 148}px;margin:${isHero ? '1.1rem' : '0.6rem'} auto 0.45rem;">
              <div style="background:#fff;padding:5px 5px 13px;border-radius:5px;box-shadow:0 8px 18px rgba(0,0,0,0.16);transform:rotate(-6deg);width:76%;margin:0 auto ${isHero ? '-38px' : '-22px'};position:relative;z-index:2;border:1px solid #eadcc9;">
                <div style="height:${isHero ? 105 : 58}px;overflow:hidden;border-radius:3px;">
                  ${coupleSceneIllustration(uid, p.primary, p.accent, p.bg)}
                </div>
              </div>
              <div style="background:linear-gradient(155deg,${p.primary},${p.cardDark || p.primary});height:${isHero ? 108 : 64}px;border-radius:6px 6px 10px 10px;position:relative;z-index:3;clip-path:polygon(0 0,50% 35%,100% 0,100% 100%,0 100%);"></div>
              <div style="width:${isHero ? 40 : 25}px;height:${isHero ? 40 : 25}px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#ebd082,${p.accent});border:2px solid #fff3cf;color:${p.primary};font-size:${isHero ? '0.88rem' : '0.6rem'};display:flex;align-items:center;justify-content:center;margin:${isHero ? '-70px' : '-42px'} auto ${isHero ? '34px' : '20px'};position:relative;z-index:4;box-shadow:0 4px 10px rgba(0,0,0,0.28);">♥</div>
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.2rem' : '1.28rem'};color:${p.primary};margin:0.15rem 0;line-height:1.1;">
              ${groom}<br/><span style="font-size:0.7em;color:${p.accent};display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
            </h2>
          </div>
          <div style="background:${p.cardDark || p.primary};color:#fcf4ea;padding:${isHero ? '1.2rem' : '0.55rem 0.45rem'};">
            <div style="font-size:${isHero ? '0.75rem' : '0.52rem'};letter-spacing:0.12em;color:${p.accent};font-weight:800;">
              ${lang === 'en' ? 'CEREMONY INFO' : 'शुभविवाह माहिती'}
            </div>
            <div style="font-size:${isHero ? '0.92rem' : '0.62rem'};font-weight:700;margin-top:0.15rem;">${dateShort}</div>
          </div>
        </div>
      `;

    // 2. INDIAN MANDAP / MAHAL / GANESHA / TORAN (Temple Pillars & Sacred Arch)
    case 'indian-mandap':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.62rem 0.48rem'};text-align:center;position:relative;border:2px solid ${p.accent};">
          <svg viewBox="0 0 220 44" width="100%" style="margin-bottom:0.2rem;">
            <path d="M8 8 Q60 34 110 10 Q160 34 212 8" fill="none" stroke="${p.primary}" stroke-width="2.2"/>
            ${[24, 62, 110, 158, 196].map((x, idx) => `<circle cx="${x}" cy="${idx === 2 ? 12 : 20}" r="5" fill="${idx % 2 === 0 ? p.accent : p.primary}"/>`).join('')}
          </svg>
          <div style="border-left:4px solid ${p.primary};border-right:4px solid ${p.primary};border-top:2px solid ${p.accent};border-radius:100px 100px 8px 8px;background:${p.surface};padding:${isHero ? '1.5rem 1rem' : '0.72rem 0.45rem'};">
            <div style="font-size:${isHero ? '1.35rem' : '0.92rem'};">${tpl.slug.includes('ganesha') ? '🕉️' : tpl.slug.includes('mahal') ? '🏰' : '🪔'}</div>
            <div style="font-size:${isHero ? '0.72rem' : '0.5rem'};font-weight:800;letter-spacing:0.1em;color:${p.accent};margin:0.15rem 0;">
              ${t(lang, 'ganeshInvocation')}
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.2rem' : '1.22rem'};color:${p.primary};margin:0.25rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:${p.accent};font-size:0.72em;display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
            </h2>
            <div style="height:1.5px;width:48px;background:${p.accent};margin:0.4rem auto;"></div>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;">${dateShort}</div>
          </div>
        </div>
      `;

    // 3. PAITHANI / BROCADE ARCH (Royal Zari Header + Overlapping Medallion)
    case 'paithani-arch':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;text-align:center;border-left:6px solid ${p.primary};border-right:6px solid ${p.primary};">
          <div style="background:linear-gradient(160deg,${p.primary},${p.cardDark || p.primary});color:#fde6a8;padding:${isHero ? '1.6rem 1rem 2.5rem' : '0.75rem 0.5rem 1.45rem'};">
            <div style="font-size:${isHero ? '0.76rem' : '0.52rem'};letter-spacing:0.12em;">${t(lang, 'ganeshInvocation')}</div>
            <div style="font-size:${isHero ? '0.76rem' : '0.52rem'};text-transform:uppercase;letter-spacing:0.14em;margin-top:0.2rem;">${t(lang, 'cordiallyInvite')}</div>
          </div>
          <div style="width:${isHero ? 96 : 58}px;height:${isHero ? 96 : 58}px;margin:${isHero ? '-48px' : '-28px'} auto 0.45rem;border-radius:50%;border:3px solid ${p.accent};overflow:hidden;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,0.2);">
            ${coupleSceneIllustration(uid, p.primary, p.accent, p.bg)}
          </div>
          <div style="${padScale}padding-top:0.1rem;">
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.2rem' : '1.22rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom} <span style="color:${p.accent};font-size:0.75em;">${sepInline}</span> ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;margin-top:0.3rem;">${dateShort}</div>
            ${dateTime ? `<div style="font-size:${isHero ? '0.78rem' : '0.52rem'};opacity:0.78;">${dateTime}</div>` : ''}
          </div>
        </div>
      `;

    // 4. BOTANICAL / LOTUS / JASMINE ARCH
    case 'botanical-arch':
      return `
        <div style="background:linear-gradient(180deg,${p.bg} 0%,#ffffff 55%,${p.accentSoft} 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.4rem 1.2rem' : '0.62rem 0.5rem'};text-align:center;">
          <div style="border:2px solid ${p.accent};border-radius:140px 140px 16px 16px;background:rgba(255,255,255,0.88);padding:${isHero ? '1.8rem 1.2rem' : '0.82rem 0.5rem'};box-shadow:inset 0 0 0 4px ${p.bg};">
            <div style="font-size:${isHero ? '1.1rem' : '0.78rem'};color:${p.primary};">🪷</div>
            <h2 style="font-family:'Great Vibes','Tiro Devanagari Marathi',var(--font-script);font-size:${isHero ? '2.35rem' : '1.28rem'};color:${p.primary};margin:0.3rem 0;line-height:1.2;">
              ${groom}<br/><span style="font-size:0.72em;color:${p.accent};">${sepInline}</span> ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;color:${p.primary};margin-top:0.35rem;">${dateShort}</div>
            <div style="font-size:${isHero ? '0.75rem' : '0.52rem'};opacity:0.78;">${venue}</div>
          </div>
        </div>
      `;

    // 5. GLASS CONSERVATORY / SPRING GARDEN / CHERRY BLOSSOM
    case 'glass-conservatory':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.65rem 0.5rem'};text-align:center;position:relative;">
          <div style="border:1.5px solid ${p.primary};border-radius:110px 110px 6px 6px;background:linear-gradient(180deg,rgba(255,255,255,0.92),${p.accentSoft});padding:${isHero ? '1.6rem 1rem' : '0.78rem 0.45rem'};position:relative;">
            <div style="position:absolute;top:0;left:50%;bottom:0;width:1px;background:${p.border};opacity:0.35;"></div>
            <div style="position:relative;z-index:2;">
              <div style="font-size:${isHero ? '1.15rem' : '0.85rem'};">${tpl.slug.includes('cherry') ? '🌸' : '🌿'}</div>
              <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.15rem' : '1.2rem'};color:${p.primary};margin:0.35rem 0;line-height:1.15;">
                ${groom}<br/><span style="color:${p.accent};font-style:italic;font-size:0.75em;display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
              </h2>
              <div style="display:inline-block;padding:0.2rem 0.55rem;border-radius:99px;background:${p.primary};color:#fff;font-size:${isHero ? '0.78rem' : '0.52rem'};font-weight:700;">
                ${dateShort}
              </div>
            </div>
          </div>
        </div>
      `;

    // 6. SILK RIBBON / LACE (Vertical Satin Ribbon + Bow + Asymmetric Editorial)
    case 'silk-ribbon':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;display:flex;text-align:left;">
          <div style="width:${isHero ? '44px' : '20px'};background:linear-gradient(180deg,${p.primary},${p.cardDark || p.primary});position:relative;flex-shrink:0;">
            <div style="position:absolute;top:${isHero ? '28px' : '16px'};left:50%;transform:translateX(-50%);width:${isHero ? '28px' : '14px'};height:${isHero ? '28px' : '14px'};border-radius:50%;background:${p.accent};border:2px solid #fff;"></div>
          </div>
          <div style="flex:1;padding:${isHero ? '1.8rem 1.4rem' : '0.78rem 0.62rem'};display:flex;flex-direction:column;justify-content:space-between;position:relative;">
            <div style="position:absolute;right:6px;top:6px;font-family:'Viaoda Libre',serif;font-size:${isHero ? '4.4rem' : '2.3rem'};color:${p.primary};opacity:0.07;line-height:1;">
              ${groom[0] || 'S'}${bride[0] || 'R'}
            </div>
            <div>
              <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.25rem' : '1.22rem'};color:${p.primary};margin:0.2rem 0;line-height:1.12;">
                ${groom}<br/><span style="color:${p.accent};font-style:italic;">${sepInline}</span> ${bride}
              </h2>
              <p style="font-size:${isHero ? '0.82rem' : '0.54rem'};opacity:0.78;margin:0.35rem 0;">${story}</p>
            </div>
            <div style="border-radius:6px;overflow:hidden;height:${isHero ? '115px' : '60px'};border:1px solid ${p.border};">
              ${coupleSceneIllustration(uid, p.primary, p.accent, p.bg)}
            </div>
            <div style="font-size:${isHero ? '0.84rem' : '0.56rem'};font-weight:700;color:${p.primary};margin-top:0.35rem;">${dateShort}</div>
          </div>
        </div>
      `;

    // 7. ROYAL BAROQUE / CHATEAU (Ornate Double Gilded Frame + Crest)
    case 'royal-baroque':
      return `
        <div style="background:${p.cardDark || p.primary};color:#fcf4e4;min-height:100%;padding:${isHero ? '1.5rem' : '0.62rem'};text-align:center;">
          <div style="border:2px solid ${p.accent};border-radius:10px;padding:${isHero ? '1.6rem 1.2rem' : '0.78rem 0.45rem'};height:100%;background:radial-gradient(circle at 50% 35%,rgba(255,255,255,0.08),transparent);position:relative;">
            <div style="font-size:${isHero ? '1.25rem' : '0.85rem'};color:${p.accent};">👑</div>
            <div style="font-size:${isHero ? '0.72rem' : '0.5rem'};letter-spacing:0.16em;color:${p.accent};margin:0.25rem 0;">
              ${t(lang, 'cordiallyInvite')}
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.25rem' : '1.25rem'};color:#ffffff;margin:0.3rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:${p.accent};font-size:0.72em;display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
            </h2>
            <div style="width:44px;height:1px;background:${p.accent};margin:0.45rem auto;"></div>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};color:#fdebd2;font-weight:700;">${dateShort}</div>
          </div>
        </div>
      `;

    // 8. MUGHAL QASR / SARAYA (Dome Header + Fanoos Lanterns + Horseshoe Arch)
    case 'mughal-qasr':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;text-align:center;">
          <div style="background:linear-gradient(180deg,${p.cardDark || p.primary},${p.primary});color:${p.accent};padding:${isHero ? '1.4rem 1rem 2rem' : '0.65rem 0.45rem 1.15rem'};border-bottom:3px solid ${p.accent};">
            <div style="font-size:${isHero ? '1.15rem' : '0.82rem'};">🏮 🌙 🏮</div>
            <div style="font-size:${isHero ? '0.72rem' : '0.5rem'};letter-spacing:0.18em;margin-top:0.2rem;">
              ${lang === 'en' ? 'ROYAL CELEBRATION' : 'शाही विवाह सोहळा'}
            </div>
          </div>
          <div style="background:#fff;border:2px solid ${p.accent};border-radius:110px 110px 12px 12px;margin:${isHero ? '-1.3rem 1.2rem 0.8rem' : '-0.7rem 0.55rem 0.4rem'};padding:${isHero ? '1.3rem 0.9rem' : '0.6rem 0.4rem'};position:relative;z-index:2;">
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.1rem' : '1.18rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:${p.accent};font-size:0.75em;display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
            </h2>
            <div style="font-size:${isHero ? '0.82rem' : '0.54rem'};font-weight:700;color:${p.accent};margin-top:0.3rem;">${dateShort}</div>
          </div>
        </div>
      `;

    // 9. PORCELAIN TOILE (Blue/Red/Brown Toile Scalloped Framed Vignette)
    case 'porcelain-toile':
      return `
        <div style="background:#ffffff;color:${p.primary};min-height:100%;padding:${isHero ? '1.5rem' : '0.62rem'};text-align:center;">
          <div style="border:3px double ${p.primary};border-radius:16px;padding:${isHero ? '1.5rem 1rem' : '0.68rem 0.45rem'};background:radial-gradient(circle at 50% 25%,${p.accentSoft},#ffffff);">
            <div style="font-size:${isHero ? '0.72rem' : '0.5rem'};letter-spacing:0.14em;font-weight:800;margin-bottom:0.4rem;">
              ✦ ${lang === 'en' ? 'TOILE CLASSIC' : 'पारंपरिक कलाकृती'} ✦
            </div>
            <div style="height:${isHero ? '115px' : '64px'};border-radius:50%;width:${isHero ? '150px' : '88px'};margin:0 auto 0.5rem;overflow:hidden;border:2px solid ${p.primary};">
              ${coupleSceneIllustration(uid, p.primary, p.accent, '#ffffff')}
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.1rem' : '1.16rem'};color:${p.primary};margin:0.2rem 0;line-height:1.15;">
              ${groom} ${sepInline} ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.82rem' : '0.55rem'};font-weight:700;">${dateShort}</div>
          </div>
        </div>
      `;

    // 10. EASTERN IMPERIAL / BANARASI / DRAGON PHOENIX / DOUBLE HAPPINESS
    case 'eastern-imperial':
      return `
        <div style="background:radial-gradient(circle at 50% 42%,${p.primary} 0%,${p.cardDark || '#38050a'} 90%);color:#ffefc2;min-height:100%;padding:${isHero ? '1.6rem 1.2rem' : '0.68rem 0.5rem'};text-align:center;position:relative;overflow:hidden;">
          <svg viewBox="0 0 200 200" width="${isHero ? 200 : 120}" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);opacity:0.2;pointer-events:none;">
            <circle cx="100" cy="100" r="88" fill="none" stroke="${p.accent}" stroke-width="2" stroke-dasharray="6 4"/>
            <circle cx="100" cy="100" r="64" fill="none" stroke="${p.accent}" stroke-width="1.5"/>
          </svg>
          <div style="position:relative;z-index:2;border:1.5px solid ${p.accent};padding:${isHero ? '1.5rem 1rem' : '0.7rem 0.45rem'};border-radius:8px;">
            <div style="display:inline-block;padding:0.2rem 0.6rem;border:1px solid ${p.accent};border-radius:99px;font-size:${isHero ? '0.72rem' : '0.5rem'};color:${p.accent};margin-bottom:0.35rem;">
              ${tpl.slug.includes('happiness') || tpl.slug.includes('song-hy') ? '囍' : '❖'} ${lang === 'en' ? 'IMPERIAL' : 'शाही पत्रिका'}
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.25rem' : '1.22rem'};color:#ffffff;margin:0.3rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:${p.accent};">♥</span><br/>${bride}
            </h2>
            <div style="font-size:${isHero ? '0.84rem' : '0.56rem'};color:#ffe6a7;font-weight:700;">${dateShort}</div>
          </div>
        </div>
      `;

    // 11. BOHO WREATH / DRIED FLOWER / KONKAN COASTAL / SUNFLOWER
    case 'boho-wreath':
      return `
        <div style="background:linear-gradient(180deg,${p.bg} 0%,#ffffff 60%,${p.accentSoft} 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.68rem 0.5rem'};text-align:center;">
          <div style="width:${isHero ? 185 : 108}px;height:${isHero ? 185 : 108}px;margin:0.35rem auto 0.65rem;border-radius:50%;border:2px dashed ${p.primary};background:rgba(255,255,255,0.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0.45rem;box-shadow:0 0 0 5px ${p.accentSoft};">
            <div style="font-size:${isHero ? '1.1rem' : '0.78rem'};">${tpl.slug.includes('sunflower') ? '🌻' : '🌾🌸'}</div>
            <h2 style="font-family:'Great Vibes','Tiro Devanagari Marathi',var(--font-script);font-size:${isHero ? '1.75rem' : '0.98rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom}<br/>${sepInline} ${bride}
            </h2>
          </div>
          <div style="font-size:${isHero ? '0.86rem' : '0.56rem'};font-weight:700;color:${p.accent};">${dateShort}</div>
        </div>
      `;

    // 12. FIESTA TORAN / HALDI MARIGOLD / PAPEL PICADO
    case 'fiesta-toran':
      return `
        <div style="background:linear-gradient(180deg,#fef08a 0%,#fffbeb 52%,#ffedd5 100%);color:#451a03;min-height:100%;text-align:center;">
          <svg viewBox="0 0 220 44" width="100%" style="display:block;">
            <path d="M0 8 Q55 38 110 10 Q165 38 220 8" fill="none" stroke="#15803d" stroke-width="2.2"/>
            ${[22, 54, 88, 110, 132, 166, 198].map((x, idx) => `<circle cx="${x}" cy="${idx === 3 ? 14 : 22}" r="8" fill="${idx % 2 === 0 ? p.primary : p.accent}" stroke="#fff" stroke-width="1.2"/>`).join('')}
          </svg>
          <div style="${padScale}padding-top:0.2rem;">
            <div style="display:inline-block;padding:0.2rem 0.65rem;border-radius:99px;background:${p.primary};color:#fff;font-size:${isHero ? '0.76rem' : '0.52rem'};font-weight:800;margin-bottom:0.35rem;">
              🌼 ${lang === 'en' ? 'Festive Celebration' : 'मंगल उत्सव सोहळा'}
            </div>
            <h2 style="font-family:'Great Vibes','Tiro Devanagari Marathi',var(--font-script);font-size:${isHero ? '2.2rem' : '1.22rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom} ${sepInline} ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.86rem' : '0.58rem'};font-weight:700;margin-top:0.25rem;">${dateShort}</div>
          </div>
        </div>
      `;

    // 13. ILLUSTRATED STORY (Chibi, Cat Couple, Pixel, Love Art, Co Ba)
    case 'illustrated-story':
      return `
        <div style="background:${p.bg};color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.68rem 0.5rem'};text-align:center;">
          <div style="border-radius:16px;border:2px ${tpl.slug.includes('pixel') ? 'dashed' : 'solid'} ${p.primary};background:#fff;padding:${isHero ? '1.25rem' : '0.62rem'};">
            <div style="font-size:${isHero ? '1.65rem' : '1.15rem'};margin-bottom:0.25rem;">
              ${tpl.slug.includes('cat') ? '🐱❤️🐱' : tpl.slug.includes('pixel') ? '👾💜👾' : '👩‍❤️‍👨'}
            </div>
            <div style="height:${isHero ? '100px' : '58px'};border-radius:10px;overflow:hidden;margin-bottom:0.45rem;">
              ${coupleSceneIllustration(uid, p.primary, p.accent, p.bg)}
            </div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2rem' : '1.14rem'};color:${p.primary};margin:0.15rem 0;line-height:1.15;">
              ${groom} ${sepInline} ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.82rem' : '0.54rem'};font-weight:700;color:${p.accent};">${dateShort}</div>
          </div>
        </div>
      `;

    // 14. WATERCOLOR VISTA (Santorini, Riviera, Florence, San Miguel, Desert Bloom, Nomad)
    case 'watercolor-vista':
      return `
        <div style="background:linear-gradient(180deg,${p.accentSoft} 0%,${p.bg} 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.65rem 0.5rem'};text-align:center;">
          <div style="border-radius:120px 120px 10px 10px;overflow:hidden;border:2px solid ${p.primary};background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.08);">
            <div style="height:${isHero ? '125px' : '72px'};background:linear-gradient(135deg,${p.primary},${p.accent});display:flex;align-items:center;justify-content:center;color:#fff;font-size:${isHero ? '2rem' : '1.3rem'};">
              ${tpl.slug.includes('santorini') || tpl.slug.includes('riviera') ? '⛵🏛️' : tpl.slug.includes('desert') ? '🌵🏜️' : '🏡☀️'}
            </div>
            <div style="padding:${isHero ? '1.1rem' : '0.55rem 0.4rem'};">
              <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.05rem' : '1.15rem'};color:${p.primary};margin:0.1rem 0;line-height:1.15;">
                ${groom}<br/><span style="color:${p.accent};font-size:0.74em;">${sepInline}</span> ${bride}
              </h2>
              <div style="font-size:${isHero ? '0.82rem' : '0.54rem'};font-weight:700;margin-top:0.25rem;">${dateShort}</div>
            </div>
          </div>
        </div>
      `;

    // 15. MARBLE / CRYSTAL / IMPASTO
    case 'marble-crystal':
      return `
        <div style="background:linear-gradient(135deg,#ffffff 0%,${p.bg} 50%,${p.accentSoft} 100%);color:${p.ink};min-height:100%;padding:${isHero ? '1.5rem 1.2rem' : '0.68rem 0.5rem'};text-align:center;">
          <div style="border:2px solid ${p.accent};padding:${isHero ? '1.6rem 1.1rem' : '0.72rem 0.45rem'};clip-path:polygon(8% 0,92% 0,100% 8%,100% 92%,92% 100%,8% 100%,0 92%,0 8%);background:rgba(255,255,255,0.88);">
            <div style="font-size:${isHero ? '1.1rem' : '0.82rem'};color:${p.accent};">💎</div>
            <h2 style="font-family:'Viaoda Libre','Tiro Devanagari Marathi',var(--font-editorial);font-size:${isHero ? '2.15rem' : '1.18rem'};color:${p.primary};margin:0.3rem 0;line-height:1.15;">
              ${groom}<br/><span style="color:${p.accent};font-size:0.74em;display:inline-flex;align-items:center;">${sepStacked}</span><br/>${bride}
            </h2>
            <div style="font-size:${isHero ? '0.84rem' : '0.55rem'};font-weight:700;">${dateShort}</div>
          </div>
        </div>
      `;

    // 16. MIDNIGHT ART-DECO
    case 'midnight-artdeco':
    default:
      return `
        <div style="background:radial-gradient(circle at 50% 30%,#232b47 0%,#0d1221 90%);color:#f5f2ea;min-height:100%;padding:${isHero ? '1.7rem 1.2rem' : '0.72rem 0.5rem'};text-align:center;position:relative;">
          <div style="border:1.5px solid #e5b85c;padding:${isHero ? '1.5rem 1rem' : '0.72rem 0.45rem'};clip-path:polygon(10% 0,90% 0,100% 10%,100% 90%,90% 100%,10% 100%,0 90%,0 10%);background:rgba(15,21,38,0.68);">
            <div style="font-size:${isHero ? '0.74rem' : '0.52rem'};letter-spacing:0.18em;color:#f472b6;font-weight:800;">
              ✨ ${lang === 'en' ? 'SANGEET & WEDDING' : 'संगीत व शुभविवाह'}
            </div>
            <h2 style="font-family:'Great Vibes','Tiro Devanagari Marathi',var(--font-script);font-size:${isHero ? '2.35rem' : '1.25rem'};color:#e5b85c;margin:0.35rem 0;line-height:1.15;">
              ${groom}<br/><span style="font-size:0.7em;color:#f472b6;">${lang === 'en' ? '&amp;' : getSwastikSvg('#f472b6', isHero ? 22 : 12)}</span> ${bride}
            </h2>
            <div style="font-size:${isHero ? '0.84rem' : '0.56rem'};font-weight:700;color:#fff;">${dateShort}</div>
          </div>
        </div>
      `;
  }
}
