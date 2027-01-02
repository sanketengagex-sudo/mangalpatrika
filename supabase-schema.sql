-- MangalPatrika (मंगलपत्रिका) — Supabase Production Schema
-- Run this SQL once in Supabase Dashboard -> SQL Editor

create table if not exists public.mp_settings (
  id integer primary key default 1,
  template_price integer not null default 499,
  premium_base_price integer not null default 999,
  views_per_pack integer not null default 500,
  recharge_price integer not null default 199,
  merchant_name text not null default 'मंगलपत्रिका (MangalPatrika)',
  merchant_upi_id text not null default 'mangalpatrika@upi',
  merchant_qr_url text not null default '',
  support_whatsapp text not null default '919800000001',
  support_email text not null default 'support@mangalpatrika.in',
  updated_at timestamptz not null default now()
);

create table if not exists public.mp_orders (
  id text primary key,
  owner_email text not null,
  owner_name text not null,
  owner_phone text default '',
  template_slug text not null,
  utr_number text default '',
  payment_screenshot text not null default '',
  amount integer not null default 499,
  payment_received boolean not null default false,
  whatsapp_allowed boolean not null default false,
  admin_only_edit boolean not null default true,
  edit_used_count integer not null default 0,
  max_customer_edits integer not null default 1,
  view_count integer not null default 0,
  max_views integer not null default 500,
  recharge_pending boolean not null default false,
  recharge_utr text default '',
  recharge_screenshot text not null default '',
  recharge_count integer not null default 0,
  recharge_amount_total integer not null default 0,
  status text not null default 'pending_payment',
  paid_at timestamptz,
  data jsonb not null default '{}'::jsonb,
  payment_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Atomic RPC: increments view_count ONLY if view_count < max_views (enforces 500-open limit across all devices)
create or replace function public.increment_order_view(p_order_id text)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_ord record;
begin
  select id, view_count, max_views, payment_received, status
  into v_ord
  from public.mp_orders
  where id = p_order_id
  for update;

  if not found then
    return jsonb_build_object('allowed', false, 'reason', 'not_found', 'view_count', 0, 'max_views', 500);
  end if;

  if not v_ord.payment_received or v_ord.status <> 'active' then
    return jsonb_build_object('allowed', false, 'reason', 'unpaid', 'view_count', v_ord.view_count, 'max_views', v_ord.max_views);
  end if;

  if v_ord.view_count >= v_ord.max_views then
    return jsonb_build_object('allowed', false, 'reason', 'limit_reached', 'view_count', v_ord.view_count, 'max_views', v_ord.max_views);
  end if;

  update public.mp_orders
  set view_count = view_count + 1, updated_at = now()
  where id = p_order_id;

  return jsonb_build_object(
    'allowed', true,
    'view_count', v_ord.view_count + 1,
    'max_views', v_ord.max_views
  );
end;
$$;

-- Enable Row Level Security (configure strict Auth policies before going live)
alter table public.mp_settings enable row level security;
alter table public.mp_orders enable row level security;

create policy "Public read settings" on public.mp_settings for select using (true);
create policy "Anon upsert settings demo" on public.mp_settings for all using (true) with check (true);
create policy "Public read orders" on public.mp_orders for select using (true);
create policy "Anon upsert orders demo" on public.mp_orders for all using (true) with check (true);
