# Sari-Sari Store Inventory & Utang Tracker — Project Plan

## 1. Overview

A web-based, installable (PWA) inventory and credit (utang) management system for
sari-sari stores. Built to eventually be **open-source and multi-tenant**, so any
store owner can self-host or use a shared deployment without their data mixing
with another store's.

## 2. Tech Stack

| Layer            | Choice                                                                       |
| ---------------- | ---------------------------------------------------------------------------- |
| Frontend         | Next.js (App Router)                                                         |
| Backend / DB     | Supabase (Postgres + Auth + Storage)                                         |
| Auth             | Supabase Auth — Google OAuth                                                 |
| Styling          | Tailwind CSS (recommended, not yet confirmed)                                |
| Barcode scanning | `html5-qrcode` or `zxing-js` via `getUserMedia` (reads EAN/UPC, not just QR) |
| PWA              | `@ducanh2912/next-pwa` (Workbox-based)                                       |
| Offline data     | Phase 1: read-only cache. Phase 2: IndexedDB write-queue synced to Supabase  |

VaLJ8n4W2oHH3FTH password

## 3. Core Features

### Feature 1 — Barcode Scanning & Inventory

- Scan a product's EAN/UPC barcode via device camera in-browser
- If barcode exists in store's product table → prefill name/category
- If new → user enters name/category once, saves permanently
- User sets **their own selling price** per product (independent of any global price)
- Track: stock quantity, cost price, selling price, reorder threshold, last restocked date

### Feature 2 — Utang (Credit) Tracker

- Customer profiles: name, contact, running balance
- Transaction log: charges and payments, itemized, timestamped
- Running balance auto-calculated per customer
- Future: due reminders, shareable/printable utang slip

### Customization (per store)

- Store name, currency symbol, receipt footer, low-stock threshold, etc.
- Stored as flexible settings (jsonb column or dedicated settings table) so new
  customizable fields don't require schema migrations

## 4. Multi-Tenancy & Open-Source Strategy

- Every table scoped by `store_id`
- Supabase **Row Level Security (RLS)** policies restrict all reads/writes to the
  authenticated user's own store — this is what makes shared hosting safe and
  makes self-hosting trivial (anyone spins up their own Supabase project, deploys,
  done)
- No cross-store data leakage by design, not by convention

## 5. Draft Schema

```
stores          (id, owner_id, name, created_at)
store_settings  (store_id, currency, receipt_footer, low_stock_threshold, ...)
                 -- or a single jsonb `settings` column on stores
products        (id, store_id, barcode, name, category, cost_price,
                 selling_price, stock_qty, reorder_threshold, created_at)
customers       (id, store_id, name, contact, balance, created_at)
utang_entries   (id, store_id, customer_id, amount, type[charge|payment],
                 items, created_at)
```

## 6. PWA Plan

- `manifest.json`: app name, icons (192x192 / 512x512), `display: "standalone"`
- Service worker caches app shell (JS/CSS) for offline load
- Offline data handling, phased:
  1. **Phase 1 (ship first):** cached read-only product/customer lists when
     offline; new sales/utang entries require connection
  2. **Phase 2 (later):** IndexedDB write-queue — entries save locally first,
     sync to Supabase when back online. Important long-term since store
     connectivity can be unreliable.

## 7. Suggested Build Order

1. **Supabase setup** — project, `stores`/`products`/`customers`/`utang_entries`
   tables, RLS policies
2. **Auth** — Google OAuth login, store creation on first login
3. **Product CRUD** — manual add/edit first (no scanner yet), confirm pricing
   customization works per store
4. **Barcode scanner** — wire up camera scan → product lookup/create flow
5. **Utang tracker** — customer CRUD, charge/payment entries, balance calc
6. **Store settings** — name, currency, thresholds
7. **PWA wrap** — manifest, service worker, installability
8. **Offline write-queue** (Phase 2) — once core flows are stable
9. **Open-source prep** — README, `.env.example`, self-host setup docs

## 8. Open Questions / To Decide Later

- Shared hosted instance vs. self-host-only distribution model
- Whether product barcode data (name/category) should be shareable across
  stores as a public lookup table, or stay fully private per store
- Receipt printing / sharing format for utang slips
