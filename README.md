# AURA ATTIRE — LUXURY STREETWEAR E-COMMERCE

> **WEAR YOUR AURA.**
> Premium streetwear, oversized heavyweight silhouettes, exclusive drops, and pan-India delivery.

---

## 1. Visual Identity & Poster Palette

The application strictly implements the black-and-gold aesthetic derived from the Aura Attire brand poster:

- **Deep Black Background:** `#080808`
- **Charcoal Neutral:** `#141414`
- **Card Background:** `#1B1B1B`
- **Primary Metallic Gold:** `#D4AF67`
- **Highlight Gold:** `#F5D78E`
- **Subtle Gold Borders:** `#6F572E`
- **Text:** `#F5F1E8` (warm white) & `#AAA39A` (muted gray)

---

## 2. Key Features

- **Storefront & Hero:** High-impact hero modeled on the poster apparel rack with angel winged tees and circular AA emblem.
- **Shop & Catalog:** Filter by category (Oversized, Graphic, Essentials, Exclusive Drops), size, price range slider, and search.
- **Product Details:** Multi-angle product imagery, size selector, GSM & fabric breakdown, buy-now express checkout, and related drops.
- **Cart & Slide Drawer:** Size-aware items, quantity increment/decrement, coupon codes (`AURA10`, `FIRSTDROP`), and live total calculation.
- **Checkout:** Indian delivery address formatting (State, PIN code, landmark), Pan-India free delivery logic, and Cash on Delivery (COD) / online test mode.
- **Customer Account Area:**
  - `/account` - Member overview & tier badges
  - `/signin` & `/signup` - Supabase Auth integration with error feedback
  - `/forgot-password` & `/reset-password` - Account recovery
  - `/account/orders` - Live order status badges and tracking courier information
  - `/account/wishlist` - Saved streetwear pieces
  - `/account/addresses` - Multiple delivery address management
- **Private Admin Dashboard (`/hibbaandagga`):**
  - Completely excluded from public sitemaps, robots.txt, and menus.
  - Server-verified authentication via HTTP-only cookie session.
  - Development access key: `hibbaandagga`
  - Real-time management: add new products, edit pricing/stock, update order shipping statuses, dispatch tracking numbers, and edit the live announcement bar marquee.

---

## 3. Getting Started Locally

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 4. Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Go to the SQL Editor in your Supabase dashboard and run the script in `supabase/schema.sql`.
3. Copy your project URL, anon key, and service role key into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ADMIN_SECRET_KEY=hibbaandagga
   ```
4. Restart the Next.js server (`npm run dev`).
