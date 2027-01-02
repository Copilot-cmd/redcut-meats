# Rasila Meat — Fresh Chicken, Roasted Goat Head & Khurawde/Paaya Website & Android App

A fast, flat-2D raw meat delivery storefront inspired by Licious — built with a **tangerine-red & crisp white** theme, **solid black labels**, **static native scrolling**, a **fully functional live search bar**, and **With Bone vs. Boneless** options.

Now featuring **Fresh Farm Chicken (With Bone & Boneless)**, **Roasted Goat Head (Siri)**, **Goat Leg (Khurawde/Paaya)**, and **Chicken Value Combos**.

---

## Live Links

- **Official Showcase Website:** [https://copilot-cmd.github.io/redcut-website/](https://copilot-cmd.github.io/redcut-website/) ([Website Repo](https://github.com/Copilot-cmd/redcut-website))
- **Live Storefront App (GitHub Pages):** [https://copilot-cmd.github.io/redcut-meats/](https://copilot-cmd.github.io/redcut-meats/)
- **Android APK Download (Latest Release):** [Download Rasila-Meat.apk](https://github.com/Copilot-cmd/redcut-meats/releases/latest/download/Rasila-Meat.apk)
- **GitHub Actions Builds:** [View Website & APK Pipelines](https://github.com/Copilot-cmd/redcut-meats/actions)

> **Installing the Android APK:** Download `Rasila-Meat.apk` on your Android phone, open it, allow **Install unknown apps** if prompted, and tap **Install**. The app bundles all catalog files and images offline and stores your cart, saved cuts, location, and order history locally.

---

## Screenshots

| Hero & Master Filter Bar | Live Search Dropdown |
| --- | --- |
| ![Rasila Meat Hero and Filter Bar](docs/screenshots/hero-home.png) | ![Live Search Results](docs/screenshots/search-live.png) |

| Chicken & Goat Head / Khurawde/Paaya | Chicken Value Combos |
| --- | --- |
| ![Goat Head and Khurawde/Paaya Section](docs/screenshots/goat-head-paaya.png) | ![Chicken Value Combos](docs/screenshots/value-combos.png) |

| Cart Drawer & Promo Codes | Saved Order History |
| --- | --- |
| ![Cart Drawer with FRESH10 Promo](docs/screenshots/cart-drawer.png) | ![My Orders History Modal](docs/screenshots/orders-history.png) |

---

## Current Catalog (9 Cuts)

- **01 / Fresh Farm Chicken (5 cuts):**
  - *With Bone:* Chicken Curry Cut (`₹149 / 500g`), Chicken Biryani Cut (`₹159 / 500g`)
  - *Boneless:* Chicken Breast Fillet (`₹219 / 500g`), Chicken Thigh Tikka Cubes (`₹229 / 500g`), Chicken Keema (`₹209 / 500g`)
- **02 / Goat Head & Khurawde/Paaya (2 specialty bone-in cuts):**
  - Roasted Goat Head (Siri) — `₹249 / 500g (Half)`, `₹469 / 1kg (Full)`
  - Goat Leg (Khurawde/Paaya) — `₹259 / 4 Legs (~500g)`, `₹499 / 8 Legs (~1kg)`
- **03 / Chicken Value Combos (2 packs):**
  - Chicken Bone + Boneless Duo Pack (`₹349 / 1kg`)
  - Boneless Chicken Protein Pack (`₹429 / 1kg`)

---

## Key Features

- **2D Tangerine-Red, White & Solid Black Design:** `#E03A1F` tangerine-red and `#FFFFFF` / `#FFF2EE` surfaces paired with `#0A0A0A` solid black labels for bone status, discounts, section kickers, and prices.
- **Simple, Static Scrolling:** Native `scroll-behavior: auto` with zero parallax, scroll-triggered animations, carousels, or auto-scrolling marquees.
- **Fully Functional Search Bar:** Live dropdown preview with thumbnails and quick `+ Add`, popular search chips (`Boneless Chicken`, `Roasted Goat Head`, `Khurawde/Paaya`, `Curry Cut`, `Keema`, `Biryani Cut`), keyboard navigation, and smart bone-filter recovery.
- **Complete Dynamic Shopping Flows:** Delivery pincode/city selector, quick-view product modal, wishlist/saved filter, slide-out cart drawer with free delivery above `₹499`, demo promo codes (`FRESH10`, `FIRST50`, `BONELESS`), checkout form, order confirmation ticket (`#RM-...`), and `localStorage` Order History.
- **PWA + Native Android APK:** Includes `manifest.json`, offline `sw.js` service worker (`rasila-meat-v7`), and a zero-dependency Android WebView Gradle project in `android/` built automatically by GitHub Actions on every push.
- **Canva Bulk-Create CSV:** `canva-catalog.csv` contains all 9 products ready for Canva template autofill.

---

## Automatic Push to GitHub

1. Install Git (if not installed yet): `winget install Git.Git`
2. Enable auto-push on every commit: `powershell -ExecutionPolicy Bypass -File .\setup-auto-push.ps1`
3. Or watch files live and auto-commit + push on save: `powershell -ExecutionPolicy Bypass -File .\auto-push.ps1`

Every push to `main` automatically redeploys **GitHub Pages** and rebuilds the **`latest` Android APK Release**.
