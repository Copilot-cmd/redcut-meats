/* ==========================================================================
   Rasila Meat Product Catalog, Delivery Zones & Promo Codes
   Categories: Fresh Chicken, Roasted Goat Head & Goat Leg (Paaya/Khurawde), Combos.
   Prices are realistic, fair everyday Indian retail rates (in INR ₹).
   ========================================================================== */

window.REDCUT_DATA = {
  categories: [
    {
      id: "chicken",
      kicker: "01 / CHICKEN",
      title: "Fresh Farm Chicken",
      subtitle: "Antibiotic-free tender poultry, cleaned & trimmed to order. Toggle With Bone or Boneless anytime."
    },
    {
      id: "specials",
      kicker: "02 / GOAT HEAD & PAAYA/KHURAWDE",
      title: "Roasted Goat Head & Goat Leg (Paaya/Khurawde)",
      subtitle: "Flame-roasted goat head (siri) and cleanly scraped goat legs (paaya/khurawde), freshly chopped for rich soups and curries."
    },
    {
      id: "combos",
      kicker: "03 / VALUE COMBOS",
      title: "Chicken Value Combos",
      subtitle: "Curated money-saving packs with bundled discounts — clearly labeled bone-in + boneless or 100% boneless."
    }
  ],

  cities: [
    { city: "Bengaluru", pincode: "560038", eta: "75–90 min delivery", hub: "Indiranagar Fresh Hub" },
    { city: "Mumbai", pincode: "400050", eta: "90 min delivery", hub: "Bandra West Cold Hub" },
    { city: "Delhi NCR", pincode: "110017", eta: "90–120 min delivery", hub: "Saket Chilled Hub" },
    { city: "Hyderabad", pincode: "500081", eta: "60–90 min delivery", hub: "Madhapur Fresh Hub" },
    { city: "Pune", pincode: "411004", eta: "90 min delivery", hub: "Deccan Meat Hub" },
    { city: "Kolkata", pincode: "700019", eta: "75 min delivery", hub: "Ballygunge Cold Hub" }
  ],

  promoCodes: {
    FRESH10: {
      code: "FRESH10",
      label: "10% OFF entire order",
      minSubtotal: 0,
      type: "percent",
      value: 10
    },
    FIRST50: {
      code: "FIRST50",
      label: "₹50 OFF on orders ₹299+",
      minSubtotal: 299,
      type: "flat",
      value: 50
    },
    BONELESS: {
      code: "BONELESS",
      label: "₹40 OFF when cart has Boneless cuts",
      minSubtotal: 200,
      type: "bonelessFlat",
      value: 40
    }
  },

  products: [
    // ==================== CHICKEN (5 CUTS: 2 WITH BONE, 3 BONELESS) ====================
    {
      id: "chk-curry-bone",
      name: "Chicken Curry Cut (Skinless)",
      category: "chicken",
      boneType: "bone-in",
      cutStyle: "Curry Cut",
      badge: "BESTSELLER",
      image: "./assets/chicken-curry-bone.jpg",
      description: "Balanced mix of bone-in thigh, drumstick, and breast pieces. Tender & juicy for everyday gravy.",
      piecesInfo: "12–16 pieces · Serves 3–4",
      proteinPer100g: 21,
      caloriesPer100g: 165,
      cookTime: "25–30 mins",
      bestFor: "Home chicken curry, masala, korma, stew",
      defaultWeight: 500,
      pairId: "chk-breast-boneless",
      pairLabel: "Boneless Breast Fillet",
      tags: ["chicken", "curry", "bone", "bone-in", "with bone", "skinless", "everyday", "gravy", "masala"],
      weights: [
        { grams: 250, label: "250g", price: 79, mrp: 95 },
        { grams: 500, label: "500g", price: 149, mrp: 179 },
        { grams: 1000, label: "1kg", price: 285, mrp: 358 }
      ]
    },
    {
      id: "chk-biryani-bone",
      name: "Chicken Biryani Cut",
      category: "chicken",
      boneType: "bone-in",
      cutStyle: "Large Cut",
      badge: "FRESH CUT",
      image: "./assets/chicken-biryani-bone.jpg",
      description: "Generous bone-in thigh and drumstick pieces sized so meat stays juicy through dum cooking.",
      piecesInfo: "6–8 large pieces · Serves 3–4",
      proteinPer100g: 20,
      caloriesPer100g: 170,
      cookTime: "30–35 mins",
      bestFor: "Hyderabadi biryani, pulao, tandoori roast, Sunday feast",
      defaultWeight: 500,
      pairId: "chk-thigh-boneless",
      pairLabel: "Boneless Thigh Cubes",
      tags: ["chicken", "biryani", "drumstick", "leg", "dum", "pulao", "bone", "bone-in", "with bone", "large cut"],
      weights: [
        { grams: 500, label: "500g", price: 159, mrp: 189 },
        { grams: 1000, label: "1kg", price: 305, mrp: 378 }
      ]
    },
    {
      id: "chk-breast-boneless",
      name: "Chicken Breast Fillet",
      category: "chicken",
      boneType: "boneless",
      cutStyle: "Breast Fillet",
      badge: "HIGH PROTEIN",
      image: "./assets/chicken-breast-boneless.jpg",
      description: "Zero-bone, lean skinless breast fillets. Mild flavor, high protein, cooks evenly in 12 minutes.",
      piecesInfo: "2–4 plump fillets · Serves 2–3",
      proteinPer100g: 27,
      caloriesPer100g: 120,
      cookTime: "10–14 mins",
      bestFor: "Grilled protein bowls, stir-fry, salads, pasta",
      defaultWeight: 500,
      pairId: "chk-curry-bone",
      pairLabel: "With-Bone Curry Cut",
      tags: ["chicken", "breast", "boneless", "fillet", "lean", "protein", "gym", "diet", "salad", "grill"],
      weights: [
        { grams: 250, label: "250g", price: 115, mrp: 135 },
        { grams: 500, label: "500g", price: 219, mrp: 259 },
        { grams: 1000, label: "1kg", price: 419, mrp: 518 }
      ]
    },
    {
      id: "chk-thigh-boneless",
      name: "Chicken Thigh Tikka Cubes",
      category: "chicken",
      boneType: "boneless",
      cutStyle: "Tikka Cubes",
      badge: "BESTSELLER",
      image: "./assets/chicken-thigh-boneless.jpg",
      description: "Hand-diced boneless skinless thigh chunks. Richer and juicier than breast for skewers & pan curries.",
      piecesInfo: "16–20 bite cubes · Serves 2–3",
      proteinPer100g: 23,
      caloriesPer100g: 158,
      cookTime: "12–16 mins",
      bestFor: "Chicken tikka, butter chicken, kadhai, chilli chicken",
      defaultWeight: 500,
      pairId: "chk-biryani-bone",
      pairLabel: "With-Bone Biryani Cut",
      tags: ["chicken", "thigh", "boneless", "tikka", "cubes", "kebab", "butter chicken", "chilli"],
      weights: [
        { grams: 250, label: "250g", price: 119, mrp: 139 },
        { grams: 500, label: "500g", price: 229, mrp: 265 },
        { grams: 1000, label: "1kg", price: 439, mrp: 530 }
      ]
    },
    {
      id: "chk-keema",
      name: "Chicken Keema (Mince)",
      category: "chicken",
      boneType: "boneless",
      cutStyle: "Fine Mince",
      badge: "QUICK COOK",
      image: "./assets/chicken-keema.jpg",
      description: "Freshly double-minced boneless chicken breast & thigh for soft cutlets, seekh kebabs, and keema matar.",
      piecesInfo: "Finely minced · Serves 3",
      proteinPer100g: 24,
      caloriesPer100g: 145,
      cookTime: "10–12 mins",
      bestFor: "Keema matar, parathas, cutlets, momos, burgers",
      defaultWeight: 500,
      pairId: null,
      pairLabel: null,
      tags: ["chicken", "keema", "mince", "boneless", "kebab", "momo", "cutlet", "burger"],
      weights: [
        { grams: 250, label: "250g", price: 109, mrp: 125 },
        { grams: 500, label: "500g", price: 209, mrp: 239 },
        { grams: 1000, label: "1kg", price: 399, mrp: 478 }
      ]
    },

    // ==================== GOAT HEAD & PAAYA/KHURAWDE (2 SPECIALTY BONE-IN CUTS) ====================
    {
      id: "goat-head-roasted",
      name: "Roasted Goat Head (Siri)",
      category: "specials",
      boneType: "bone-in",
      cutStyle: "Roasted Cut",
      badge: "FLAME ROASTED",
      image: "./assets/roasted-goat-head.jpg",
      description: "Flame-singed and thoroughly cleaned goat head (siri), chopped neatly into curry-ready bone-in pieces with smoky aroma.",
      piecesInfo: "Half (~500g) or Full (~1kg) · Cleaned & chopped",
      proteinPer100g: 19,
      caloriesPer100g: 185,
      cookTime: "40–50 mins",
      bestFor: "Siri curry, siri masala, pepper fry, siri paaya/khurawde broth",
      defaultWeight: 500,
      pairId: "goat-leg-paaya",
      pairLabel: "Goat Leg (Paaya/Khurawde)",
      tags: ["roasted", "goat", "head", "goat head", "siri", "siri khurawde", "siri paaya", "bheja", "singed", "smoked", "bone", "bone-in", "with bone", "curry", "masala", "soup"],
      weights: [
        { grams: 500, label: "500g (Half)", price: 249, mrp: 299 },
        { grams: 1000, label: "1kg (Full)", price: 469, mrp: 549 }
      ]
    },
    {
      id: "goat-leg-paaya",
      name: "Goat Leg (Paaya/Khurawde)",
      category: "specials",
      boneType: "bone-in",
      cutStyle: "Paaya/Khurawde Trotters",
      badge: "SLOW-COOK CUT",
      image: "./assets/goat-paaya-legs.jpg",
      description: "Freshly flame-singed, scraped, and trimmed goat legs (paaya/khurawde) — rich in natural collagen & marrow for hearty soups.",
      piecesInfo: "Set of 4 legs (~500g) · Cleaned & cut",
      proteinPer100g: 16,
      caloriesPer100g: 145,
      cookTime: "55–70 mins",
      bestFor: "Paaya/Khurawde soup, Hyderabadi nahari, Kashmiri soup, bone broth",
      defaultWeight: 500,
      pairId: "goat-head-roasted",
      pairLabel: "Roasted Goat Head",
      tags: ["khurawde", "paaya", "paya", "paaya/khurawde", "siri khurawde", "siri paaya", "goat", "leg", "goat leg", "trotters", "hooves", "soup", "broth", "nihari", "bone", "bone-in", "with bone", "marrow"],
      weights: [
        { grams: 500, label: "4 Legs (~500g)", price: 259, mrp: 309 },
        { grams: 1000, label: "8 Legs (~1kg)", price: 499, mrp: 599 }
      ]
    },

    // ==================== CHICKEN VALUE COMBOS (2 PACKS) ====================
    {
      id: "cmb-chicken-duo",
      name: "Chicken Bone + Boneless Duo Pack",
      category: "combos",
      boneType: "mixed",
      cutStyle: "Mixed Combo",
      badge: "SAVE ₹89",
      image: "./assets/chicken-combo-duo.jpg",
      description: "Includes Chicken Curry Cut (500g, With Bone) + Chicken Breast Fillet (500g, Boneless). Great for curry & grill nights.",
      piecesInfo: "2 sealed trays · 1kg total",
      proteinPer100g: 24,
      caloriesPer100g: 142,
      cookTime: "12–30 mins",
      bestFor: "Weekend chicken curry + quick weekday protein meals",
      defaultWeight: 1000,
      pairId: "cmb-chicken-protein",
      pairLabel: "100% Boneless Combo",
      tags: ["combo", "value", "pack", "chicken", "duo", "family", "mixed", "bone", "boneless", "offer"],
      weights: [
        { grams: 1000, label: "1kg Pack", price: 349, mrp: 438 }
      ]
    },
    {
      id: "cmb-chicken-protein",
      name: "Boneless Chicken Protein Pack",
      category: "combos",
      boneType: "boneless",
      cutStyle: "Boneless Combo",
      badge: "SAVE ₹95",
      image: "./assets/chicken-protein-pack.jpg",
      description: "Includes Chicken Breast Fillet (500g, Boneless) + Chicken Thigh Tikka Cubes (500g, Boneless). Zero bones, high protein.",
      piecesInfo: "2 sealed trays · 1kg total",
      proteinPer100g: 25,
      caloriesPer100g: 139,
      cookTime: "10–16 mins",
      bestFor: "Weekly fitness meal prep, tikka nights, kids' meals",
      defaultWeight: 1000,
      pairId: "cmb-chicken-duo",
      pairLabel: "Bone + Boneless Duo",
      tags: ["combo", "value", "pack", "boneless", "protein", "chicken", "breast", "thigh", "tikka", "gym", "diet"],
      weights: [
        { grams: 1000, label: "1kg Pack", price: 429, mrp: 524 }
      ]
    }
  ]
};
