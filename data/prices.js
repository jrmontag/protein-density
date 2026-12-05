/**
 * Price data — one entry per food id in foods.js.
 *
 * Estimates for mid-2026, blended from multiple sources rather than a
 * single store. See docs/pricing/PRICE_METHODOLOGY.md for full sourcing and
 * aggregation notes, and docs/pricing/prices_sourcing.csv for a per-item
 * confidence rating and source note. In short:
 *   - Dairy/egg/bread staples: anchored to BLS CPI Average Price Data
 *     (U.S. city average), adjusted to reflect non-commodity variants
 *     (e.g. cage-free eggs) that make up a real share of purchases.
 *   - Branded/packaged goods: sampled directly from Walmart.com, averaging
 *     the store-brand and name-brand price where both exist.
 *   - Niche specialty items with little public price-tracking: reasoned
 *     estimates calibrated against the observed store-vs-name-brand
 *     spread in this dataset. These are flagged lower-confidence in
 *     docs/pricing/PRICE_METHODOLOGY.md / docs/pricing/prices_sourcing.csv.
 *
 * The entry deliberately records the PURCHASE (what you paid for how much)
 * rather than a pre-computed rate, so every number here can be checked against
 * a receipt without doing arithmetic in reverse. The $/g and $/g-protein rates
 * are derived in index.html.
 *
 * FIELDS
 *   id        must match a food id in foods.js
 *   date      when the price was estimated (ISO)
 *   package   grams — the EDIBLE weight the price buys, and price in USD
 *   unitNote  how `grams` was arrived at whenever it is not simply the label
 *             weight: drained weights, liquid volume→mass, dry→cooked yield
 *
 * TO UPDATE A PRICE: edit `package` and set `date`. Nothing else needs to
 * change, and the chart will pick it up on reload.
 */

window.PRICES = [
  // ---------------------------------------------------------------- soy ----
  { id: "tofu-firm",           date: "2026-07-26", package: { grams: 396,  price: 2.69 },  unitNote: "" },
  { id: "tofu-extra-firm",     date: "2026-07-26", package: { grams: 396,  price: 2.89 },  unitNote: "" },
  { id: "tofu-silken",         date: "2026-07-26", package: { grams: 340,  price: 2.49 },  unitNote: "" },
  { id: "tempeh",              date: "2026-07-26", package: { grams: 227,  price: 3.69 },  unitNote: "" },
  { id: "edamame",             date: "2026-07-26", package: { grams: 396,  price: 3.29 },  unitNote: "Frozen, shelled." },
  { id: "edamame-dried", date: "2026-12-05", package: { grams: 170, price: 5.49 },  unitNote: "6 oz bag." },
  { id: "tvp",                 date: "2026-07-26", package: { grams: 340,  price: 4.99 },  unitNote: "" },
  { id: "tvp-prepared",       date: "2026-12-05", package: { grams: 1020, price: 4.99 },  unitNote: "Cost of a 340 g dry bag; TVP rehydrates to ~3x its dry weight." },
  { id: "soy-milk",            date: "2026-07-26", package: { grams: 1892, price: 3.99 },  unitNote: "Half gallon; 1 gal ≈ 3,785 g." },
  { id: "soy-curls",           date: "2026-12-05", package: { grams: 568,  price: 6.99 },  unitNote: "Cost of a 227 g dry bag; soy curls rehydrate to ~2.5x their dry weight." },

  // ------------------------------------------------------------- legume ----
  { id: "lentils-cooked",      date: "2026-07-26", package: { grams: 1090, price: 2.49 },  unitNote: "Cost of a 454 g dry bag; dry lentils yield ~2.4x their weight cooked." },
  { id: "chickpeas-canned",    date: "2026-07-26", package: { grams: 240,  price: 1.29 },  unitNote: "Drained weight of a 15.5 oz can, not net weight." },
  { id: "chickpeas-cooked",       date: "2026-12-05", package: { grams: 1045,  price: 2.09 },  unitNote: "Cost of a 454 g dry bag; dry chickpeas yield ~2.3x their weight cooked." },
  { id: "black-beans-canned",  date: "2026-07-26", package: { grams: 240,  price: 1.19 },  unitNote: "Drained weight." },
  { id: "kidney-beans-canned", date: "2026-07-26", package: { grams: 240,  price: 1.19 },  unitNote: "Drained weight." },
  { id: "split-peas-cooked",      date: "2026-12-05", package: { grams: 1316,  price: 2.19 },  unitNote: "Cost of a 454 g dry bag; split peas yield ~2.9x their weight cooked." },
  { id: "hummus",              date: "2026-07-26", package: { grams: 283,  price: 3.79 },  unitNote: "" },
  { id: "chickpea-pasta",      date: "2026-12-05", package: { grams: 545,  price: 3.49 },  unitNote: "Cost of an 8 oz (227 g) dry box; pasta yields ~2.4x its dry weight cooked." },
  { id: "red-lentil-pasta",    date: "2026-12-05", package: { grams: 545,  price: 3.29 },  unitNote: "Cost of an 8 oz (227 g) dry box; pasta yields ~2.4x its dry weight cooked." },

  // -------------------------------------------------------------- dairy ----
  { id: "milk-skim",           date: "2026-07-26", package: { grams: 3785, price: 4.09 },  unitNote: "1 gallon ≈ 3,785 g." },
  { id: "milk-2pct",           date: "2026-07-26", package: { grams: 3785, price: 4.19 },  unitNote: "1 gallon ≈ 3,785 g." },
  { id: "milk-whole",          date: "2026-07-26", package: { grams: 3785, price: 4.29 },  unitNote: "1 gallon ≈ 3,785 g." },
  { id: "greek-yogurt-0",      date: "2026-07-26", package: { grams: 907,  price: 4.59 },  unitNote: "32 oz tub." },
  { id: "greek-yogurt-2",      date: "2026-07-26", package: { grams: 907,  price: 4.69 },  unitNote: "32 oz tub." },
  { id: "greek-yogurt-5",      date: "2026-07-26", package: { grams: 907,  price: 4.79 },  unitNote: "32 oz tub." },
  { id: "skyr",                date: "2026-07-26", package: { grams: 680,  price: 6.99 },  unitNote: "24 oz tub." },
  { id: "cottage-cheese-2",    date: "2026-07-26", package: { grams: 680,  price: 3.59 },  unitNote: "24 oz tub." },
  { id: "cottage-cheese-1",    date: "2026-07-26", package: { grams: 680,  price: 3.49 },  unitNote: "24 oz tub." },
  { id: "cottage-cheese-0", date: "2026-12-05", package: { grams: 680, price: 3.39 },  unitNote: "24 oz tub." },
  { id: "kefir",               date: "2026-07-26", package: { grams: 946,  price: 3.79 },  unitNote: "1 quart ≈ 946 g." },
  { id: "cheddar",             date: "2026-07-26", package: { grams: 227,  price: 3.79 },  unitNote: "8 oz block." },
  { id: "mozzarella",          date: "2026-07-26", package: { grams: 227,  price: 2.99 },  unitNote: "8 oz block." },
  { id: "parmesan",            date: "2026-07-26", package: { grams: 170,  price: 5.49 },  unitNote: "6 oz wedge." },
  { id: "ricotta",             date: "2026-07-26", package: { grams: 425,  price: 3.49 },  unitNote: "15 oz tub." },
  { id: "string-cheese",       date: "2026-07-26", package: { grams: 336,  price: 4.29 },  unitNote: "12-stick pack." },

  // ---------------------------------------------------------------- egg ----
  { id: "eggs-whole",          date: "2026-07-26", package: { grams: 600,  price: 2.99 },  unitNote: "Dozen large; ~50 g edible egg each, shell excluded." },
  { id: "egg-whites",          date: "2026-07-26", package: { grams: 396,  price: 2.99 },  unitNote: "Whites separated from a dozen large eggs (~33 g each). You pay for the whole egg and discard the yolk, so this is the true cost of the whites." },
  { id: "egg-whites-carton",   date: "2026-07-26", package: { grams: 946,  price: 5.49 },  unitNote: "32 oz carton." },

  // ----------------------------------------------------------- nut-seed ----
  { id: "peanut-butter",       date: "2026-07-26", package: { grams: 454,  price: 2.99 },  unitNote: "" },
  { id: "almonds",             date: "2026-07-26", package: { grams: 454,  price: 6.99 },  unitNote: "" },
  { id: "cashews", date: "2026-12-05", package: { grams: 454, price: 8.49 },  unitNote: "" },
  { id: "pistachios", date: "2026-12-05", package: { grams: 340, price: 9.99 },  unitNote: "12 oz, shelled." },
  { id: "walnuts", date: "2026-12-05", package: { grams: 454, price: 7.99 },  unitNote: "" },
  { id: "almond-butter",       date: "2026-07-26", package: { grams: 454,  price: 8.99 },  unitNote: "" },
  { id: "pumpkin-seeds",       date: "2026-07-26", package: { grams: 340,  price: 6.49 },  unitNote: "" },
  { id: "hemp-hearts",         date: "2026-07-26", package: { grams: 454,  price: 12.99 }, unitNote: "" },
  { id: "chia",                date: "2026-07-26", package: { grams: 454,  price: 6.49 },  unitNote: "" },
  { id: "sunflower-seeds",     date: "2026-07-26", package: { grams: 454,  price: 3.99 },  unitNote: "" },
  { id: "tahini",              date: "2026-07-26", package: { grams: 454,  price: 7.99 },  unitNote: "" },
  { id: "sesame-seeds", date: "2026-12-05", package: { grams: 227, price: 4.49 },  unitNote: "8 oz." },

  // -------------------------------------------------------------- grain ----
  { id: "oats",                date: "2026-12-05", package: { grams: 6215, price: 3.99 },  unitNote: "Cost of a 40 oz (1,130 g) dry canister; oats cooked with water reach ~5.5x their dry weight." },
  { id: "quinoa-cooked",       date: "2026-07-26", package: { grams: 1362, price: 4.99 },  unitNote: "Cost of a 454 g dry bag; quinoa yields ~3x its dry weight cooked." },
  { id: "farro",              date: "2026-12-05", package: { grams: 1135, price: 3.99 },  unitNote: "Cost of a 454 g dry bag; farro yields ~2.5x its dry weight cooked." },
  { id: "barley",             date: "2026-12-05", package: { grams: 1300, price: 1.69 },  unitNote: "Cost of a 454 g dry bag; pearled barley yields ~2.9x its dry weight cooked." },
  { id: "whole-wheat-bread",   date: "2026-07-26", package: { grams: 680,  price: 3.49 },  unitNote: "24 oz loaf." },
  { id: "high-protein-bread",  date: "2026-07-26", package: { grams: 765,  price: 6.99 },  unitNote: "27 oz loaf." },
  { id: "seitan",              date: "2026-07-26", package: { grams: 227,  price: 4.99 },  unitNote: "Prepared, refrigerated." },
  { id: "vital-wheat-gluten",  date: "2026-07-26", package: { grams: 624,  price: 7.49 },  unitNote: "22 oz bag." },
  { id: "whole-wheat-pasta",   date: "2026-12-05", package: { grams: 1090,  price: 2.09 },  unitNote: "Cost of a 454 g dry box; pasta yields ~2.4x its dry weight cooked." },

  // --------------------------------------------------------- supplement ----
  { id: "whey-concentrate",    date: "2026-07-26", package: { grams: 2270, price: 54.99 }, unitNote: "5 lb tub." },
  { id: "whey-isolate",        date: "2026-07-26", package: { grams: 1360, price: 54.99 }, unitNote: "3 lb tub." },
  { id: "casein",              date: "2026-07-26", package: { grams: 1810, price: 59.99 }, unitNote: "4 lb tub." },
  { id: "pea-protein",         date: "2026-07-26", package: { grams: 907,  price: 24.99 }, unitNote: "2 lb bag." },
  { id: "soy-protein-isolate", date: "2026-07-26", package: { grams: 907,  price: 19.99 }, unitNote: "2 lb bag." },
  { id: "rice-protein",        date: "2026-07-26", package: { grams: 907,  price: 22.99 }, unitNote: "2 lb bag." },

  // ----------------------------------------------------------- packaged ----
  { id: "quest-bar",           date: "2026-07-26", package: { grams: 720,  price: 27.99 }, unitNote: "12-bar box (60 g each)." },
  { id: "rxbar",               date: "2026-07-26", package: { grams: 624,  price: 23.99 }, unitNote: "12-bar box (52 g each)." },
  { id: "clif-builders",       date: "2026-07-26", package: { grams: 816,  price: 20.99 }, unitNote: "12-bar box (68 g each)." },
  { id: "protein-chips",       date: "2026-07-26", package: { grams: 256,  price: 16.99 }, unitNote: "8-bag box (32 g each)." },
  { id: "core-power",          date: "2026-07-26", package: { grams: 4968, price: 29.99 }, unitNote: "12-pack of 14 fl oz bottles (~414 g each)." },
  { id: "premier-protein",     date: "2026-07-26", package: { grams: 3900, price: 23.99 }, unitNote: "12-pack of 11 fl oz bottles (~325 g each)." },
  { id: "orgain-shake",        date: "2026-07-26", package: { grams: 3960, price: 32.99 }, unitNote: "12-pack of 11 fl oz bottles (~330 g each)." },
  { id: "beyond-burger",       date: "2026-07-26", package: { grams: 226,  price: 5.49 },  unitNote: "2-patty pack." },
  { id: "impossible-burger",   date: "2026-07-26", package: { grams: 226,  price: 5.99 },  unitNote: "2-patty pack." },
  { id: "boca-patty",          date: "2026-07-26", package: { grams: 284,  price: 3.49 },  unitNote: "4-patty box." }
];
