// Lightweight Zero-Dependency Supabase Cloud Sync Engine (REST + RPC + Storage)
// Runs gracefully as no-op until SUPABASE_CONFIG.url and SUPABASE_CONFIG.anonKey are set.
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
  return {
    apikey: SUPABASE_CONFIG.anonKey,
    Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
    'Content-Type': 'application/json',
    ...extra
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
    return Array.isArray(rows) ? rows : null;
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

export async function cloudUpsertSettings(cfg) {
  if (!isSupabaseConfigured() || !cfg) return false;
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/mp_settings`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'resolution=merge-duplicates' }),
      body: JSON.stringify({
        id: 1,
        template_price: Number(cfg.templatePrice) || 499,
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
