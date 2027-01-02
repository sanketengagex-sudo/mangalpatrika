// Lightweight Zero-Dependency Supabase Cloud Sync Engine (REST + RPC)
import { SUPABASE_CONFIG } from './supabase-config.js';

export function isSupabaseConfigured() {
  return Boolean(
    SUPABASE_CONFIG &&
    SUPABASE_CONFIG.url &&
    SUPABASE_CONFIG.anonKey &&
    SUPABASE_CONFIG.url.startsWith('https://')
  );
}

function getHeaders(extra = {}) {
  const h = {
    apikey: SUPABASE_CONFIG.anonKey,
    'Content-Type': 'application/json',
    ...extra
  };
  if (SUPABASE_CONFIG.anonKey.startsWith('eyJ')) {
    h.Authorization = `Bearer ${SUPABASE_CONFIG.anonKey}`;
  }
  return h;
}

export function mapRemoteOrderRow(r) {
  if (!r) return null;
  return {
    id: r.id,
    ownerEmail: r.owner_email,
    ownerName: r.owner_name,
    ownerPhone: r.owner_phone || '',
    templateSlug: r.template_slug,
    utrNumber: r.utr_number || '',
    paymentScreenshot: r.payment_screenshot || '',
    amount: r.amount,
    paymentReceived: Boolean(r.payment_received),
    whatsappAllowed: Boolean(r.whatsapp_allowed),
    adminOnlyEdit: Boolean(r.admin_only_edit),
    editUsedCount: r.edit_used_count ?? 0,
    maxCustomerEdits: r.max_customer_edits ?? 1,
    viewCount: r.view_count ?? 0,
    maxViews: r.max_views ?? 500,
    rechargePending: Boolean(r.recharge_pending),
    rechargeUtr: r.recharge_utr || '',
    rechargeScreenshot: r.recharge_screenshot || '',
    rechargeCount: r.recharge_count ?? 0,
    rechargeAmountTotal: r.recharge_amount_total ?? 0,
    status: r.status || 'pending_payment',
    paidAt: r.paid_at || '',
    data: r.data || {},
    paymentHistory: Array.isArray(r.payment_history) ? r.payment_history : [],
    createdAt: r.created_at || new Date().toISOString()
  };
}

export async function cloudFetchOrders() {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_orders?select=*&order=created_at.desc`, {
      headers: getHeaders()
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) ? rows.map(mapRemoteOrderRow) : null;
  } catch {
    return null;
  }
}

export async function cloudFetchOrderById(orderId) {
  if (!isSupabaseConfigured() || !orderId) return null;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_orders?id=eq.${encodeURIComponent(orderId)}&select=*`, {
      headers: getHeaders()
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? mapRemoteOrderRow(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function cloudFetchSettings() {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_settings?id=eq.1&select=*`, {
      headers: getHeaders()
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? rows[0] : null;
  } catch {
    return null;
  }
}

export async function cloudUpsertOrder(ord) {
  if (!isSupabaseConfigured() || !ord) return false;
  try {
    const payload = {
      id: ord.id,
      owner_email: ord.ownerEmail,
      owner_name: ord.ownerName,
      owner_phone: ord.ownerPhone || '',
      template_slug: ord.templateSlug,
      utr_number: ord.utrNumber || '',
      payment_screenshot: ord.paymentScreenshot || '',
      amount: Number(ord.amount) || 499,
      payment_received: Boolean(ord.paymentReceived),
      whatsapp_allowed: Boolean(ord.whatsappAllowed),
      admin_only_edit: Boolean(ord.adminOnlyEdit),
      edit_used_count: Number(ord.editUsedCount) || 0,
      max_customer_edits: Number(ord.maxCustomerEdits) || 1,
      view_count: Number(ord.viewCount) || 0,
      max_views: Number(ord.maxViews) || 500,
      recharge_pending: Boolean(ord.rechargePending),
      recharge_utr: ord.rechargeUtr || '',
      recharge_screenshot: ord.rechargeScreenshot || '',
      recharge_count: Number(ord.rechargeCount) || 0,
      recharge_amount_total: Number(ord.rechargeAmountTotal) || 0,
      status: ord.status || 'pending_payment',
      paid_at: ord.paidAt || null,
      data: ord.data || {},
      payment_history: ord.paymentHistory || [],
      updated_at: new Date().toISOString()
    };
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_orders`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'resolution=merge-duplicates' }),
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function cloudDeleteOrder(orderId) {
  if (!isSupabaseConfigured() || !orderId) return false;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_orders?id=eq.${encodeURIComponent(orderId)}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function cloudUpsertSettings(cfg) {
  if (!isSupabaseConfigured() || !cfg) return false;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_settings`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'resolution=merge-duplicates' }),
      body: JSON.stringify({
        id: 1,
        template_price: Number(cfg.templatePrice) || 499,
        premium_base_price: Number(cfg.premiumBasePrice) || 999,
        views_per_pack: Number(cfg.viewsPerPack) || 500,
        recharge_price: Number(cfg.rechargePrice) || 199,
        merchant_name: cfg.merchantName || '',
        merchant_upi_id: cfg.merchantUpiId || '',
        merchant_qr_url: cfg.merchantQrImage || '',
        support_whatsapp: cfg.supportWhatsapp || '',
        support_email: cfg.supportEmail || '',
        updated_at: new Date().toISOString()
      })
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Atomic server-side 500-view quota check & increment across all guests' phones
export async function cloudIncrementOrderView(orderId) {
  if (!isSupabaseConfigured() || !orderId) return null;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/rpc/increment_order_view`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ p_order_id: orderId })
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
