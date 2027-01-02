/* ==========================================================================
   Rasila Meat Dynamic Storefront Engine
   Pure Vanilla JS + localStorage persistence. Static, zero scroll-jacking.
   ========================================================================== */

(() => {
  "use strict";

  const { categories, cities, promoCodes, products } = window.REDCUT_DATA;
  const FREE_DELIVERY_THRESHOLD = 499;
  const DELIVERY_FEE = 29;
  const PACKAGING_FEE = 10;
  const STORAGE_KEYS = {
    cart: "redcut_cart_v1",
    saved: "redcut_saved_v1",
    orders: "redcut_orders_v1",
    location: "redcut_location_v1",
    promo: "redcut_promo_v1"
  };

  // ---------- Utility Helpers ----------
  const productById = new Map(products.map((p) => [p.id, p]));

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  function formatINR(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function boneLabelText(boneType) {
    if (boneType === "bone-in") return "◆ WITH BONE";
    if (boneType === "boneless") return "● BONELESS";
    return "◈ BONE + BONELESS";
  }

  function boneShortLabel(boneType) {
    if (boneType === "bone-in") return "With Bone";
    if (boneType === "boneless") return "Boneless";
    return "Mixed";
  }

  function getWeightObj(product, grams) {
    return (
      product.weights.find((w) => w.grams === grams) ||
      product.weights.find((w) => w.grams === product.defaultWeight) ||
      product.weights[0]
    );
  }

  function getDiscountPercent(w) {
    if (!w || !w.mrp || w.mrp <= w.price) return 0;
    return Math.round(((w.mrp - w.price) / w.mrp) * 100);
  }

  function getPerKgRate(w) {
    return Math.round((w.price / w.grams) * 1000);
  }

  // ---------- Application State ----------
  const state = {
    category: "all",
    globalBone: "all", // 'all' | 'bone-in' | 'boneless'
    sectionBone: {
      chicken: "all",
      specials: "all",
      combos: "all"
    },
    sheetBone: "all",
    sort: "featured",
    search: "",
    maxPrice: null,
    savedOnly: false,
    selectedWeights: {}, // productId -> grams
    cart: loadJSON(STORAGE_KEYS.cart, []).filter((c) => productById.has(c.id)),
    saved: loadJSON(STORAGE_KEYS.saved, []).filter((id) => productById.has(id)),
    orders: loadJSON(STORAGE_KEYS.orders, []), // [{ orderId, date, items, totals, customer, slot, payment }]
    location: loadJSON(STORAGE_KEYS.location, cities[0]),
    promoCode: loadJSON(STORAGE_KEYS.promo, null),
    dropdownActiveIdx: -1
  };

  // ---------- DOM Cache ----------
  const el = {
    headerCity: document.getElementById("header-city"),
    headerEta: document.getElementById("header-eta"),
    savedCount: document.getElementById("saved-count"),
    ordersCount: document.getElementById("orders-count"),
    headerCartTotal: document.getElementById("header-cart-total"),
    headerCartCount: document.getElementById("header-cart-count"),
    searchInput: document.getElementById("search-input"),
    searchForm: document.getElementById("search-form"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    searchDropdown: document.getElementById("search-dropdown"),
    searchWrap: document.getElementById("search-wrap"),
    globalCountBadge: document.getElementById("global-count-badge"),
    sortSelect: document.getElementById("sort-select"),
    savedOnlyToggle: document.getElementById("saved-only-toggle"),
    openSavedBtn: document.getElementById("open-saved-btn"),
    searchStatusBand: document.getElementById("search-status-band"),
    searchStatusText: document.getElementById("search-status-text"),
    showOppositeBoneBtn: document.getElementById("show-opposite-bone-btn"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    catalogSections: document.getElementById("catalog-sections"),
    priceTableBody: document.getElementById("price-table-body"),
    overlay: document.getElementById("overlay"),
    productModal: document.getElementById("product-modal"),
    productModalBody: document.getElementById("product-modal-body"),
    locationModal: document.getElementById("location-modal"),
    pincodeForm: document.getElementById("pincode-form"),
    pincodeInput: document.getElementById("pincode-input"),
    pincodeFeedback: document.getElementById("pincode-feedback"),
    cityPresetsGrid: document.getElementById("city-presets-grid"),
    ordersModal: document.getElementById("orders-modal"),
    ordersListBody: document.getElementById("orders-list-body"),
    cartDrawer: document.getElementById("cart-drawer"),
    freeDeliveryBar: document.getElementById("free-delivery-bar"),
    cartItemsView: document.getElementById("cart-items-view"),
    checkoutView: document.getElementById("checkout-view"),
    confirmationView: document.getElementById("confirmation-view"),
    cartDrawerFooter: document.getElementById("cart-drawer-footer"),
    checkoutForm: document.getElementById("checkout-form"),
    checkoutTotalBox: document.getElementById("checkout-total-box"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  // ---------- Search & Filtering Logic ----------
  function matchesSearch(product, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = [
      product.name,
      product.category,
      product.cutStyle,
      product.description,
      product.bestFor,
      product.boneType === "bone-in" ? "with bone bone-in bone" : product.boneType === "boneless" ? "boneless no bone zero bone" : "mixed combo bone boneless",
      ...product.tags
    ].join(" ").toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  }

  function getSelectedGrams(product) {
    return state.selectedWeights[product.id] || product.defaultWeight;
  }

  function sortProducts(list) {
    const arr = list.slice();
    switch (state.sort) {
      case "price-asc":
        arr.sort((a, b) => getWeightObj(a, getSelectedGrams(a)).price - getWeightObj(b, getSelectedGrams(b)).price);
        break;
      case "price-desc":
        arr.sort((a, b) => getWeightObj(b, getSelectedGrams(b)).price - getWeightObj(a, getSelectedGrams(a)).price);
        break;
      case "discount-desc":
        arr.sort((a, b) => getDiscountPercent(getWeightObj(b, getSelectedGrams(b))) - getDiscountPercent(getWeightObj(a, getSelectedGrams(a))));
        break;
      case "protein-desc":
        arr.sort((a, b) => b.proteinPer100g - a.proteinPer100g);
        break;
      default:
        break;
    }
    return arr;
  }

  function passesBoneFilter(product, boneMode) {
    if (boneMode === "all") return true;
    return product.boneType === boneMode;
  }

  function passesCommonFilters(product) {
    if (state.savedOnly && !state.saved.includes(product.id)) return false;
    if (state.maxPrice !== null) {
      const def = getWeightObj(product, getSelectedGrams(product));
      if (def.price > state.maxPrice) return false;
    }
    return matchesSearch(product, state.search);
  }

  function getCartQty(id, grams) {
    const entry = state.cart.find((c) => c.id === id && c.grams === grams);
    return entry ? entry.qty : 0;
  }

  function computeCartTotals() {
    let itemCount = 0;
    let subtotal = 0;
    let mrpTotal = 0;
    let hasBoneless = false;

    const lines = state.cart
      .map((entry) => {
        const product = productById.get(entry.id);
        if (!product) return null;
        const w = getWeightObj(product, entry.grams);
        const linePrice = w.price * entry.qty;
        const lineMrp = (w.mrp || w.price) * entry.qty;
        itemCount += entry.qty;
        subtotal += linePrice;
        mrpTotal += lineMrp;
        if (product.boneType === "boneless" || product.boneType === "mixed") {
          hasBoneless = true;
        }
        return { product, w, qty: entry.qty, linePrice, lineMrp };
      })
      .filter(Boolean);

    let promoDiscount = 0;
    let promoError = "";
    let appliedPromo = null;

    if (state.promoCode && promoCodes[state.promoCode]) {
      const p = promoCodes[state.promoCode];
      if (subtotal < p.minSubtotal) {
        promoError = `Add ${formatINR(p.minSubtotal - subtotal)} more to use ${p.code}.`;
      } else if (p.type === "bonelessFlat" && !hasBoneless) {
        promoError = `Add a boneless cut to unlock ${p.code}.`;
      } else {
        appliedPromo = p;
        if (p.type === "percent") {
          promoDiscount = Math.round((subtotal * p.value) / 100);
        } else {
          promoDiscount = Math.min(p.value, subtotal);
        }
      }
    }

    const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const packagingFee = subtotal === 0 ? 0 : PACKAGING_FEE;
    const total = Math.max(0, subtotal - promoDiscount + deliveryFee + packagingFee);
    const catalogSavings = Math.max(0, mrpTotal - subtotal);

    return {
      lines,
      itemCount,
      subtotal,
      mrpTotal,
      catalogSavings,
      promoDiscount,
      promoError,
      appliedPromo,
      deliveryFee,
      packagingFee,
      total
    };
  }

  // ---------- Cart & Wishlist Mutations ----------
  function addToCart(id, grams) {
    const product = productById.get(id);
    if (!product) return;
    const w = getWeightObj(product, grams);
    const existing = state.cart.find((c) => c.id === id && c.grams === w.grams);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id, grams: w.grams, qty: 1 });
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateUI();
    showToast(`Added ${product.name} (${w.label}) · ${formatINR(w.price)}`);
  }

  function updateCartQty(id, grams, delta) {
    const idx = state.cart.findIndex((c) => c.id === id && c.grams === grams);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateUI();
  }

  function removeCartLine(id, grams) {
    state.cart = state.cart.filter((c) => !(c.id === id && c.grams === grams));
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateUI();
  }

  function toggleSaved(id) {
    const idx = state.saved.indexOf(id);
    const p = productById.get(id);
    if (idx === -1) {
      state.saved.push(id);
      if (p) showToast(`Saved ${p.name}`);
    } else {
      state.saved.splice(idx, 1);
      if (p) showToast(`Removed ${p.name} from saved`);
    }
    saveJSON(STORAGE_KEYS.saved, state.saved);
    updateUI();
  }

  // ---------- Card Rendering ----------
  function renderProductCard(product) {
    const activeGrams = getSelectedGrams(product);
    const w = getWeightObj(product, activeGrams);
    const disc = getDiscountPercent(w);
    const perKg = getPerKgRate(w);
    const qty = getCartQty(product.id, w.grams);
    const isSaved = state.saved.includes(product.id);
    const boneClass = product.boneType === "boneless" ? "label-black label-black--red-dot" : "label-black";

    const weightButtons = product.weights.length > 1
      ? product.weights
          .map(
            (opt) =>
              `<button type="button" class="weight-btn ${opt.grams === w.grams ? "is-active" : ""}" data-weight-id="${product.id}" data-grams="${opt.grams}" aria-pressed="${opt.grams === w.grams}">${escapeHTML(opt.label)}</button>`
          )
          .join("")
      : `<span class="label-black label-black--sm">${escapeHTML(w.label)}</span>`;

    const actionControl = qty > 0
      ? `<div class="qty-stepper" role="group" aria-label="Quantity for ${escapeHTML(product.name)}">
           <button type="button" data-qty-id="${product.id}" data-grams="${w.grams}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
           <span>${qty}</span>
           <button type="button" data-qty-id="${product.id}" data-grams="${w.grams}" data-delta="1" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="add-btn" data-add-id="${product.id}" data-grams="${w.grams}">+ ADD</button>`;

    const pairBtn = product.pairId && productById.has(product.pairId)
      ? `<button type="button" class="pair-link" data-open-id="${product.pairId}">Switch to ${escapeHTML(product.pairLabel)} &rarr;</button>`
      : "";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media" data-open-id="${product.id}" role="button" tabindex="0" aria-label="View details for ${escapeHTML(product.name)}">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)} (${escapeHTML(boneShortLabel(product.boneType))})" class="product-card__img" loading="lazy" width="400" height="300" />
          <div class="card-badge-top-left">
            <span class="${boneClass}">${boneLabelText(product.boneType)}</span>
            ${product.badge ? `<span class="label-black label-black--sm">${escapeHTML(product.badge)}</span>` : ""}
          </div>
          <button type="button" class="wish-btn ${isSaved ? "is-saved" : ""}" data-wish-id="${product.id}" aria-label="${isSaved ? "Remove from saved" : "Save cut"}" aria-pressed="${isSaved}">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 20s-7.5-4.7-9.2-9C1.6 7.8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.4 0 5.4 3.3 4.2 6.5-1.7 4.3-9.2 9-9.2 9z" />
            </svg>
          </button>
          ${disc > 0 ? `<div class="card-badge-bottom-left"><span class="label-black label-black--sm">${disc}% OFF</span></div>` : ""}
        </div>

        <div class="product-card__body">
          <div class="card-meta-row">
            <span>${escapeHTML(product.cutStyle)}</span>
            <span class="protein-note">${product.proteinPer100g}g protein / 100g</span>
          </div>
          <h3 class="product-card__title" data-open-id="${product.id}">${escapeHTML(product.name)}</h3>
          <p class="product-card__desc">${escapeHTML(product.piecesInfo)}</p>
          ${pairBtn}
          <div class="weight-row" role="group" aria-label="Pack weight options">${weightButtons}</div>

          <div class="product-card__footer">
            <div class="price-stack">
              <div class="price-label-black">
                <strong>${formatINR(w.price)}</strong>
                <span>/ ${escapeHTML(w.label)}</span>
              </div>
              <div class="price-sub">
                ${w.mrp > w.price ? `<span class="mrp">${formatINR(w.mrp)}</span>` : ""}
                <span class="unit-rate">${formatINR(perKg)}/kg</span>
              </div>
            </div>
            ${actionControl}
          </div>
        </div>
      </article>
    `;
  }

  // ---------- Render Main Catalog Sections ----------
  function renderCatalog() {
    const visibleCategories =
      state.category === "all"
        ? categories
        : categories.filter((c) => c.id === state.category);

    let totalRendered = 0;
    const isFiltered = Boolean(
      state.search.trim() ||
      state.globalBone !== "all" ||
      state.category !== "all" ||
      state.maxPrice !== null ||
      state.savedOnly
    );

    const sectionsHTML = [];

    visibleCategories.forEach((cat, idx) => {
      const catAll = products.filter((p) => p.category === cat.id && passesCommonFilters(p));
      const effectiveBone = state.globalBone !== "all" ? state.globalBone : state.sectionBone[cat.id];
      const boneInCount = catAll.filter((p) => p.boneType === "bone-in").length;
      const bonelessCount = catAll.filter((p) => p.boneType === "boneless").length;
      const filtered = sortProducts(catAll.filter((p) => passesBoneFilter(p, effectiveBone)));

      // When actively searching/filtering globally, hide empty sections so results stay crisp
      if (isFiltered && filtered.length === 0) return;

      totalRendered += filtered.length;
      const tintedClass = idx % 2 === 1 ? "catalog-section catalog-section--tinted" : "catalog-section";

      // Section inline Bone / Boneless selector buttons
      const showBoneOption = cat.id !== "combos" || boneInCount > 0;
      const toggleButtons = `
        <div class="section-bone-bar" role="group" aria-label="Filter ${escapeHTML(cat.title)} by bone or boneless">
          <button type="button" class="section-bone-btn ${effectiveBone === "all" ? "is-active" : ""}" data-sec-cat="${cat.id}" data-sec-bone="all" aria-pressed="${effectiveBone === "all"}">All (${catAll.length})</button>
          ${showBoneOption ? `<button type="button" class="section-bone-btn ${effectiveBone === "bone-in" ? "is-active" : ""}" data-sec-cat="${cat.id}" data-sec-bone="bone-in" aria-pressed="${effectiveBone === "bone-in"}">With Bone (${boneInCount})</button>` : ""}
          <button type="button" class="section-bone-btn ${effectiveBone === "boneless" ? "is-active" : ""}" data-sec-cat="${cat.id}" data-sec-bone="boneless" aria-pressed="${effectiveBone === "boneless"}">Boneless (${bonelessCount})</button>
        </div>
      `;

      const gridClass =
        filtered.length === 2
          ? "product-grid product-grid--2"
          : filtered.length === 3 || filtered.length === 5 || filtered.length === 6
            ? "product-grid product-grid--3"
            : "product-grid";

      const bodyHTML = filtered.length > 0
        ? `<div class="${gridClass}">${filtered.map(renderProductCard).join("")}</div>`
        : `<div class="empty-state">
             <h3>No ${escapeHTML(boneShortLabel(effectiveBone).toLowerCase())} cuts in ${escapeHTML(cat.title)}</h3>
             <p>Switch back to All cuts in this section to see available packs.</p>
             <button type="button" class="btn btn-black btn-sm" data-sec-cat="${cat.id}" data-sec-bone="all">Show All ${escapeHTML(cat.title)}</button>
           </div>`;

      sectionsHTML.push(`
        <section class="${tintedClass}" id="section-${cat.id}" aria-labelledby="heading-${cat.id}">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="section-head__kicker">
                  <span class="label-black">${escapeHTML(cat.kicker)}</span>
                  ${effectiveBone !== "all" ? `<span class="label-black">${escapeHTML(boneShortLabel(effectiveBone).toUpperCase())} ONLY</span>` : ""}
                </div>
                <h2 id="heading-${cat.id}">${escapeHTML(cat.title)}</h2>
                <p class="section-sub">${escapeHTML(cat.subtitle)}</p>
              </div>
              ${toggleButtons}
            </div>
            ${bodyHTML}
          </div>
        </section>
      `);
    });

    if (sectionsHTML.length === 0) {
      const hintQuery = state.search.trim() ? ` for “${escapeHTML(state.search.trim())}”` : "";
      el.catalogSections.innerHTML = `
        <section class="catalog-section">
          <div class="container">
            <div class="empty-state">
              <span class="label-black">0 MATCHES</span>
              <h3 style="margin-top:10px;">No meat cuts found${hintQuery}</h3>
              <p>Try searching for “chicken”, “roasted goat head”, “paaya/khurawde”, “keema”, “bone”, or “boneless”, or reset your active filters.</p>
              <div class="empty-state__actions">
                <button type="button" class="btn btn-tangerine" id="empty-reset-btn">Reset Filters &amp; Show All</button>
              </div>
            </div>
          </div>
        </section>
      `;
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
    } else {
      el.catalogSections.innerHTML = sectionsHTML.join("");
    }

    el.globalCountBadge.textContent = `${totalRendered} ${totalRendered === 1 ? "CUT" : "CUTS"}`;
    renderSearchStatusBand(totalRendered, isFiltered);
  }

  function renderSearchStatusBand(totalRendered, isFiltered) {
    if (!isFiltered) {
      el.searchStatusBand.hidden = true;
      return;
    }

    const parts = [];
    if (state.search.trim()) parts.push(`search “${escapeHTML(state.search.trim())}”`);
    if (state.category !== "all") {
      const cat = categories.find((c) => c.id === state.category);
      if (cat) parts.push(escapeHTML(cat.title));
    }
    if (state.globalBone !== "all") parts.push(escapeHTML(boneShortLabel(state.globalBone)));
    if (state.maxPrice !== null) parts.push(`under ${formatINR(state.maxPrice)}`);
    if (state.savedOnly) parts.push("Saved Only");

    el.searchStatusText.innerHTML = `Showing <strong>${totalRendered}</strong> matching ${totalRendered === 1 ? "cut" : "cuts"} for ${parts.join(" · ")}`;

    // Smart notice if matches exist in the opposite bone filter!
    if (state.globalBone !== "all") {
      const otherBone = state.globalBone === "bone-in" ? "boneless" : "bone-in";
      const otherCount = products.filter(
        (p) =>
          (state.category === "all" || p.category === state.category) &&
          passesCommonFilters(p) &&
          p.boneType === otherBone
      ).length;
      if (otherCount > 0) {
        el.showOppositeBoneBtn.textContent = `View ${otherCount} ${boneShortLabel(otherBone)} match${otherCount === 1 ? "" : "es"}`;
        el.showOppositeBoneBtn.dataset.targetBone = otherBone;
        el.showOppositeBoneBtn.hidden = false;
      } else {
        el.showOppositeBoneBtn.hidden = true;
      }
    } else {
      el.showOppositeBoneBtn.hidden = true;
    }

    el.searchStatusBand.hidden = false;
  }

  // ---------- Render Price Sheet Table ----------
  function renderPriceTable() {
    const filtered = products.filter((p) => passesBoneFilter(p, state.sheetBone));
    el.priceTableBody.innerHTML = filtered
      .map((p) => {
        const w = getWeightObj(p, p.defaultWeight);
        const perKg = getPerKgRate(w);
        const cat = categories.find((c) => c.id === p.category);
        return `
          <tr>
            <td><strong>${escapeHTML(p.name)}</strong></td>
            <td>${escapeHTML(cat ? cat.title.replace("Fresh Farm ", "").replace("Roasted Goat Head & Goat Leg (Paaya/Khurawde)", "Goat Head & Paaya/Khurawde") : p.category)}</td>
            <td><span class="label-black label-black--sm">${escapeHTML(boneShortLabel(p.boneType))}</span></td>
            <td>${escapeHTML(w.label)}</td>
            <td><span class="table-price-pill">${formatINR(w.price)}</span></td>
            <td>${formatINR(perKg)}/kg</td>
            <td><button type="button" class="btn btn-tangerine btn-sm" data-add-id="${p.id}" data-grams="${w.grams}">+ Add</button></td>
          </tr>
        `;
      })
      .join("");
  }

  // ---------- Render Search Dropdown ----------
  function renderSearchDropdown(forceOpen = false) {
    const q = state.search.trim();
    const shouldShow = forceOpen || (document.activeElement === el.searchInput && q.length >= 0);
    if (!shouldShow) {
      el.searchDropdown.hidden = true;
      el.searchInput.setAttribute("aria-expanded", "false");
      return;
    }

    el.searchInput.setAttribute("aria-expanded", "true");
    el.searchDropdown.hidden = false;
    state.dropdownActiveIdx = -1;

    if (!q) {
      const popular = ["Boneless Chicken", "Curry Cut", "Roasted Goat Head", "Paaya/Khurawde", "Chicken Keema", "Biryani Cut", "With Bone", "Boneless"];
      el.searchDropdown.innerHTML = `
        <div class="search-dd__head">
          <span>Popular Searches</span>
          <span>Click any tag</span>
        </div>
        <div class="search-dd__chips">
          ${popular.map((term) => `<button type="button" class="quick-tag" data-dd-term="${escapeHTML(term)}">${escapeHTML(term)}</button>`).join("")}
        </div>
      `;
      return;
    }

    const matches = products.filter((p) => matchesSearch(p, q)).slice(0, 7);
    if (matches.length === 0) {
      el.searchDropdown.innerHTML = `
        <div class="search-dd__empty">
          <strong>No cuts match “${escapeHTML(q)}”.</strong><br />
          Try: chicken, roasted goat head, paaya/khurawde, boneless, bone, biryani, or keema.
        </div>
      `;
      return;
    }

    el.searchDropdown.innerHTML = `
      <div class="search-dd__head">
        <span>${matches.length}${matches.length === 7 ? "+" : ""} Matching Cuts</span>
        <span>Press Enter to filter page</span>
      </div>
      ${matches
        .map((p) => {
          const w = getWeightObj(p, getSelectedGrams(p));
          return `
            <div class="search-dd__item" role="option" data-dd-id="${p.id}">
              <img src="${escapeHTML(p.image)}" alt="" class="search-dd__thumb" />
              <div class="search-dd__info" data-open-id="${p.id}">
                <div class="search-dd__title">${escapeHTML(p.name)}</div>
                <div class="search-dd__meta">
                  <span class="label-black label-black--sm">${escapeHTML(boneShortLabel(p.boneType))}</span>
                  <span>${escapeHTML(w.label)}</span>
                </div>
              </div>
              <div class="search-dd__price">
                <span class="table-price-pill">${formatINR(w.price)}</span>
                <button type="button" class="btn btn-tangerine btn-sm" data-add-id="${p.id}" data-grams="${w.grams}">+ Add</button>
              </div>
            </div>
          `;
        })
        .join("")}
    `;
  }

  // ---------- Header & Active Filter Sync ----------
  function syncControlsUI() {
    el.headerCity.textContent = `${state.location.city} · ${state.location.pincode}`;
    el.headerEta.textContent = state.location.eta;
    el.savedCount.textContent = String(state.saved.length);
    el.ordersCount.textContent = String(state.orders.length);

    const totals = computeCartTotals();
    el.headerCartTotal.textContent = formatINR(totals.total);
    el.headerCartCount.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"}`;

    el.searchClearBtn.hidden = !state.search;
    el.sortSelect.value = state.sort;
    el.savedOnlyToggle.classList.toggle("is-active", state.savedOnly);
    el.savedOnlyToggle.setAttribute("aria-pressed", String(state.savedOnly));
    el.openSavedBtn.classList.toggle("is-active", state.savedOnly);

    document.querySelectorAll(".cat-pill").forEach((btn) => {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".bone-btn").forEach((btn) => {
      const active = btn.dataset.bone === state.globalBone;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".sheet-filter-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sheetBone === state.sheetBone);
    });

    document.querySelectorAll(".quick-tag[data-max-price]").forEach((btn) => {
      btn.classList.toggle("is-active", state.maxPrice === Number(btn.dataset.maxPrice));
    });
  }

  function renderCartDrawer() {
    const totals = computeCartTotals();

    // Free Delivery Progress Strip
    if (totals.subtotal >= FREE_DELIVERY_THRESHOLD) {
      el.freeDeliveryBar.innerHTML = `
        <div>FREE Chilled Delivery unlocked! (Orders ₹${FREE_DELIVERY_THRESHOLD}+)</div>
        <div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>
      `;
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - totals.subtotal;
      const pct = Math.min(100, Math.round((totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100));
      el.freeDeliveryBar.innerHTML = `
        <div>Add <strong>${formatINR(remaining)}</strong> more for <strong>FREE Delivery</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    }

    if (totals.lines.length === 0) {
      el.cartItemsView.innerHTML = `
        <div class="empty-state" style="margin-top:20px;">
          <span class="label-black">EMPTY BASKET</span>
          <h3 style="margin-top:10px;">Your meat basket is empty</h3>
          <p>Browse our fresh chicken, roasted goat head, and paaya/khurawde cuts — pick With Bone or Boneless.</p>
          <button type="button" class="btn btn-tangerine btn-sm" id="empty-cart-shop-btn">Start Shopping</button>
        </div>
      `;
      const btn = document.getElementById("empty-cart-shop-btn");
      if (btn) btn.addEventListener("click", closeAllOverlays);
      el.cartDrawerFooter.innerHTML = "";
      el.cartDrawerFooter.hidden = true;
      return;
    }

    const linesHTML = totals.lines
      .map(
        ({ product, w, qty, linePrice }) => `
          <div class="cart-item">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" class="cart-item__img" />
            <div class="cart-item__info">
              <div class="cart-item__title">${escapeHTML(product.name)}</div>
              <div class="cart-item__meta">
                <span class="label-black label-black--sm">${escapeHTML(boneShortLabel(product.boneType))}</span>
                <span>${escapeHTML(w.label)}</span>
                <span>&bull; ${formatINR(w.price)} each</span>
              </div>
              <div class="cart-item__bottom">
                <div class="qty-stepper">
                  <button type="button" data-qty-id="${product.id}" data-grams="${w.grams}" data-delta="-1" aria-label="Decrease">&minus;</button>
                  <span>${qty}</span>
                  <button type="button" data-qty-id="${product.id}" data-grams="${w.grams}" data-delta="1" aria-label="Increase">+</button>
                </div>
                <div style="text-align:right;">
                  <strong style="font-family:var(--font-display);font-size:15px;">${formatINR(linePrice)}</strong><br/>
                  <button type="button" class="cart-remove-btn" data-remove-id="${product.id}" data-grams="${w.grams}">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    const promoSection = `
      <div class="promo-box">
        <form class="promo-form" id="promo-form">
          <label for="promo-input" class="sr-only">Promo code</label>
          <input type="text" id="promo-input" placeholder="PROMO CODE" value="${escapeHTML(state.promoCode || "")}" />
          <button type="submit" class="btn btn-black btn-sm">APPLY</button>
          ${state.promoCode ? `<button type="button" class="btn btn-white btn-sm" id="remove-promo-btn">Clear</button>` : ""}
        </form>
        <div class="promo-chips">
          <button type="button" class="promo-chip" data-promo-code="FRESH10">FRESH10 (10% OFF)</button>
          <button type="button" class="promo-chip" data-promo-code="FIRST50">FIRST50 (₹50 OFF)</button>
          <button type="button" class="promo-chip" data-promo-code="BONELESS">BONELESS (₹40 OFF)</button>
        </div>
        ${
          totals.appliedPromo
            ? `<p class="promo-msg" style="color:var(--success);">✓ ${escapeHTML(totals.appliedPromo.code)} applied (${escapeHTML(totals.appliedPromo.label)})</p>`
            : totals.promoError
              ? `<p class="promo-msg" style="color:var(--red-dark);">${escapeHTML(totals.promoError)}</p>`
              : ""
        }
      </div>
    `;

    el.cartItemsView.innerHTML = linesHTML + promoSection;

    el.cartDrawerFooter.hidden = el.checkoutView.hidden === false || el.confirmationView.hidden === false;
    el.cartDrawerFooter.innerHTML = `
      <div class="bill-rows">
        <div class="bill-row"><span>Item Subtotal (${totals.itemCount})</span><strong>${formatINR(totals.subtotal)}</strong></div>
        ${totals.catalogSavings > 0 ? `<div class="bill-row bill-row--discount"><span>Pack Savings</span><span>&minus;${formatINR(totals.catalogSavings)}</span></div>` : ""}
        ${totals.promoDiscount > 0 ? `<div class="bill-row bill-row--discount"><span>Promo (${escapeHTML(totals.appliedPromo.code)})</span><span>&minus;${formatINR(totals.promoDiscount)}</span></div>` : ""}
        <div class="bill-row"><span>Chilled Delivery</span><strong>${totals.deliveryFee === 0 ? "FREE" : formatINR(totals.deliveryFee)}</strong></div>
        <div class="bill-row"><span>Ice-Pack &amp; Hygiene Box</span><strong>${formatINR(totals.packagingFee)}</strong></div>
        <div class="bill-row bill-row--total"><span>To Pay</span><span>${formatINR(totals.total)}</span></div>
      </div>
      <button type="button" class="btn btn-tangerine btn-block" id="proceed-checkout-btn">PROCEED TO CHECKOUT &rarr;</button>
    `;

    el.checkoutTotalBox.innerHTML = `<span>Total Payable</span><span>${formatINR(totals.total)}</span>`;

    // Bind dynamic promo/checkout listeners inside drawer
    const promoForm = document.getElementById("promo-form");
    if (promoForm) {
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("promo-input").value.trim().toUpperCase();
        applyPromoCode(code);
      });
    }
    const removePromoBtn = document.getElementById("remove-promo-btn");
    if (removePromoBtn) {
      removePromoBtn.addEventListener("click", () => {
        state.promoCode = null;
        saveJSON(STORAGE_KEYS.promo, null);
        renderCartDrawer();
        syncControlsUI();
      });
    }
    const proceedBtn = document.getElementById("proceed-checkout-btn");
    if (proceedBtn) {
      proceedBtn.addEventListener("click", () => {
        el.cartItemsView.hidden = true;
        el.confirmationView.hidden = true;
        el.checkoutView.hidden = false;
        el.cartDrawerFooter.hidden = true;
      });
    }
  }

  function applyPromoCode(raw) {
    const code = raw.trim().toUpperCase();
    if (!code) return;
    if (!promoCodes[code]) {
      showToast(`Invalid promo code: ${code}`);
      return;
    }
    state.promoCode = code;
    saveJSON(STORAGE_KEYS.promo, code);
    updateUI();
    showToast(`Promo ${code} selected`);
  }

  // ---------- Quick View Modal ----------
  function openProductModal(id) {
    const product = productById.get(id);
    if (!product) return;

    const renderModalContent = () => {
      const activeGrams = getSelectedGrams(product);
      const w = getWeightObj(product, activeGrams);
      const perKg = getPerKgRate(w);
      const disc = getDiscountPercent(w);
      const qty = getCartQty(product.id, w.grams);

      const weightBtns = product.weights
        .map(
          (opt) =>
            `<button type="button" class="weight-btn ${opt.grams === w.grams ? "is-active" : ""}" data-qv-grams="${opt.grams}">${escapeHTML(opt.label)} — ${formatINR(opt.price)}</button>`
        )
        .join("");

      const pairSwitch = product.pairId && productById.has(product.pairId)
        ? `<button type="button" class="pair-link" data-open-id="${product.pairId}">Prefer different cut? Switch to ${escapeHTML(product.pairLabel)} &rarr;</button>`
        : "";

      el.productModalBody.innerHTML = `
        <div class="qv-grid">
          <div class="qv-media">
            <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" />
          </div>
          <div class="qv-body">
            <div class="qv-badges">
              <span class="label-black">${boneLabelText(product.boneType)}</span>
              <span class="label-black">${escapeHTML(product.cutStyle)}</span>
              ${disc > 0 ? `<span class="label-black">${disc}% OFF</span>` : ""}
            </div>
            <h2 class="qv-title" id="modal-product-title">${escapeHTML(product.name)}</h2>
            <p class="qv-desc">${escapeHTML(product.description)}</p>
            ${pairSwitch}
            <div class="qv-specs">
              <div class="qv-spec"><strong>${product.proteinPer100g}g</strong><small>Protein/100g</small></div>
              <div class="qv-spec"><strong>${product.caloriesPer100g}</strong><small>kcal/100g</small></div>
              <div class="qv-spec"><strong>${escapeHTML(product.cookTime)}</strong><small>Cook Time</small></div>
            </div>
            <div class="qv-best-for">
              <strong>Pack Info:</strong> ${escapeHTML(product.piecesInfo)}<br />
              <strong>Best For:</strong> ${escapeHTML(product.bestFor)}
            </div>
            <div>
              <span class="field-label" style="margin-bottom:6px;">Select Weight</span>
              <div class="weight-row">${weightBtns}</div>
            </div>
            <div class="qv-actions">
              <div class="price-stack">
                <div class="price-label-black"><strong>${formatINR(w.price)}</strong><span>/ ${escapeHTML(w.label)}</span></div>
                <div class="price-sub">
                  ${w.mrp > w.price ? `<span class="mrp">${formatINR(w.mrp)}</span>` : ""}
                  <span class="unit-rate">${formatINR(perKg)}/kg</span>
                </div>
              </div>
              ${
                qty > 0
                  ? `<div class="qty-stepper">
                       <button type="button" data-qv-qty="-1" aria-label="Decrease">&minus;</button>
                       <span>${qty}</span>
                       <button type="button" data-qv-qty="1" aria-label="Increase">+</button>
                     </div>`
                  : `<button type="button" class="btn btn-tangerine" id="qv-add-btn">+ ADD TO CART</button>`
              }
            </div>
          </div>
        </div>
      `;

      el.productModalBody.querySelectorAll("[data-qv-grams]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedWeights[product.id] = Number(btn.dataset.qvGrams);
          updateUI();
          renderModalContent();
        });
      });

      const addBtn = document.getElementById("qv-add-btn");
      if (addBtn) {
        addBtn.addEventListener("click", () => {
          addToCart(product.id, w.grams);
          renderModalContent();
        });
      }

      el.productModalBody.querySelectorAll("[data-qv-qty]").forEach((btn) => {
        btn.addEventListener("click", () => {
          updateCartQty(product.id, w.grams, Number(btn.dataset.qvQty));
          renderModalContent();
        });
      });
    };

    renderModalContent();
    showOverlayModal(el.productModal);
  }

  // ---------- Location & Orders Modals ----------
  function renderCityPresets() {
    el.cityPresetsGrid.innerHTML = cities
      .map(
        (c) =>
          `<button type="button" class="city-preset-btn" data-city-pin="${c.pincode}"><strong>${escapeHTML(c.city)}</strong><small>${c.pincode} &bull; ${escapeHTML(c.eta)}</small></button>`
      )
      .join("");
  }

  function openOrdersModal() {
    if (state.orders.length === 0) {
      el.ordersListBody.innerHTML = `
        <div class="empty-state" style="margin-top:12px;">
          <h3>No orders placed yet</h3>
          <p>Place an order from your cart to track it right here.</p>
        </div>
      `;
    } else {
      el.ordersListBody.innerHTML = state.orders
        .map(
          (o) => `
            <article class="order-card">
              <div class="order-card__head">
                <div>
                  <span class="label-black">${escapeHTML(o.orderId)}</span>
                  <span style="font-size:12px;color:var(--muted);margin-left:8px;">${escapeHTML(o.date)}</span>
                </div>
                <span class="table-price-pill">${formatINR(o.total)}</span>
              </div>
              <div class="order-card__items">
                ${o.items.map((it) => `<div><strong>${it.qty}&times;</strong> ${escapeHTML(it.name)} (${escapeHTML(it.bone)} · ${escapeHTML(it.label)}) — ${formatINR(it.linePrice)}</div>`).join("")}
              </div>
              <div style="font-size:12px;color:var(--muted);">
                Slot: <strong>${escapeHTML(o.slot)}</strong> &bull; Payment: <strong>${escapeHTML(o.payment)}</strong> &bull; To: ${escapeHTML(o.customer.name)} (${escapeHTML(o.city)})
              </div>
            </article>
          `
        )
        .join("");
    }
    showOverlayModal(el.ordersModal);
  }

  function showOverlayModal(targetEl) {
    closeAllOverlays();
    el.overlay.hidden = false;
    targetEl.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeAllOverlays() {
    el.overlay.hidden = true;
    el.productModal.hidden = true;
    el.locationModal.hidden = true;
    el.ordersModal.hidden = true;
    el.cartDrawer.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function openCartDrawer() {
    el.cartItemsView.hidden = false;
    el.checkoutView.hidden = true;
    el.confirmationView.hidden = true;
    renderCartDrawer();
    showOverlayModal(el.cartDrawer);
  }

  // ---------- Filter Reset & Section Jumps ----------
  function resetFilters() {
    state.category = "all";
    state.globalBone = "all";
    state.sectionBone = { chicken: "all", specials: "all", combos: "all" };
    state.search = "";
    state.maxPrice = null;
    state.savedOnly = false;
    state.sort = "featured";
    el.searchInput.value = "";
    updateUI();
  }

  function jumpToCatalog(anchorId = "catalog-start") {
    const target = document.getElementById(anchorId);
    if (target) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }

  // ---------- Full UI Refresh ----------
  function updateUI() {
    syncControlsUI();
    renderCatalog();
    renderPriceTable();
    if (!el.cartDrawer.hidden) {
      renderCartDrawer();
    }
  }

  // ---------- Event Bindings ----------
  function bindEvents() {
    // Search input live filtering
    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      updateUI();
      renderSearchDropdown(true);
    });

    el.searchInput.addEventListener("focus", () => {
      renderSearchDropdown(true);
    });

    el.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        el.searchDropdown.hidden = true;
        el.searchInput.setAttribute("aria-expanded", "false");
        return;
      }
      const items = [...el.searchDropdown.querySelectorAll(".search-dd__item")];
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.dropdownActiveIdx = (state.dropdownActiveIdx + 1) % items.length;
        items.forEach((n, i) => n.classList.toggle("is-active", i === state.dropdownActiveIdx));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.dropdownActiveIdx = (state.dropdownActiveIdx - 1 + items.length) % items.length;
        items.forEach((n, i) => n.classList.toggle("is-active", i === state.dropdownActiveIdx));
      } else if (e.key === "Enter" && state.dropdownActiveIdx >= 0) {
        e.preventDefault();
        const activeId = items[state.dropdownActiveIdx].dataset.ddId;
        el.searchDropdown.hidden = true;
        openProductModal(activeId);
      }
    });

    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.search = el.searchInput.value;
      el.searchDropdown.hidden = true;
      el.searchInput.setAttribute("aria-expanded", "false");
      updateUI();
      jumpToCatalog("catalog-start");
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.search = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      updateUI();
      renderSearchDropdown(true);
    });

    // Close search dropdown on outside click
    document.addEventListener("click", (e) => {
      if (!el.searchWrap.contains(e.target)) {
        el.searchDropdown.hidden = true;
        el.searchInput.setAttribute("aria-expanded", "false");
      }
    });

    // Global Category pills
    document.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        updateUI();
      });
    });

    // Global Bone/Boneless toggle
    document.querySelectorAll(".bone-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.globalBone = btn.dataset.bone;
        updateUI();
      });
    });

    // Quick search tags
    document.querySelectorAll(".quick-tag[data-search-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const term = btn.dataset.searchTerm;
        state.search = term;
        state.maxPrice = null;
        el.searchInput.value = term;
        updateUI();
        jumpToCatalog("catalog-start");
      });
    });

    document.querySelectorAll(".quick-tag[data-max-price]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.maxPrice);
        state.maxPrice = state.maxPrice === val ? null : val;
        updateUI();
      });
    });

    // Sort & Saved toggles
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      updateUI();
    });

    const toggleSavedOnly = () => {
      state.savedOnly = !state.savedOnly;
      updateUI();
      if (state.savedOnly) jumpToCatalog("catalog-start");
    };
    el.savedOnlyToggle.addEventListener("click", toggleSavedOnly);
    el.openSavedBtn.addEventListener("click", toggleSavedOnly);

    // Search status actions
    el.resetFiltersBtn.addEventListener("click", resetFilters);
    el.showOppositeBoneBtn.addEventListener("click", () => {
      state.globalBone = el.showOppositeBoneBtn.dataset.targetBone || "all";
      updateUI();
    });

    // Hero & Buyer's Guide shortcut buttons
    document.getElementById("hero-bone-btn").addEventListener("click", () => {
      state.category = "all";
      state.globalBone = "bone-in";
      updateUI();
      jumpToCatalog("catalog-start");
    });
    document.getElementById("hero-boneless-btn").addEventListener("click", () => {
      state.category = "all";
      state.globalBone = "boneless";
      updateUI();
      jumpToCatalog("catalog-start");
    });
    document.getElementById("guide-bone-btn").addEventListener("click", () => {
      state.category = "all";
      state.globalBone = "bone-in";
      updateUI();
      jumpToCatalog("catalog-start");
    });
    document.getElementById("guide-boneless-btn").addEventListener("click", () => {
      state.category = "all";
      state.globalBone = "boneless";
      updateUI();
      jumpToCatalog("catalog-start");
    });

    // Price sheet filter tabs
    document.querySelectorAll(".sheet-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sheetBone = btn.dataset.sheetBone;
        syncControlsUI();
        renderPriceTable();
      });
    });

    // Footer shortcuts
    document.querySelectorAll("[data-footer-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.footerCat;
        state.globalBone = "all";
        updateUI();
        jumpToCatalog("catalog-start");
      });
    });
    document.querySelectorAll("[data-footer-bone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = "all";
        state.globalBone = btn.dataset.footerBone;
        updateUI();
        jumpToCatalog("catalog-start");
      });
    });

    // Header modals & cart drawer buttons
    document.getElementById("open-location-btn").addEventListener("click", () => {
      el.pincodeInput.value = state.location.pincode;
      el.pincodeFeedback.textContent = "";
      showOverlayModal(el.locationModal);
    });
    document.getElementById("open-orders-btn").addEventListener("click", openOrdersModal);
    document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn").addEventListener("click", closeAllOverlays);
    el.overlay.addEventListener("click", closeAllOverlays);

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllOverlays);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    // Delegated clicks inside entire document for dynamic cards, dropdown, cart, table
    document.addEventListener("click", (e) => {
      const target = e.target.closest("button, [data-open-id]");
      if (!target) return;

      // Search dropdown popular tag
      if (target.dataset.ddTerm) {
        state.search = target.dataset.ddTerm;
        el.searchInput.value = target.dataset.ddTerm;
        el.searchDropdown.hidden = true;
        updateUI();
        jumpToCatalog("catalog-start");
        return;
      }

      // Promo chip
      if (target.dataset.promoCode) {
        applyPromoCode(target.dataset.promoCode);
        return;
      }

      // City preset
      if (target.dataset.cityPin) {
        const picked = cities.find((c) => c.pincode === target.dataset.cityPin);
        if (picked) {
          state.location = picked;
          saveJSON(STORAGE_KEYS.location, picked);
          syncControlsUI();
          closeAllOverlays();
          showToast(`Delivering to ${picked.city} (${picked.eta})`);
        }
        return;
      }

      // Section-level Bone/Boneless switch
      if (target.dataset.secCat && target.dataset.secBone) {
        const secCat = target.dataset.secCat;
        const secBone = target.dataset.secBone;
        // If global bone filter was restricting it, release global filter so section works independently
        if (state.globalBone !== "all" && state.globalBone !== secBone) {
          state.globalBone = "all";
        }
        state.sectionBone[secCat] = secBone;
        updateUI();
        return;
      }

      // Card weight selection
      if (target.dataset.weightId) {
        state.selectedWeights[target.dataset.weightId] = Number(target.dataset.grams);
        updateUI();
        return;
      }

      // Wishlist toggle
      if (target.dataset.wishId) {
        e.stopPropagation();
        toggleSaved(target.dataset.wishId);
        return;
      }

      // Add to cart
      if (target.dataset.addId) {
        e.stopPropagation();
        addToCart(target.dataset.addId, Number(target.dataset.grams));
        return;
      }

      // Qty stepper
      if (target.dataset.qtyId) {
        e.stopPropagation();
        updateCartQty(target.dataset.qtyId, Number(target.dataset.grams), Number(target.dataset.delta));
        return;
      }

      // Remove line from cart
      if (target.dataset.removeId) {
        removeCartLine(target.dataset.removeId, Number(target.dataset.grams));
        return;
      }

      // Open product quick-view modal
      if (target.dataset.openId) {
        el.searchDropdown.hidden = true;
        openProductModal(target.dataset.openId);
      }
    });

    // Keyboard open for card media div
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const media = e.target.closest(".product-card__media[data-open-id]");
        if (media && e.target === media) {
          e.preventDefault();
          openProductModal(media.dataset.openId);
        }
      }
    });

    // Pincode check form
    el.pincodeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pin = el.pincodeInput.value.trim();
      if (!/^\d{6}$/.test(pin)) {
        el.pincodeFeedback.className = "pincode-feedback is-err";
        el.pincodeFeedback.textContent = "Please enter a valid 6-digit Indian pincode.";
        return;
      }
      const match = cities.find((c) => c.pincode === pin);
      const zone = match || {
        city: `Zone ${pin.slice(0, 3)}`,
        pincode: pin,
        eta: "90–120 min delivery",
        hub: "Nearest Chilled Hub"
      };
      state.location = zone;
      saveJSON(STORAGE_KEYS.location, zone);
      syncControlsUI();
      el.pincodeFeedback.className = "pincode-feedback is-ok";
      el.pincodeFeedback.textContent = `✓ Deliverable! ${zone.city} (${zone.pincode}) · ${zone.eta} via ${zone.hub}.`;
      showToast(`Delivery set to ${zone.city} (${pin})`);
    });

    // Back from checkout
    document.getElementById("back-to-cart-btn").addEventListener("click", () => {
      el.checkoutView.hidden = true;
      el.confirmationView.hidden = true;
      el.cartItemsView.hidden = false;
      renderCartDrawer();
    });

    // Checkout submission
    el.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const totals = computeCartTotals();
      if (totals.lines.length === 0) return;

      const name = document.getElementById("cust-name").value.trim();
      const phone = document.getElementById("cust-phone").value.trim();
      const address = document.getElementById("cust-address").value.trim();
      const slot = document.getElementById("cust-slot").value;
      const payment = el.checkoutForm.querySelector('input[name="payment"]:checked').value;

      const orderId = "#RM-" + String(Date.now()).slice(-6);
      const orderRecord = {
        orderId,
        date: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
        city: `${state.location.city} · ${state.location.pincode}`,
        slot,
        payment,
        total: totals.total,
        customer: { name, phone, address },
        items: totals.lines.map((l) => ({
          name: l.product.name,
          bone: boneShortLabel(l.product.boneType),
          label: l.w.label,
          qty: l.qty,
          linePrice: l.linePrice
        }))
      };

      state.orders.unshift(orderRecord);
      state.cart = [];
      state.promoCode = null;
      saveJSON(STORAGE_KEYS.orders, state.orders);
      saveJSON(STORAGE_KEYS.cart, state.cart);
      saveJSON(STORAGE_KEYS.promo, null);

      el.checkoutView.hidden = true;
      el.cartItemsView.hidden = true;
      el.cartDrawerFooter.hidden = true;
      el.confirmationView.hidden = false;
      el.confirmationView.innerHTML = `
        <div class="order-ticket">
          <span class="label-black">ORDER CONFIRMED</span>
          <h3>Thank you, ${escapeHTML(name)}!</h3>
          <p style="font-size:13.5px;color:var(--charcoal);margin-bottom:12px;">
            Your fresh meat order <strong>${escapeHTML(orderId)}</strong> is sent to <strong>${escapeHTML(state.location.hub)}</strong> for cutting and chilled packing.
          </p>
          <div class="bill-rows" style="background:var(--white);padding:10px 12px;border:1.5px solid var(--black);border-radius:4px;">
            <div class="bill-row"><span>Delivery Slot</span><strong>${escapeHTML(slot)}</strong></div>
            <div class="bill-row"><span>Payment</span><strong>${escapeHTML(payment)}</strong></div>
            <div class="bill-row bill-row--total"><span>Total Paid / Due</span><span>${formatINR(orderRecord.total)}</span></div>
          </div>
          <p style="font-size:12px;color:var(--muted);margin:10px 0 14px;">
            Demo storefront note: this order is saved locally in your browser under <strong>Orders</strong>.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-black btn-sm" id="conf-view-orders-btn">View My Orders</button>
            <button type="button" class="btn btn-white btn-sm" id="conf-continue-btn">Continue Shopping</button>
          </div>
        </div>
      `;

      document.getElementById("conf-view-orders-btn").addEventListener("click", openOrdersModal);
      document.getElementById("conf-continue-btn").addEventListener("click", closeAllOverlays);

      el.checkoutForm.reset();
      updateUI();
      showToast(`Order ${orderId} confirmed!`);
    });

    // Newsletter signup
    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newsletter-email");
      const msg = document.getElementById("newsletter-msg");
      if (!input.value.trim()) return;
      msg.textContent = `✓ Subscribed ${input.value.trim()} — use FRESH10 for 10% off today!`;
      input.value = "";
    });
  }

  // ---------- Initialize ----------
  renderCityPresets();
  bindEvents();
  updateUI();
})();
