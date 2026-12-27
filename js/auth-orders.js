// Authentication, Payment Approval, WhatsApp Permission & Admin-Only Edit Control Store
// Note: Persisted in browser localStorage for standalone static GitHub Pages operation.
import { store } from './store.js';

const AUTH_KEY = 'mangalpatrika_auth_orders_v1';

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
      amount: 499,
      paymentReceived: false,
      whatsappAllowed: false,
      adminOnlyEdit: true,
      status: 'pending_payment', // 'pending_payment' | 'active' | 'locked'
      createdAt: new Date().toISOString(),
      data: { ...store.state.custom }
    }
  ];
}

function loadAuthState() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        currentUser: parsed.currentUser || null,
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : DEFAULT_USERS,
        orders: Array.isArray(parsed.orders) ? parsed.orders : createDefaultOrders()
      };
    }
  } catch {}
  return {
    currentUser: null,
    users: DEFAULT_USERS,
    orders: createDefaultOrders()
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
    this.save();
    return { ok: true, user: this.state.currentUser };
  }

  logout() {
    this.state.currentUser = null;
    this.save();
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

  // Submit Patrika & UTR for Admin Payment Verification
  submitOrderForApproval(customData, utrNumber = '') {
    const u = this.state.currentUser;
    if (!u) return null;

    const existing = this.getMyLatestOrder();
    if (existing && existing.status === 'pending_payment') {
      existing.utrNumber = utrNumber.trim() || existing.utrNumber;
      existing.templateSlug = customData.templateSlug;
      existing.data = { ...customData };
      this.save();
      return existing;
    }

    const order = {
      id: 'ord-' + Date.now().toString().slice(-6),
      ownerEmail: u.email,
      ownerName: u.name,
      ownerPhone: u.phone || '',
      templateSlug: customData.templateSlug,
      utrNumber: utrNumber.trim() || 'PENDING-UTR',
      amount: 499,
      paymentReceived: false,
      whatsappAllowed: false,
      adminOnlyEdit: true, // Edit access stays with Admin Panel
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
      data: { ...customData }
    };
    this.state.orders.unshift(order);
    this.save();
    return order;
  }

  // Admin Actions
  adminApprovePayment(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.paymentReceived = true;
    ord.whatsappAllowed = true;
    ord.status = 'active';
    this.save();
    return true;
  }

  adminToggleWhatsApp(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.whatsappAllowed = !ord.whatsappAllowed;
    this.save();
    return true;
  }

  adminToggleLock(orderId) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.status = ord.status === 'locked' ? (ord.paymentReceived ? 'active' : 'pending_payment') : 'locked';
    if (ord.status === 'locked') ord.whatsappAllowed = false;
    this.save();
    return true;
  }

  adminUpdateOrderData(orderId, customData) {
    if (!this.isAdmin()) return false;
    const ord = this.getOrderById(orderId);
    if (!ord) return false;
    ord.templateSlug = customData.templateSlug;
    ord.data = { ...customData };
    this.save();
    return true;
  }

  adminDeleteOrder(orderId) {
    if (!this.isAdmin()) return false;
    this.state.orders = this.state.orders.filter((o) => o.id !== orderId);
    this.save();
    return true;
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
    // Once submitted/paid, edit access belongs to Admin Panel!
    if (ord && ord.adminOnlyEdit) return false;
    return true;
  }
}

export const authOrders = new AuthOrdersStore();
