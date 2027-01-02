// Persistent Client Store for मंगलपत्रिका (Custom Invitation, Guests, RSVPs & Wishes)
import { getTemplateBySlug } from './templates-data.js';

const STORAGE_KEY = 'mangalpatrika_state_v2';

const DEFAULT_GUESTS = [
  { id: 'g1', name: 'श्री. अनिल देशपांडे परिवार', phone: '+91 98220 11223', status: 'confirmed', count: 4, event: 'सर्व विधी (All)', note: 'हळद आणि लग्नाला उपस्थित राहणार!' },
  { id: 'g2', name: 'सौ. स्वाती व श्री. राहुल पटवर्धन', phone: '+91 98230 44556', status: 'confirmed', count: 2, event: 'मुख्य मुहूर्त', note: 'खूप खूप शुभेच्छा!' },
  { id: 'g3', name: 'डॉ. समीर मोरे आणि परिवार', phone: '+91 97650 77889', status: 'pending', count: 3, event: 'रिसेप्शन', note: '' },
  { id: 'g4', name: 'नेहा कुलकर्णी व फ्रेंड्स', phone: '+91 98900 33221', status: 'confirmed', count: 3, event: 'संगीत व लग्न', note: 'संगीत नृत्य सज्ज आहे!' }
];

const DEFAULT_WISHES = [
  { id: 'w1', author: 'आजोबा व आजी (पुणे)', message: 'दोघांनाही दीर्घायुष्य, आरोग्य आणि अखंड सौभाग्याचे खूप खूप आशीर्वाद! शुभमंगलम्! 🙏🌸', time: '२ तासांपूर्वी' },
  { id: 'w2', author: 'रोहन आणि स्नेहा (मुंबई)', message: 'तुमची जोडी अशीच सदा आनंदी राहो! लग्नाची खूप उत्सुकता आहे! 🎊💐', time: '५ तासांपूर्वी' },
  { id: 'w3', author: 'मामा-मामी परिवार (नाशिक)', message: 'सप्तपदीच्या सात पावलांनी तुमच्या जीवनात आनंदाचा वर्षाव होवो! 🪷✨', time: 'काल' }
];

function buildInitialCustom(tplSlug = 'rajwada-maroon') {
  const tpl = getTemplateBySlug(tplSlug);
  return {
    templateSlug: tpl.slug,
    groomMr: tpl.sample.groomMr,
    groomEn: tpl.sample.groomEn,
    brideMr: tpl.sample.brideMr,
    brideEn: tpl.sample.brideEn,
    groomParentsMr: tpl.sample.groomParentsMr,
    groomParentsEn: tpl.sample.groomParentsEn,
    brideParentsMr: tpl.sample.brideParentsMr,
    brideParentsEn: tpl.sample.brideParentsEn,
    dateIso: tpl.sample.dateIso,
    dateDisplayMr: tpl.sample.dateDisplayMr,
    dateDisplayEn: tpl.sample.dateDisplayEn,
    venueMr: tpl.sample.venueMr,
    venueEn: tpl.sample.venueEn,
    dressCodeMr: tpl.sample.dressCodeMr,
    dressCodeEn: tpl.sample.dressCodeEn,
    storyMr: tpl.sample.storyMr,
    storyEn: tpl.sample.storyEn,
    upiId: tpl.sample.upiId,
    groomUpiId: tpl.sample.upiId,
    brideUpiId: tpl.sample.brideUpiId || tpl.sample.upiId.replace(/^[^.]+/, 'bride'),
    groomQrImage: '',
    brideQrImage: '',
    deity1Image: '',
    deity2Image: '',
    deity1CaptionMr: '',
    deity1CaptionEn: '',
    deity2CaptionMr: '',
    deity2CaptionEn: '',
    customPhotos: [],
    customMusicName: ''
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        lang: parsed.lang || 'mr',
        theme: parsed.theme || 'light',
        bannerDismissed: !!parsed.bannerDismissed,
        custom: { ...buildInitialCustom(), ...(parsed.custom || {}) },
        guests: Array.isArray(parsed.guests) && parsed.guests.length ? parsed.guests : DEFAULT_GUESTS,
        wishes: Array.isArray(parsed.wishes) && parsed.wishes.length ? parsed.wishes : DEFAULT_WISHES
      };
    }
  } catch (_) {}

  return {
    lang: 'mr',
    theme: 'light',
    bannerDismissed: false,
    custom: buildInitialCustom(),
    guests: DEFAULT_GUESTS,
    wishes: DEFAULT_WISHES
  };
}

class Store {
  constructor() {
    this.state = loadState();
    this.listeners = new Set();
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.save();
    this.listeners.forEach((fn) => fn(this.state));
  }

  setLang(lang) {
    this.state.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'mr';
    this.notify();
  }

  toggleTheme() {
    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.state.theme);
    this.notify();
  }

  dismissBanner() {
    this.state.bannerDismissed = true;
    this.notify();
  }

  updateCustom(patch) {
    this.state.custom = { ...this.state.custom, ...patch };
    this.notify();
  }

  applyTemplateToCustom(slug) {
    const tpl = getTemplateBySlug(slug);
    this.state.custom.templateSlug = tpl.slug;
    this.notify();
  }

  resetCustomFromTemplate(slug) {
    this.state.custom = buildInitialCustom(slug);
    this.notify();
  }

  addGuest(guest) {
    const entry = {
      id: 'g-' + Date.now(),
      name: guest.name.trim(),
      phone: guest.phone || '',
      status: guest.status || 'pending',
      count: Number(guest.count) || 2,
      event: guest.event || 'सर्व विधी',
      note: guest.note || ''
    };
    this.state.guests.unshift(entry);
    this.notify();
    return entry;
  }

  submitRsvp(rsvp) {
    const existing = this.state.guests.find(
      (g) => g.name.toLowerCase() === rsvp.name.trim().toLowerCase()
    );
    if (existing) {
      existing.status = rsvp.status;
      existing.count = Number(rsvp.count) || 1;
      existing.event = rsvp.event;
      existing.note = rsvp.note;
    } else {
      this.state.guests.unshift({
        id: 'g-' + Date.now(),
        name: rsvp.name.trim(),
        phone: rsvp.phone || '',
        status: rsvp.status,
        count: Number(rsvp.count) || 1,
        event: rsvp.event,
        note: rsvp.note
      });
    }
    this.notify();
  }

  deleteGuest(id) {
    this.state.guests = this.state.guests.filter((g) => g.id !== id);
    this.notify();
  }

  addWish(author, message) {
    this.state.wishes.unshift({
      id: 'w-' + Date.now(),
      author: author.trim() || 'शुभेच्छुक',
      message: message.trim(),
      time: this.state.lang === 'en' ? 'Just now' : 'आत्ताच'
    });
    this.notify();
  }
}

export const store = new Store();

const DEV_MAP = {
  'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ए':'e','ऐ':'ai','ओ':'o','औ':'au',
  'क':'k','ख':'kh','ग':'g','घ':'gh','च':'ch','छ':'chh','ज':'j','झ':'jh','ट':'t','ठ':'th',
  'ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph',
  'ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','ळ':'l',
  'ा':'a','ि':'i','ी':'ee','ु':'u','ू':'oo','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','्':''
};

function toSlugWord(raw, fallback) {
  const first = String(raw || '').trim().split(/\s+/)[0] || '';
  const ascii = first.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (ascii) return ascii;
  let tr = '';
  for (const ch of first) tr += DEV_MAP[ch] ?? '';
  const cleaned = tr.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned || fallback;
}

// Clean shareable route slug: <groom>-<bride>-invitation (never exposes template name!)
export function buildInvitationSlug(custom) {
  const g = toSlugWord(custom?.groomEn || custom?.groomMr, 'groom');
  const b = toSlugWord(custom?.brideEn || custom?.brideMr, 'bride');
  return `${g}-${b}-invitation`;
}

export function buildShareInviteUrl(custom, guestName = '', isApproved = false) {
  const slug = buildInvitationSlug(custom);
  const encoded = encodeSharePayload(custom, isApproved);
  const qs = [];
  if (guestName) qs.push(`guest=${encodeURIComponent(guestName)}`);
  if (encoded) qs.push(`d=${encoded}`);
  return `${window.location.origin}${window.location.pathname}#/${slug}${qs.length ? '?' + qs.join('&') : ''}`;
}

// UTF-8 safe URL payload encoder/decoder so shared GitHub Pages links carry custom details across devices
export function encodeSharePayload(custom, isApproved = false) {
  try {
    const slim = {
      ap: isApproved ? 1 : 0,
      t: custom.templateSlug,
      gm: custom.groomMr,
      ge: custom.groomEn,
      bm: custom.brideMr,
      be: custom.brideEn,
      gpm: custom.groomParentsMr,
      gpe: custom.groomParentsEn,
      bpm: custom.brideParentsMr,
      bpe: custom.brideParentsEn,
      d: custom.dateIso,
      vm: custom.venueMr,
      ve: custom.venueEn,
      dm: custom.dressCodeMr,
      de: custom.dressCodeEn,
      sm: custom.storyMr,
      se: custom.storyEn,
      u: custom.upiId,
      gu: custom.groomUpiId || custom.upiId,
      bu: custom.brideUpiId || custom.upiId,
      d1u: custom.deity1Image && !custom.deity1Image.startsWith('data:') ? custom.deity1Image : '',
      d2u: custom.deity2Image && !custom.deity2Image.startsWith('data:') ? custom.deity2Image : '',
      d1cm: custom.deity1CaptionMr || '',
      d1ce: custom.deity1CaptionEn || '',
      d2cm: custom.deity2CaptionMr || '',
      d2ce: custom.deity2CaptionEn || ''
    };
    const bytes = new TextEncoder().encode(JSON.stringify(slim));
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

export function decodeSharePayload(encoded) {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const slim = JSON.parse(new TextDecoder().decode(bytes));
    return {
      approved: slim.ap === 1,
      templateSlug: slim.t,
      groomMr: slim.gm,
      groomEn: slim.ge,
      brideMr: slim.bm,
      brideEn: slim.be,
      groomParentsMr: slim.gpm,
      groomParentsEn: slim.gpe,
      brideParentsMr: slim.bpm,
      brideParentsEn: slim.bpe,
      dateIso: slim.d,
      venueMr: slim.vm,
      venueEn: slim.ve,
      dressCodeMr: slim.dm,
      dressCodeEn: slim.de,
      storyMr: slim.sm,
      storyEn: slim.se,
      upiId: slim.u,
      groomUpiId: slim.gu || slim.u,
      brideUpiId: slim.bu || slim.u,
      deity1Image: slim.d1u || '',
      deity2Image: slim.d2u || '',
      deity1CaptionMr: slim.d1cm || '',
      deity1CaptionEn: slim.d1ce || '',
      deity2CaptionMr: slim.d2cm || '',
      deity2CaptionEn: slim.d2ce || ''
    };
  } catch {
    return null;
  }
}

export function compressImageFile(file, maxDim = 900, quality = 0.84) {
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
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function showToast(msg) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3200);
}
