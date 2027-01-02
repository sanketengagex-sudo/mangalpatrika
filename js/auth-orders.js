// Authentication, ₹499 QR Payment Approval, 1-Time Customer Edit, 500-View Limit & Recharge Store
// Note: Persisted in browser localStorage for standalone static GitHub Pages operation.
import { store } from './store.js';
import {
  isSupabaseConfigured,
  cloudFetchOrders,
  cloudFetchOrderById,
  cloudFetchSettings,
  cloudUpsertOrder,
  cloudDeleteOrder,
  cloudUpsertSettings,
  cloudIncrementOrderView
} from './supabase-sync.js';

const AUTH_KEY = 'mangalpatrika_auth_orders_v1';

const DEFAULT_SETTINGS = {
  templatePrice: 499,
  premiumBasePrice: 999,
  viewsPerPack: 500,
  rechargePrice: 199,
  merchantName: 'मंगलपत्रिका (MangalPatrika)',
  merchantUpiId: 'mangalpatrika@upi',
  merchantQrImage: '',
  supportWhatsapp: '919800000001',
  supportEmail: 'support@mangalpatrika.in'
};

const DEFAULT_USERS = [
  {
    id: 'u-admin',
    name: 'मंगलपत्रिका Admin',
    email: 'admin@mangalpatrika.in',
    phone: '+91 98000 00001',
    password: 'Admin@123',
    role: 'admin'
  },
  {
    id: 'u-demo',
    name: 'राजेश देशमुख',
    email: 'user@mangalpatrika.in',
    phone: '+91 98220 11223',
    password: 'User@123',
    role: 'user'
  }
];

function createDefaultOrders() {
  return [
    {
      id: 'ord-1001',
      ownerEmail: 'user@mangalpatrika.in',
      ownerName: 'राजेश देशमुख',
      ownerPhone: '+91 98220 11223',
      templateSlug: 'rajwada-maroon',
      utrNumber: 'UTR4291882019',
      paymentScreenshot: '',
      amount: 499,
      paymentReceived: false,
      whatsappAllowed: false,
      adminOnlyEdit: true,
      editUsedCount: 0,
      maxCustomerEdits: 1,
      viewCount: 0,
      maxViews: 500,
      rechargePending: false,
      rechargeUtr: '',
      rechargeScreenshot: '',
      rechargeCount: 0,
      rechargeAmountTotal: 0,
      paymentHistory: [],
      paidAt: '',
      status: 'pending_payment', // 'pending_payment' | 'active' | 'locked'
      createdAt: new Date().toISOString(),
      data: { ...store.state.custom }
    }
  ];
}

function normalizeOrder(ord) {
  const amount = Number(ord.amount) || DEFAULT_SETTINGS.templatePrice;
  const maxViews = Number.isFinite(ord.maxViews) && ord.maxViews > 0 ? ord.maxViews : DEFAULT_SETTINGS.viewsPerPack;
  const rechargeCount = Number(ord.rechargeCount) || 0;
  const paidAt = ord.paidAt || (ord.paymentReceived ? ord.createdAt : '');
  let paymentHistory = Array.isArray(ord.paymentHistory) ? [...ord.paymentHistory] : [];

  if (ord.paymentReceived && paymentHistory.length === 0) {
    paymentHistory.push({
      id: `tx-init-${ord.id}`,
      type: 'purchase',
      dateIso: paidAt || new Date().toISOString(),
      amount,
      viewsAdded: DEFAULT_SETTINGS.viewsPerPack,
      utr: ord.utrNumber || 'VERIFIED',
      templateSlug: ord.templateSlug
    });
    for (let i = 0; i < rechargeCount; i++) {
      paymentHistory.push({
        id: `tx-rch-${ord.id}-${i + 1}`,
        type: 'recharge',
        dateIso: paidAt || new Date().toISOString(),
        amount: DEFAULT_SETTINGS.rechargePrice,
        viewsAdded: DEFAULT_SETTINGS.viewsPerPack,
        utr: 'RECHARGE',
        templateSlug: ord.templateSlug
      });
    }
  }

  const rechargeAmountTotal = paymentHistory
    .filter((tx) => tx.type === 'recharge')
    .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);

  return {
    ...ord,
    amount,
    paidAt,
    paymentScreenshot: ord.paymentScreenshot || '',
    rechargeScreenshot: ord.rechargeScreenshot || '',
    editUsedCount: Number.isFinite(ord.editUsedCount) ? ord.editUsedCount : (ord.paymentReceived && ord.adminOnlyEdit ? 1 : 0),
    maxCustomerEdits: Number.isFinite(ord.maxCustomerEdits) ? ord.maxCustomerEdits : 1,
    viewCount: Number.isFinite(ord.viewCount) ? ord.viewCount : 0,
    maxViews,
    rechargePending: Boolean(ord.rechargePending),
    rechargeUtr: ord.rechargeUtr || '',
    rechargeCount,
    rechargeAmountTotal,
    paymentHistory
  };
}

function loadAuthState() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        currentUser: parsed.currentUser || null,
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : DEFAULT_USERS,
        orders: Array.isArray(parsed.orders) ? parsed.orders.map(normalizeOrder) : createDefaultOrders(),
        settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
        shareViews: parsed.shareViews && typeof parsed.shareViews === 'object' ? parsed.shareViews : {}
      };
    }
  } catch {}
  return {
    currentUser: null,
    users: DEFAULT_USERS,
    orders: createDefaultOrders(),
    settings: { ...DEFAULT_SETTINGS },
    shareViews: {}
  };
}

class AuthOrdersStore {
  constructor() {
    this.state = loadAuthState();
  }

  save() {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(this.state));
    } catch {}
  }

  getSettings() {
    return { ...DEFAULT_SETTINGS, ...(this.state.settings || {}) };
  }

  adminUpdateSettings(partial) {
    if (!this.isAdmin()) return false;
    const cur = this.getSettings();
    this.state.settings = {
      ...cur,
      ...partial,
      templatePrice: Math.max(1, Number(partial.templatePrice ?? cur.templatePrice) || 499),
      premiumBasePrice: Math.max(1, Number(partial.premiumBasePrice ?? cur.premiumBasePrice) || 999),
      viewsPerPack: Math.max(1, Number(partial.viewsPerPack ?? cur.viewsPerPack) || 500),
      rechargePrice: Math.max(1, Number(partial.rechargePrice ?? cur.rechargePrice) || 199),
      supportWhatsapp: String(partial.supportWhatsapp ?? cur.supportWhatsapp).replace(/\D/g, '') || cur.supportWhatsapp,
      supportEmail: String(partial.supportEmail ?? cur.supportEmail).trim() || cur.supportEmail
    };
    this.save();
    cloudUpsertSettings(this.state.settings);
    return true;
  }

  async hydrateFromCloud() {
    if (!isSupabaseConfigured()) return false;
    const [remoteCfg, remoteOrders] = await Promise.all([cloudFetchSettings(), cloudFetchOrders()]);
    let changed = false;
    if (remoteCfg) {
      this.state.settings = {
        ...this.getSettings(),
        templatePrice: remoteCfg.template_price ?? 499,
        premiumBasePrice: remoteCfg.premium_base_price ?? 999,
        viewsPerPack: remoteCfg.views_per_pack ?? 500,
        rechargePrice: remoteCfg.recharge_price ?? 199,
        merchantName: remoteCfg.merchant_name || DEFAULT_SETTINGS.merchantName,
        merchantUpiId: remoteCfg.merchant_upi_id || DEFAULT_SETTINGS.merchantUpiId,
        merchantQrImage: remoteCfg.merchant_qr_url || '',
        supportWhatsapp: remoteCfg.support_whatsapp || DEFAULT_SETTINGS.supportWhatsapp,
        supportEmail: remoteCfg.support_email || DEFAULT_SETTINGS.supportEmail
      };
      changed = true;
    }
    if (Array.isArray(remoteOrders) && remoteOrders.length) {
      this.state.orders = remoteOrders.map((r) => normalizeOrder(r));
      changed = true;
    }
    if (changed) this.save();
    return changed;
  }

  async fetchOrderByIdCloud(orderId) {
    if (!isSupabaseConfigured() || !orderId) return this.getOrderById(orderId);
    const remote = await cloudFetchOrderById(orderId);
    if (!remote) return this.getOrderById(orderId);
    const norm = normalizeOrder(remote);
    const idx = this.state.orders.findIndex((o) => o.id === norm.id);
    if (idx >= 0) this.state.orders[idx] = norm;
    else this.state.orders.unshift(norm);
    this.save();
    return norm;
  }

  getCurrentUser() {
    return this.state.currentUser;
  }

  isAdmin() {
    return this.state.currentUser?.role === 'admin';
  }

  login(emailOrPhone, password) {
    const q = String(emailOrPhone || '').trim().toLowerCase();
    const user = this.state.users.find(
      (u) =>
        (u.email.toLowerCase() === q || u.phone.replace(/\s+/g, '') === q.replace(/\s+/g, '')) &&
        u.password === password
    );
    if (!user) {
      return { ok: false, errorMr: 'ईमेल/मोबाईल किंवा पासवर्ड चुकीचा आहे.', errorEn: 'Invalid email/phone or password.' };
    }
    this.state.currentUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };
    this.save();
    return { ok: true, user: this.state.currentUser };
  }

  register({ name, email, phone, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password || !name) {
      return { ok: false, errorMr: 'कृपया सर्व माहिती भरा.', errorEn: 'Please fill all fields.' };
    }
    if (this.state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, errorMr: 'हा ईमेल आधीच नोंदवलेला आहे.', errorEn: 'Email already registered.' };
    }
    const newUser = {
      id: 'u-' + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      phone: String(phone || '').trim(),
      password,
      role: 'user'
    };
    this.state.users.push(newUser);
    this.state.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: 'user' };

    // Automatically log a Registration Request in Admin Panel & Supabase
    const alreadyHasOrder = this.state.orders.some((o) => o.ownerEmail.toLowerCase() === cleanEmail);
    if (!alreadyHasOrder) {
      const cfg = this.getSettings();
      const regOrder = normalizeOrder({
        id: 'ord-' + Date.now().toString().slice(-6),
        ownerEmail: newUser.email,
        ownerName: newUser.name,
        ownerPhone: newUser.phone,
        templateSlug: store.state.custom?.templateSlug || 'rajwada-maroon',
        utrNumber: '',
        paymentScreenshot: '',
        amount: cfg.templatePrice,
        paymentReceived: false,
        whatsappAllowed: false,
        adminOnlyEdit: true,
        editUsedCount: 0,
        maxCustomerEdits: 1,
        viewCount: 0,
        maxViews: cfg.viewsPerPack,
        rechargePending: false,
        rechargeUtr: '',
        rechargeScreenshot: '',
        rechargeCount: 0,
        rechargeAmountTotal: 0,
        paymentHistory: [],
        paidAt: '',
        status: 'pending_payment',
        createdAt: new Date().toISOString(),
        data: { ...store.state.custom }
      });
      this.state.orders.unshift(regOrder);
      cloudUpsertOrder(regOrder);
    }

    this.save();
    return { ok: true, user: this.state.currentUser };
  }

  logout() {
    this.state.currentUser = null;
    this.save();
  }

  adminUpdateCredentials({ name, email, phone, currentPassword, newPassword }) {
    if (!this.isAdmin()) {
      return { ok: false, errorMr: 'फक्त Admin साठी परवानगी आहे.', errorEn: 'Admin access required.' };
    }
    const adminUser = this.state.users.find((u) => u.id === this.state.currentUser.id) || this.state.users.find((u) => u.role === 'admin');
    if (!adminUser) {
      return { ok: false, errorMr: 'Admin खाते सापडले नाही.', errorEn: 'Admin account not found.' };
    }
    if (String(currentPassword || '') !== adminUser.password) {
      return { ok: false, errorMr: 'सध्याचा पासवर्ड चुकीचा आहे.', errorEn: 'Current password is incorrect.' };
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !String(name || '').trim()) {
      return { ok: false, errorMr: 'नाव आणि ईमेल आवश्यक आहे.', errorEn: 'Name and email are required.' };
    }
    adminUser.name = String(name).trim();
    adminUser.email = cleanEmail;
    adminUser.phone = String(phone || '').trim();
    if (String(newPassword || '').trim().length >= 4) {
      adminUser.password = String(newPassword).trim();
    }
    this.state.currentUser = {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
      phone: adminUser.phone,
      role: 'admin'
    };
    this.save();
    return { ok: true, user: this.state.currentUser };
  }

  getOrders() {
    return this.state.orders;
  }

  getOrderById(id) {
    return this.state.orders.find((o) => o.id === id) || null;
  }

  getMyLatestOrder() {
    const u = this.state.currentUser;
    if (!u) return null;
    return this.state.orders.find((o) => o.ownerEmail.toLowerCase() === u.email.toLowerCase()) || null;
  }

  // Step 1: Customer pays QR (₹499 standard or ₹999+ premium video) and submits Payment Screenshot (SS) + UTR
  submitOrderForApproval(customData, utrNumber = '', paymentScreenshot = '', customAmount = null, packageLabel = '') {
    const u = this.state.currentUser;
    if (!u) return null;
    const cfg = this.getSettings();
    const cleanUtr = String(utrNumber || '').trim();
    const cleanSs = String(paymentScreenshot || '').trim();
    const orderAmount = Number(customAmount) > 0 ? Number(customAmount) : cfg.templatePrice;
    const nextData = packageLabel
      ? { ...customData, packageLabel, packageAmount: orderAmount }
      : { ...customData };

    const existing = this.getMyLatestOrder();
    if (existing && existing.status === 'pending_payment' && !existing.paymentReceived) {
      if (cleanUtr) existing.utrNumber = cleanUtr;
      else if (cleanSs && !existing.utrNumber) existing.utrNumber = 'SS-UPLOADED';
      if (cleanSs) existing.paymentScreenshot = cleanSs;
      existing.templateSlug = customData.templateSlug;
      existing.amount = orderAmount;
      existing.maxViews = cfg.viewsPerPack;
      existing.data = nextData;
      this.save();
      cloudUpsertOrder(existing);
      return existing;
    }

    const order = normalizeOrder({
      id: 'ord-' + Date.now().toString().slice(-6),
      ownerEmail: u.email,
      ownerName: u.name,
      ownerPhone: u.phone || '',
      templateSlug: customData.templateSlug,
      utrNumber: cleanUtr || (cleanSs ? 'SS-UPLOADED' : 'PENDING-UTR'),
      paymentScreenshot: cleanSs,
      amount: orderAmount,
      paymentReceived: false,
      whatsappAllowed: false,
      adminOnlyEdit: true,
      editUsedCount: 0,
      maxCustomerEdits: 1,
      viewCount: 0,
      maxViews: cfg.viewsPerPack,
      rechargePending: false,
      rechargeUtr: '',
      rechargeScreenshot: '',
      rechargeCount: 0,
      rechargeAmountTotal: 0,
      paymentHistory: [],
      paidAt: '',
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
      data: nextData
    });
    this.state.orders.unshift(order);
    this.save();
    cloudUpsertOrder(order);
    return order;
  }

  // Step 2: Admin verifies ₹499 payment -> unlocks 1-time customer edit + live invitation
  adminApprovePayment(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    const cfg = this.getSettings();
    const nowIso = new Date().toISOString();
    ord.paymentReceived = true;
    ord.whatsappAllowed = true;
    ord.status = 'active';
    ord.paidAt = ord.paidAt || nowIso;
    ord.maxViews = ord.maxViews || cfg.viewsPerPack;
    ord.maxCustomerEdits = ord.maxCustomerEdits || 1;
    ord.editUsedCount = ord.editUsedCount || 0;
    ord.paymentHistory = Array.isArray(ord.paymentHistory) ? ord.paymentHistory : [];
    if (!ord.paymentHistory.some((tx) => tx.type === 'purchase')) {
      ord.paymentHistory.push({
        id: 'tx-' + Date.now(),
        type: 'purchase',
        dateIso: nowIso,
        amount: Number(ord.amount) || cfg.templatePrice,
        viewsAdded: ord.maxViews,
        utr: ord.utrNumber || 'VERIFIED',
        templateSlug: ord.templateSlug
      });
    }
    // Allow 1-time customer edit if not yet used; afterward lock to Admin!
    ord.adminOnlyEdit = ord.editUsedCount >= ord.maxCustomerEdits;
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  // Step 3: Paid Customer uses their 1-time edit, saves patrika, and edit access locks permanently to Admin
  customerSaveOneTimeEdit(customData) {
    if (this.isAdmin()) return { ok: true };
    const ord = this.getMyLatestOrder();
    if (!ord || !ord.paymentReceived || ord.status !== 'active') {
      return { ok: false, reason: 'unpaid' };
    }
    if (ord.adminOnlyEdit || (ord.editUsedCount || 0) >= (ord.maxCustomerEdits || 1)) {
      return { ok: false, reason: 'edit_used' };
    }
    ord.templateSlug = customData.templateSlug;
    ord.data = { ...customData };
    ord.editUsedCount = (ord.editUsedCount || 0) + 1;
    ord.adminOnlyEdit = true;
    this.save();
    cloudUpsertOrder(ord);
    return { ok: true, order: ord };
  }

  // Recharge Request (submitted by buyer with UTR and/or Payment Screenshot)
  submitRechargeRequest(orderId, utrNumber = '', rechargeScreenshot = '') {
    const ord = orderId ? this.getOrderById(orderId) : this.getMyLatestOrder();
    const cleanUtr = String(utrNumber || '').trim();
    const cleanSs = String(rechargeScreenshot || '').trim();
    if (!ord || (!cleanUtr && !cleanSs)) return null;
    ord.rechargePending = true;
    ord.rechargeUtr = cleanUtr || ord.rechargeUtr || 'SS-UPLOADED';
    if (cleanSs) ord.rechargeScreenshot = cleanSs;
    this.save();
    cloudUpsertOrder(ord);
    return ord;
  }

  // Admin Grants +500 Views Recharge (or approves pending recharge request)
  adminApproveRecharge(orderId, extraViews = null, rechargeAmount = null) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    const cfg = this.getSettings();
    const add = Number(extraViews) || cfg.viewsPerPack;
    const amt = Number(rechargeAmount) || cfg.rechargePrice;
    const nowIso = new Date().toISOString();
    ord.maxViews = (ord.maxViews || cfg.viewsPerPack) + add;
    ord.rechargePending = false;
    ord.rechargeCount = (ord.rechargeCount || 0) + 1;
    ord.rechargeAmountTotal = (ord.rechargeAmountTotal || 0) + amt;
    ord.paymentHistory = Array.isArray(ord.paymentHistory) ? ord.paymentHistory : [];
    ord.paymentHistory.push({
      id: 'tx-' + Date.now(),
      type: 'recharge',
      dateIso: nowIso,
      amount: amt,
      viewsAdded: add,
      utr: ord.rechargeUtr || 'ADMIN-RECHARGE',
      screenshot: ord.rechargeScreenshot || '',
      templateSlug: ord.templateSlug
    });
    ord.rechargeUtr = '';
    ord.rechargeScreenshot = '';
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  // Admin Business Analytics: Date-Range Sales, Total Business, Pending Receivables, VIP Bonus & Audit Checks
  getBusinessAnalytics(fromDate = '', toDate = '') {
    const orders = this.state.orders;
    const cfg = this.getSettings();
    const dateMap = new Map();
    const transactions = [];
    const utrCounts = new Map();
    let purchaseRevenue = 0;
    let rechargeRevenue = 0;
    let paidOrdersCount = 0;
    let totalRechargeCount = 0;
    let bonusViewsGiven = 0;
    let totalViewsUsed = 0;
    let totalViewsGranted = 0;
    let pendingReceivable = 0;
    let liveActiveCount = 0;
    let vipCustomersCount = 0;
    let receiptSeq = 0;

    // First pass: collect UTR counts across all orders/transactions for duplicate detection
    orders.forEach((ord) => {
      const u1 = String(ord.utrNumber || '').trim().toUpperCase();
      if (u1 && !u1.startsWith('PENDING') && u1 !== 'VERIFIED') {
        utrCounts.set(u1, (utrCounts.get(u1) || 0) + 1);
      }
      (ord.paymentHistory || []).forEach((tx) => {
        if (tx.type !== 'bonus') {
          const tu = String(tx.utr || '').trim().toUpperCase();
          if (tu && tu !== 'VERIFIED' && tu !== 'RECHARGE' && tu !== 'ADMIN-RECHARGE' && !tu.startsWith('PENDING')) {
            utrCounts.set(tu, (utrCounts.get(tu) || 0) + 1);
          }
        }
      });
    });

    const ensureDateRow = (dateKey) => {
      if (!dateMap.has(dateKey)) {
        dateMap.set(dateKey, {
          dateKey,
          purchaseCount: 0,
          purchaseRevenue: 0,
          rechargeCount: 0,
          rechargeViews: 0,
          rechargeRevenue: 0,
          bonusViews: 0,
          totalRevenue: 0
        });
      }
      return dateMap.get(dateKey);
    };

    orders.forEach((ord) => {
      const used = Number(ord.viewCount) || 0;
      const max = Number(ord.maxViews) || cfg.viewsPerPack;
      const history = Array.isArray(ord.paymentHistory) ? ord.paymentHistory : [];
      const orderBonus = history.filter((t) => t.type === 'bonus').reduce((s, t) => s + (Number(t.viewsAdded) || 0), 0);

      if (!ord.paymentReceived) {
        pendingReceivable += Number(ord.amount) || cfg.templatePrice;
      } else {
        if (ord.status === 'active' && used < max) liveActiveCount += 1;
        if (orderBonus > 0) vipCustomersCount += 1;
        if (ord.rechargePending) pendingReceivable += cfg.rechargePrice;

        totalViewsUsed += used;
        totalViewsGranted += max;

        history.forEach((tx) => {
          const amt = Number(tx.amount) || 0;
          const views = Number(tx.viewsAdded) || 0;
          const dt = new Date(tx.dateIso || ord.createdAt);
          const dateKey = !isNaN(dt.getTime())
            ? `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
            : 'Unknown';

          if (tx.type !== 'bonus') receiptSeq += 1;
          const receiptNo = tx.type === 'bonus' ? 'VIP-ADJ' : `MP-${String(receiptSeq).padStart(4, '0')}`;

          if (fromDate && dateKey !== 'Unknown' && dateKey < fromDate) return;
          if (toDate && dateKey !== 'Unknown' && dateKey > toDate) return;

          const row = ensureDateRow(dateKey);

          if (tx.type === 'purchase') {
            paidOrdersCount += 1;
            purchaseRevenue += amt;
            row.purchaseCount += 1;
            row.purchaseRevenue += amt;
          } else if (tx.type === 'recharge') {
            rechargeRevenue += amt;
            totalRechargeCount += 1;
            row.rechargeCount += 1;
            row.rechargeViews += views;
            row.rechargeRevenue += amt;
          } else if (tx.type === 'bonus') {
            bonusViewsGiven += views;
            row.bonusViews += views;
          }
          row.totalRevenue += amt;

          const utrClean = String(tx.utr || '—').trim();
          const isDupUtr = tx.type !== 'bonus' && (utrCounts.get(utrClean.toUpperCase()) || 0) > 2;

          transactions.push({
            id: tx.id,
            receiptNo,
            orderId: ord.id,
            customerName: ord.ownerName,
            customerEmail: ord.ownerEmail,
            customerPhone: ord.ownerPhone,
            templateSlug: tx.templateSlug || ord.templateSlug,
            type: tx.type,
            dateIso: tx.dateIso || ord.createdAt,
            dateKey,
            amount: amt,
            viewsAdded: views,
            utr: utrClean,
            isDupUtr
          });
        });
      }
    });

    const byDate = Array.from(dateMap.values()).sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    transactions.sort((a, b) => String(b.dateIso).localeCompare(String(a.dateIso)));

    return {
      totalRevenue: purchaseRevenue + rechargeRevenue,
      purchaseRevenue,
      rechargeRevenue,
      paidOrdersCount,
      totalRechargeCount,
      bonusViewsGiven,
      pendingReceivable,
      liveActiveCount,
      vipCustomersCount,
      totalViewsUsed,
      totalViewsGranted,
      totalViewsRemaining: Math.max(0, totalViewsGranted - totalViewsUsed),
      byDate,
      transactions
    };
  }

  exportBackupJson() {
    if (!this.isAdmin()) return '';
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      version: 1,
      settings: this.getSettings(),
      users: this.state.users,
      orders: this.state.orders
    }, null, 2);
  }

  importBackupJson(rawText) {
    if (!this.isAdmin()) return { ok: false, msg: 'Admin access required' };
    try {
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed.orders) || !Array.isArray(parsed.users)) {
        return { ok: false, msg: 'Invalid backup file format' };
      }
      this.state.orders = parsed.orders.map(normalizeOrder);
      this.state.users = parsed.users;
      if (parsed.settings) this.state.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
      this.save();
      return { ok: true, count: this.state.orders.length };
    } catch {
      return { ok: false, msg: 'Corrupted JSON backup file' };
    }
  }

  // Admin Grants Custom Views Limit (e.g. 800, 900, 1000 for VIP / close customers within ₹499 pack)
  adminSetMaxViews(orderId, newMaxViews) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    const prevMax = Number(ord.maxViews) || this.getSettings().viewsPerPack;
    const nextMax = Math.max(1, Math.round(Number(newMaxViews) || prevMax));
    const delta = nextMax - prevMax;
    ord.maxViews = nextMax;
    if (delta !== 0) {
      ord.paymentHistory = Array.isArray(ord.paymentHistory) ? ord.paymentHistory : [];
      ord.paymentHistory.push({
        id: 'tx-' + Date.now(),
        type: 'bonus',
        dateIso: new Date().toISOString(),
        amount: 0,
        viewsAdded: delta,
        utr: `ADMIN-LIMIT (${prevMax}→${nextMax})`,
        templateSlug: ord.templateSlug
      });
    }
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  // Admin can adjust/test view count (e.g. test 500 limit -> 501st block)
  adminSetViewCount(orderId, newCount) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.viewCount = Math.max(0, Number(newCount) || 0);
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  // Admin can optionally allow 1 more edit if customer made a typo
  adminAllowExtraEdit(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.maxCustomerEdits = (ord.editUsedCount || 0) + 1;
    ord.adminOnlyEdit = false;
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  adminToggleWhatsApp(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.whatsappAllowed = !ord.whatsappAllowed;
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  adminToggleLock(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.status = ord.status === 'locked' ? (ord.paymentReceived ? 'active' : 'pending_payment') : 'locked';
    if (ord.status === 'locked') ord.whatsappAllowed = false;
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  adminUpdateOrderData(orderId, customData) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.templateSlug = customData.templateSlug;
    ord.data = { ...customData };
    this.save();
    cloudUpsertOrder(ord);
    return true;
  }

  adminDeleteOrder(orderId) {
    if (!this.isAdmin()) return false;
    this.state.orders = this.state.orders.filter((o) => o.id !== orderId);
    this.save();
    cloudDeleteOrder(orderId);
    return true;
  }

  async checkAndRecordOpenAsync(orderId, shareKey = '') {
    if (!this.isAdmin() && orderId && isSupabaseConfigured()) {
      const rpcRes = await cloudIncrementOrderView(orderId);
      if (rpcRes && typeof rpcRes.allowed === 'boolean') {
        const ord = this.getOrderById(orderId);
        if (ord) {
          ord.viewCount = Number(rpcRes.view_count) || ord.viewCount;
          ord.maxViews = Number(rpcRes.max_views) || ord.maxViews;
          this.save();
        }
        return {
          allowed: rpcRes.allowed,
          reason: rpcRes.reason || '',
          viewCount: Number(rpcRes.view_count) || 0,
          maxViews: Number(rpcRes.max_views) || this.getSettings().viewsPerPack,
          orderId
        };
      }
    }
    return this.checkAndRecordOpen(orderId, shareKey);
  }

  // 500-View Quota Enforcement on Invitation Link Opens
  checkAndRecordOpen(orderId, shareKey = '') {
    const cfg = this.getSettings();
    const ord = orderId ? this.getOrderById(orderId) : null;
    if (this.isAdmin()) {
      const cur = ord ? (ord.viewCount || 0) : (this.state.shareViews[shareKey] || 0);
      const max = ord ? (ord.maxViews || cfg.viewsPerPack) : cfg.viewsPerPack;
      return { allowed: true, viewCount: cur, maxViews: max, isAdminView: true };
    }
    if (ord) {
      const max = ord.maxViews || cfg.viewsPerPack;
      const cur = ord.viewCount || 0;
      if (cur >= max) {
        return { allowed: false, reason: 'limit_reached', viewCount: cur, maxViews: max, orderId: ord.id };
      }
      ord.viewCount = cur + 1;
      this.save();
      return { allowed: true, viewCount: ord.viewCount, maxViews: max, orderId: ord.id };
    }
    if (shareKey) {
      const max = cfg.viewsPerPack;
      const cur = this.state.shareViews[shareKey] || 0;
      if (cur >= max) {
        return { allowed: false, reason: 'limit_reached', viewCount: cur, maxViews: max, orderId: '' };
      }
      this.state.shareViews[shareKey] = cur + 1;
      this.save();
      return { allowed: true, viewCount: this.state.shareViews[shareKey], maxViews: max, orderId: '' };
    }
    return { allowed: true, viewCount: 1, maxViews: cfg.viewsPerPack, orderId: '' };
  }

  // Permission Checks
  canShareWhatsApp() {
    if (this.isAdmin()) return true;
    const ord = this.getMyLatestOrder();
    return Boolean(ord && ord.paymentReceived && ord.whatsappAllowed && ord.status === 'active');
  }

  canCustomerEdit() {
    if (this.isAdmin()) return true;
    const ord = this.getMyLatestOrder();
    if (!ord || !ord.paymentReceived || ord.status !== 'active') return false;
    return !ord.adminOnlyEdit && (ord.editUsedCount || 0) < (ord.maxCustomerEdits || 1);
  }
}

export const authOrders = new AuthOrdersStore();
