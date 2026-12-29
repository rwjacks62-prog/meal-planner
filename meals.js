// Meal planner data: products and meals.
// Quantities are for two adults. "use" is the share of one pack a meal needs,
// so the shopping list can add meals together and round up to whole packs.
// No prices here on purpose: prices come from the price book later.

window.AISLES = [
  "Meat & fish",
  "Fruit & veg",
  "Salad",
  "Fridge",
  "Sauces & seasonings",
  "Rice & couscous",
  "Tins & jars",
  "Frozen",
  "Bakery",
  "Ready meals",
  "Check the cupboard"
];

// isNew: not in your past Asda orders, so the pack size is a guide only.
// Asda button on the shopping list:
//   asda: "1234567" (optional) the Asda product number (end of the product link) opens that exact product.
//   q: what to search Asda for. Without q it searches the name, plus the pack size when it's a weight.
window.PRODUCTS = {
  thighs:      { name: "ASDA British Boneless Chicken Thigh Fillets", pack: "650g", aisle: "Meat & fish" },
  hunters:     { name: "ASDA Simple to Cook Hunter's Chicken Breast Fillets", pack: "430g", aisle: "Meat & fish" },
  ribs:        { name: "ASDA Slow Cooked BBQ Pork Mini Ribs", pack: "550g", aisle: "Meat & fish" },
  burgers:     { name: "Exceptional by ASDA 2 Aberdeen Angus Beef Steak Burgers", pack: "340g", aisle: "Meat & fish" },
  steaks:      { name: "Bistro by ASDA 2 Rump Steaks with Wild Garlic & Parsley Butter", pack: "422g", aisle: "Meat & fish" },
  chorizo:     { name: "ASDA Simply Add Diced Chorizo", pack: "130g", aisle: "Meat & fish" },
  meatballs:   { name: "Beef meatballs", pack: "pack of about 12", aisle: "Meat & fish", isNew: true, q: "beef meatballs" },
  sausages:    { name: "Chicken sausages", pack: "pack of 6 to 8", aisle: "Meat & fish", isNew: true, q: "chicken sausages" },
  salmon:      { name: "Salmon fillets", pack: "pack of 2", aisle: "Meat & fish", isNew: true, q: "salmon fillets" },
  cod:         { name: "Cod fillets", pack: "pack of 2", aisle: "Meat & fish", isNew: true, q: "cod fillets" },
  lambmince:   { name: "ASDA Lamb Mince (frozen)", pack: "400g", aisle: "Frozen", q: "ASDA frozen lamb mince 400g" },
  rolls:       { name: "Small bread rolls", pack: "pack of 4 to 6", aisle: "Bakery", isNew: true, q: "bread rolls" },
  breast:      { name: "ASDA British Chicken Breast Fillets", pack: "1kg", aisle: "Meat & fish" },

  peppers:     { name: "ASDA Sweet Peppers", pack: "3 pack", aisle: "Fruit & veg" },
  onions:      { name: "ASDA Brown Onions", pack: "3 pack", aisle: "Fruit & veg", q: "ASDA 3 Brown Onions" },
  broccoli:    { name: "ASDA Broccoli", pack: "360g", aisle: "Fruit & veg" },
  sugarsnaps:  { name: "ASDA Sugarsnap Peas", pack: "160g", aisle: "Fruit & veg" },
  sweetpot:    { name: "ASDA Sweet Potatoes", pack: "1kg", aisle: "Fruit & veg" },
  mushrooms:   { name: "ASDA White Mushrooms", pack: "400g", aisle: "Fruit & veg" },
  courgettes:  { name: "Courgettes", pack: "pack of 2 or 3", aisle: "Fruit & veg", isNew: true, q: "courgettes" },
  cherrytom:   { name: "Cherry tomatoes", pack: "punnet", aisle: "Fruit & veg", isNew: true, q: "cherry tomatoes" },
  greenbeans:  { name: "Fine green beans", pack: "pack", aisle: "Fruit & veg", isNew: true, q: "fine green beans" },
  caulirice:   { name: "Cauliflower rice (microwave)", pack: "pack for 2", aisle: "Fruit & veg", isNew: true, q: "microwave cauliflower rice" },
  asparagus:   { name: "Asparagus", pack: "pack", aisle: "Fruit & veg", isNew: true, q: "asparagus" },
  lemon:       { name: "Lemons", pack: "small pack", aisle: "Fruit & veg", isNew: true, q: "lemons" },

  spinach:     { name: "ASDA Baby Spinach", pack: "180g", aisle: "Salad" },
  salad:       { name: "ASDA Baby Leaf Salad", pack: "180g", aisle: "Salad" },
  slaw:        { name: "ASDA Coleslaw", pack: "300g", aisle: "Salad", q: "ASDA coleslaw 300g" },
  cucumber:    { name: "Cucumber", pack: "1", aisle: "Salad", isNew: true, q: "cucumber" },
  lettuce:     { name: "Little Gem lettuce", pack: "pack of 2", aisle: "Salad", isNew: true, q: "little gem lettuce" },

  cheddar:     { name: "ASDA British Mature Cheddar", pack: "400g", aisle: "Fridge" },
  mozzarella:  { name: "ASDA Grated Mozzarella", pack: "250g", aisle: "Fridge" },
  halloumi:    { name: "Halloumi", pack: "pack", aisle: "Fridge", isNew: true, q: "halloumi" },

  sourcream:   { name: "Old El Paso Soured Cream", pack: "230g", aisle: "Sauces & seasonings" },
  guac:        { name: "Old El Paso Squeezy Chunky Guacamole", pack: "240g", aisle: "Sauces & seasonings" },
  mexmix:      { name: "Maggi So Juicy Sweet & Spicy Mexican Chicken mix", pack: "38g", aisle: "Sauces & seasonings", q: "Maggi Juicy Sweet & Spicy Mexican Chicken" },
  bbqmix:      { name: "Maggi So Juicy BBQ Chicken mix", pack: "41g", aisle: "Sauces & seasonings", q: "Maggi Juicy Sweet & Sticky BBQ Chicken" },
  garlicmix:   { name: "Maggi So Juicy Garlic Chicken mix", pack: "30g", aisle: "Sauces & seasonings", q: "Maggi Juicy Aromatic Garlic Chicken" },
  koreanmix:   { name: "Maggi Crispy Korean BBQ Seasoning Mix", pack: "70g", aisle: "Sauces & seasonings", q: "Maggi Crispy Korean BBQ Seasoning" },
  butterSauce: { name: "Sharwood's Butter Chicken Mild Curry Sauce", pack: "420g", aisle: "Sauces & seasonings" },
  thaiSauce:   { name: "Sharwood's Thai Red Curry Sauce", pack: "415g", aisle: "Sauces & seasonings", q: "Sharwood's Thai Red Curry Cooking Sauce 415g" },
  tagineSauce: { name: "Al Fez Moroccan Chicken Tagine Sauce", pack: "450g", aisle: "Sauces & seasonings", q: "Al Fez Moroccan Chicken Tagine Sauce 450g" },
  pesto:       { name: "Green pesto", pack: "jar", aisle: "Sauces & seasonings", isNew: true, q: "green pesto" },

  couscous:    { name: "Al Fez Moroccan Spiced Couscous", pack: "200g", aisle: "Rice & couscous" },
  chopTom:     { name: "ASDA Chopped Tomatoes", pack: "4 x 400g", aisle: "Tins & jars" },
  swpfries:    { name: "ASDA Seasoned Sweet Potato Fries", pack: "500g", aisle: "Frozen" },
  buns:        { name: "ASDA Bakery 4 Brioche Burger Buns", pack: "4", aisle: "Bakery", q: "ASDA brioche burger buns" },

  bbCurry:     { name: "Bom Bahia by ASDA curry (Tandoori Butter Chicken or Kashmiri Korma)", pack: "400g", aisle: "Ready meals", q: "Bom Bahia chicken" },
  bbRice:      { name: "Bom Bahia by ASDA Royal Pilau Rice", pack: "300g", aisle: "Ready meals", q: "Bom Bahia Royal Pilau Rice" },
  bbBhaji:     { name: "Bom Bahia by ASDA Onion Bhajis", pack: "200g", aisle: "Ready meals", q: "Bom Bahia Onion Bhajis" },

  oil:         { name: "Olive or vegetable oil", pack: "", aisle: "Check the cupboard", staple: true, q: "olive oil" },
  saltpep:     { name: "Salt and pepper", pack: "", aisle: "Check the cupboard", staple: true, q: "salt and pepper" },
  garlic:      { name: "COOK by ASDA Easy Garlic", pack: "95g", aisle: "Check the cupboard", staple: true },
  cajun:       { name: "COOK by ASDA Cajun Seasoning", pack: "58g", aisle: "Check the cupboard", staple: true },
  foil:        { name: "Kitchen foil", pack: "10m", aisle: "Check the cupboard", staple: true, q: "ASDA Kitchen Foil" }
};

// fan: oven temperature in °C for a fan oven. mins: oven time.
// checkPack: shop-bought item, so follow the pack if it differs.
// stage: optional reminder during cooking (minutes left on the timer).
// before: optional reminder shown the evening before (e.g. defrosting).
window.MEALS = [
  {
    id: "bbq-chicken", name: "BBQ chicken thighs and broccoli", source: "orders", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Put the chicken thighs on the tray. Sprinkle over the Maggi BBQ mix and 1 tbsp oil, then turn them over with your hands to coat.",
      "Cut the broccoli into big florets and add them around the chicken with a drizzle of oil, salt and pepper.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle.",
    items: [["thighs", 0.7], ["bbqmix", 1], ["broccoli", 1], ["oil"], ["saltpep"], ["foil"]],
    eat: [["thighs", 318], ["bbqmix", 41], ["broccoli", 300], ["oil", 18.5]]
  },
  {
    id: "garlic-chicken", name: "Garlic chicken thighs and roast veg", source: "orders", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Cut 1 courgette, 1 pepper and 1 onion into big chunks and spread them on the tray.",
      "Lay the chicken thighs on top. Sprinkle over the Maggi garlic mix and 1 tbsp oil and mix with your hands.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle.",
    items: [["thighs", 0.7], ["garlicmix", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["oil"], ["foil"]],
    eat: [["thighs", 318], ["garlicmix", 30], ["courgettes", 150], ["peppers", 130], ["onions", 130], ["oil", 14]]
  },
  {
    id: "fajita-bowls", name: "Mexican chicken fajita bowls", source: "orders", protein: "chicken",
    fan: 200, mins: 25,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Slice 2 peppers and 1 onion into strips and spread them on the tray.",
      "Lay the chicken thighs on top. Sprinkle over the Maggi Mexican mix and 1 tbsp oil and mix with your hands.",
      "Put the tray in the oven and start the timer. Grate a little cheddar while you wait, or after bedtime."
    ],
    serve: "Slice the chicken. Serve on salad leaves with the peppers, guacamole, soured cream and cheddar.",
    items: [["thighs", 0.7], ["mexmix", 1], ["peppers", 0.67], ["onions", 0.34], ["salad", 0.5], ["guac", 0.5], ["sourcream", 0.5], ["cheddar", 0.1], ["oil"], ["foil"]],
    eat: [["thighs", 318], ["mexmix", 38], ["peppers", 260], ["onions", 130], ["salad", 90], ["guac", 120], ["sourcream", 115], ["cheddar", 40], ["oil", 14]]
  },
  {
    id: "korean-chicken", name: "Korean BBQ chicken with peppers and broccoli", source: "orders", protein: "chicken",
    fan: 200, mins: 25,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Put the chicken thighs on the tray with 1 tbsp oil. Sprinkle over half the Maggi Korean BBQ mix and turn to coat.",
      "Slice 1 pepper and cut half a broccoli into florets. Add them around the chicken with a little oil.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle. Keep the rest of the mix for another week.",
    items: [["thighs", 0.7], ["koreanmix", 0.5], ["peppers", 0.34], ["broccoli", 0.5], ["oil"], ["foil"]],
    eat: [["thighs", 318], ["koreanmix", 35], ["peppers", 130], ["broccoli", 150], ["oil", 18.5]]
  },
  {
    id: "cajun-chicken", name: "Cajun chicken and sweet potato wedges", source: "orders", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Cut 2 medium sweet potatoes into wedges (no need to peel). Toss them on the tray with 1 tbsp oil and a pinch of salt.",
      "Add the chicken thighs. Sprinkle 2 tsp Cajun seasoning over the chicken and wedges and mix with your hands.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Serve with salad leaves. Check the chicken is cooked through.",
    items: [["thighs", 0.7], ["sweetpot", 0.5], ["salad", 0.5], ["cajun"], ["oil"], ["saltpep"], ["foil"]],
    eat: [["thighs", 318], ["sweetpot", 500], ["salad", 90], ["oil", 14]]
  },
  {
    id: "butter-chicken", name: "Butter chicken traybake with cauliflower rice", source: "orders", protein: "chicken",
    fan: 190, mins: 30,
    prep: [
      "Put the oven on to 190°C fan.",
      "Put the chicken thighs in a deep oven dish and pour over the jar of Sharwood's butter chicken sauce.",
      "Cover the dish tightly with foil.",
      "Put the dish in the oven and start the timer."
    ],
    serve: "When the timer goes, stir in half the bag of spinach until it wilts. Microwave the cauliflower rice (about 3 minutes, check the pack) and serve.",
    items: [["thighs", 0.7], ["butterSauce", 1], ["spinach", 0.5], ["caulirice", 1], ["foil"]],
    eat: [["thighs", 318], ["butterSauce", 420], ["spinach", 90], ["caulirice", 200]]
  },
  {
    id: "thai-chicken", name: "Thai red curry chicken traybake with sugar snaps", source: "orders", protein: "chicken",
    fan: 190, mins: 30,
    prep: [
      "Put the oven on to 190°C fan.",
      "Slice 1 pepper and put it in a deep oven dish with the chicken thighs.",
      "Pour over the jar of Sharwood's Thai red curry sauce and cover tightly with foil.",
      "Put the dish in the oven and start the timer."
    ],
    serve: "Microwave the sugar snaps with a splash of water for 2 minutes and serve on the side.",
    items: [["thighs", 0.7], ["thaiSauce", 1], ["peppers", 0.34], ["sugarsnaps", 1], ["foil"]],
    eat: [["thighs", 318], ["thaiSauce", 415], ["peppers", 130], ["sugarsnaps", 160]]
  },
  {
    id: "tagine", name: "Moroccan chicken tagine traybake", source: "orders", protein: "chicken",
    fan: 190, mins: 30,
    prep: [
      "Put the oven on to 190°C fan.",
      "Cut 1 onion into wedges and put it in a deep oven dish with the chicken thighs.",
      "Pour over the jar of Al Fez tagine sauce and cover tightly with foil.",
      "Put the dish in the oven and start the timer."
    ],
    serve: "Stir in half the bag of spinach. Make half the couscous with boiling water (5 minutes, check the pack) and serve a small portion each.",
    items: [["thighs", 0.7], ["tagineSauce", 1], ["onions", 0.34], ["spinach", 0.5], ["couscous", 0.5], ["foil"]],
    eat: [["thighs", 318], ["tagineSauce", 450], ["onions", 130], ["spinach", 90], ["couscous", 100]]
  },
  {
    id: "hunters", name: "Hunter's chicken with broccoli and salad", source: "orders", protein: "chicken",
    fan: 190, mins: 30, checkPack: true,
    prep: [
      "Put the oven on to 190°C fan, or the temperature on the pack.",
      "Put the Hunter's chicken on a lined tray.",
      "Cut half a broccoli into florets and add them to the tray with a little oil.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Serve with salad leaves.",
    items: [["hunters", 1], ["broccoli", 0.5], ["salad", 0.5], ["oil"], ["foil"]],
    eat: [["hunters", 404], ["broccoli", 150], ["salad", 90], ["oil", 4.5]]
  },
  {
    id: "burgers", name: "Angus steak burgers with sweet potato fries", source: "orders", protein: "beef",
    fan: 200, mins: 25, checkPack: true,
    prep: [
      "Put the oven on to 200°C fan, or the temperature on the packs.",
      "Put the 2 burgers on one side of a lined tray.",
      "Spread half the bag of sweet potato fries on the other side.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Add a slice of cheddar to each burger for the last minute if you like. Serve each on half a brioche bun with salad leaves.",
    items: [["burgers", 1], ["swpfries", 0.5], ["buns", 0.25], ["salad", 0.5], ["cheddar", 0.1], ["foil"]],
    eat: [["burgers", 248], ["swpfries", 250], ["buns", 50], ["salad", 90], ["cheddar", 40]]
  },
  {
    id: "steak", name: "Rump steaks with garlic butter, mushrooms and tomatoes", source: "orders", protein: "beef",
    fan: 200, mins: 25, checkPack: true,
    stage: { minsLeft: 10, text: "Add the steaks to the tray now." },
    prep: [
      "Put the oven on to 200°C fan.",
      "Halve the mushrooms and put them on a lined tray with the cherry tomatoes, 1 tbsp oil, salt and pepper.",
      "Put the tray in the oven and start the timer.",
      "When the timer beeps with 10 minutes left, add the steaks to the tray (about 10 minutes gives medium)."
    ],
    serve: "Put the garlic butter on the steaks and rest them for 5 minutes. Serve with salad leaves.",
    items: [["steaks", 1], ["mushrooms", 0.5], ["cherrytom", 1], ["salad", 0.5], ["oil"], ["saltpep"], ["foil"]],
    eat: [["steaks", 306], ["mushrooms", 200], ["cherrytom", 250], ["salad", 90], ["oil", 14]]
  },
  {
    id: "ribs", name: "BBQ pork ribs with slaw", source: "orders", protein: "pork",
    fan: 180, mins: 30, checkPack: true,
    prep: [
      "Put the oven on to 180°C fan, or the temperature on the pack.",
      "Put the ribs in a foil-lined tray, as the pack says.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Serve with coleslaw and salad leaves.",
    items: [["ribs", 1], ["slaw", 1], ["salad", 0.5], ["foil"]],
    eat: [["ribs", 374], ["slaw", 300], ["salad", 90]]
  },
  {
    id: "curry-night", name: "Curry night: Bom Bahia dine-in", source: "orders", protein: "chicken", treat: true,
    fan: 180, mins: 30, checkPack: true,
    prep: [
      "Put the oven on to the temperature on the packs (usually about 180°C fan).",
      "Take the sleeves off, pierce the film and put the curries, rice and bhajis on a tray.",
      "Put the tray in the oven and start the timer. Some packs need different times, so check them."
    ],
    serve: "Stir the curries before serving. This one is a treat night, higher in carbs.",
    items: [["bbCurry", 2], ["bbRice", 1], ["bbBhaji", 1]],
    eat: [["bbCurry", 784], ["bbRice", 294], ["bbBhaji", 183]]
  },
  {
    id: "pesto-salmon", name: "Pesto salmon with green beans and cherry tomatoes", source: "new", protein: "fish",
    fan: 190, mins: 20,
    prep: [
      "Put the oven on to 190°C fan. Line a tray with foil.",
      "Put the green beans and cherry tomatoes on the tray with a drizzle of oil, salt and pepper.",
      "Put the 2 salmon fillets on top and spread 1 tbsp pesto over each.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "The salmon is done when it flakes easily.",
    items: [["salmon", 1], ["pesto", 0.3], ["greenbeans", 1], ["cherrytom", 1], ["oil"], ["saltpep"], ["foil"]],
    eat: [["salmon", 221], ["pesto", 30], ["greenbeans", 180], ["cherrytom", 250], ["oil", 4.5]]
  },
  {
    id: "cod-chorizo", name: "Cod, chorizo and pepper traybake", source: "new", protein: "fish",
    fan: 200, mins: 20,
    prep: [
      "Put the oven on to 200°C fan. Line a tray with foil.",
      "Thinly slice 2 peppers and 1 onion. Spread them on the tray with the diced chorizo and a handful of cherry tomatoes.",
      "Put the 2 cod fillets on top with a drizzle of oil, salt and pepper.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "The cod is done when it is white all the way through and flakes easily.",
    items: [["cod", 1], ["chorizo", 1], ["peppers", 0.67], ["onions", 0.34], ["cherrytom", 0.5], ["oil"], ["saltpep"], ["foil"]],
    eat: [["cod", 221], ["chorizo", 130], ["peppers", 260], ["onions", 130], ["cherrytom", 125], ["oil", 4.5]]
  },
  {
    id: "halloumi-chicken", name: "Chicken, halloumi and veg traybake", source: "new", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Cut 1 courgette, 1 pepper and 1 onion into chunks and slice the halloumi into thick pieces.",
      "Put everything on the tray with the chicken thighs, 1 tbsp oil and 1 tsp Easy Garlic. Mix with your hands.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle.",
    items: [["thighs", 0.6], ["halloumi", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["garlic"], ["oil"], ["foil"]],
    eat: [["thighs", 273], ["halloumi", 225], ["courgettes", 150], ["peppers", 130], ["onions", 130], ["oil", 14]]
  },
  {
    id: "meatball-bake", name: "Beef meatball, tomato and mozzarella bake", source: "new", protein: "beef",
    fan: 200, mins: 25,
    prep: [
      "Put the oven on to 200°C fan.",
      "Tip 1 tin of chopped tomatoes into a deep oven dish. Stir in 1 tsp Easy Garlic, salt and pepper.",
      "Add the meatballs and stir in half the bag of spinach.",
      "Scatter half the bag of mozzarella on top. Put the dish in the oven and start the timer."
    ],
    serve: "Check the meatballs are cooked through. Serve with salad leaves.",
    items: [["meatballs", 1], ["chopTom", 0.25], ["spinach", 0.5], ["mozzarella", 0.5], ["salad", 0.5], ["garlic"], ["saltpep"]],
    eat: [["meatballs", 255], ["chopTom", 400], ["spinach", 90], ["mozzarella", 125], ["salad", 90]]
  },
  {
    id: "sausage-traybake", name: "Chicken sausage and veg traybake", source: "new", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Cut 1 courgette, 1 pepper and 1 onion into chunks and spread them on the tray with a handful of cherry tomatoes.",
      "Add the sausages, drizzle everything with 1 tbsp oil, salt and pepper and mix.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the sausages are cooked through.",
    items: [["sausages", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["cherrytom", 0.5], ["oil"], ["saltpep"], ["foil"]],
    eat: [["sausages", 300], ["courgettes", 150], ["peppers", 130], ["onions", 130], ["cherrytom", 125], ["oil", 14]]
  },
  {
    id: "thigh-veg-traybake", name: "Chicken thighs with peppers, onion and courgette", source: "orders", protein: "chicken",
    fan: 200, mins: 30,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Cut 2 peppers, 1 onion and 1 courgette into big chunks and spread them on the tray.",
      "Add the chicken thighs. Drizzle over 1 tbsp oil, add 1 tsp Easy Garlic, salt and pepper, and mix with your hands.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle.",
    items: [["thighs", 0.7], ["peppers", 0.67], ["onions", 0.34], ["courgettes", 0.5], ["garlic"], ["oil"], ["saltpep"], ["foil"]],
    eat: [["thighs", 318], ["peppers", 260], ["onions", 130], ["courgettes", 150], ["oil", 14]]
  },
  {
    id: "bb-butter-chicken", name: "Bom Bahia tandoori butter chicken with cauliflower rice and cucumber salad", source: "orders", protein: "chicken",
    fan: 180, mins: 30, checkPack: true,
    prep: [
      "Put the oven on to the temperature on the packs (usually about 180°C fan).",
      "Take the sleeves off, pierce the film and put both curries on a tray.",
      "Put the tray in the oven and start the timer.",
      "While it cooks, slice half the cucumber and season it with salt, pepper and a squeeze of lemon."
    ],
    serve: "Stir the curries. Microwave the cauliflower rice (about 3 minutes, check the pack) and serve with the cucumber salad.",
    items: [["bbCurry", 2], ["caulirice", 1], ["cucumber", 0.5], ["lemon", 0.25], ["saltpep"]],
    eat: [["bbCurry", 784], ["caulirice", 200], ["cucumber", 150]]
  },
  {
    id: "lamb-courgette-bake", name: "Lamb mince and courgette bake with tomato and mozzarella", source: "orders", protein: "lamb",
    fan: 190, mins: 35,
    stage: { minsLeft: 10, text: "Stir the bake, then scatter the mozzarella on top." },
    before: "Move the frozen lamb mince from the freezer to the bottom shelf of the fridge, on a plate, so it is fully thawed for tomorrow's dinner. Use it within 24 hours of thawing.",
    prep: [
      "Check the lamb mince has fully thawed in the fridge: soft all the way through, with no ice. If it is still icy, defrost it in the microwave on the defrost setting and cook it straight away.",
      "Put the oven on to 190°C fan.",
      "Crumble the lamb mince into a deep oven dish, breaking it into small pieces.",
      "Slice 1 courgette and add it with 1 tin of chopped tomatoes, 1 tsp Easy Garlic, salt and pepper. Stir well.",
      "Put the dish in the oven and start the timer. When it beeps with 10 minutes left, stir it and scatter the mozzarella on top."
    ],
    serve: "Check the lamb is cooked through, with no pink left. Spoon off any extra fat and liquid before serving, with a small bread roll each on the side.",
    items: [["lambmince", 1], ["courgettes", 0.5], ["chopTom", 0.25], ["mozzarella", 0.5], ["rolls", 0.34], ["garlic"], ["saltpep"]],
    eat: [["lambmince", 400], ["courgettes", 150], ["chopTom", 400], ["mozzarella", 125], ["rolls", 80]]
  },
  {
    id: "fajita-lettuce", name: "Chicken fajitas in lettuce cups with guacamole and soured cream", source: "orders", protein: "chicken",
    fan: 200, mins: 25,
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Slice 2 peppers and 1 onion into strips and spread them on the tray.",
      "Lay the chicken thighs on top. Sprinkle over the Maggi Mexican mix and 1 tbsp oil and mix with your hands.",
      "Put the tray in the oven and start the timer. Separate the lettuce leaves while you wait."
    ],
    serve: "Slice the chicken. Spoon it into the lettuce cups with the peppers and onion, then top with guacamole and soured cream.",
    items: [["thighs", 0.7], ["mexmix", 1], ["peppers", 0.67], ["onions", 0.34], ["lettuce", 1], ["guac", 0.5], ["sourcream", 0.5], ["oil"], ["foil"]],
    eat: [["thighs", 318], ["mexmix", 38], ["peppers", 260], ["onions", 130], ["lettuce", 160], ["guac", 120], ["sourcream", 115], ["oil", 14]]
  },
  {
    id: "salmon-asparagus", name: "Salmon with asparagus and lemon", source: "new", protein: "fish",
    fan: 190, mins: 20,
    prep: [
      "Put the oven on to 190°C fan. Line a tray with foil.",
      "Snap the woody ends off the asparagus and spread it on the tray with a drizzle of oil, salt and pepper.",
      "Put the 2 salmon fillets on top. Thinly slice half a lemon and lay the slices over the salmon.",
      "Put the tray in the oven and start the timer."
    ],
    serve: "The salmon is done when it flakes easily. Squeeze the other half of the lemon over before serving.",
    items: [["salmon", 1], ["asparagus", 1], ["lemon", 0.5], ["oil"], ["saltpep"], ["foil"]],
    eat: [["salmon", 221], ["asparagus", 100], ["oil", 4.5]]
  },
  {
    id: "ribs-beans", name: "BBQ pork mini ribs with green beans and coleslaw", source: "orders", protein: "pork",
    fan: 180, mins: 30, checkPack: true,
    stage: { minsLeft: 15, text: "Put the green beans in the oven now." },
    prep: [
      "Put the oven on to 180°C fan, or the temperature on the pack.",
      "Put the ribs in a foil-lined tray, as the pack says.",
      "Put the green beans on a small tray with a drizzle of oil, salt and pepper, ready to go in.",
      "Put the ribs in the oven and start the timer. When it beeps with 15 minutes left, add the green beans."
    ],
    serve: "Serve with the coleslaw.",
    items: [["ribs", 1], ["greenbeans", 1], ["slaw", 1], ["oil"], ["saltpep"], ["foil"]],
    eat: [["ribs", 374], ["greenbeans", 180], ["slaw", 300], ["oil", 4.5]]
  },
  {
    id: "roast-chicken-breast", name: "Roast chicken breast with broccoli and green beans", source: "orders", protein: "chicken",
    fan: 200, mins: 25,
    stage: { minsLeft: 15, text: "Add the broccoli and green beans to the tray now." },
    prep: [
      "Put the oven on to 200°C fan. Line a large tray with foil.",
      "Put 2 chicken breasts on the tray and rub them with 1 tbsp oil, salt and pepper.",
      "Cut the broccoli into florets and put them in a bowl with the green beans, a drizzle of oil, salt and pepper, ready to go in.",
      "Put the chicken in the oven and start the timer. When it beeps with 15 minutes left, add the broccoli and beans to the tray."
    ],
    serve: "Check the chicken is cooked through, with no pink in the middle. Rest it for 5 minutes, then slice.",
    items: [["breast", 0.4], ["broccoli", 1], ["greenbeans", 0.5], ["oil"], ["saltpep"], ["foil"]],
    eat: [["breast", 400], ["broccoli", 300], ["greenbeans", 90], ["oil", 18.5]]
  }
];

// Your usual non-dinner items from past orders, to add to the list in one tap.
window.REGULARS = [
  "Whole milk 4 pints", "Skimmed milk 4 pints", "Bananas", "Easy peelers", "Eggs (12)",
  "Bread", "Bagels", "Yorkshire Tea (80)", "Coffee", "Cheddar", "Yogurts",
  "Nappies (size 6+)", "Baby wipes", "Little Dish meals", "Ella's Kitchen pouches",
  "Kiddylicious snacks", "Squash", "Pepsi Max"
];

// What the Asda button searches for each usual item (from what you last bought).
// Anything typed in by hand searches Asda for the words typed.
window.REGULAR_SEARCH = {
  "Whole milk 4 pints": "ASDA Whole British Milk 4 pints",
  "Skimmed milk 4 pints": "ASDA British Milk Skimmed 4 pints",
  "Bananas": "ASDA 6 Bananas",
  "Easy peelers": "ASDA Garden Gang Super Easy Peelers",
  "Eggs (12)": "ASDA 12 Free Range Eggs",
  "Bread": "Kingsmill So White Medium Sliced 800g",
  "Bagels": "New York Bakery Co Bagels",
  "Yorkshire Tea (80)": "Yorkshire Tea 80",
  "Coffee": "ASDA Italian Style Roasted Ground Coffee",
  "Cheddar": "ASDA British Cheddar 400g",
  "Yogurts": "yogurts",
  "Nappies (size 6+)": "Little Angels Comfort & Protect Nappies Size 6+",
  "Baby wipes": "Little Angels Sensitive Baby Wipes",
  "Little Dish meals": "Little Dish",
  "Ella's Kitchen pouches": "Ella's Kitchen pouch",
  "Kiddylicious snacks": "Kiddylicious",
  "Squash": "squash 1.5L",
  "Pepsi Max": "Pepsi Max No Sugar 24 x 330ml"
};

// ---------- Nutrition ----------
// Per 100g: kcal, protein, carbs, fat. Then the pack weight in grams and where the figures came from.
// The figures are for the food in the state given by "as". The grams in each meal's "eat" list are in the same state.
// est: true means an estimate: a similar product, a copy of the label typed in by the public, or a cooked weight we worked out.
// "<0.5g" on a label is stored as 0.5. Not counted, because the amounts are tiny: salt, pepper, Cajun seasoning, Easy Garlic, lemon.
var UK = "UK food data (CoFID 2021, via patient.info)", FS = "Copy of the Asda label on FatSecret";
window.NUTRITION = {
  thighs:      { kcal: 186, prot: 27,   carb: 0.5,  fat: 8.3,  pack: 650, as: "cooked", est: true, src: "Asda label (pan-fried). Cooked weight taken as 70% of raw" },
  breast:      { kcal: 106, prot: 24,   carb: 0,    fat: 1.1,  pack: 1000, as: "raw", src: UK },
  hunters:     { kcal: 168, prot: 20,   carb: 10,   fat: 5.2,  pack: 430, as: "cooked", src: "Asda label" },
  ribs:        { kcal: 232, prot: 16,   carb: 13,   fat: 13,   pack: 550, as: "cooked, without bones", src: "Asda label" },
  burgers:     { kcal: 209, prot: 23,   carb: 2.6,  fat: 12,   pack: 340, as: "cooked", est: true, src: FS + " (earlier version of the burger). Cooked weight taken as 73% of raw" },
  steaks:      { kcal: 220, prot: 24,   carb: 0.5,  fat: 13,   pack: 422, as: "cooked", est: true, src: "Asda label for its flat iron steaks with garlic butter (similar product)" },
  chorizo:     { kcal: 403, prot: 23,   carb: 3.4,  fat: 33,   pack: 130, as: "as sold", est: true, src: FS },
  meatballs:   { kcal: 210, prot: 20,   carb: 5.1,  fat: 12,   pack: 340, as: "cooked", est: true, src: FS + ". Cooked weight taken as 75% of raw" },
  sausages:    { kcal: 138, prot: 17,   carb: 4.4,  fat: 5.6,  pack: 300, as: "as sold", est: true, src: FS + ". Taken as a pack of 6 at 50g each" },
  salmon:      { kcal: 225, prot: 23,   carb: 1,    fat: 14,   pack: 260, as: "cooked", est: true, src: "Asda label (oven-baked). Cooked weight taken as 85% of raw" },
  cod:         { kcal: 88,  prot: 21,   carb: 0.5,  fat: 0.5,  pack: 260, as: "cooked", est: true, src: "Asda label (oven-baked). Cooked weight taken as 85% of raw" },
  lambmince:   { kcal: 254, prot: 18,   carb: 0.5,  fat: 20,   pack: 400, as: "raw", src: "Asda label" },
  bbCurry:     { kcal: 144, prot: 12,   carb: 4.3,  fat: 8.8,  pack: 400, as: "cooked", src: "Asda label (Tandoori Smoked Butter Chicken)" },
  bbRice:      { kcal: 192, prot: 3.6,  carb: 30,   fat: 6.4,  pack: 300, as: "cooked", src: "Asda label" },
  bbBhaji:     { kcal: 199, prot: 6.1,  carb: 21,   fat: 8.8,  pack: 200, as: "cooked", src: "Asda label" },

  peppers:     { kcal: 21,  prot: 0.8,  carb: 4.3,  fat: 0.2,  as: "raw", src: UK + ", red pepper; protein worked out from the other three" },
  onions:      { kcal: 35,  prot: 1,    carb: 8,    fat: 0.1,  as: "raw", src: UK },
  broccoli:    { kcal: 34,  prot: 4.3,  carb: 3,    fat: 0.6,  pack: 360, as: "raw", src: UK + "; carbs worked out from the other three" },
  sugarsnaps:  { kcal: 90,  prot: 6.7,  carb: 10,   fat: 1.6,  pack: 160, as: "raw", est: true, src: FS },
  sweetpot:    { kcal: 95,  prot: 1.1,  carb: 20.5, fat: 0.3,  pack: 1000, as: "raw", est: true, src: FS },
  mushrooms:   { kcal: 7,   prot: 1,    carb: 0.3,  fat: 0.2,  pack: 400, as: "raw", src: UK },
  courgettes:  { kcal: 16,  prot: 1.3,  carb: 2.3,  fat: 0.2,  pack: 330, as: "raw", src: UK },
  cherrytom:   { kcal: 22,  prot: 1.1,  carb: 3.6,  fat: 0.5,  pack: 250, as: "raw", src: UK },
  greenbeans:  { kcal: 24,  prot: 2.2,  carb: 3.1,  fat: 0.4,  pack: 180, as: "raw", src: UK + "; protein worked out from the other three" },
  asparagus:   { kcal: 25,  prot: 2.9,  carb: 2,    fat: 0.6,  pack: 100, as: "raw", src: UK },
  spinach:     { kcal: 16,  prot: 2.6,  carb: 0.2,  fat: 0.6,  pack: 180, as: "raw", src: UK },
  lettuce:     { kcal: 11,  prot: 1.2,  carb: 1.4,  fat: 0.1,  as: "raw", src: UK },
  cucumber:    { kcal: 15,  prot: 1,    carb: 1.2,  fat: 0.6,  as: "raw", est: true, src: FS },
  salad:       { kcal: 21,  prot: 1.7,  carb: 1.8,  fat: 0.5,  pack: 180, as: "raw", est: true, src: FS },
  caulirice:   { kcal: 35,  prot: 2.5,  carb: 4.4,  fat: 0.4,  pack: 200, as: "as sold", est: true, src: FS },
  slaw:        { kcal: 167, prot: 0.9,  carb: 6.5,  fat: 15,   pack: 300, as: "as sold", est: true, src: FS },

  cheddar:     { kcal: 416, prot: 25,   carb: 0.5,  fat: 35,   pack: 400, as: "as sold", est: true, src: FS + " (grated mature cheddar)" },
  mozzarella:  { kcal: 295, prot: 24,   carb: 2.4,  fat: 21,   pack: 250, as: "as sold", est: true, src: FS },
  halloumi:    { kcal: 320, prot: 22,   carb: 2.3,  fat: 25,   pack: 225, as: "as sold", est: true, src: FS + ". Taken as a 225g pack" },
  sourcream:   { kcal: 120, prot: 0.7,  carb: 19.3, fat: 4,    pack: 230, as: "as sold", est: true, src: "Copy of the Old El Paso label on FatSecret (soured cream topping)" },
  guac:        { kcal: 94,  prot: 1.3,  carb: 8.8,  fat: 5.6,  pack: 240, as: "as sold", est: true, src: "Copy of the Old El Paso label on FatSecret" },

  mexmix:      { kcal: 308, prot: 7.1,  carb: 53.5, fat: 5.1,  pack: 38, as: "dry", src: "Maggi website" },
  bbqmix:      { kcal: 363, prot: 4.3,  carb: 77.8, fat: 2,    pack: 41, as: "dry", est: true, src: "Sainsbury's label page; protein from FatSecret" },
  garlicmix:   { kcal: 325, prot: 8.5,  carb: 58.7, fat: 4.3,  pack: 30, as: "dry", src: "Maggi website and McGrocer label page" },
  koreanmix:   { kcal: 401, prot: 14,   carb: 62.2, fat: 9.6,  pack: 70, as: "dry", est: true, src: "Copy of the Maggi label on FatSecret" },
  butterSauce: { kcal: 103, prot: 0.9,  carb: 8.2,  fat: 7.2,  pack: 420, as: "as sold", src: "Sharwood's label figures" },
  thaiSauce:   { kcal: 93,  prot: 1,    carb: 8.8,  fat: 5.6,  pack: 415, as: "as sold", src: "Waitrose label page" },
  tagineSauce: { kcal: 75,  prot: 1.3,  carb: 11,   fat: 2.4,  pack: 450, as: "as sold", src: "Tesco label page" },
  pesto:       { kcal: 319, prot: 4.4,  carb: 8.2,  fat: 29,   as: "as sold", est: true, src: FS },
  couscous:    { kcal: 350, prot: 13,   carb: 66,   fat: 3,    pack: 200, as: "dry", src: "Sainsbury's label page" },
  chopTom:     { kcal: 19,  prot: 1.1,  carb: 3.8,  fat: 0.1,  pack: 1600, as: "as sold", src: UK },
  swpfries:    { kcal: 123, prot: 2.1,  carb: 18.4, fat: 3.8,  pack: 500, as: "frozen", est: true, src: FS + " (per quarter pack, 125g frozen)" },
  buns:        { kcal: 280, prot: 9.4,  carb: 52,   fat: 3.8,  pack: 200, as: "as sold", est: true, src: FS + " (per bun, taken as 50g)" },
  rolls:       { kcal: 270, prot: 8.5,  carb: 50,   fat: 3.5,  as: "as sold", est: true, src: FS + " (soft white finger rolls, 40g each)" },
  oil:         { kcal: 899, prot: 0,    carb: 0,    fat: 100,  as: "as sold", src: UK },

  // Only used by the standard breakfasts and lunches below. Never on the shopping list.
  egg:         { kcal: 131, prot: 13,   carb: 0,    fat: 9,    as: "raw, no shell", src: UK },
  butter:      { kcal: 745, prot: 0.6,  carb: 0.6,  fat: 82,   as: "as sold", est: true, src: FS },
  semimilk:    { kcal: 46,  prot: 3.5,  carb: 4.5,  fat: 1.7,  as: "as sold", src: UK + "; carbs worked out from the other three" },
  weetabix:    { kcal: 362, prot: 12,   carb: 69,   fat: 2,    as: "dry", src: "Weetabix website" },
  cookedbreast:{ kcal: 148, prot: 32,   carb: 0,    fat: 2.2,  as: "cooked", src: UK },
  tuna:        { kcal: 109, prot: 25,   carb: 0.5,  fat: 1,    as: "drained", est: true, src: FS + " (chunks in spring water). Taken as 102g drained" }
};

// Standard breakfasts and lunches: one person. Read by the fitness app; not shown in the planner.
window.MY_MEALS = {
  breakfast: [
    { id: "b-eggs", name: "3 scrambled eggs", eat: [["egg", 150], ["butter", 5], ["semimilk", 15]] },
    { id: "b-weetabix", name: "3 Weetabix with milk", eat: [["weetabix", 56.25], ["semimilk", 206]] }
  ],
  lunch: [
    { id: "l-chicken", name: "Chicken salad", eat: [["cookedbreast", 150], ["salad", 60], ["cucumber", 80], ["cherrytom", 80], ["oil", 14]] },
    { id: "l-tuna", name: "Tuna salad", eat: [["tuna", 102], ["salad", 60], ["cucumber", 80], ["cherrytom", 80], ["oil", 14]] }
  ]
};

// Works out kcal, prot, carb and fat per portion from the "eat" list (grams for the whole recipe).
// If any figure is missing, the meal gets no figures at all rather than a wrong total.
(function () {
  var KEYS = ["kcal", "prot", "carb", "fat"];
  function work(m, portions) {
    var t = { kcal: 0, prot: 0, carb: 0, fat: 0 }, est = false, ok = !!(m.eat && m.eat.length);
    (m.eat || []).forEach(function (e) {
      var n = window.NUTRITION[e[0]];
      KEYS.forEach(function (k) { if (!n || typeof n[k] !== "number") ok = false; else t[k] += n[k] * e[1] / 100; });
      if (n && n.est) est = true;
    });
    if (!ok) return;
    KEYS.forEach(function (k) { m[k] = Math.round(t[k] / portions); });
    m.est = est;
  }
  window.MEALS.forEach(function (m) { work(m, 2); });
  window.MY_MEALS.breakfast.concat(window.MY_MEALS.lunch).forEach(function (m) { work(m, 1); });
})();
