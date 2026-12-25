# Scott Shop 2.0: web app (Angular)

Scott Shop is an online store for Cambodia, in English and Khmer, with a light and a dark theme.
This repository is the **web app**: the customer shop and the staff admin area.
All data comes from the Laravel API in the sibling repository `scott-shop-api`.

The browser never decides prices, discounts, delivery fees or points: the API calculates them.

## Stack

| Part | What we use |
|---|---|
| Framework | Angular 20 (standalone components, Signals, Reactive Forms) |
| Styles | Our own design tokens (`src/styles.css`, `src/ui.css`), Bootstrap 5 grid, Bootstrap Icons (a trimmed icon font) |
| Languages | Transloco, files in `public/i18n/` (shop) and `public/i18n/admin/` (admin), English and Khmer |
| Dialogs | sweetalert2 |
| Live updates | Laravel Echo + pusher-js, talking to Laravel Reverb |
| QR codes | qrcode (KHQR / ABA payment screens) |
| Tests | Karma + Jasmine (Chrome headless) |

## Setup on Windows

You need **Node.js 20.19+, 22.12+ or 24** (tested with Node 24), **npm**, and **Google Chrome** (for the tests).
The API must be running first (see the API README).

```powershell
git clone <this repository> ng_web
cd ng_web
npm install
```

The API address is in `src/environments/environment.development.ts` (`apiUrl`, default `http://127.0.0.1:8000/api/v1`).
For a deployed build, set `apiUrl` and the `realtime` block (Reverb key, host, port) in `src/environments/environment.ts`.

## Run it

```powershell
npx ng serve          # http://localhost:4500 (the port is set in angular.json)
```

The page reloads by itself when you save a file.
Live chat and live notifications need Reverb running on the API side. Without it the app still works:
it refreshes every few seconds (the admin chat shows "Live updates paused", the customer chat "Reconnecting...").

## Tests and checks

```powershell
npm test -- --watch=false --browsers=ChromeHeadless
```

`npm test` first runs two checks, then the Karma tests:

- `npm run check:i18n`: every translation key exists in English and Khmer.
- `npm run check:icons`: every icon used in the app is in the trimmed icon font (`npm run icons` rebuilds it).

Production build: `npx ng build` (output in `dist/`, which git ignores).
To only check that the app compiles, build into a temporary folder:
`npx ng build --configuration development --output-path <temp folder>`.

## Folder structure

```
src/
  styles.css, ui.css     design tokens and shared pieces (ui-btn, ui-field, ui-status, ui-table...)
  app/
    app.routes.ts        all routes (the admin routes are in admin/admin.routes.ts)
    home/ product-page/ product-detail/ cart/ checkout/ orders/ order-detail/
    wishlist/ compare/ account/ addresses/ loyalty/ notifications-page/   customer pages
    login/ register/ forgot-password/ reset-password/                     sign-in pages
    admin/               the staff area (one folder per page, shared CSS in admin-*.css)
    services/            one service per API area (catalog, cart, order, payment, admin-...)
    guards/ interceptors/ directives/ pipes/ utils/ ui/   shared code
public/i18n/             translations (en.json, km.json; admin/en.json, admin/km.json)
scripts/                 check-i18n.mjs, icons.mjs
docs/khmer-review.md     Khmer texts waiting for a native speaker's review
```

## Features

**Shop:** home page with banners and flash sales, product list with category, price and sort filters,
product page with variants (size, colour...), gallery, specs and reviews, cart, wishlist, compare (up to 4),
recently viewed, coupons, loyalty points, checkout with saved addresses and delivery fee by province,
payment by Cash on Delivery or online (KHQR and ABA through PayWay; ACLEDA in simulated mode only), order tracking,
notifications, support chat, English/Khmer, light/dark.

**Admin:** dashboard, orders (status steps, cancel, COD payment), payments (flagged payments, refunds),
customers and loyalty, staff and roles, products, variants, product options, categories, stock history,
reviews, coupons, flash sales, home banners, delivery fees, reports with CSV export, audit trail,
support chat, notifications. Each menu item and page needs its own permission.

## Roles

A staff member has one or more roles. The admin menu shows only the pages their permissions allow.

| Role | Can use |
|---|---|
| super_admin | everything |
| store_manager | everything except staff and roles, delivery fees, the audit trail, changing a customer's status and confirming a flagged payment by hand |
| product_manager | products, options, categories, stock |
| order_staff | orders, payments (view) |
| customer_support | orders (view), customers (view), reviews, support chat |
| customer | the shop only |

Test accounts (development database only, names only; the passwords are not in git):
QA Store Manager, QA Product Manager, QA Order Staff, QA Customer Support, QA Tester One, QA Tester Two,
Test Customer. The super admin is created by the API seeder from `SHOP_ADMIN_*` in the API's `.env`.

## Payment modes

Set on the API (`PAYMENT_MODE` in its `.env`): `simulated` (a pretend bank, for development),
`sandbox` (PayWay test system, no real money) or `production`. Cash on Delivery works in every mode.

## Known issues

- The initial bundle is about 503 kB (144 kB compressed), over the 500 kB budget: a build warning, not an error.
  It was 497 kB before the security update to Angular 20.3; making it smaller is a separate step.
- `admin-chat.css` (6.0 kB) and `navbar.css` (6.0 kB) are over the 5 kB component style budget (warnings).
- `product-detail.css` is close to its budget and has failed the production build before.
- Brand filter: brands are matched by their exact spelling (letter case ignored), so "Home&Co" and "Home & Co" are two brands.
  A "+" in a brand name or a search word is read as a space by the API (Angular's default URL encoding), so it never matches.
- The flag dialog (Payments) only appears when a payment is flagged; normally there are none.
- Without Reverb running, chat and notifications refresh every few seconds instead of live.
- The language switcher's "|" divider has low contrast on purpose (decorative, hidden from screen readers).
- Some Khmer texts still need a native speaker's review (`docs/khmer-review.md`).
- A stray file named `h origin main` (an old saved `git log` output) is in the repository and can be removed.
