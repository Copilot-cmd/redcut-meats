# RedCut — Fresh Raw Meat Website & Android App

A fast, flat-2D raw meat delivery storefront inspired by Licious — built with a **tangerine-red & crisp white** theme, **solid black labels**, **static native scrolling**, a **fully functional live search bar**, and **With Bone vs. Boneless** options inside every meat category.

---

## Live Links

- **Official Showcase Website:** [https://copilot-cmd.github.io/redcut-website/](https://copilot-cmd.github.io/redcut-website/) ([Website Repo](https://github.com/Copilot-cmd/redcut-website))
- **Live Storefront App (GitHub Pages):** [https://copilot-cmd.github.io/redcut-meats/](https://copilot-cmd.github.io/redcut-meats/)
- **Android APK Download (Latest Release):** [Download RedCut-Fresh-Meat.apk](https://github.com/Copilot-cmd/redcut-meats/releases/latest/download/RedCut-Fresh-Meat.apk)
- **GitHub Actions Builds:** [View Website & APK Pipelines](https://github.com/Copilot-cmd/redcut-meats/actions)

> **Installing the Android APK:** Download `RedCut-Fresh-Meat.apk` on your Android phone, open it, allow **Install unknown apps** if prompted, and tap **Install**. The app bundles all catalog files and images offline and stores your cart, saved cuts, location, and order history locally.

---

## Screenshots

| Hero & Master Filter Bar | Live Search Dropdown |
| --- | --- |
| ![RedCut Hero and Filter Bar](docs/screenshots/hero-home.png) | ![Live Search Results for Rohu](docs/screenshots/search-live.png) |

| Fish & Seafood (3×2 Balanced Grid) | Tender Goat Mutton (With Bone & Boneless) |
| --- | --- |
| ![Fish and Seafood Section](docs/screenshots/fish-seafood.png) | ![Mutton Cuts Section](docs/screenshots/mutton-cuts.png) |

| Family Value Combos | Cart Drawer & Promo Codes |
| --- | --- |
| ![Family Value Combos](docs/screenshots/value-combos.png) | ![Cart Drawer with FRESH10 Promo](docs/screenshots/cart-drawer.png) |

| Saved Order History |
| --- |
| ![My Orders History Modal](docs/screenshots/orders-history.png) |

---

## Key Features

- **2D Tangerine-Red, White & Solid Black Design:** `#E03A1F` tangerine-red and `#FFFFFF` / `#FFF2EE` surfaces paired with `#0A0A0A` solid black labels for bone status, discounts, section kickers, and prices.
- **Simple, Static Scrolling:** Native `scroll-behavior: auto` with zero parallax, scroll-triggered animations, carousels, or auto-scrolling marquees.
- **Fully Functional Search Bar:** Live dropdown preview with thumbnails and quick `+ Add`, popular search chips, keyboard navigation (`↑`/`↓`/`Enter`/`Escape`), live catalog filtering across meat type/cuts/dishes, and a smart notice when matches exist under the opposite bone filter.
- **Bone vs. Boneless Everywhere:** Global cut-type toggle (`All` / `With Bone` / `Boneless`), independent inline toggles inside **Chicken**, **Fish & Seafood**, **Mutton**, and **Value Combos**, paired-cut switch links on product cards, and a side-by-side Buyer's Guide.
- **Reasonable, Clearly Labeled Prices (`₹`):**
  - Weight selectors (`250g` / `500g` / `1kg`) update price labels and per-kg rates live.
  - Full **Today's Fair Market Price List** table with inline `+ Add` buttons.
  - **17 Curated Cuts:** Chicken (`₹149–₹229 / 500g`), Fish & Seafood (`₹199–₹449 / 500g`, Tiger Prawns `₹329 / 250g`), Mutton (`₹229–₹479 / 500g`), Value Combos (`₹439`–`₹549`).
- **Complete Dynamic Shopping Flows:** Delivery pincode/city selector, quick-view product modal, wishlist/saved filter, slide-out cart drawer with free delivery above `₹499`, checkout form, order confirmation ticket (`#RC-...`), and `localStorage` Order History.
- **Demo Promo Codes:** `FRESH10` (10% off), `FIRST50` (₹50 off ₹299+), `BONELESS` (₹40 off with boneless cuts).
- **PWA + Native Android APK:** Includes `manifest.json`, offline `sw.js` service worker, and a zero-dependency Android WebView Gradle project in `android/` built automatically by GitHub Actions on every push.
- **Canva Bulk-Create CSV:** `canva-catalog.csv` contains all 17 products ready for Canva template autofill.

---

## Project Structure

```text
redcut-meats/
├── index.html                  # Storefront layout & PWA registration
├── styles.css                  # 2D tangerine-red, white & solid black design system
├── data.js                     # 17 meat cuts, prices, cities & promo codes
├── app.js                      # Search, bone/boneless toggles, cart, checkout & orders
├── manifest.json               # Progressive Web App manifest
├── sw.js                       # Offline-ready service worker
├── canva-catalog.csv           # Product CSV for Canva bulk creation
├── assets/                     # Studio food photos, boneless mutton SVGs & app icons
├── docs/screenshots/           # App screenshots shown above
├── android/                    # Pure-Android WebView wrapper project (builds APK)
├── .github/workflows/
│   ├── deploy-pages.yml        # Auto-deploys website to GitHub Pages on push
│   └── build-apk.yml           # Auto-builds & releases Android APK on push
├── .githooks/post-commit       # Auto-pushes to origin/main after every commit
├── setup-auto-push.ps1         # One-time setup for git post-commit auto-push
└── auto-push.ps1               # Live Windows folder watcher (auto-commit & push)
```

---

## Running Locally

Open `index.html` directly in any browser — no build step required. For PWA/Service Worker support locally:

```powershell
# Using Python or VS Code Live Server
python -m http.server 8000
```

---

## Automatic Push to GitHub

Whenever you want local changes to automatically push to this repository:

1. **Install Git** (if not installed yet):
   ```powershell
   winget install Git.Git
   ```
2. **Enable auto-push on every commit (one-time):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\setup-auto-push.ps1
   ```
3. **Or run the live auto-commit & push watcher while editing:**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\auto-push.ps1
   ```
   Every time you save a change (debounced by 5 seconds), it stages, commits, and pushes to `origin/main` — which automatically triggers **both** the GitHub Pages website redeploy **and** a fresh Android APK Release!

---

## Notes on APK Signing

The automated GitHub Actions workflow builds a debug-signed APK (`RedCut-Fresh-Meat.apk`) so you can install it directly on Android devices immediately without storing private signing keys in the repo. For Google Play Store distribution, configure a release keystore in GitHub Secrets and sign the `release` build type in `android/app/build.gradle`.
