// Video and still media is kept together in outputr video for easy server hosting.
const dishes = [
  { id: 1, name: "Idli", category: "Idli", icon: "🥥", region: "Tamil Nadu" },
  { id: 2, name: "Masala dosa", category: "Dosa", icon: "🥞", region: "Karnataka" },
  { id: 3, name: "Ven pongal", category: "Rice", icon: "🍚", region: "Tamil Nadu" },
  { id: 4, name: "Rava upma", category: "Tiffin", icon: "🥣", region: "Across South India" },
  { id: 5, name: "Pesarattu", category: "Dosa", icon: "🌿", region: "Andhra Pradesh" },
  { id: 6, name: "Medu vada", category: "Fried", icon: "🍩", region: "Karnataka" },
  { id: 7, name: "Rava idli", category: "Idli", icon: "🧁", region: "Karnataka" },
  { id: 8, name: "Appam", category: "Dosa", icon: "🥞", region: "Kerala" },
  { id: 9, name: "Lemon rice", category: "Rice", icon: "🍋", region: "Across South India" },
  { id: 10, name: "Uttapam", category: "Dosa", icon: "🫓", region: "Tamil Nadu" },
  { id: 11, name: "Puttu", category: "Tiffin", icon: "🌽", region: "Kerala" },
  { id: 12, name: "Onion rava dosa", category: "Dosa", icon: "🧇", region: "Tamil Nadu" },
  {
    id: 13,
    name: "Crunchy carrot & cucumber salad",
    meal: "Dinner",
    category: "Salads",
    icon: "🥗",
    video: "outputr video/AQOWLSI0ZQHmw82Ekkwe3QetTCZufZl8honheG_64uCLQgIAtqzzGqhC-IwzwZKYKMYdsiUCFc5GLTXjJAMpw4uV33lVU8ju0KZQykE.mp4",
    subtitle: "Lemon-honey dressing · sesame",
    searchText: "red onion olive oil garlic chilli flakes",
    ingredients: ["Carrot, grated or cut into fine ribbons", "Cucumber, cut into fine ribbons", "Red onion, thinly sliced", "Lemon juice", "Honey", "Olive oil", "Garlic, grated", "Chilli flakes and salt", "Sesame seeds, to finish"],
    steps: ["Grate or finely ribbon the carrot and cucumber, then place them in a bowl.", "Thinly slice the red onion and add it to the vegetables.", "Whisk lemon juice, honey, olive oil, grated garlic, chilli flakes, and salt into a dressing.", "Toss the vegetables with the dressing and sprinkle sesame seeds over the salad."],
    recipeNote: "The video does not show ingredient quantities, so adjust the dressing to taste.",
  },
  {
    id: 14,
    name: "Gluten-Free High Protein Wrap",
    meal: "Dinner",
    category: "Wraps",
    icon: "🌯",
    subtitle: "Spinach-flavored batter · creamy filling",
    video: "outputr video/snapgram.io_ng9wjuiak0f2.mp4",
    searchText: "spinach batter tofu yogurt onion tomato",
    ingredients: [
      "Gluten-free protein pancake batter (spinach-flavored)",
      "Tofu, cubed",
      "Spinach leaves",
      "Yogurt or sour cream",
      "Red onion, thinly sliced",
      "Tomatoes, diced",
      "Optional: fresh herbs like cilantro or mint",
    ],
    steps: [
      "Heat a non-stick skillet or griddle over medium heat.",
      "Pour about 1/4 cup of green batter onto the skillet and cook until golden brown on one side, about 2–3 minutes.",
      "Flip and cook for another 1–2 minutes until fully set. Transfer to a plate.",
      "Spread a generous layer of yogurt or sour cream onto the center of the cooked pancake.",
      "Add your fillings: cubed tofu, spinach leaves, sliced red onion, and diced tomatoes.",
      "Fold the wrap by bringing the sides in, then tucking the ends to form a tight roll.",
      "Serve immediately while warm.",
    ],
    recipeNote: "The video shows a gluten-free, high-protein wrap made with spinach-flavored batter, but does not specify exact measurements. Adjust quantities to suit your protein and carb goals.",
  },
];

const mediaFolder = "outputr video/";
const dinnerItems = [
  [15,"Green Goddess Pesto Pasta","Pasta","🍝","1v9u5hkquryu",1,"180 g pasta; 1 cup spinach; ⅓ cup cashews; 1 garlic clove; 2 tbsp olive oil; lemon; parmesan","Boil pasta until just tender. Blend spinach, cashews, garlic, oil, lemon and parmesan with a splash of pasta water. Toss together and season.","Frame-based recipe; quantities are typical estimates."],
  [16,"Paneer Bhurji Toast","Sandwiches","🥪","5967xczjs7p3",1,"200 g paneer; ½ onion; ½ bell pepper; 1 tomato; ½ tsp each cumin and garam masala; 4 bread slices; 1 tbsp oil","Sauté onion and pepper in oil. Add tomato and spices, crumble in paneer and cook 3–4 minutes. Toast bread and pile on the warm filling.","Recipe quantities are estimated from the frames."],
  [17,"Crispy Cabbage Pancakes","Pancakes","🥞","60g8xf2cdcch",1,"3 cups shredded cabbage; ½ carrot; 1 egg; ½ cup flour; ¼ cup water; salt; oil","Mix cabbage and carrot with egg, flour, water and salt to make a thick batter. Pan-fry small pancakes in a thin layer of oil until crisp and cooked through. Serve with soy-chilli dip."],
  [18,"Sweet Potato Cucumber Salad","Salads","🥗","6qhq3ggua672",1,"1 medium sweet potato; 1 cucumber; 2 tbsp mixed seeds or nuts; 1 tbsp lemon juice; cilantro; chilli and salt","Roast or boil sweet potato until tender, then cool and cube. Toss with cucumber, seeds, lemon, cilantro, chilli and salt."],
  [19,"Thai Coconut Mushroom Soup","Soup","🥣","722u0twakc2s",1,"250 g mushrooms; 1 tbsp red curry paste; 400 ml coconut milk; 300 ml stock; ginger; lemongrass; lime leaves; lime","Simmer ginger, bruised lemongrass and curry paste in stock. Add mushrooms and cook until tender. Stir in coconut milk and lime leaves; warm gently and finish with lime."],
  [20,"Coriander Lime Noodles","Noodles","🍜","87b5k9t5f7yx",1,"200 g noodles; 1 cup cilantro; 1 lime; 1 tbsp soy sauce; 1 garlic clove; 1 tbsp oil; chilli","Cook noodles and drain. Blend or finely chop cilantro, garlic, lime juice, soy and oil. Toss with noodles and chilli; loosen with a spoon of noodle water if needed."],
  [21,"Three Quick Yogurt and Peanut Dressings","Sauces","🫙","8f4kpr4nv7ri",1,"For each: ½ cup yogurt; or 2 tbsp peanut butter + 1 tbsp soy; coriander or chilli-garlic to taste; lemon","Whisk yogurt with coriander and chilli for a green dressing. Thin peanut butter with soy, lemon and water for a peanut dressing. Mix yogurt with garlic and chilli for a spicy dip.","This video presents several dressing variations; quantities are estimates."],
  [23,"Firecracker Ramen","Noodles","🍜","ap4x5z1v3mys",1,"2 noodle portions; 1 tbsp oil; 2 garlic cloves; 1 tsp ginger; ½ cup mushrooms; ½ bell pepper; 1 tbsp chilli sauce; 1 tbsp soy","Cook noodles and reserve a little water. Sauté garlic, ginger, mushrooms and pepper. Stir in chilli sauce and soy, add noodles and toss with a splash of noodle water."],
  [24,"Fiery Coconut Tofu","Tofu","🍲","e8om7sgoefap",1,"300 g tofu; 200 ml coconut milk; 2 garlic cloves; 1 tsp ginger; 1 tbsp chilli paste; 1 tsp soy; sesame","Brown tofu cubes in a pan and set aside. Sauté garlic, ginger and chilli paste; add coconut milk and soy. Simmer tofu in the sauce until coated and finish with sesame."],
  [25,"Sticky Sesame Mushroom Bowl","Rice bowls","🍚","eldupvt8quzh",1,"300 g mushrooms; 2 tbsp soy sauce; 1 tbsp honey; 1 tsp sesame oil; 1 garlic clove; 1 tsp sesame; cooked rice","Brown mushrooms in a hot pan. Add garlic, soy, honey and sesame oil and cook until glossy. Sprinkle sesame over and serve on rice."],
  [26,"Five-Minute Peanut Chili Ramen","Noodles","🍜","etsvo6eo0x92",1,"1 noodle portion; 1 tbsp peanut butter; 1 tsp chilli oil; 1 tsp soy; 1 garlic clove; 1 cup hot water or broth; basil","Whisk peanut butter, chilli oil, soy and grated garlic in a bowl. Add cooked noodles and hot broth, stir until creamy, then top with basil.","Quick ramen method inferred from the video frames."],
  [27,"Garlicky Aubergine Steaks","Vegetables","🍆","fy64rpgc9pwn",1,"1 large aubergine; 2 garlic cloves; 1 tbsp soy; 1 tsp ginger; 1 tsp vinegar; 1 tsp sesame oil; spring onion","Slice aubergine into thick steaks and sear until tender and browned. Simmer garlic, ginger, soy, vinegar and sesame oil briefly. Spoon sauce over aubergine and garnish."],
  [28,"Brown Butter Chili Basil Pasta","Pasta","🍝","hi7coqxavyqy",1,"180 g pasta; 40 g butter; 1 tsp chilli oil or flakes; ½ cup cream; ½ cup basil; parmesan","Boil pasta. Brown butter in a pan, stir in chilli and cream, then add drained pasta with a splash of pasta water. Fold through basil and parmesan."],
  [29,"Clean Sweet Corn Soup","Soup","🥣","iey15pichfl5",1,"2 cups sweet corn; ½ carrot; 1 tomato; 2 garlic cloves; 3 cups stock; ½ tsp turmeric; salt and pepper","Sauté garlic in a little ghee or oil. Add corn, carrot, tomato, turmeric and stock; simmer until tender. Blend part of the soup, return it to the pot and season. No flour thickener needed."],
  [30,"Tandoori Mayonnaise","Sauces","🫙","jm9nxjlfz3r8",1,"½ cup mayonnaise; ½ tsp paprika; ¼ tsp each cumin and garam masala; pinch fenugreek; lemon","Stir mayonnaise with paprika, cumin, garam masala, crushed fenugreek and a squeeze of lemon. Rest 10 minutes for the flavours to combine."],
  [31,"Green Protein Paratha","Indian mains","🫓","l335hzh78zdn",1,"1 cup whole-wheat flour; ½ cup spinach; ¼ cup cooked mung beans; ½ tsp cumin; salt; water; oil","Blend spinach with a little water. Knead into flour with mung beans, cumin and salt to make a soft dough. Roll into flatbreads and cook on a hot pan with a little oil until browned."],
  [32,"Spicy Sesame Tofu","Tofu","🍲","niv902bomolt",1,"300 g firm tofu; 1 tbsp chilli crisp; 1 tbsp soy; 1 tsp sesame oil; 1 garlic clove; 1 tsp sesame","Cube and pan-sear tofu until golden. Add garlic, chilli crisp, soy and sesame oil; toss for 1–2 minutes. Finish with sesame and serve with rice."],
  [33,"Marry Me Cabbage Steaks","Vegetables","🥬","nlqizk1e24d8",1,"1 small cabbage; 150 g mushrooms; ½ onion; ½ cup cream; 2 tbsp tomato paste; garlic; paprika","Cut cabbage into thick steaks and roast or sear until tender. Cook onion and mushrooms with garlic, stir in tomato paste, paprika and cream. Spoon the creamy sauce over the cabbage."],
  [34,"High-Protein Chickpea Paneer Curry","Curry","🍛","oxc6bo7dlzql",1,"1 cup chickpeas; 150 g paneer; 1 onion; 1 tomato; ½ cup yogurt or cream; 1 tsp curry spices; oil","Sauté onion with curry spices, add tomato and cook soft. Stir in chickpeas and a splash of water; simmer 8 minutes. Add paneer and yogurt or cream, warm gently and serve."],
  [36,"Sticky Sesame Cauliflower","Vegetables","🥦","r133gasnjvpa",1,"1 small cauliflower; ½ cup flour; ⅓ cup water; 2 tbsp soy; 1 tbsp ketchup; 1 tbsp honey; vinegar; sesame","Break cauliflower into florets and coat in a flour-water batter. Bake or air-fry until crisp. Simmer soy, ketchup, honey and a little vinegar; toss cauliflower in the sauce and top with sesame."],
  [37,"Healthy Chipotle Yogurt Sauce","Sauces","🫙","t3xw0tce3zno",1,"½ cup thick yogurt; 1 chipotle pepper or 1 tsp chipotle paste; ½ lime; ½ garlic clove; salt","Blend yogurt with chipotle, lime, garlic and salt until smooth. Taste and adjust lime or heat; chill briefly before serving.","Base and amounts are estimates from the visible blending steps."],
  [38,"Paprika Mushroom Broccoli Bowl","Rice bowls","🍚","tohyntlv50j1",1,"1 broccoli head; 200 g mushrooms; 1 tsp paprika; 2 garlic cloves; ¼ cup cream; cooked rice; oil","Roast broccoli with oil and salt until browned. Sauté mushrooms with garlic and paprika, then add cream and simmer briefly. Serve mushrooms and broccoli over rice."],
  [39,"Fiery Burnt Garlic Fried Rice","Rice bowls","🍚","tsjhtl34eeoz",1,"3 cups cooked rice; 5 garlic cloves; 1 cup mixed vegetables; 1 tbsp soy; 1 tsp chilli flakes; 1 egg optional; oil","Brown sliced garlic in hot oil and reserve some for topping. Stir-fry vegetables, add rice, soy and chilli. Toss over high heat and finish with garlic; add a scrambled egg if desired."],
  [40,"Caramelized Onion Mushroom Grilled Cheese Omelette","Sandwiches","🥪","vmc83tuzco82",1,"2 eggs; ½ onion; 100 g mushrooms; 2 bread slices; 2 cheese slices; 1 tbsp butter; greens","Cook onion slowly until golden, add mushrooms and soften. Pour beaten eggs into the pan, add bread and cheese, then fold the omelette around the sandwich. Toast both sides until cheese melts."],
  [41,"Creamy Coconut Eggs","Eggs","🍳","x652dcgktc36",1,"4 eggs; 1 onion; 1 tomato; 200 ml coconut milk; 1 tsp chilli paste; curry spices; cooked rice","Boil eggs to preference and peel. Cook onion, tomato, chilli paste and spices until soft. Add coconut milk and simmer gently; add eggs and warm through. Serve over rice."],
  [42,"Beet Chickpea Patties","Patties","🧆","yli9t49ex5id",1,"1 cup chickpeas; 1 small cooked beet; ¼ cup crumbled feta; ½ onion; ¼ cup oats; herbs; salt","Mash chickpeas and beet with onion, feta, oats, herbs and salt. Shape into patties and chill 10 minutes. Pan-sear in a little oil until browned on both sides; serve with a herby dip."],
  [43,"Fiery Mushroom Fried Rice","Rice bowls","🍚","zonbs9q56if8",1,"3 cups cooked rice; 200 g mushrooms; ½ onion; ½ bell pepper; 2 garlic cloves; 1 tbsp soy; chilli sauce","Sear mushrooms until browned, then add onion, pepper and garlic. Stir in rice, soy and chilli sauce and toss over high heat until hot and lightly toasted."],
  [44,"Mint Coriander Dip","Sauces","🫙","334fv4j8xh12",0,"1 cup mint and coriander leaves; ½ cup yogurt; ½ green chilli; ½ tsp roasted cumin; 1 tsp lemon; salt","Blend herbs, chilli, cumin, lemon, salt and yogurt until smooth. Chill before serving."],
  [45,"Ten-Minute Noodle Ideas","Noodles","🍜","5saz0v55s07u",0,"1 noodle portion; 1–2 tbsp sauce or seasoning; vegetables or egg as desired; herbs","Cook noodles according to the packet. Toss with your chosen sauce and quick-cooking vegetables or egg. Finish with herbs or chilli oil.","This still is a collection poster with multiple noodle variations, not one exact recipe."],
  [46,"Cheesy Protein Sauce","Sauces","🫙","6u7ut8fyq25d",0,"100 g paneer or cottage cheese; ¼ cup milk; ¼ tsp garlic powder; chilli flakes; black pepper; salt","Blend paneer with milk until creamy. Warm gently in a pan, season with garlic, chilli, pepper and salt, and stir until smooth."],
  [47,"High-Protein Peanut Cucumber Salad","Salads","🥗","a2enx7euyy95",0,"1 cup diced cucumber; 1 tbsp roasted peanuts; 1 tsp lemon juice; cilantro; chilli flakes; salt","Combine cucumber, peanuts and cilantro. Add lemon, chilli and salt; toss and serve immediately."],
  [48,"Chickpea Cucumber Fiber Salad","Salads","🥗","b462ds6bdwj8",0,"1 cup cucumber; ¼ cup cooked chickpeas; 2 tbsp diced onion optional; lemon; cilantro; salt","Mix cucumber, chickpeas, optional onion and cilantro. Dress with lemon and salt; chill briefly if desired."],
  [49,"Lemon Mint Cucumber Salad","Salads","🥗","d014is6dn2ui",0,"1 cup cucumber; ½ tbsp chopped mint; ½ tsp roasted cumin; 1 tsp lemon juice; pink salt","Toss cucumber with mint, cumin, lemon and salt. Let stand for 5 minutes, then serve chilled."],
  [50,"Peri Peri Yogurt Sauce","Sauces","🫙","goiihjh72pig",0,"½ cup yogurt; ½ tsp peri-peri seasoning; paprika; oregano; garlic powder; lemon; salt","Whisk yogurt with peri-peri, paprika, oregano, garlic powder, lemon and salt. Rest for a few minutes before serving."],
  [51,"Peanut Chili Yogurt Sauce","Sauces","🫙","izm96agq0d7o",0,"¼ cup yogurt; 1 tbsp peanut butter; 1 tsp soy; lemon; oregano; garlic powder; chilli flakes","Whisk peanut butter with yogurt until smooth. Stir in soy, lemon, oregano, garlic and chilli; thin with water as needed."],
  [52,"Paneer Tikka Millet Pot","Grain bowls","🍲","k4j25dyzdspj",0,"100 g paneer; 2 tbsp thick yogurt; ¼ cup foxtail millet; ½ onion; ½ capsicum; ½ tomato; ginger-garlic; tikka spices; 1 cup water","Marinate paneer with yogurt, lemon and tikka spices for 15 minutes. Sauté cumin and onion, then add ginger-garlic, tomato and capsicum. Stir in rinsed millet, spices and water; cover and cook 12–15 minutes. Top with paneer and coriander.","Poster-based recipe; quantities are transcribed/estimated for one serving."],
  [53,"Cucumber Curd Probiotic Salad","Salads","🥗","kjdf7hxaivgr",0,"1 cup chopped cucumber; ½ cup thick curd or Greek yogurt; ½ tsp roasted cumin; black pepper; salt","Stir cucumber into thick curd. Season with cumin, pepper and salt; chill briefly and serve."],
  [54,"Garlic Protein Yogurt Sauce","Sauces","🫙","qusq6wgdgvm6",0,"½ cup thick yogurt; 1 garlic clove; 1 tsp lemon; ½ tsp oregano; black pepper; 1 tsp olive oil; salt","Whisk or blend yogurt with garlic, lemon, oregano, pepper, olive oil and salt. Rest 5 minutes to mellow the garlic."],
  [55,"Spicy Sesame Cucumber Salad","Salads","🥗","r5wwkb1ym9wc",0,"1 cup cucumber; ½ tsp sesame seeds; ½ tsp oil; chilli flakes; 1 tsp rice vinegar or lemon; pinch salt","Slice cucumber and toss with sesame, oil, chilli, vinegar and salt. Rest a few minutes, toss again and serve."],
  [56,"Tzatziki Cucumber Dip","Sauces","🫙","wclwyhc342nn",0,"½ cup Greek yogurt; ½ cucumber, grated and squeezed; 1 garlic clove; 1 tsp lemon; dill or coriander; pepper","Stir squeezed grated cucumber into yogurt with garlic, lemon, herbs and pepper. Chill for 10 minutes before serving."],
  [57,"Korean Gochujang Tofu Rice Bowl","Rice bowls","🍚","yjcers5s37i7",0,"200 g tofu; 1 tbsp gochujang; 1 tbsp soy; 1 tsp sesame oil; 1 tsp honey; 2 cups cooked rice; cucumber; sesame","Cube and crisp tofu in a pan. Mix gochujang, soy, sesame oil and honey, add to the tofu and coat. Serve over rice with cucumber and sesame.","Poster recipe; quantities are estimated where the image text is unclear."],
  [58,"Quick Mixed Salad Bowl","Salads","🥗","iojwj0etap6w",1,"2 cups mixed vegetables or leafy greens; ½ cup cooked beans or chickpeas; 1 tbsp lemon dressing; seeds; salt and pepper","Chop and combine the vegetables and greens. Add beans and dressing, toss well, then finish with seeds and seasoning.","The source is a salad ideas compilation; use the suggested ingredients as a flexible starting point."],
];

for (const [id, name, category, icon, stem, isVideo, ingredientText, method, note] of dinnerItems) {
  const mediaName = `snapgram.io_${stem}.${isVideo ? "mp4" : "jpg"}`;
  const ingredients = ingredientText.split(";").map((item) => item.trim());
  const friendlySubtitle = {
    Salads: "Fresh, crisp & full of flavour",
    Sauces: "A quick dip to make at home",
    Pasta: "A cosy bowl of comfort",
    Noodles: "Slurp-worthy and simple",
    Soup: "Warm, cosy and satisfying",
    "Rice bowls": "A feel-good bowl for dinner",
    Vegetables: "A colourful way to enjoy veg",
    Sandwiches: "Golden, melty and lovely",
    Pancakes: "Crisp-edged and easy to share",
  }[category] || "A tasty idea for tonight";
  dishes.push({
    id, name, meal: "Dinner", category, icon,
    subtitle: friendlySubtitle,
    searchText: `${category} ${ingredientText}`,
    ...(isVideo ? { video: `${mediaFolder}${mediaName}` } : { image: `${mediaFolder}${mediaName}` }),
    ingredients,
    steps: method.split(". ").map((step) => step.trim()).filter(Boolean).map((step) => step.endsWith(".") ? step : `${step}.`),
    recipeNote: note || "Amounts are typical estimates because exact quantities are not shown in the source video.",
  });
}

// Backfill source items that were absent from the first import. Every row
// points to its matching original video and still image in outputr video.
const addedSourceRecipes = [
["Creamy Savoury Bites","Snacks","🍽️","1uzp0r","vegetables, flour, herbs, seasoning"],
["Oats Chilla with Paneer Filling","Pancakes","🥞","AQMIxEwuPCpbEESWk_kbAFZMnMO-3iqFKnXEw0sr5yf9Ri1SecS6FGhXasskmqct2de35BcL9kWrI3_t4ap4tnNh1rusK55kEYiQXpY","oats, besan, onion, chilli, paneer"],
["Tomato Curd Pachadi","Sides","🥣","AQMNwZTFyR8A8ttfGhtFwFqY64M3wm078woSWeyBnwZWBJu7yFUfwAaUIZCIoAcrXIiQoZflO4qN2aLd-mhAIirN_X6hm-JK3HKIbaQ","tomatoes, curd, mustard seeds, curry leaves"],
["Quick Wheat Rava Dosa","Dosa","🫓","AQMQBQHVWnUQ1FBD4SxNBRDZ1pxfzuirrox-hXP-rjomirhYdiVDqIIEBrfgQvonW1Fip3xVTSUF6-PyK5JW1kcB0VRKbWY0-raxItU","wheat flour, semolina, rice flour, onion, cumin"],
["Palak Paneer Bhurji","Curry","🍛","AQMt5gDNiyKcm3jBzGMZnyFJpmUEDE2Qr3Kw3nyPS7LHovkHULaAxuIBTyIpk4BWcGnhX9gedAkcFStcD3djEY_34AUSDByGpMSw60o","paneer, spinach, onion, tomato, chilli"],
["Saucy Paneer Rice Bowl","Rice bowls","🍚","AQMXcOw82GDCwLXLS8frjBnYA99a0xG5PEHlKTQ9eXlAxbDNed3VEFT0XfbR1wAnBP4NyItai5IRa2N6er79iUCA","paneer, rice, onion, tomato, spices"],
["Creamy Spinach and Corn Rice","Rice bowls","🍚","AQN1-JOF2TptBYf9DStWO6AHNI5QEmN9jlzdq7DnxCWMlXUZGf39gEp27obMBQEHcd05U-JPdVv-NY9ySyCixFs1","rice, spinach, corn, cream, onion"],
["Masala Corn Herb Rice Bowl","Rice bowls","🍚","AQNDJ3XQHnKEdM39lm14mm3cYQgpkWhW_Sl22RKxRc3PnYPW3iJWn9xNvllFcQoQ4t25L_lsdEORd9jCUFBq-OT7","rice, corn, onion, tomato, coriander"],
["Healthy Paneer and Pea Roasties","Patties","🧆","AQNfWasofCYG_MUOJp2klpp36uo9trCdH5ZsG9sh54MsnT_bjo8zXtDRuqoVuMMbO0MMfVr8nhWnlI5RyMaUiTkOa2yxknxZflQN36U","paneer, peas, oats, ginger, chilli"],
["Mushroom Masala","Curry","🍄","AQNK5uPrSXWX8Q3ty9igjhyT-orL1IEedFShminAQO1rI-GIObv-gL1ju_msnCPDmrjmxXEuM7tCcCDnq-HAkQTH","mushrooms, onion, tomato, ginger, cumin"],
["Gongura Mushroom Pulao","Rice bowls","🍚","AQNu35eTgQ-7AOCT1Z3VSgCL34duKRNjFiuWNi_p2h8aj2klqwu50Iu1XMaw5EOaKkM5zSSQ2JUw315WoFukJBOy","rice, mushrooms, gongura, onion, spices"],
["Herby Vegetable Rice","Rice bowls","🍚","AQNxWAOWL63_ZkqseCmaBPMvP5TZzmFlv8sfrHffc-ZQ5Ph2VDAp_08OrYzPvjqaeWzXecWYY3IhCPohOgsYsfb99AKvP-FjMKYCSHA","rice, vegetables, onion, cumin, coriander"],
["Dahi Kadhai","Curry","🍛","AQNY5mQk0d83PRXQLlvVVFftAh_b4WEKCr6L67iZwsRANc_6VHaRzy9T-QS4ISIQoE9XR0ZMkdtM-Ve-Xvv3ETtQX42k9XKGB6lvz1U","yogurt, gram flour, onion, ginger, turmeric"],
["Creamy Pesto Paneer with Herb Rice","Rice bowls","🍚","AQNybrsfER2F6FpC9Fp7VxcCSLgb7tD2DvNBiCDuu1fFhNJyokqF6Fw-i-1suSHlumb5jxa7AgyvbyvYZN8QgrXk","paneer, rice, pesto, cream, garlic"],
["Tomato Comfort Pasta","Pasta","🍝","AQO0h-TiQh9NElFqpkAJvfF0ebhkv0M4L4ipeNlQxu5VYhvnLyZ9_0CqoP-UBfCbSmPckzaR-gZqvE4mVQHRRZzqSLTf7Hay0rEMyxE","pasta, tomatoes, onion, garlic, basil"],
["Chilli Cheese Paneer and Herb Rice","Rice bowls","🍚","AQO66Wz0L_D1FKRZT16ASdzegKL17ELtZ2mYP4Xx7lgAj8kpU54Lokpj6rqzO-_V1wsqOAV0SFxpDDQvKr1QoOpL","paneer, rice, bell pepper, chilli, cheese"],
["Mushroom Matar Pulao","Rice bowls","🍚","AQOBXTDfg-L16HMJl92bqIKyH5fYqqK4Ct1agxrjr5BacDz9KptoA4bVGerIFcuBxNg6kU5qrX8HvtJA_qwP80jjHgzmQQ6Nxc98YZk","rice, mushrooms, peas, onion, pulao spices"],
["Onion Capsicum Masala","Curry","🍛","AQOmWjnfzNOr_1z-8VXD2Afq30bmtoNFXhNr7G5yeUJhjxy-mFKg07NQcK1q3rImO3unRsQxtHhlIS_pPR3u_Zx9lu4NtUs7Dz42Jb8","onion, capsicum, tomato, ginger, cumin"],
["Spiced Dal Curry","Curry","🍛","AQPkVmMWQyzkY_ADtJekDNtCAMo_OeQX0_97yfd32_pzlNDA2YAv7k9vPm1sKXYIkn-ToW-wQz72BFh50voCFPaT-6QW5MjT9OehTZQ","lentils, onion, tomato, ginger, cumin"],
["Creamy Tahini Paneer Noodles","Noodles","🍜","AQPOqCtHirjO7qS0VNLAp3SolBui8KIJEs9RrKiDBecFns_sGfA6oqtTVTrS9RrcvpHVwLFYc8Ba8TggUiHyc4PLR2U0AehQaknSa-k","noodles, paneer, tahini, soy, chilli oil"],
["Green Protein Pasta","Pasta","🍝","AQPOT2ndpcKjhj3JDM8gTgEu1ex9PE-rXdLYR0fmp1riYCqdjCwDAd9ltimWxPv2PzOgTLbSGzrj9-fwM1krIKUoMk1ZJ5e06FLiHT4","pasta, broccoli, spinach, tofu, garlic"],
["Creamy Vegetable Rice Bowl","Rice bowls","🍚","AQOQlfk1iwezUb3knQ5Zx_cjfAEjXopWn6bsDXdkKGDY2I68w-Kw_atXbcGHik42QukzlMJtld8iCo0s446QED1G","rice, vegetables, yogurt, herbs, spices"],
["Crispy Bihari Aloo Laccha","Vegetables","🥔","AQOT-Sim83XtblOFj_-Uhyo7ajMcU2uJrubwZJW7-DD8xom7N2TMh_G9qk16-r6QXY6FYwhYDC47TKpwewcdLnqV","potato, gram flour, chilli, cumin, salt"],
["Spicy Creamy Paneer Frankie","Wraps","🌯","AQOypNWKYoRngMTXEPDj221lg9cJVWFiEywbQq_AOnSex9f_DM8mU2bFte1sAJwTpzqStfRZkqeUojGpHgmkfOLd","flatbread, paneer, onion, capsicum, creamy sauce"],
["Green Goddess Spinach Dressing","Sauces","🫙","snapgram.io_023ocdfwq1c6","avocado, spinach, coriander, garlic, cashews, lemon"],
["Indian Curry Ideas","Curry","🍛","snapgram.io_fnxv6sc0q5n0","vegetables, legumes, tomato, onion, Indian spices"],
["Amritsari Style Dal","Curry","🍛","AQPUqg00F7x21DG1iGXhW4UBpwVlJz4aAmgZTdSEzeVHlvjY5HF1H9zpMZu74hfZZaCipu8ctSO6edOiPXydP92QSvHrP0kP2dejfeI","lentils, onion, tomato, ginger, butter"],
["Beetroot Pasta","Pasta","🍝","snapgram.io_1o8h71wq99zp","pasta, beetroot, cream, garlic, feta"],
["Creamy Corn Salad Bowl","Salads","🥗","snapgram.io_1wy3rb2jld8a","corn, cucumber, tomato, yogurt, lime"],
["Spiced Skillet Curry","Curry","🍛","snapgram.io_334814768029","vegetables, onion, tomato, ginger, cumin"],
["Crispy Vegetable Manchurian","Vegetables","🥦","snapgram.io_36s854fp5t6m","vegetables, flour, garlic, soy, chilli sauce"],
["Green Vegetable Curry","Curry","🍛","snapgram.io_5dikxyufm46c","vegetables, spinach, onion, tomato, cumin"],
["Spinach Tofu Protein Wrap","Wraps","🌯","snapgram.io_63za4zh22w5l","besan, spinach, tofu, chilli, ginger"],
["Paneer Masala","Curry","🍛","snapgram.io_ad58vpo2htnu","paneer, onion, tomato, besan, cumin"],
["Caramelized Onion Mushroom Toast","Sandwiches","🍞","snapgram.io_cchsz3g63i22","bread, onion, mushrooms, cream cheese, butter"],
["Chilli Garlic Protein Dressing","Sauces","🫙","snapgram.io_ckhxpcwqsm3d","hung curd, chilli paste, cashews, garlic, chilli oil"],
["Capsicum Paneer Masala","Curry","🍛","snapgram.io_dkylocrkbmyf","paneer, capsicum, onion, tomato, cumin"],
["Dahi Wale Chole","Curry","🍛","snapgram.io_dsa5rtxskp4a","chickpeas, yogurt, tomato, onion, cashews"],
["Creamy Protein Sandwich","Sandwiches","🥪","snapgram.io_ejac8tzxriox","bread, paneer, cashews, onion, capsicum"],
["Chickpea Cucumber Salad with Chili Lime Dressing","Salads","🥗","snapgram.io_ev1ijcyjwo5t","chickpeas, cucumber, lime, chilli, yogurt"],
["Spicy Tangy Peanut Dressing","Sauces","🫙","snapgram.io_f0xasujjixdg","peanut butter, soy, vinegar, chilli oil, honey"],
["Chilli Mango Salsa Dressing","Sauces","🫙","snapgram.io_fsa7mfsdq36u","mango, tomatoes, coriander, garlic, chilli"],
["Creamy Makhana Cashew Dressing","Sauces","🫙","snapgram.io_gc3zheqbhn7q","makhana, cashews, tomato, water, pepper"],
["Chilli Lemon Yogurt Dressing","Sauces","🫙","snapgram.io_h1ifonhl4f3p","hung curd, paneer, chillies, lemon, coriander"],
["Paneer and Pea Curry","Curry","🍛","snapgram.io_k0dy4qn21hyp","paneer, peas, onion, tomato, yogurt"],
["Fresh Cucumber Herb Salad","Salads","🥗","snapgram.io_kydmylocba8x","cucumber, herbs, yogurt, lemon, pepper"],
["Creamy Chickpea Salad","Salads","🥗","snapgram.io_n2l9cuqyxdxw","chickpeas, cucumber, yogurt, lemon, coriander"],
["Golden Paneer Potato Patties","Patties","🧆","snapgram.io_oxd27widl87n","potato, paneer, breadcrumbs, chilli, coriander"],
["Creamy Paneer Korma","Curry","🍛","snapgram.io_pcpyqs2edzy9","paneer, onion, cashews, yogurt, garam masala"],
["Aromatic Chickpea Curry","Curry","🍛","snapgram.io_qen9o2t6j8mx","chickpeas, onion, tomato, ginger, cumin"],
["Creamy Paneer Rice Bowl","Rice bowls","🍚","snapgram.io_qxzhv0ecswsp","paneer, rice, onion, yogurt, cumin"],
["Wholesome Lentil Bowl","Rice bowls","🍚","snapgram.io_rnp59bcs9hgm","lentils, rice, onion, tomato, cumin"],
["Crispy Masala Potatoes","Vegetables","🥔","snapgram.io_tv3ihmvbakq9","potatoes, paprika, cumin, chilli, coriander"],
["Toasted Paneer Sandwich","Sandwiches","🥪","snapgram.io_tvr18pub628b","bread, paneer, onion, tomato, yogurt"],
["Herby Green Vegetable Curry","Curry","🍛","snapgram.io_xpo9ppaa8azw","vegetables, spinach, onion, yogurt, coriander"],
["Green Spinach Chilla","Pancakes","🥞","snapgram.io_xyhw89epp0cx","besan, spinach, chilli, ginger, water"],
];

for (const [offset, [name, category, icon, stem, ingredientText]] of addedSourceRecipes.entries()) {
  const mediaStem = stem.replace(/ \(1\)$/, "");
  if (mediaStem === "snapgram.io_63za4zh22w5l") continue;
  const ingredients = ingredientText.split(",").map((item) => item.trim());
  const stillOnly = new Set([
    "snapgram.io_ckhxpcwqsm3d",
    "snapgram.io_023ocdfwq1c6",
    "snapgram.io_f0xasujjixdg",
    "snapgram.io_fsa7mfsdq36u",
    "snapgram.io_gc3zheqbhn7q",
    "snapgram.io_h1ifonhl4f3p",
  ]).has(mediaStem);
  dishes.push({
    id: 60 + offset, name, meal: "Dinner", category, icon,
    subtitle: "A friendly, home-style dinner idea",
    searchText: category + " " + ingredientText,
    ...(stillOnly ? { image: mediaFolder + mediaStem + ".jpg" } : { video: mediaFolder + mediaStem + ".mp4" }),
    ingredients,
    steps: [
      "Prepare the " + ingredients.slice(0, 3).join(", ") + " and the remaining ingredients.",
      "Cook as shown in the matching source video, adjusting heat and seasoning to taste.",
      "Finish with the herbs or toppings shown, then serve warm.",
    ],
    recipeNote: "Ingredient amounts and steps are typical estimates based on the source video or image; adjust to taste.",
  });
}

// Keep a single source video for each recipe tile.
dishes.find((dish) => dish.id === 17).name = "Crispy Cabbage Pancakes";

const grid = document.querySelector("#tile-grid");
const search = document.querySelector("#search");
const resultCount = document.querySelector("#result-count");
const filters = document.querySelector("#filters");
const mealNav = document.querySelector("#meal-nav");
const savedStorageKey = "breakfast-table-saved-dishes";
const deletedStorageKey = "meal-table-deleted-dishes";
let activeMeal = "Breakfast";
let activeCategory = "All";
let savedIds = readSavedIds();
let deletedIds = readDeletedIds();

function readSavedIds() {
  try {
    const value = JSON.parse(localStorage.getItem(savedStorageKey) || "[]");
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

function readDeletedIds() {
  try {
    const value = JSON.parse(localStorage.getItem(deletedStorageKey) || "[]");
    return new Set(Array.isArray(value) ? value.map(Number) : []);
  } catch {
    return new Set();
  }
}

function categoryName(category) {
  return ({ Dosa: "Dosa & crepes", Rice: "Rice & pongal", Fried: "Fried & festive" })[category] || category;
}

function getMealDishes() {
  // Items without a meal field belong to the original Breakfast collection.
  return dishes.filter((dish) => (dish.meal || "Breakfast") === activeMeal && !deletedIds.has(dish.id));
}

function refreshCollectionCounts() {
  for (const meal of ["Breakfast", "Lunch", "Dinner"]) {
    const count = dishes.filter((dish) => (dish.meal || "Breakfast") === meal && !deletedIds.has(dish.id)).length;
    document.querySelector(`#${meal.toLocaleLowerCase()}-count`).textContent = String(count);
  }
}

function renderFilters() {
  const mealDishes = getMealDishes();
  filters.replaceChildren();
  filters.hidden = mealDishes.length === 0;
  if (mealDishes.length === 0) return;

  const categories = [...new Set(mealDishes.map((dish) => dish.category))];
  const options = [
    { value: "All", label: "All items" },
    ...categories.map((category) => ({ value: category, label: categoryName(category) })),
    { value: "Saved", label: "♥ Saved" },
  ];

  for (const option of options) {
    const button = document.createElement("button");
    button.className = `filter-chip${activeCategory === option.value ? " is-active" : ""}`;
    button.type = "button";
    button.dataset.category = option.value;
    button.setAttribute("aria-pressed", String(activeCategory === option.value));
    button.textContent = option.label;
    filters.append(button);
  }
}

function renderDishes() {
  const query = search.value.trim().toLocaleLowerCase();
  const mealDishes = getMealDishes();
  const visibleDishes = mealDishes.filter((dish) => {
    const matchesCategory = activeCategory === "All"
      || dish.category === activeCategory
      || (activeCategory === "Saved" && savedIds.has(dish.id));
    const matchesSearch = `${dish.name} ${dish.region || ""} ${dish.subtitle || ""} ${dish.searchText || ""} ${categoryName(dish.category)}`
      .toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  resultCount.textContent = `${visibleDishes.length} ${visibleDishes.length === 1 ? "item" : "items"}`;
  grid.replaceChildren();

  if (visibleDishes.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    if (mealDishes.length === 0) {
      empty.innerHTML = `<strong>${activeMeal} collection is ready</strong>Add ${activeMeal.toLocaleLowerCase()} dishes here when you are ready.`;
    } else {
      empty.innerHTML = "<strong>No items found</strong>Try another search or category.";
    }
    grid.append(empty);
    return;
  }

  for (const dish of visibleDishes) {
    const tile = document.createElement("article");
    const categoryClass = dish.category.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    tile.className = `dish-tile tile-${dish.id} category-${categoryClass}`;

    const top = document.createElement("div");
    top.className = "tile-top";
    const category = document.createElement("span");
    category.className = "category-label";
    category.textContent = categoryName(dish.category);
    const save = document.createElement("button");
    save.className = `save-button${savedIds.has(dish.id) ? " is-saved" : ""}`;
    save.type = "button";
    save.dataset.saveId = String(dish.id);
    save.setAttribute("aria-label", `${savedIds.has(dish.id) ? "Remove" : "Save"} ${dish.name} ${savedIds.has(dish.id) ? "from" : "to"} favourites`);
    save.setAttribute("aria-pressed", String(savedIds.has(dish.id)));
    save.textContent = savedIds.has(dish.id) ? "♥" : "♡";
    top.append(category, save);

    const icon = document.createElement("span");
    icon.className = "dish-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = dish.icon;

    const bottom = document.createElement("div");
    bottom.className = "tile-bottom";
    const name = document.createElement("h3");
    const detailsButton = document.createElement("button");
    detailsButton.className = "dish-title-button";
    detailsButton.type = "button";
    detailsButton.dataset.detailsId = String(dish.id);
    detailsButton.textContent = dish.name;
    name.append(detailsButton);
    const region = document.createElement("div");
    region.className = "region";
    region.textContent = dish.subtitle || dish.region || "";
    const hint = document.createElement("span");
    hint.className = "tile-hint";
    hint.textContent = "View ingredients & steps →";
    bottom.append(name, region, hint);

    tile.append(top, icon, bottom);
    grid.append(tile);
  }
}

mealNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-meal]");
  if (!button) return;
  activeMeal = button.dataset.meal;
  search.value = "";
  activeCategory = "All";
  for (const option of mealNav.querySelectorAll("[data-meal]")) {
    const isActive = option === button;
    option.classList.toggle("is-active", isActive);
    option.setAttribute("aria-pressed", String(isActive));
  }
  const heading = document.querySelector("#collection-heading");
  heading.textContent = activeMeal === "Breakfast" ? "South Indian breakfast" : activeMeal;
  document.querySelector("#feature-title").textContent = activeMeal;
  const currentMealCount = getMealDishes().length;
  document.querySelector("#hero-count").textContent = `${currentMealCount} ${currentMealCount === 1 ? "food item" : "food items"}`;
  renderFilters();
  renderDishes();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  for (const chip of filters.querySelectorAll("[data-category]")) {
    const isActive = chip === button;
    chip.classList.toggle("is-active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  }
  renderDishes();
});

search.addEventListener("input", renderDishes);
document.querySelector("#reset").addEventListener("click", () => {
  search.value = "";
  activeCategory = "All";
  renderFilters();
  renderDishes();
});

grid.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details-id]");
  if (detailsButton) {
    showDishDetails(Number(detailsButton.dataset.detailsId));
    return;
  }
  const button = event.target.closest("[data-save-id]");
  if (!button) return;
  const id = Number(button.dataset.saveId);
  if (savedIds.has(id)) savedIds.delete(id);
  else savedIds.add(id);
  try {
    localStorage.setItem(savedStorageKey, JSON.stringify([...savedIds]));
  } catch {
    // The dish gallery remains usable if browser storage is unavailable.
  }
  renderFilters();
  renderDishes();
});

function showDishDetails(id) {
  const dish = dishes.find((item) => item.id === id);
  if (!dish) return;
  const dialog = document.querySelector("#recipe-dialog");
  document.querySelector("#dialog-title").textContent = dish.name;
  document.querySelector("#dialog-category").textContent = `${dish.meal || "Breakfast"} · ${categoryName(dish.category)}`;
  document.querySelector("#delete-recipe").dataset.recipeId = String(dish.id);
  document.querySelector("#dialog-note").textContent = dish.recipeNote || "Ingredients and steps have not been added for this dish yet.";
  const video = document.querySelector("#dialog-video");
  const image = document.querySelector("#dialog-image");
  const layout = document.querySelector("#dialog-layout");
  video.pause();
  video.hidden = !dish.video;
  image.hidden = !dish.image;
  image.alt = dish.image ? `${dish.name} recipe source image` : "";
  image.src = dish.image || "";
  layout.classList.toggle("with-media", Boolean(dish.video || dish.image));
  layout.classList.toggle("with-video", Boolean(dish.video));
  const media = document.querySelector("#dialog-media");
  media.querySelectorAll(".alternate-source-video").forEach((item) => item.remove());
  if (dish.video) {
    video.src = dish.video;
    video.load();
  } else {
    video.removeAttribute("src");
    video.load();
  }
  const ingredients = document.querySelector("#dialog-ingredients");
  const steps = document.querySelector("#dialog-steps");
  ingredients.replaceChildren();
  steps.replaceChildren();
  for (const ingredient of dish.ingredients || []) {
    const item = document.createElement("li");
    item.textContent = ingredient;
    ingredients.append(item);
  }
  for (const step of dish.steps || []) {
    const item = document.createElement("li");
    item.textContent = step;
    steps.append(item);
  }
  if (!dish.ingredients) ingredients.innerHTML = "<li>Not added yet</li>";
  if (!dish.steps) steps.innerHTML = "<li>Not added yet</li>";
  dialog.showModal();
}

document.querySelector("#dialog-close").addEventListener("click", () => {
  document.querySelector("#recipe-dialog").close();
});
document.querySelector("#delete-recipe").addEventListener("click", () => {
  const id = Number(document.querySelector("#delete-recipe").dataset.recipeId);
  const dish = dishes.find((item) => item.id === id);
  if (!dish || !window.confirm(`Remove “${dish.name}” from your collection on this browser?`)) return;
  deletedIds.add(id);
  try { localStorage.setItem(deletedStorageKey, JSON.stringify([...deletedIds])); } catch { /* Keep this deletion for the current page. */ }
  document.querySelector("#recipe-dialog").close();
  refreshCollectionCounts();
  renderFilters();
  renderDishes();
  document.querySelector("#hero-count").textContent = `${getMealDishes().length} ${getMealDishes().length === 1 ? "food item" : "food items"}`;
});
document.querySelector("#recipe-dialog").addEventListener("close", () => {
  for (const video of document.querySelectorAll("#dialog-media video")) {
    video.pause();
    video.currentTime = 0;
  }
  const image = document.querySelector("#dialog-image");
  image.removeAttribute("src");
});
document.querySelector("#recipe-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

refreshCollectionCounts();
document.querySelector("#hero-count").textContent = `${getMealDishes().length} food items`;
renderFilters();
renderDishes();


