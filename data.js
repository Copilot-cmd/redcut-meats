/* ==========================================================================
   RedCut Product Catalog, Delivery Zones & Promo Codes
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
      id: "fish",
      kicker: "02 / FISH & SEAFOOD",
      title: "Daily-Catch Fish & Prawns",
      subtitle: "Freshwater and coastal catch, descaled, gutted, and chilled at 0–4°C. Whole bone-in cuts or clean fillets."
    },
    {
      id: "mutton",
      kicker: "03 / MUTTON",
      title: "Tender Goat Mutton",
      subtitle: "Pasture-raised young goat meat cut for slow curries, biryani, soups, or fast boneless recipes."
    },
    {
      id: "combos",
      kicker: "04 / VALUE COMBOS",
      title: "Family Value Combos",
      subtitle: "Curated money-saving raw meat packs with bundled discounts — clearly labeled bone-in, boneless, or mixed."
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

    // ==================== FISH & SEAFOOD (6 CUTS: 3 WITH BONE, 3 BONELESS) ====================
    {
      id: "fish-rohu-bone",
      name: "Rohu Bengali Cut",
      category: "fish",
      boneType: "bone-in",
      cutStyle: "Steaks",
      badge: "FRESH CATCH",
      image: "./assets/fish-rohu-bone.jpg",
      description: "Descaled freshwater Rohu sliced neatly into center-bone steaks with firm, sweet white flesh.",
      piecesInfo: "5–7 steaks · Serves 2–3",
      proteinPer100g: 19,
      caloriesPer100g: 112,
      cookTime: "15–18 mins",
      bestFor: "Mustard macher jhol, fish curry, tawa fry",
      defaultWeight: 500,
      pairId: "fish-basa-boneless",
      pairLabel: "Boneless Basa Fillet",
      tags: ["fish", "rohu", "seafood", "bengali", "curry", "bone", "bone-in", "with bone", "freshwater", "steaks"],
      weights: [
        { grams: 500, label: "500g", price: 199, mrp: 239 },
        { grams: 1000, label: "1kg", price: 385, mrp: 478 }
      ]
    },
    {
      id: "fish-surmai-bone",
      name: "Surmai (King Fish) Steaks",
      category: "fish",
      boneType: "bone-in",
      cutStyle: "Thick Steaks",
      badge: "COASTAL PICK",
      image: "./assets/fish-surmai-bone.jpg",
      description: "Premium sea-caught Seer fish steaks with a single clean center bone — prized for flaky, buttery taste.",
      piecesInfo: "3–5 steaks · Serves 2–3",
      proteinPer100g: 21,
      caloriesPer100g: 138,
      cookTime: "12–15 mins",
      bestFor: "Rava fish fry, Malvani curry, grilled steak",
      defaultWeight: 500,
      pairId: "fish-tilapia-boneless",
      pairLabel: "Boneless Tilapia Fillet",
      tags: ["fish", "surmai", "king fish", "seer", "seafood", "bone", "bone-in", "with bone", "steak", "fry"],
      weights: [
        { grams: 250, label: "250g", price: 205, mrp: 235 },
        { grams: 500, label: "500g", price: 389, mrp: 449 },
        { grams: 1000, label: "1kg", price: 749, mrp: 898 }
      ]
    },
    {
      id: "fish-pomfret-whole",
      name: "Silver Pomfret (Whole Cleaned)",
      category: "fish",
      boneType: "bone-in",
      cutStyle: "Whole Cleaned",
      badge: "SEA CATCH",
      image: "./assets/fish-pomfret-whole.jpg",
      description: "Gutted, fin-trimmed whole silver pomfret with delicate buttery meat and soft center bone.",
      piecesInfo: "2 medium whole fish · Serves 2",
      proteinPer100g: 20,
      caloriesPer100g: 126,
      cookTime: "12–16 mins",
      bestFor: "Goan masala fry, tandoori pomfret, steamed ginger fish",
      defaultWeight: 500,
      pairId: null,
      pairLabel: null,
      tags: ["fish", "pomfret", "whole", "seafood", "bone", "bone-in", "with bone", "fry", "coastal"],
      weights: [
        { grams: 500, label: "500g", price: 449, mrp: 520 },
        { grams: 1000, label: "1kg", price: 869, mrp: 1040 }
      ]
    },
    {
      id: "fish-basa-boneless",
      name: "Basa White Fish Fillet",
      category: "fish",
      boneType: "boneless",
      cutStyle: "Fillet",
      badge: "NO BONES",
      image: "./assets/fish-basa-boneless.jpg",
      description: "Mild, silky boneless white fish fillets — zero pin bones, loved by kids and great for pan-searing.",
      piecesInfo: "3–4 fillets · Serves 2–3",
      proteinPer100g: 18,
      caloriesPer100g: 98,
      cookTime: "8–10 mins",
      bestFor: "Fish & chips, lemon butter fillet, fish fingers, curry",
      defaultWeight: 500,
      pairId: "fish-rohu-bone",
      pairLabel: "With-Bone Rohu Steaks",
      tags: ["fish", "basa", "fillet", "boneless", "seafood", "kids", "fry", "baked", "curry"],
      weights: [
        { grams: 250, label: "250g", price: 132, mrp: 159 },
        { grams: 500, label: "500g", price: 249, mrp: 299 },
        { grams: 1000, label: "1kg", price: 479, mrp: 598 }
      ]
    },
    {
      id: "fish-tilapia-boneless",
      name: "Tilapia Fillet (Skinless)",
      category: "fish",
      boneType: "boneless",
      cutStyle: "Fillet",
      badge: "VALUE PICK",
      image: "./assets/fish-tilapia-boneless.jpg",
      description: "Firm, lean boneless fillets with clean mild flavor. Budget-friendly high-protein seafood staple.",
      piecesInfo: "3–5 fillets · Serves 2–3",
      proteinPer100g: 22,
      caloriesPer100g: 104,
      cookTime: "8–12 mins",
      bestFor: "Pan-seared fillets, fish tacos, tikka skewers",
      defaultWeight: 500,
      pairId: "fish-surmai-bone",
      pairLabel: "With-Bone Surmai Steaks",
      tags: ["fish", "tilapia", "fillet", "boneless", "seafood", "lean", "protein", "tawa", "curry"],
      weights: [
        { grams: 250, label: "250g", price: 118, mrp: 139 },
        { grams: 500, label: "500g", price: 219, mrp: 259 },
        { grams: 1000, label: "1kg", price: 419, mrp: 518 }
      ]
    },
    {
      id: "fish-prawns-boneless",
      name: "Tiger Prawns (Cleaned & Deveined)",
      category: "fish",
      boneType: "boneless",
      cutStyle: "Deveined",
      badge: "READY TO COOK",
      image: "./assets/fish-prawns-boneless.jpg",
      description: "Shells removed and fully deveined medium-large prawns. Sweet, snappy bite with zero cleaning hassle.",
      piecesInfo: "18–24 prawns per 250g · Serves 2",
      proteinPer100g: 24,
      caloriesPer100g: 99,
      cookTime: "6–8 mins",
      bestFor: "Garlic butter prawns, prawn masala, biryani, chilli fry",
      defaultWeight: 250,
      pairId: null,
      pairLabel: null,
      tags: ["prawns", "shrimp", "tiger prawns", "fish", "seafood", "boneless", "deveined", "cleaned", "fry", "curry"],
      weights: [
        { grams: 250, label: "250g", price: 329, mrp: 389 },
        { grams: 500, label: "500g", price: 629, mrp: 778 }
      ]
    },

    // ==================== MUTTON (4 CUTS: 2 WITH BONE, 2 BONELESS) ====================
    {
      id: "mut-curry-bone",
      name: "Goat Mutton Curry Cut",
      category: "mutton",
      boneType: "bone-in",
      cutStyle: "Curry Cut",
      badge: "BESTSELLER",
      image: "./assets/mutton-curry-bone.jpg",
      description: "Prime mix of young goat shoulder, rib, and leg bone-in cuts for rich, authentic gravies and biryani.",
      piecesInfo: "10–14 pieces · Serves 3",
      proteinPer100g: 22,
      caloriesPer100g: 215,
      cookTime: "40–50 mins",
      bestFor: "Mutton curry, rogan josh, biryani, kosha mangsho",
      defaultWeight: 500,
      pairId: "mut-boneless",
      pairLabel: "Boneless Goat Chunks",
      tags: ["mutton", "goat", "curry", "bone", "bone-in", "with bone", "biryani", "rogan josh", "sunday"],
      weights: [
        { grams: 250, label: "250g", price: 209, mrp: 235 },
        { grams: 500, label: "500g", price: 399, mrp: 449 },
        { grams: 1000, label: "1kg", price: 779, mrp: 898 }
      ]
    },
    {
      id: "mut-soup-bones",
      name: "Goat Soup Bones / Paya Cut",
      category: "mutton",
      boneType: "bone-in",
      cutStyle: "Marrow Bones",
      badge: "BUDGET PICK",
      image: "./assets/mutton-soup-bones.jpg",
      description: "Cleanly sawed marrow-rich goat bones with tender meat trim for hearty broths, paya, and bone stock.",
      piecesInfo: "6–8 pieces · Serves 3–4",
      proteinPer100g: 15,
      caloriesPer100g: 140,
      cookTime: "50–60 mins",
      bestFor: "Paya soup, mutton stock, yakhni broth",
      defaultWeight: 500,
      pairId: null,
      pairLabel: null,
      tags: ["mutton", "goat", "soup", "paya", "bone", "bones", "marrow", "bone-in", "with bone", "yakhni"],
      weights: [
        { grams: 500, label: "500g", price: 229, mrp: 269 },
        { grams: 1000, label: "1kg", price: 439, mrp: 538 }
      ]
    },
    {
      id: "mut-boneless",
      name: "Goat Boneless Curry Chunks",
      category: "mutton",
      boneType: "boneless",
      cutStyle: "Boneless Cubes",
      badge: "ZERO BONE",
      image: "./assets/mutton-boneless.svg",
      description: "Hand-selected lean goat shoulder and leg pieces trimmed completely boneless for fork-tender dishes.",
      piecesInfo: "14–18 cubes · Serves 3",
      proteinPer100g: 25,
      caloriesPer100g: 192,
      cookTime: "30–40 mins",
      bestFor: "Boneless mutton sukka, kebabs, bhuna gosht",
      defaultWeight: 500,
      pairId: "mut-curry-bone",
      pairLabel: "With-Bone Curry Cut",
      tags: ["mutton", "goat", "boneless", "chunks", "cubes", "sukka", "bhuna", "kebab"],
      weights: [
        { grams: 250, label: "250g", price: 249, mrp: 279 },
        { grams: 500, label: "500g", price: 479, mrp: 539 },
        { grams: 1000, label: "1kg", price: 929, mrp: 1078 }
      ]
    },
    {
      id: "mut-keema",
      name: "Goat Mutton Keema (Mince)",
      category: "mutton",
      boneType: "boneless",
      cutStyle: "Fine Mince",
      badge: "FRESH MINCE",
      image: "./assets/mutton-keema.svg",
      description: "Freshly ground boneless goat meat with balanced lean-to-fat ratio for melt-in-mouth kebabs & kheema pav.",
      piecesInfo: "Finely minced · Serves 3",
      proteinPer100g: 24,
      caloriesPer100g: 205,
      cookTime: "18–22 mins",
      bestFor: "Keema pav, shami kebab, kofta curry, samosa",
      defaultWeight: 500,
      pairId: null,
      pairLabel: null,
      tags: ["mutton", "goat", "keema", "mince", "boneless", "kebab", "pav", "kofta"],
      weights: [
        { grams: 250, label: "250g", price: 239, mrp: 269 },
        { grams: 500, label: "500g", price: 459, mrp: 519 },
        { grams: 1000, label: "1kg", price: 889, mrp: 1038 }
      ]
    },

    // ==================== VALUE COMBOS (2 PACKS: 1 MIXED, 1 BONELESS) ====================
    {
      id: "cmb-family-trio",
      name: "Family Trio Feast Pack",
      category: "combos",
      boneType: "mixed",
      cutStyle: "Mixed Combo",
      badge: "SAVE ₹128",
      image: "./assets/combo-pack.jpg",
      description: "Includes Chicken Curry Cut (500g, Bone-in) + Rohu Steaks (500g, Bone-in) + Cleaned Tiger Prawns (250g, Boneless).",
      piecesInfo: "3 sealed trays · 1.25kg total",
      proteinPer100g: 21,
      caloriesPer100g: 132,
      cookTime: "Ready to cook",
      bestFor: "Weekend family lunch, dinner hosting",
      defaultWeight: 1250,
      pairId: "cmb-boneless-prep",
      pairLabel: "100% Boneless Combo",
      tags: ["combo", "value", "pack", "chicken", "fish", "prawns", "family", "mixed", "bone", "boneless", "offer"],
      weights: [
        { grams: 1250, label: "1.25kg Pack", price: 549, mrp: 677 }
      ]
    },
    {
      id: "cmb-boneless-prep",
      name: "Boneless Protein Prep Pack",
      category: "combos",
      boneType: "boneless",
      cutStyle: "Boneless Combo",
      badge: "SAVE ₹89",
      image: "./assets/combo-boneless-protein.jpg",
      description: "Includes Chicken Breast Fillet (500g, Boneless) + Basa White Fish Fillet (500g, Boneless). Zero bones, high protein.",
      piecesInfo: "2 sealed trays · 1kg total",
      proteinPer100g: 23,
      caloriesPer100g: 109,
      cookTime: "10–14 mins",
      bestFor: "Weekly fitness meal prep, quick dinners, kids",
      defaultWeight: 1000,
      pairId: "cmb-family-trio",
      pairLabel: "Family Trio Pack",
      tags: ["combo", "value", "pack", "boneless", "protein", "chicken", "fish", "basa", "breast", "diet", "gym"],
      weights: [
        { grams: 1000, label: "1kg Pack", price: 439, mrp: 528 }
      ]
    }
  ]
};
