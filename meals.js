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
  lambmince:   { name: "Frozen lamb mince", pack: "500g", aisle: "Frozen", isNew: true, q: "frozen lamb mince" },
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
  slaw:        { name: "Coleslaw (lighter)", pack: "tub", aisle: "Salad", isNew: true, q: "lighter coleslaw" },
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
    items: [["thighs", 0.7], ["bbqmix", 1], ["broccoli", 1], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["thighs", 0.7], ["garlicmix", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["oil"], ["foil"]]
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
    items: [["thighs", 0.7], ["mexmix", 1], ["peppers", 0.67], ["onions", 0.34], ["salad", 0.5], ["guac", 0.5], ["sourcream", 0.5], ["cheddar", 0.1], ["oil"], ["foil"]]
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
    items: [["thighs", 0.7], ["koreanmix", 0.5], ["peppers", 0.34], ["broccoli", 0.5], ["oil"], ["foil"]]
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
    items: [["thighs", 0.7], ["sweetpot", 0.5], ["salad", 0.5], ["cajun"], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["thighs", 0.7], ["butterSauce", 1], ["spinach", 0.5], ["caulirice", 1], ["foil"]]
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
    items: [["thighs", 0.7], ["thaiSauce", 1], ["peppers", 0.34], ["sugarsnaps", 1], ["foil"]]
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
    items: [["thighs", 0.7], ["tagineSauce", 1], ["onions", 0.34], ["spinach", 0.5], ["couscous", 0.5], ["foil"]]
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
    items: [["hunters", 1], ["broccoli", 0.5], ["salad", 0.5], ["oil"], ["foil"]]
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
    items: [["burgers", 1], ["swpfries", 0.5], ["buns", 0.25], ["salad", 0.5], ["cheddar", 0.1], ["foil"]]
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
    items: [["steaks", 1], ["mushrooms", 0.5], ["cherrytom", 1], ["salad", 0.5], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["ribs", 1], ["slaw", 1], ["salad", 0.5], ["foil"]]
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
    items: [["bbCurry", 2], ["bbRice", 1], ["bbBhaji", 1]]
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
    items: [["salmon", 1], ["pesto", 0.3], ["greenbeans", 1], ["cherrytom", 1], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["cod", 1], ["chorizo", 1], ["peppers", 0.67], ["onions", 0.34], ["cherrytom", 0.5], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["thighs", 0.6], ["halloumi", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["garlic"], ["oil"], ["foil"]]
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
    items: [["meatballs", 1], ["chopTom", 0.25], ["spinach", 0.5], ["mozzarella", 0.5], ["salad", 0.5], ["garlic"], ["saltpep"]]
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
    items: [["sausages", 1], ["courgettes", 0.5], ["peppers", 0.34], ["onions", 0.34], ["cherrytom", 0.5], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["thighs", 0.7], ["peppers", 0.67], ["onions", 0.34], ["courgettes", 0.5], ["garlic"], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["bbCurry", 2], ["caulirice", 1], ["cucumber", 0.5], ["lemon", 0.25], ["saltpep"]]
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
    items: [["lambmince", 1], ["courgettes", 0.5], ["chopTom", 0.25], ["mozzarella", 0.5], ["rolls", 0.34], ["garlic"], ["saltpep"]]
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
    items: [["thighs", 0.7], ["mexmix", 1], ["peppers", 0.67], ["onions", 0.34], ["lettuce", 1], ["guac", 0.5], ["sourcream", 0.5], ["oil"], ["foil"]]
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
    items: [["salmon", 1], ["asparagus", 1], ["lemon", 0.5], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["ribs", 1], ["greenbeans", 1], ["slaw", 1], ["oil"], ["saltpep"], ["foil"]]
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
    items: [["breast", 0.4], ["broccoli", 1], ["greenbeans", 0.5], ["oil"], ["saltpep"], ["foil"]]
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
