# Protein sources: density vs. cost

An interactive scatter plot for choosing vegetarian protein sources inside a fixed
calorie budget.

- **Horizontal axis — protein density**, grams of protein per 100 kcal. This is
  "how much of my calorie budget does this protein cost me." Further right is better.
- **Vertical axis — cost**, dollars per gram of protein, on a log scale. Lower is
  better.

The bottom-right corner is cheap protein that barely touches your calorie budget.

Beside it, a second chart shows **where each food's calories come from**. By
default it is a ternary plot of protein, fat, and carbs, where every position is
exact. Hovering a food breaks its fat into saturated and unsaturated and its carbs
into sugar and starch. A toggle switches to a five-corner view that places foods
by all five sources at once. The two charts are linked: hovering (or
tapping, or tabbing to) a food in either chart, or in the table, rings and names it
in both. Search highlights matches in both.

Open `index.html` — no build step, no dependencies, no network calls. It works over
GitHub Pages and equally well by double-clicking the file.

## Why per calorie, and why cost per gram of protein

Per-calorie normalization is the one that matches the actual constraint: if the
calorie budget is roughly fixed, the question about any food is how much protein it
delivers before it fills that budget up.

Cost is deliberately *not* dollars per calorie. That metric rewards cheap calories —
olive oil would score brilliantly — which is backwards for someone trying to add
protein without adding calories. Dollars per gram of protein answers the question you
are actually asking at the shelf.

## Reading it honestly

The triangle is exact, but it puts all fat in one corner: peanut butter and cheddar
land close together even though about 20% of peanut butter's fat is saturated against
about 57% of cheddar's. The tooltip shows the split, and the table's "Sat share of fat"
column sorts by it.

The five-source view is a 2-D picture of a five-way split, so it can't be exact. Pulls toward opposite corners cancel, so a dot near the middle can be a
lopsided mix rather than an even one. Hovering a food draws a line to each corner,
weighted by that source's share, and the tooltip and table give the exact
percentages. The corner order (protein, unsaturated fat, saturated fat, sugar,
starch) is the one of the 12 possible orders that cancels least for this data.
Calories are rebuilt from grams at 4/4/9 kcal per gram, with fiber counted as
zero.

The axes are about protein and price, so they say nothing about what rides along with
them. Cheddar and peanut butter look reasonable on protein density but bring a lot of
saturated fat; parmesan's sodium is extreme at any real portion. Hover any point, or
open the table view, for the full macro breakdown.

## Editing the data

Two files, both plain JavaScript that assign a global. Neither requires touching
`index.html`.

### `data/prices.js` — the file worth maintaining

The seeded prices are **estimates**, not observed prices — blended from BLS/USDA price
series, direct retailer listings, and category-level estimates. Replacing them with
numbers off your own receipts is the highest-value change you can make. See
[`docs/pricing/PRICE_METHODOLOGY.md`](docs/pricing/PRICE_METHODOLOGY.md) for how the
current numbers were sourced, and
[`docs/pricing/prices_sourcing.csv`](docs/pricing/prices_sourcing.csv) for a per-item
confidence rating and source note.

```js
{ id: "tofu-firm", date: "2026-08-02",
  package: { grams: 396, price: 2.49 }, unitNote: "" }
```

Record the purchase, not a rate: `package` is the edible grams the price buys and
what you paid. `$/g` and `$/g protein` are derived at render time. Use `unitNote`
whenever `grams` isn't simply the label weight — drained weight for canned beans,
volume-to-mass for milk, dry-to-cooked yield for lentils.

### `data/foods.js` — nutrition

Macros per 100 g, since that is what both labels and package prices reduce to. To add
a food, add an entry here and a matching `id` in `data/prices.js`:

```js
{
  id: "my-food", name: "My food", category: "soy",
  serving: { grams: 85, label: "3 oz (85 g)" },
  per100g: { kcal: 144, protein: 17.3, fat: 8.7, satFat: 1.3,
             carbs: 2.8, fiber: 2.3, sugar: 0.6, sodium: 14 },
  note: ""
}
```

Categories are `soy`, `legume`, `nut-seed`, `grain`, `dairy`, `egg`, `supplement`,
`packaged`. They drive the filter chips.

The page validates the data on load and reports problems to the browser console —
duplicate ids, prices with no matching food, foods with no price, and macros that
don't reconstruct the stated calorie count within 35%. Open the console after editing.

### A note on the colors

Points are colored by **three** groups (plant foods / dairy & eggs / supplements &
packaged), not by the eight categories. That is a deliberate accessibility
constraint, not an oversight: in a scatter plot any two points can end up adjacent,
so the palette has to survive an all-pairs colorblindness check, and no eight-hue
palette does. The eight categories still exist as filter chips, which don't need to
carry meaning through color. **Don't add a fourth series color** without re-validating.

## Scope

Lacto-ovo vegetarian: no meat, poultry, fish, or gelatin. Collagen peptides are
deliberately excluded — bovine- and marine-derived, so out of scope here even though
they're marketed alongside these products.

Nutrition figures come from USDA FoodData Central and manufacturer labels. Brand
items vary; treat them as typical rather than exact.

## Publishing

`index.html` is at the repo root, so GitHub Pages serves it directly. Enable it under
**Settings → Pages**, source: deploy from branch, folder `/ (root)`.
