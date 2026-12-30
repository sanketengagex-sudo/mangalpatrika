// Bespoke Indian Cultural Vector Artwork & Dynamic QR Generator

export function getMotifCrestSvg(motif, primary = '#7a1632', accent = '#c99a3b') {
  switch (motif) {
    case 'paithani':
      return `
        <svg viewBox="0 0 180 64" width="140" height="50" style="margin:0 auto">
          <path d="M12 52 C40 20, 70 20, 90 42 C110 20, 140 20, 168 52" fill="none" stroke="${accent}" stroke-width="2.2"/>
          <circle cx="90" cy="24" r="10" fill="${primary}" stroke="${accent}" stroke-width="2"/>
          <path d="M90 8 C96 16, 96 22, 90 28 C84 22, 84 16, 90 8Z" fill="${accent}"/>
          <circle cx="46" cy="36" r="5" fill="${accent}" opacity="0.8"/>
          <circle cx="134" cy="36" r="5" fill="${accent}" opacity="0.8"/>
          <path d="M24 54 Q90 38 156 54" fill="none" stroke="${primary}" stroke-width="1.6" stroke-dasharray="4 3"/>
        </svg>`;
    case 'lotus':
      return `
        <svg viewBox="0 0 160 64" width="130" height="52" style="margin:0 auto">
          <path d="M80 10 C92 26, 92 42, 80 50 C68 42, 68 26, 80 10Z" fill="${primary}" opacity="0.9"/>
          <path d="M80 48 C62 38, 52 24, 58 14 C70 20, 76 34, 80 48Z" fill="${accent}" opacity="0.85"/>
          <path d="M80 48 C98 38, 108 24, 102 14 C90 20, 84 34, 80 48Z" fill="${accent}" opacity="0.85"/>
          <path d="M80 50 C52 48, 36 36, 38 24 C54 28, 68 38, 80 50Z" fill="${primary}" opacity="0.55"/>
          <path d="M80 50 C108 48, 124 36, 122 24 C106 28, 92 38, 80 50Z" fill="${primary}" opacity="0.55"/>
          <line x1="25" y1="56" x2="135" y2="56" stroke="${accent}" stroke-width="1.5"/>
        </svg>`;
    case 'marigold':
      return `
        <svg viewBox="0 0 220 56" width="180" height="46" style="margin:0 auto">
          <path d="M10 10 Q60 44 110 14 Q160 44 210 10" fill="none" stroke="#2d6a4f" stroke-width="2.5"/>
          ${[26, 56, 86, 110, 134, 164, 194].map((x, i) => `
            <circle cx="${x}" cy="${i === 3 ? 18 : 26}" r="${i % 2 === 0 ? 10 : 8}" fill="${i % 2 === 0 ? '#f59e0b' : '#ea580c'}" stroke="#fef3c7" stroke-width="1.5"/>
          `).join('')}
        </svg>`;
    case 'temple':
      return `
        <svg viewBox="0 0 160 66" width="130" height="54" style="margin:0 auto">
          <polygon points="80,6 98,28 62,28" fill="${accent}"/>
          <rect x="54" y="28" width="52" height="10" rx="2" fill="${primary}"/>
          <rect x="44" y="38" width="72" height="12" rx="2" fill="${accent}" opacity="0.85"/>
          <circle cx="32" cy="48" r="5" fill="${primary}"/>
          <circle cx="128" cy="48" r="5" fill="${primary}"/>
          <line x1="20" y1="58" x2="140" y2="58" stroke="${accent}" stroke-width="2"/>
        </svg>`;
    default:
      // Sacred Kalash & Swastika / Mangalik Crest
      return `
        <svg viewBox="0 0 160 64" width="132" height="52" style="margin:0 auto">
          <circle cx="80" cy="30" r="22" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 3"/>
          <path d="M68 24 C68 18, 92 18, 92 24 L89 44 C89 49, 71 49, 71 44 Z" fill="${primary}" stroke="${accent}" stroke-width="1.8"/>
          <ellipse cx="80" cy="18" rx="9" ry="7" fill="${accent}"/>
          <path d="M64 20 C68 12, 74 12, 76 18" fill="none" stroke="#2d6a4f" stroke-width="2.2"/>
          <path d="M96 20 C92 12, 86 12, 84 18" fill="none" stroke="#2d6a4f" stroke-width="2.2"/>
          <line x1="20" y1="54" x2="60" y2="54" stroke="${accent}" stroke-width="1.4"/>
          <line x1="100" y1="54" x2="140" y2="54" stroke="${accent}" stroke-width="1.4"/>
        </svg>`;
  }
}

export function getGalleryPhotoSvg(sceneIndex, title, subtitle, primary = '#7a1632', accent = '#c99a3b', bg = '#fdf5e6') {
  const palettes = [
    ['#fbe8ee', '#b91c50', '#eab308'],
    ['#ecfdf5', '#047857', '#d97706'],
    ['#fef3c7', '#d97706', '#92400e'],
    ['#eef2ff', '#4338ca', '#ec4899'],
    ['#fdf2f8', '#9d174d', '#f59e0b'],
    ['#fff1f2', '#be123c', '#eab308'],
    ['#fff7ed', '#9a3412', '#c99a3b'],
    ['#fefce8', '#854d0e', '#b91c1c'],
    ['#eff6ff', '#1e3a8a', '#d4af37']
  ];
  const [sky, c1, c2] = palettes[sceneIndex % palettes.length];
  const icons = ['💍', '🌿', '🌼', '🎶', '🐎', '🌸', '🔥', '🪔', '🥂'];

  return `
    <svg viewBox="0 0 360 440" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g-${sceneIndex}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${sky}"/>
          <stop offset="100%" stop-color="${bg}"/>
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#g-${sceneIndex})"/>
      <!-- Arch background -->
      <path d="M40 360 L40 160 C40 70, 320 70, 320 160 L320 360 Z" fill="#ffffff" opacity="0.78" stroke="${accent}" stroke-width="2.5"/>
      <circle cx="180" cy="175" r="78" fill="${c1}" opacity="0.12"/>
      <circle cx="180" cy="175" r="58" fill="${c2}" opacity="0.18"/>
      <!-- Stylized Indian Couple / Ceremony Silhouette -->
      <circle cx="152" cy="155" r="22" fill="${primary}" opacity="0.9"/>
      <circle cx="208" cy="159" r="20" fill="${c1}" opacity="0.9"/>
      <path d="M122 255 C124 202, 180 202, 182 255 Z" fill="${primary}"/>
      <path d="M176 255 C178 205, 236 205, 238 255 Z" fill="${c1}"/>
      <!-- Garland / Varmala -->
      <path d="M144 190 Q180 226 216 190" fill="none" stroke="${c2}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 8"/>
      <!-- Mandap Diyas -->
      <circle cx="88" cy="300" r="14" fill="${c2}" opacity="0.35"/>
      <circle cx="272" cy="300" r="14" fill="${c2}" opacity="0.35"/>
      <text x="180" y="96" text-anchor="middle" font-size="28">${icons[sceneIndex % icons.length]}</text>
      <text x="180" y="318" text-anchor="middle" font-family="'Tiro Devanagari Marathi', serif" font-size="21" font-weight="700" fill="${primary}">${title}</text>
      <text x="180" y="344" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#5b464c">${subtitle}</text>
    </svg>`;
}

export function generateUpiQrSvg(upiId = 'mangalpatrika@upi', fg = '#241318') {
  // Deterministic 15x15 matrix with authentic 3 corner finder patterns
  const size = 15;
  let hash = 7;
  for (let i = 0; i < upiId.length; i++) {
    hash = (hash * 31 + upiId.charCodeAt(i)) % 999983;
  }

  const cells = [];
  const inFinder = (r, c) =>
    (r < 5 && c < 5) ||
    (r < 5 && c >= size - 5) ||
    (r >= size - 5 && c < 5);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (inFinder(r, c)) continue;
      const bit = ((hash + r * 17 + c * 29 + r * c) % 3) === 0;
      if (bit) {
        cells.push(`<rect x="${c * 10 + 10}" y="${r * 10 + 10}" width="8" height="8" rx="1.5" fill="${fg}"/>`);
      }
    }
  }

  const finder = (x, y) => `
    <rect x="${x}" y="${y}" width="44" height="44" rx="6" fill="none" stroke="${fg}" stroke-width="5"/>
    <rect x="${x + 12}" y="${y + 12}" width="20" height="20" rx="3" fill="${fg}"/>`;

  return `
    <svg viewBox="0 0 170 170" width="150" height="150" style="margin:0 auto;background:#fff;border-radius:12px;padding:6px;border:1px solid rgba(0,0,0,0.08)">
      ${finder(10, 10)}
      ${finder(114, 10)}
      ${finder(10, 114)}
      ${cells.join('')}
    </svg>`;
}

export function getBrandLogoSvg() {
  return `
    <svg viewBox="0 0 32 32" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 4C19.5 9.5 20 14.5 16 19C12 14.5 12.5 9.5 16 4Z" fill="#FFF7E6"/>
      <path d="M16 19C9.5 16.5 6.5 11.5 8 7C12.5 9 15 13.5 16 19Z" fill="#FFE0A3" opacity="0.9"/>
      <path d="M16 19C22.5 16.5 25.5 11.5 24 7C19.5 9 17 13.5 16 19Z" fill="#FFE0A3" opacity="0.9"/>
      <path d="M9 21H23L21 27C20.5 28 11.5 28 11 27L9 21Z" fill="#FFF7E6"/>
    </svg>`;
}

// Lush Peony & Garden Rose Floral Spray matching Photo 1 & Photo 2
export function getFloralSpraySvg(primary = '#511419', accent = '#c5922f', flip = false) {
  const transform = flip ? 'transform:scaleX(-1);' : '';
  return `
    <svg viewBox="0 0 130 190" style="width:100%;height:auto;display:block;${transform}" xmlns="http://www.w3.org/2000/svg">
      <!-- Golden-olive stems & berries -->
      <path d="M12 180 Q32 105 92 24" fill="none" stroke="#a68d65" stroke-width="1.6"/>
      <path d="M22 145 Q55 95 72 40" fill="none" stroke="#a68d65" stroke-width="1.4"/>
      <path d="M18 120 Q45 75 34 38" fill="none" stroke="#8e7754" stroke-width="1.3"/>
      <!-- Leaves -->
      <ellipse cx="42" cy="52" rx="11" ry="4.5" transform="rotate(-48 42 52)" fill="#b9a582" opacity="0.85"/>
      <ellipse cx="76" cy="58" rx="12" ry="4.8" transform="rotate(34 76 58)" fill="#a28f6e" opacity="0.85"/>
      <ellipse cx="30" cy="148" rx="13" ry="5.5" transform="rotate(-35 30 148)" fill="#968565" opacity="0.8"/>
      <ellipse cx="56" cy="138" rx="12" ry="5" transform="rotate(28 56 138)" fill="#b3a17f" opacity="0.85"/>
      <!-- Berries -->
      <circle cx="94" cy="22" r="2.8" fill="${primary}"/>
      <circle cx="84" cy="30" r="2.5" fill="${primary}"/>
      <circle cx="72" cy="38" r="2.6" fill="${accent}"/>
      <circle cx="34" cy="36" r="2.6" fill="${primary}"/>
      <!-- Cream Rose -->
      <g transform="translate(56,95)">
        <circle cx="0" cy="0" r="15" fill="#f2e6d3" stroke="#d8c3a3" stroke-width="1"/>
        <circle cx="-4" cy="-3" r="8" fill="#faf3e8"/>
        <circle cx="4" cy="3" r="7" fill="#e8d6bc"/>
        <circle cx="0" cy="0" r="4" fill="#d3b992"/>
      </g>
      <!-- Upper Deep Peony -->
      <g transform="translate(34,80)">
        <circle cx="0" cy="0" r="18" fill="${primary}"/>
        <circle cx="-5" cy="-4" r="10" fill="${primary}" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        <circle cx="5" cy="4" r="9" fill="${primary}" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
        <circle cx="0" cy="0" r="4.5" fill="${accent}"/>
      </g>
      <!-- Lower Large Peony -->
      <g transform="translate(40,126)">
        <circle cx="0" cy="0" r="22" fill="${primary}"/>
        <circle cx="-6" cy="-5" r="12" fill="${primary}" stroke="rgba(255,255,255,0.24)" stroke-width="1"/>
        <circle cx="6" cy="5" r="11" fill="${primary}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <circle cx="0" cy="0" r="5" fill="${accent}"/>
      </g>
    </svg>`;
}

// Wrapped Royal Gift Box SVG matching Photo 2 bottom section
export function getWrappedGiftBoxSvg(primary = '#511419', accent = '#c5922f') {
  return `
    <svg viewBox="0 0 180 150" width="145" height="120" style="margin:0 auto;display:block;" xmlns="http://www.w3.org/2000/svg">
      <!-- Floating mini boxes -->
      <g transform="translate(22,26) rotate(-14)">
        <rect width="22" height="20" rx="3" fill="#7c3aed" opacity="0.75"/>
        <line x1="11" y1="0" x2="11" y2="20" stroke="#fde68a" stroke-width="3"/>
      </g>
      <g transform="translate(136,20) rotate(12)">
        <rect width="22" height="20" rx="3" fill="#ea580c" opacity="0.78"/>
        <line x1="11" y1="0" x2="11" y2="20" stroke="#fef3c7" stroke-width="3"/>
      </g>
      <!-- Main Floral Gift Box -->
      <rect x="44" y="54" width="92" height="76" rx="6" fill="${primary}" stroke="${accent}" stroke-width="1.5"/>
      <rect x="38" y="42" width="104" height="20" rx="4" fill="#6b1d24" stroke="${accent}" stroke-width="1.5"/>
      <!-- Floral dots pattern on box -->
      <circle cx="62" cy="84" r="7" fill="#f3e6d0" opacity="0.35"/>
      <circle cx="118" cy="106" r="8" fill="#f3e6d0" opacity="0.35"/>
      <circle cx="64" cy="114" r="5" fill="${accent}" opacity="0.5"/>
      <!-- Satin Ribbon -->
      <rect x="83" y="42" width="14" height="88" fill="#b91c3b"/>
      <rect x="44" y="84" width="92" height="12" fill="#b91c3b"/>
      <!-- Bow -->
      <path d="M90 42 C72 20, 56 32, 76 44 Z" fill="#dc2646" stroke="${accent}" stroke-width="1"/>
      <path d="M90 42 C108 20, 124 32, 104 44 Z" fill="#dc2646" stroke="${accent}" stroke-width="1"/>
      <circle cx="90" cy="42" r="6" fill="${accent}"/>
    </svg>`;
}

// Sacred Hindu Swastik SVG (with 4 auspicious bindus) to use between Groom & Bride
export function getSwastikSvg(color = '#c8a04a', size = 24) {
  return `
    <svg viewBox="0 0 64 64" width="${size}" height="${size}" style="display:inline-block;vertical-align:middle;" xmlns="http://www.w3.org/2000/svg" aria-label="स्वस्तिक">
      <g fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M32 10 L32 54"/>
        <path d="M10 32 L54 32"/>
        <path d="M32 10 L48 10"/>
        <path d="M54 32 L54 48"/>
        <path d="M32 54 L16 54"/>
        <path d="M10 32 L10 16"/>
      </g>
      <circle cx="21" cy="21" r="2.8" fill="${color}"/>
      <circle cx="43" cy="21" r="2.8" fill="${color}"/>
      <circle cx="21" cy="43" r="2.8" fill="${color}"/>
      <circle cx="43" cy="43" r="2.8" fill="${color}"/>
    </svg>`;
}

// Devotional Painted-Style Ganpati Bappa Portrait for Marathi Scroll Deity Arch
export function getGanpatiBappaSvg(primary = '#6e1f33', accent = '#c8a04a') {
  return `
    <svg viewBox="0 0 180 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gb-halo" cx="50%" cy="38%" r="54%">
          <stop offset="0%" stop-color="#fffdf0"/>
          <stop offset="48%" stop-color="#f7d888"/>
          <stop offset="100%" stop-color="#c9883b"/>
        </radialGradient>
        <linearGradient id="gb-crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff1b8"/>
          <stop offset="55%" stop-color="#e4b24e"/>
          <stop offset="100%" stop-color="#9e6718"/>
        </linearGradient>
        <radialGradient id="gb-skin" cx="46%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#ffcab0"/>
          <stop offset="65%" stop-color="#ef9c78"/>
          <stop offset="100%" stop-color="#d4724d"/>
        </radialGradient>
      </defs>
      <rect width="180" height="240" fill="url(#gb-halo)"/>
      <!-- Sunburst Chakra Mandala behind head -->
      <circle cx="90" cy="96" r="70" fill="none" stroke="#fff7d6" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="90" cy="96" r="56" fill="#fff6d4" opacity="0.5"/>
      <!-- Ornate Layered Mukut (Golden Crown) -->
      <path d="M72 50 L90 14 L108 50 Z" fill="url(#gb-crown)" stroke="${primary}" stroke-width="1.3"/>
      <path d="M62 56 L72 28 L82 54 Z" fill="url(#gb-crown)" stroke="${primary}" stroke-width="1.2"/>
      <path d="M118 56 L108 28 L98 54 Z" fill="url(#gb-crown)" stroke="${primary}" stroke-width="1.2"/>
      <rect x="60" y="52" width="60" height="14" rx="5" fill="url(#gb-crown)" stroke="${primary}" stroke-width="1.4"/>
      <circle cx="90" cy="59" r="4" fill="#dc2626"/>
      <circle cx="74" cy="59" r="2.5" fill="#fff"/>
      <circle cx="106" cy="59" r="2.5" fill="#fff"/>
      <!-- Large Sacred Ears with Gold Jewels -->
      <path d="M58 76 C24 72, 22 126, 56 122 Z" fill="url(#gb-skin)" stroke="${primary}" stroke-width="1.4"/>
      <path d="M122 76 C156 72, 158 126, 124 122 Z" fill="url(#gb-skin)" stroke="${primary}" stroke-width="1.4"/>
      <path d="M54 84 C36 82, 35 114, 54 114 Z" fill="#f9bea5" opacity="0.7"/>
      <path d="M126 84 C144 82, 145 114, 126 114 Z" fill="#f9bea5" opacity="0.7"/>
      <!-- Face -->
      <ellipse cx="90" cy="96" rx="35" ry="34" fill="url(#gb-skin)" stroke="${primary}" stroke-width="1.5"/>
      <!-- Serene Eyes & Brows -->
      <path d="M68 83 Q75 78 82 83" fill="none" stroke="#2b0d13" stroke-width="2" stroke-linecap="round"/>
      <path d="M98 83 Q105 78 112 83" fill="none" stroke="#2b0d13" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="75" cy="89" rx="5" ry="2.8" fill="#ffffff"/>
      <ellipse cx="105" cy="89" rx="5" ry="2.8" fill="#ffffff"/>
      <circle cx="75" cy="89" r="2.4" fill="#1f0a0e"/>
      <circle cx="105" cy="89" r="2.4" fill="#1f0a0e"/>
      <!-- Sacred Tripundra & Kumkum Tilak -->
      <path d="M82 69 L98 69 M84 74 L96 74" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="90" cy="78" r="3.4" fill="#b91c1c"/>
      <!-- Graceful Curved Trunk with Gold Bands -->
      <path d="M83 96 C80 120, 70 135, 86 142 C99 147, 105 132, 95 127" fill="none" stroke="#ea916c" stroke-width="14" stroke-linecap="round"/>
      <path d="M83 96 C80 120, 70 135, 86 142 C99 147, 105 132, 95 127" fill="none" stroke="${primary}" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Ivory Tusks -->
      <path d="M72 106 Q64 114 68 122" fill="none" stroke="#fffdf5" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M108 106 Q114 112 111 117" fill="none" stroke="#fffdf5" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Silk Pitambar, Zari Border & Marigold Garland -->
      <path d="M36 212 C42 150, 138 150, 144 212 Z" fill="${primary}" stroke="${accent}" stroke-width="2.2"/>
      <path d="M60 154 Q90 198 120 154" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 7"/>
      <path d="M60 154 Q90 198 120 154" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 11"/>
      <!-- Lotus Pedestal -->
      <path d="M32 220 Q90 198 148 220 Q90 236 32 220 Z" fill="#db2777" stroke="${accent}" stroke-width="1.6"/>
    </svg>`;
}

// Devotional Painted-Style Shambhu Mahadev (Lord Shiva) Portrait & Sacred Kalash
export function getSecondDeitySvg(primary = '#6e1f33', accent = '#c8a04a', variant = 'shiva') {
  return `
    <svg viewBox="0 0 180 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sd-halo" cx="50%" cy="38%" r="54%">
          <stop offset="0%" stop-color="#fffdf0"/>
          <stop offset="52%" stop-color="#bcd9ea"/>
          <stop offset="100%" stop-color="#5d7c9c"/>
        </radialGradient>
        <radialGradient id="shiva-skin" cx="46%" cy="40%" r="58%">
          <stop offset="0%" stop-color="#d6ecfa"/>
          <stop offset="65%" stop-color="#90bfe0"/>
          <stop offset="100%" stop-color="#5c8fb5"/>
        </radialGradient>
      </defs>
      <rect width="180" height="240" fill="url(#sd-halo)"/>
      <circle cx="90" cy="96" r="66" fill="none" stroke="#fff6d6" stroke-width="2" stroke-dasharray="4 4"/>
      ${variant === 'kalash' ? `
        <path d="M62 110 C62 90, 118 90, 118 110 L110 165 C110 178, 70 178, 70 165 Z" fill="${primary}" stroke="${accent}" stroke-width="2.5"/>
        <ellipse cx="90" cy="86" rx="18" ry="15" fill="#92400e" stroke="${accent}" stroke-width="2"/>
        <path d="M54 94 C64 72, 76 74, 80 88" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
        <path d="M126 94 C116 72, 104 74, 100 88" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
        <text x="90" y="142" text-anchor="middle" font-size="26" fill="${accent}">ॐ</text>
      ` : `
        <!-- Golden Trishul behind Shambhu Mahadev -->
        <line x1="142" y1="36" x2="142" y2="210" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M130 56 C130 40, 142 36, 142 26 C142 36, 154 40, 154 56" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <!-- Damaru -->
        <polygon points="134,82 150,82 142,92" fill="#92400e" stroke="${accent}" stroke-width="1"/>
        <polygon points="134,102 150,102 142,92" fill="#92400e" stroke="${accent}" stroke-width="1"/>
        <!-- Jata (Sacred Matted Hair Knot) + Ganga + Crescent Moon -->
        <path d="M62 84 C54 50, 74 26, 90 24 C106 26, 126 50, 118 84 Z" fill="#2c1d18"/>
        <ellipse cx="90" cy="36" rx="18" ry="13" fill="#231612"/>
        <!-- Crescent Moon -->
        <path d="M107 42 A10 10 0 1 1 94 52 A8 8 0 1 0 107 42Z" fill="#fffdf5"/>
        <!-- Serene Face of Shambhu Mahadev -->
        <ellipse cx="90" cy="96" rx="31" ry="35" fill="url(#shiva-skin)" stroke="#23405c" stroke-width="1.4"/>
        <!-- Calm Meditative Eyes -->
        <path d="M70 92 Q77 88 83 92" fill="none" stroke="#182b3d" stroke-width="2" stroke-linecap="round"/>
        <path d="M97 92 Q103 88 110 92" fill="none" stroke="#182b3d" stroke-width="2" stroke-linecap="round"/>
        <!-- Sacred Tripundra (3 Ash Lines) & Third Eye -->
        <path d="M74 74 L106 74 M76 79 L104 79 M78 84 L102 84" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="90" cy="80" rx="2.5" ry="4.5" fill="#dc2626"/>
        <!-- Serene Smile -->
        <path d="M83 114 Q90 118 97 114" fill="none" stroke="#23405c" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Shoulders, Tiger-skin / Saffron Shawl & Rudraksha Mala -->
        <path d="M34 216 C40 150, 140 150, 146 216 Z" fill="#c2591b" stroke="${accent}" stroke-width="2"/>
        <path d="M62 146 Q90 184 118 146" fill="none" stroke="#5c2d16" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 6"/>
        <!-- Vasuki Serpent Necklace -->
        <path d="M66 138 Q90 160 114 138" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      `}
      <path d="M32 222 Q90 202 148 222" fill="none" stroke="${accent}" stroke-width="2.4"/>
    </svg>`;
}
