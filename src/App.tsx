import { useState, useEffect } from "react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500&display=swap');`;

// ─── RECIPES ──────────────────────────────────────────────────────────────────
const RECIPES = {
  "Salad & Eggs": {
    color: "#6B8C62", time: "10 min", cals: "~280 kcal",
    ingredients: ["2 eggs","Large handful lettuce","¼ small cabbage, shredded","1 carrot, grated","½ red pepper, sliced","1 tbsp olive oil","Salt & pepper to taste"],
    steps: ["Boil eggs for 8 min (hard-boiled) or make an omelette in a non-stick pan.","Wash and prepare all salad vegetables. Shred cabbage finely, grate carrot.","Combine all vegetables in a large bowl. Drizzle with olive oil, season with salt and pepper.","Toss well. Slice boiled eggs over the top or serve omelette alongside.","Eat immediately while fresh."]
  },
  "Captain Fish": {
    color: "#5A7FA8", time: "25 min", cals: "~420 kcal",
    ingredients: ["300g white fish (cod or hake)","1 medium onion, sliced","100g cherry tomatoes, halved","150g Philadelphia cream cheese","20 green olives","1 tbsp olive oil","Salt & pepper","50g whole wheat pasta OR 60g brown rice"],
    steps: ["Cook pasta or brown rice according to package instructions. Set aside and keep warm.","Cut fish into ~5cm cubes. Season generously with salt and pepper.","Heat oil in a large pan on high heat. Fry fish cubes until golden on the outside and just cooked through, about 3–4 min per side. Remove and set aside.","In a separate pan, sauté sliced onion until translucent (~3 min). Add halved cherry tomatoes and cook 2 more min.","Return fish to the pan with the vegetables. Add Philadelphia cream cheese and green olives.","Stir gently to combine. Simmer on low heat for 5–10 minutes until sauce is creamy.","Serve over pasta or brown rice."]
  },
  "Chicken Wrap": {
    color: "#B86B3F", time: "20 min", cals: "~380 kcal",
    ingredients: ["200g chicken breast","1 tbsp olive oil","Salt, paprika, cumin to taste","¼ small cabbage, finely shredded","1 carrot, grated","2 tbsp Philadelphia cream cheese","½ cucumber, sliced thin","2 whole wheat tortilla wraps","Red chilli sauce (optional)"],
    steps: ["Cut chicken breast into small cubes. Combine with olive oil, salt, paprika, and cumin. Mix well.","Heat a pan on high. Fry chicken in a single layer — don't stir too much. Cook ~6–8 min until golden and cooked through but still tender.","While chicken cooks, finely shred cabbage and grate carrot. Mix with Philadelphia until well coated.","Warm wraps in a dry pan for 30 seconds per side.","Layer: cabbage-carrot mix first, then chicken, cucumber slices, and a drizzle of red sauce if using.","Fold in sides and roll tightly. Serve immediately, cut diagonally."]
  },
  "Baked Salmon": {
    color: "#9B6B9E", time: "30 min", cals: "~390 kcal",
    ingredients: ["150g salmon fillet","1 courgette, sliced","1 red pepper, chopped","1 small red onion, wedged","1 tbsp olive oil","2 garlic cloves, minced","Juice of ½ lemon","Fresh dill or parsley","Salt & pepper"],
    steps: ["Preheat oven to 200°C (fan 180°C).","Chop courgette, pepper, and onion. Toss with half the olive oil, garlic, salt, and pepper on a baking tray.","Roast vegetables for 15 minutes until starting to colour.","Push vegetables to the sides of the tray. Place salmon in the centre.","Drizzle salmon with remaining oil and lemon juice. Season with salt, pepper, and dill.","Bake 12–15 minutes until salmon flakes easily with a fork.","Serve immediately — the vegetables catch all the salmon juices."]
  },
  "Turkey Meatballs": {
    color: "#7A8C5A", time: "35 min", cals: "~360 kcal",
    ingredients: ["250g turkey mince","1 egg","1 tsp garlic powder","1 tsp dried oregano","Salt & pepper","2 large zucchini","200g passata (sieved tomatoes)","Fresh basil","1 tsp olive oil"],
    steps: ["Combine turkey mince, egg, garlic powder, oregano, salt, and pepper. Mix well. Form into small balls (about 2.5cm).","Heat oil in a large pan over medium heat. Brown meatballs all over, about 8–10 min total. Work in batches to avoid crowding.","Pour passata into the pan. Stir gently to coat. Simmer on low heat for 10–12 min until sauce thickens.","Use a spiralizer or vegetable peeler to create long zucchini noodles.","In a separate pan, briefly sauté zucchini noodles for just 1–2 min — they should still have a bite.","Plate noodles, spoon meatballs and sauce over the top. Tear fresh basil to finish."]
  },
  "Stuffed Peppers": {
    color: "#C4854A", time: "45 min", cals: "~410 kcal",
    ingredients: ["2 large red or yellow bell peppers","200g turkey mince","80g brown rice, cooked","1 small onion, diced","2 garlic cloves, minced","100g crushed tomatoes","1 tsp paprika","Salt & pepper","Fresh parsley"],
    steps: ["Preheat oven to 180°C. Cook brown rice if not already prepared.","Sauté onion in a little oil until soft (~4 min). Add garlic and cook 1 min more.","Add turkey mince and cook until browned, breaking up with a spoon.","Add cooked rice, crushed tomatoes, paprika, salt, and pepper. Stir well and cook 5 min until combined.","Slice the tops off peppers and remove seeds carefully. Fill generously with the turkey-rice mixture.","Place peppers upright in a baking dish. Add ¼ cup water to the bottom. Cover with foil.","Bake 30 minutes. Remove foil for the last 10 min to brown. Garnish with fresh parsley."]
  },
  "Lentil Soup": {
    color: "#9E7A3C", time: "40 min", cals: "~320 kcal",
    ingredients: ["200g red lentils","1 onion, diced","2 carrots, diced","2 celery stalks, diced","2 garlic cloves, minced","700ml vegetable broth","1 tsp cumin","1 tsp turmeric","Juice of ½ lemon","1 tbsp olive oil","Salt & pepper"],
    steps: ["Rinse lentils thoroughly under cold water.","Heat olive oil in a large pot. Sauté onion until golden (~5 min). Add garlic, cumin, and turmeric — cook 1 min until fragrant.","Add carrots and celery. Cook 5 min, stirring occasionally.","Add lentils and broth. Bring to a boil, then reduce to a gentle simmer.","Cook 20–25 min until lentils are completely soft. Skim any foam.","Squeeze in lemon juice. Adjust seasoning. For a creamier soup, blend half with a stick blender.","Serve with a swirl of olive oil on top."]
  },
  "Mediterranean Chicken": {
    color: "#5A8C7A", time: "40 min", cals: "~350 kcal",
    ingredients: ["200g chicken breast","Zest + juice of 1 lemon","2 garlic cloves, minced","1 tsp dried oregano","1 tbsp olive oil","100g cherry tomatoes","Handful kalamata olives","Fresh parsley","Salt & pepper"],
    steps: ["Score chicken breast with a sharp knife. Combine lemon zest, lemon juice, garlic, oregano, and olive oil to make marinade.","Coat chicken in marinade. Leave for at least 30 min (overnight is even better in the fridge).","Preheat oven to 190°C. Place marinated chicken in a baking dish. Add cherry tomatoes and olives around it.","Bake 25–30 min until chicken is cooked through (internal temp 75°C).","Rest the chicken for 5 min before slicing — this keeps it juicy.","Garnish with fresh parsley. Serve with a crisp green salad."]
  },
  "Vegetable Curry": {
    color: "#C4954A", time: "35 min", cals: "~400 kcal",
    ingredients: ["1 can chickpeas, drained","200ml light coconut milk","1 onion, diced","2 garlic cloves","1 tsp fresh ginger, grated","1 tsp turmeric","1 tsp cumin","1 tsp coriander","1 sweet potato, cubed","1 courgette, sliced","Large handful spinach","80g brown rice","Fresh coriander"],
    steps: ["Cook brown rice. Meanwhile, prepare all vegetables.","Sauté onion until soft. Add garlic and ginger — cook 2 min. Add all spices, stir for 1 min until blooming.","Add sweet potato cubes. Cook 5 min, stirring. Pour in coconut milk and ¼ cup water.","Simmer 15 min until sweet potato is tender. Add chickpeas and courgette.","Cook 5 more min. Stir in spinach until just wilted.","Season well. Serve over brown rice, topped with fresh coriander."]
  },
  "Grilled Sea Bass": {
    color: "#4A7FA8", time: "30 min", cals: "~370 kcal",
    ingredients: ["150g sea bass fillet (skin on)","1 medium sweet potato","100g green beans","1 tbsp olive oil","1 lemon","Fresh thyme or rosemary","1 garlic clove, sliced","Salt & pepper"],
    steps: ["Preheat oven to 200°C. Slice sweet potato into 1cm rounds. Toss with half the oil, salt, and pepper.","Roast sweet potato 20–25 min until golden and tender, flipping halfway.","Steam or blanch green beans for 3–4 min until bright green and just tender.","Score sea bass skin. Rub with remaining oil, season with salt, pepper, and herbs.","Heat a grill pan to very high heat. Place fish skin-side down. Press gently. Cook 3–4 min without moving.","Flip carefully. Add garlic slices to the pan. Cook 2–3 min more.","Plate sweet potato and green beans. Rest fish 2 min before serving. Squeeze lemon over everything."]
  },
  "Celebration Bowl": {
    color: "#8C6B9E", time: "25 min", cals: "~430 kcal",
    ingredients: ["80g quinoa","1 courgette, diced","1 red pepper, sliced","1 small sweet potato, cubed","100g cherry tomatoes, halved","2 tbsp tahini","Juice of 1 lemon","1 garlic clove, minced","2–3 tbsp water","Fresh parsley","Pomegranate seeds (optional)"],
    steps: ["Cook quinoa: rinse well, add to a pan with double the water. Bring to boil, simmer 12–15 min until water is absorbed. Fluff with fork.","Roast diced sweet potato, courgette, and pepper at 200°C for 20 min until caramelised.","Make tahini dressing: whisk tahini, lemon juice, minced garlic, and water together until smooth and pourable. Season to taste.","Build your bowl: quinoa base, roasted vegetables arranged on top, fresh cherry tomatoes.","Drizzle generously with tahini dressing.","Scatter fresh parsley and pomegranate seeds. A true celebration of completing 3 weeks!"]
  },
  "Chia Pudding": {
    color: "#9E6B9E", time: "5 min + overnight", cals: "~280 kcal",
    ingredients: ["3 tbsp chia seeds","250ml unsweetened almond milk","1 tsp vanilla extract","1 tsp honey","Fresh berries to top","1 tbsp granola (sugar-free)"],
    steps: ["Combine chia seeds, almond milk, vanilla, and honey in a jar. Stir well.","Stir again after 5 minutes to prevent clumping.","Cover and refrigerate overnight (or at least 4 hours).","In the morning, give it a stir. Add a splash more milk if too thick.","Top with fresh berries and granola.","A make-ahead breakfast that sets you up perfectly."]
  }
};

// ─── WEEK DATA ────────────────────────────────────────────────────────────────
const STANDARD_MORNING = ["Drink 2 glasses of water immediately upon waking","Fresh juice: 4 carrots + 1 green apple","Wait 30 minutes before breakfast"];
const W3_MORNING = ["Drink 2 glasses of water immediately upon waking","Fresh juice: 3 carrots + 1 green apple + ½ lemon","Wait 30 minutes before breakfast"];
const STANDARD_BREAKFAST = ["Fresh seasonal fruits (papaya, pineapple, banana)","Portion: 2 handfuls / 1 plate — variety encouraged"];

const week1 = [
  { day:1, label:"Day 1", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Salad & Eggs",items:["Same as lunch — salad + 2 eggs (boiled or omelette)"]}, dinnerTag:"simple", recipe:"Salad & Eggs" },
  { day:2, label:"Day 2", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Salad & Eggs",items:["Same as lunch — salad + 2 eggs (boiled or omelette)"]}, dinnerTag:"simple", recipe:"Salad & Eggs" },
  { day:3, label:"Day 3", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Captain Fish",items:["White fish cut ~5cm cubes, pan-fried on high heat until golden","1 onion + 100g cherry tomatoes in a separate pan","Combine fish + vegetables","Add 1 pack Philadelphia cheese + 20 green olives","Simmer 5–10 min","Serve with 50g whole wheat pasta OR brown rice"]}, dinnerTag:"captain-fish", recipe:"Captain Fish" },
  { day:4, label:"Day 4", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Captain Fish",items:["White fish cut ~5cm cubes, pan-fried on high heat until golden","1 onion + 100g cherry tomatoes in a separate pan","Combine fish + vegetables","Add 1 pack Philadelphia cheese + 20 green olives","Simmer 5–10 min","Serve with 50g whole wheat pasta OR brown rice"]}, dinnerTag:"captain-fish", recipe:"Captain Fish" },
  { day:5, label:"Day 5", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Chicken Wrap",items:["200g chicken breast cubed, mixed with oil, salt & spices","Fry on high heat — keep tender","Wrap filling: chicken + cabbage + carrot + Philadelphia","Fresh cucumber strips","Red sauce (optional)"]}, dinnerTag:"wrap", recipe:"Chicken Wrap" },
  { day:6, label:"Day 6", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Chicken Wrap",items:["200g chicken breast cubed, mixed with oil, salt & spices","Fry on high heat — keep tender","Wrap filling: chicken + cabbage + carrot + Philadelphia","Fresh cucumber strips","Red sauce (optional)"]}, dinnerTag:"wrap", recipe:"Chicken Wrap" },
  { day:7, label:"Day 7", morning:STANDARD_MORNING, breakfast:STANDARD_BREAKFAST, lunch:["Large salad: lettuce, cabbage, carrot, pepper","1 tbsp olive oil dressing","2 boiled eggs OR omelette (2 eggs)"], dinner:{title:"Salad & Eggs",items:["Same as lunch — salad + 2 eggs","Clean finish to the week — well done!"]}, dinnerTag:"simple", recipe:"Salad & Eggs" },
];

const week2 = [
  { day:1, label:"Day 8", morning:STANDARD_MORNING, breakfast:["Greek yogurt (200g) with mixed berries","1 tsp honey — no sugar added"], lunch:["Mixed greens + cucumber + radish","Olive oil + apple cider vinegar dressing","100g grilled chicken strips (pre-cooked)"], dinner:{title:"Baked Salmon",items:["150g salmon fillet with courgette, red pepper, onion","Roasted in oven at 200°C — vegetables first 15 min, then salmon added","Dressed with lemon juice and fresh dill"]}, dinnerTag:"salmon", recipe:"Baked Salmon" },
  { day:2, label:"Day 9", morning:STANDARD_MORNING, breakfast:["Greek yogurt (200g) with mixed berries","1 tsp honey — no sugar added"], lunch:["Mixed greens + cucumber + radish","Olive oil + apple cider vinegar dressing","100g grilled chicken strips"], dinner:{title:"Baked Salmon",items:["150g salmon fillet with courgette, red pepper, onion","Roasted in oven at 200°C","Dressed with lemon juice and fresh dill"]}, dinnerTag:"salmon", recipe:"Baked Salmon" },
  { day:3, label:"Day 10", morning:STANDARD_MORNING, breakfast:["Oat porridge with sliced banana","A pinch of cinnamon — no sugar"], lunch:["Arugula + cherry tomatoes + walnuts","Olive oil + lemon dressing","1 tin tuna in water (drained)"], dinner:{title:"Turkey Meatballs",items:["250g turkey mince formed into small balls","Pan-browned then simmered in passata","Served over spiralised zucchini noodles","Topped with fresh basil"]}, dinnerTag:"turkey", recipe:"Turkey Meatballs" },
  { day:4, label:"Day 11", morning:STANDARD_MORNING, breakfast:["Oat porridge with sliced banana","A pinch of cinnamon — no sugar"], lunch:["Arugula + cherry tomatoes + walnuts","Olive oil + lemon dressing","1 tin tuna in water (drained)"], dinner:{title:"Turkey Meatballs",items:["250g turkey mince formed into small balls","Pan-browned then simmered in passata","Served over spiralised zucchini noodles","Topped with fresh basil"]}, dinnerTag:"turkey", recipe:"Turkey Meatballs" },
  { day:5, label:"Day 12", morning:STANDARD_MORNING, breakfast:["2 boiled eggs","Sliced avocado + cherry tomatoes","Drizzle of olive oil"], lunch:["Cabbage + grated carrot + corn","Olive oil dressing","2 boiled eggs"], dinner:{title:"Stuffed Peppers",items:["2 large peppers filled with turkey mince + brown rice","Crushed tomatoes + paprika + garlic","Baked at 180°C for 35 min","Topped with fresh parsley"]}, dinnerTag:"peppers", recipe:"Stuffed Peppers" },
  { day:6, label:"Day 13", morning:STANDARD_MORNING, breakfast:["2 boiled eggs","Sliced avocado + cherry tomatoes","Drizzle of olive oil"], lunch:["Cabbage + grated carrot + corn","Olive oil dressing","2 boiled eggs"], dinner:{title:"Stuffed Peppers",items:["2 large peppers filled with turkey mince + brown rice","Crushed tomatoes + paprika + garlic","Baked at 180°C for 35 min","Topped with fresh parsley"]}, dinnerTag:"peppers", recipe:"Stuffed Peppers" },
  { day:7, label:"Day 14", morning:STANDARD_MORNING, breakfast:["Mixed fruit plate — papaya, kiwi, berries","A squeeze of fresh lime juice"], lunch:["Mixed salad + chickpeas + olive oil + lemon","2 boiled eggs"], dinner:{title:"Lentil Soup",items:["Red lentils with onion, carrot, celery","Spiced with cumin + turmeric","Simmered in vegetable broth 25 min","Finished with lemon juice + olive oil drizzle"]}, dinnerTag:"soup", recipe:"Lentil Soup" },
];

const week3 = [
  { day:1, label:"Day 15", morning:W3_MORNING, breakfast:["Chia pudding (prepared night before)","Almond milk + chia seeds + vanilla","Topped with fresh berries + sugar-free granola"], lunch:["Greek salad: cucumber, tomato, red onion, feta, olives","Olive oil + oregano dressing","150g grilled white fish"], dinner:{title:"Mediterranean Chicken",items:["200g chicken breast marinated in lemon, garlic, oregano","Baked with cherry tomatoes + kalamata olives","Rested 5 min before slicing — served with green salad"]}, dinnerTag:"med-chicken", recipe:"Mediterranean Chicken" },
  { day:2, label:"Day 16", morning:W3_MORNING, breakfast:["Chia pudding (prepared night before)","Almond milk + chia seeds + vanilla","Topped with fresh berries + sugar-free granola"], lunch:["Greek salad: cucumber, tomato, red onion, feta, olives","Olive oil + oregano dressing","150g grilled white fish"], dinner:{title:"Mediterranean Chicken",items:["200g chicken breast marinated in lemon, garlic, oregano","Baked with cherry tomatoes + kalamata olives","Rested 5 min before slicing — served with green salad"]}, dinnerTag:"med-chicken", recipe:"Mediterranean Chicken" },
  { day:3, label:"Day 17", morning:W3_MORNING, breakfast:["1 slice whole grain toast","Avocado mash + ½ lemon juice + chilli flakes","1 poached egg on top"], lunch:["Quinoa tabbouleh: quinoa, parsley, mint, tomato, cucumber","Lemon + olive oil dressing","150g grilled chicken breast"], dinner:{title:"Vegetable Curry",items:["Chickpeas + light coconut milk + spices","Sweet potato + courgette + spinach","Simmered until rich and fragrant","Served over brown rice with fresh coriander"]}, dinnerTag:"curry", recipe:"Vegetable Curry" },
  { day:4, label:"Day 18", morning:W3_MORNING, breakfast:["1 slice whole grain toast","Avocado mash + ½ lemon juice + chilli flakes","1 poached egg on top"], lunch:["Quinoa tabbouleh: quinoa, parsley, mint, tomato, cucumber","Lemon + olive oil dressing","150g grilled chicken breast"], dinner:{title:"Vegetable Curry",items:["Chickpeas + light coconut milk + spices","Sweet potato + courgette + spinach","Simmered until rich and fragrant","Served over brown rice with fresh coriander"]}, dinnerTag:"curry", recipe:"Vegetable Curry" },
  { day:5, label:"Day 19", morning:W3_MORNING, breakfast:["Smoothie bowl: blended spinach + banana + almond milk","Topped with mixed berries + flaxseed + granola"], lunch:["Hummus bowl + raw vegetables (carrot, celery, pepper)","Sliced cucumber + olives","1 small whole grain pita (optional)"], dinner:{title:"Grilled Sea Bass",items:["150g sea bass fillet — skin scored and grilled on high heat","Sweet potato rounds roasted at 200°C","Steamed green beans","Served with lemon wedge + fresh herbs"]}, dinnerTag:"seabass", recipe:"Grilled Sea Bass" },
  { day:6, label:"Day 20", morning:W3_MORNING, breakfast:["Smoothie bowl: blended spinach + banana + almond milk","Topped with mixed berries + flaxseed + granola"], lunch:["Hummus bowl + raw vegetables (carrot, celery, pepper)","Sliced cucumber + olives","1 small whole grain pita (optional)"], dinner:{title:"Grilled Sea Bass",items:["150g sea bass fillet — skin scored and grilled on high heat","Sweet potato rounds roasted at 200°C","Steamed green beans","Served with lemon wedge + fresh herbs"]}, dinnerTag:"seabass", recipe:"Grilled Sea Bass" },
  { day:7, label:"Day 21", morning:W3_MORNING, breakfast:["Omelette with baby spinach, mushrooms, and crumbled feta","2 eggs, cooked gently — celebrate your final morning!"], lunch:["Warm lentil + roasted vegetable salad","Olive oil + balsamic dressing","Fresh rocket and herbs"], dinner:{title:"Celebration Bowl",items:["Quinoa base + roasted seasonal vegetables","Cherry tomatoes + fresh herbs","Tahini dressing: tahini + lemon + garlic","Pomegranate seeds — you've earned it!"]}, dinnerTag:"celebration", recipe:"Celebration Bowl" },
];

const ALL_WEEKS = [week1, week2, week3];

const DINNER_COLORS = {
  simple:"#6B8C62","captain-fish":"#5A7FA8",wrap:"#B86B3F",
  salmon:"#9B6B9E",turkey:"#7A8C5A",peppers:"#C4854A",soup:"#9E7A3C",
  "med-chicken":"#5A8C7A",curry:"#C4954A",seabass:"#4A7FA8",celebration:"#8C6B9E"
};
const DINNER_NAMES = {
  simple:"Salad & Eggs","captain-fish":"Captain Fish",wrap:"Chicken Wrap",
  salmon:"Baked Salmon",turkey:"Turkey Meatballs",peppers:"Stuffed Peppers",soup:"Lentil Soup",
  "med-chicken":"Mediterranean Chicken",curry:"Vegetable Curry",seabass:"Grilled Sea Bass",celebration:"Celebration Bowl"
};

const WEEK_THEMES = ["Cleanse & Reset","Build & Strengthen","Maintain & Thrive"];
const GOALS_OPTIONS = ["Lose weight","Detox & cleanse","Boost energy","Improve digestion","Reduce inflammation","Build healthy habits","Tone & define","Feel lighter"];
const REASONS = ["I want to feel healthier overall","I need to lose weight","I want to detox my body","I have an event coming up","My doctor recommended it","I want more energy","I just want a fresh start"];

// ─── MEASUREMENT CHART ────────────────────────────────────────────────────────
function MeasurementChart({ history, selectedMetric, setSelectedMetric }) {
  const metrics = ["weight","chest","waist","hips","legs","arms"];
  const labels = { weight:"Weight (kg)", chest:"Chest (cm)", waist:"Waist (cm)", hips:"Hips (cm)", legs:"Legs (cm)", arms:"Arms (cm)" };
  const points = ["Start","Week 1","Week 2","Week 3"];
  const colors = { weight:"#4A6741", chest:"#5A7FA8", waist:"#B86B3F", hips:"#9B6B9E", legs:"#C4854A", arms:"#7A8C5A" };

  const data = points.map(p => {
    const entry = history.find(h => h.point === p);
    return entry ? parseFloat(entry[selectedMetric]) || null : null;
  });

  const validData = data.filter(d => d !== null);
  if (validData.length < 1) return (
    <div style={{ textAlign:"center", padding:"2rem", color:"#9E8E7E", fontSize:14 }}>
      Log your Week 1 measurements to start tracking progress.
    </div>
  );

  const W = 300, H = 140, PAD = { t:16, r:16, b:28, l:40 };
  const min = Math.min(...validData) - 3;
  const max = Math.max(...validData) + 3;
  const toX = i => PAD.l + (i / (points.length - 1)) * (W - PAD.l - PAD.r);
  const toY = v => PAD.t + (1 - (v - min) / (max - min)) * (H - PAD.t - PAD.b);

  const pathParts = [], circlePts = [];
  data.forEach((v, i) => {
    if (v === null) return;
    const x = toX(i), y = toY(v);
    pathParts.push(`${pathParts.length === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    circlePts.push({ x, y, v, i });
  });

  const startVal = history.find(h => h.point === "Start")?.[selectedMetric];
  const latestEntry = [...history].reverse().find(h => h[selectedMetric]);
  const latestVal = latestEntry?.[selectedMetric];
  const diff = startVal && latestVal ? (parseFloat(latestVal) - parseFloat(startVal)).toFixed(1) : null;

  return (
    <div>
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:"1rem" }}>
        {metrics.map(m => (
          <button key={m} onClick={() => setSelectedMetric(m)} style={{ padding:"6px 12px", borderRadius:20, border:`1.5px solid ${selectedMetric===m ? colors[m] : "#DDD5C8"}`, background:selectedMetric===m ? colors[m]+"20" : "#fff", color:selectedMetric===m ? colors[m] : "#9E8E7E", fontSize:12, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:selectedMetric===m ? 500 : 400 }}>
            {m.charAt(0).toUpperCase()+m.slice(1)}
          </button>
        ))}
      </div>
      {diff !== null && (
        <div style={{ display:"flex", gap:10, marginBottom:"0.75rem" }}>
          <div style={{ background:"#F7F3EC", borderRadius:10, padding:"10px 14px", flex:1, textAlign:"center" }}>
            <div style={{ fontSize:11, color:"#9E8E7E", marginBottom:2 }}>Start</div>
            <div style={{ fontSize:20, fontWeight:500, color:"#2C2416" }}>{startVal}</div>
          </div>
          <div style={{ background:"#F7F3EC", borderRadius:10, padding:"10px 14px", flex:1, textAlign:"center" }}>
            <div style={{ fontSize:11, color:"#9E8E7E", marginBottom:2 }}>Now</div>
            <div style={{ fontSize:20, fontWeight:500, color:"#2C2416" }}>{latestVal}</div>
          </div>
          <div style={{ background: parseFloat(diff) <= 0 ? "#EDF4E6" : "#FFF0E8", borderRadius:10, padding:"10px 14px", flex:1, textAlign:"center" }}>
            <div style={{ fontSize:11, color:"#9E8E7E", marginBottom:2 }}>Change</div>
            <div style={{ fontSize:20, fontWeight:500, color: parseFloat(diff) <= 0 ? "#2D4A28" : "#B86B3F" }}>{parseFloat(diff) > 0 ? "+" : ""}{diff}</div>
          </div>
        </div>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", height:"auto" }}>
        {[0,0.25,0.5,0.75,1].map(t => {
          const y = PAD.t + t * (H - PAD.t - PAD.b);
          const v = (max - t * (max - min)).toFixed(0);
          return (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="#E8E0D5" strokeWidth="0.5" />
              <text x={PAD.l - 4} y={y + 4} textAnchor="end" fontSize="9" fill="#C9BBA8">{v}</text>
            </g>
          );
        })}
        {points.map((p, i) => (
          <text key={p} x={toX(i)} y={H - 4} textAnchor="middle" fontSize="9" fill="#C9BBA8">{p}</text>
        ))}
        {pathParts.length > 1 && <path d={pathParts.join(" ")} fill="none" stroke={colors[selectedMetric]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
        {pathParts.length > 1 && <path d={pathParts.join(" ") + ` L${toX(circlePts[circlePts.length-1].i).toFixed(1)},${H-PAD.b} L${toX(circlePts[0].i).toFixed(1)},${H-PAD.b} Z`} fill={colors[selectedMetric]} fillOpacity="0.08" />}
        {circlePts.map(({ x, y, v, i }) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4" fill={colors[selectedMetric]} />
            <text x={x} y={y - 7} textAnchor="middle" fontSize="9" fill={colors[selectedMetric]} fontWeight="500">{v}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─── RECIPE MODAL ─────────────────────────────────────────────────────────────
function RecipeModal({ recipeName, onClose }) {
  const r = RECIPES[recipeName];
  if (!r) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(30,25,20,0.55)", zIndex:200, display:"flex", alignItems:"flex-end", justifyContent:"center" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#F7F3EC", borderRadius:"24px 24px 0 0", width:"100%", maxWidth:520, maxHeight:"85vh", overflowY:"auto", padding:"1.5rem" }}>
        <div style={{ width:40, height:4, background:"#DDD5C8", borderRadius:2, margin:"0 auto 1.25rem" }} />
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:"1rem" }}>
          <div>
            <div style={{ fontSize:11, letterSpacing:"0.15em", color:r.color, textTransform:"uppercase", marginBottom:4 }}>Full Recipe</div>
            <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, fontWeight:500, fontStyle:"italic", color:"#2C2416" }}>{recipeName}</h3>
          </div>
          <button onClick={onClose} style={{ background:"#E8E0D5", border:"none", borderRadius:"50%", width:32, height:32, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>×</button>
        </div>
        <div style={{ display:"flex", gap:10, marginBottom:"1.25rem" }}>
          <span style={{ background:r.color+"20", color:r.color, padding:"5px 12px", borderRadius:20, fontSize:12, fontWeight:500 }}>⏱ {r.time}</span>
          <span style={{ background:"#F0E8DE", color:"#8B5E3C", padding:"5px 12px", borderRadius:20, fontSize:12, fontWeight:500 }}>{r.cals}</span>
        </div>
        <div style={{ background:"#fff", borderRadius:14, padding:"14px 16px", marginBottom:"1rem", border:"1px solid #E8E0D5" }}>
          <div style={{ fontSize:12, fontWeight:500, color:"#7A6E61", marginBottom:"0.75rem", textTransform:"uppercase", letterSpacing:"0.1em" }}>Ingredients</div>
          {r.ingredients.map((ing, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:r.color, flexShrink:0 }} />
              <span style={{ fontSize:14, color:"#4A3F35" }}>{ing}</span>
            </div>
          ))}
        </div>
        <div style={{ background:"#fff", borderRadius:14, padding:"14px 16px", border:"1px solid #E8E0D5" }}>
          <div style={{ fontSize:12, fontWeight:500, color:"#7A6E61", marginBottom:"0.75rem", textTransform:"uppercase", letterSpacing:"0.1em" }}>Method</div>
          {r.steps.map((step, i) => (
            <div key={i} style={{ display:"flex", gap:12, marginBottom:12 }}>
              <div style={{ width:22, height:22, borderRadius:"50%", background:r.color+"20", color:r.color, fontSize:11, fontWeight:500, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>{i+1}</div>
              <p style={{ fontSize:14, color:"#4A3F35", lineHeight:1.6, margin:0 }}>{step}</p>
            </div>
          ))}
        </div>
        <div style={{ height:"1rem" }} />
      </div>
    </div>
  );
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function Field({ label, value, onChange, placeholder, type="text" }) {
  return (
    <div style={{ marginBottom:"1.25rem" }}>
      <label style={{ display:"block", fontSize:13, color:"#7A6E61", marginBottom:6, fontWeight:500 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ width:"100%", padding:"12px 16px", borderRadius:12, border:"1.5px solid #DDD5C8", background:"#fff", fontSize:15, color:"#2C2416", fontFamily:"'DM Sans',sans-serif", outline:"none" }} />
    </div>
  );
}

function MeasureField({ label, unit, value, onChange }) {
  return (
    <div style={{ background:"#fff", borderRadius:14, padding:"14px 12px", border:"1.5px solid #DDD5C8" }}>
      <label style={{ display:"block", fontSize:11, color:"#9E8E7E", marginBottom:6, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label} ({unit})</label>
      <input type="number" value={value} onChange={e => onChange(e.target.value)} placeholder="0" style={{ width:"100%", border:"none", background:"transparent", fontSize:22, fontWeight:500, color:"#2C2416", fontFamily:"'DM Sans',sans-serif", outline:"none" }} />
    </div>
  );
}

function NavBtn({ label, onClick, disabled }) {
  return <button onClick={onClick} disabled={disabled} style={{ width:"100%", background:disabled?"#DDD5C8":"#2D4A28", color:disabled?"#9E8E7E":"#fff", border:"none", borderRadius:50, padding:"15px", fontSize:16, fontWeight:500, cursor:disabled?"not-allowed":"pointer", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.02em" }}>{label}</button>;
}

function MealCard({ title, items, color, textColor, borderColor }) {
  return (
    <div style={{ background:color, borderRadius:16, padding:"16px", marginBottom:"1rem", border:`1.5px solid ${borderColor}` }}>
      <div style={{ fontSize:13, fontWeight:500, color:textColor, marginBottom:"0.75rem" }}>{title}</div>
      {items.map((item, i) => <div key={i} style={{ fontSize:14, color:"#4A3F35", marginBottom:6, paddingLeft:14, position:"relative", lineHeight:1.5 }}><span style={{ position:"absolute", left:0, color:textColor }}>·</span>{item}</div>)}
    </div>
  );
}

function BottomNav({ screen, setScreen }) {
  const items = [
    { id:"dashboard", icon:"🏠", label:"Home" },
    { id:"goals", icon:"🎯", label:"Goals" },
    { id:"progress", icon:"📈", label:"Progress" },
    { id:"profile", icon:"👤", label:"Profile" },
  ];
  return (
    <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"#fff", borderTop:"1px solid #E8E0D5", display:"flex", padding:"8px 0", zIndex:100 }}>
      {items.map(item => (
        <button key={item.id} onClick={() => setScreen(item.id)} style={{ flex:1, background:"none", border:"none", cursor:"pointer", padding:"8px 4px", display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
          <span style={{ fontSize:20 }}>{item.icon}</span>
          <span style={{ fontSize:11, color:screen===item.id?"#2D4A28":"#9E8E7E", fontFamily:"'DM Sans',sans-serif", fontWeight:screen===item.id?500:400 }}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [profile, setProfile] = useState({ firstName:"", lastName:"", gender:"", reason:"", chest:"", waist:"", hips:"", legs:"", arms:"", weight:"", goals:[] });
  const [selectedDay, setSelectedDay] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(0);
  const [checkedItems, setCheckedItems] = useState({});
  const [step, setStep] = useState(1);
  const [openRecipe, setOpenRecipe] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState("weight");
  const [measurementHistory, setMeasurementHistory] = useState([]);
  const [showLogForm, setShowLogForm] = useState(false);
  const [logPoint, setLogPoint] = useState("Week 1");
  const [logValues, setLogValues] = useState({ weight:"", chest:"", waist:"", hips:"", legs:"", arms:"" });

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONT_IMPORT + `* { box-sizing:border-box; margin:0; padding:0; } body { background:#F7F3EC; font-family:'DM Sans',sans-serif; color:#2C2416; } .serif { font-family:'Cormorant Garamond',serif; } input,select { font-family:'DM Sans',sans-serif; } ::-webkit-scrollbar { width:4px; } ::-webkit-scrollbar-thumb { background:#C9BBA8; border-radius:2px; }`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const toggleGoal = g => setProfile(p => ({ ...p, goals: p.goals.includes(g) ? p.goals.filter(x => x!==g) : [...p.goals, g] }));
  const toggleCheck = key => setCheckedItems(p => ({ ...p, [key]: !p[key] }));

  const weekCompletions = w => Object.keys(checkedItems).filter(k => k.startsWith(`day-w${w}-`) && checkedItems[k]).length;
  const w1Done = weekCompletions(0), w2Done = weekCompletions(1), totalDone = w1Done + w2Done + weekCompletions(2);

  const startDemo = () => {
    const p = { firstName:"Iulia", lastName:"Demo", gender:"Female", reason:"I want to feel healthier overall", chest:"88", waist:"72", hips:"95", legs:"56", arms:"30", weight:"68", goals:["Lose weight","Boost energy"] };
    setProfile(p);
    setMeasurementHistory([{ point:"Start", ...p }]);
    setScreen("dashboard");
  };

  const submitLog = () => {
    setMeasurementHistory(prev => {
      const filtered = prev.filter(h => h.point !== logPoint);
      return [...filtered, { point:logPoint, ...logValues }].sort((a,b) => ["Start","Week 1","Week 2","Week 3"].indexOf(a.point) - ["Start","Week 1","Week 2","Week 3"].indexOf(b.point));
    });
    setShowLogForm(false);
    setLogValues({ weight:"", chest:"", waist:"", hips:"", legs:"", arms:"" });
  };

  // ── WELCOME ────────────────────────────────────────────────────────────────
  if (screen === "welcome") return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#2D4A28 0%,#4A6741 55%,#6B8C62 100%)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"2rem", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, backgroundImage:"radial-gradient(circle at 20% 80%, rgba(180,220,100,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,220,150,0.08) 0%, transparent 50%)", pointerEvents:"none" }} />
      <div style={{ position:"relative", zIndex:1, textAlign:"center", maxWidth:420 }}>
        <div style={{ fontSize:11, letterSpacing:"0.25em", color:"rgba(255,255,255,0.55)", marginBottom:"1.5rem", textTransform:"uppercase" }}>iuliadargent.com</div>
        <h1 className="serif" style={{ fontSize:"clamp(42px,8vw,64px)", color:"#fff", lineHeight:1.05, fontWeight:500, marginBottom:"1.25rem", fontStyle:"italic" }}>Your 3-Week<br />Health Reset</h1>
        <p style={{ color:"rgba(255,255,255,0.75)", fontSize:16, lineHeight:1.65, marginBottom:"2.5rem", fontWeight:300 }}>A step-by-step nutrition programme designed to cleanse, energise and transform your relationship with food — one week at a time.</p>
        <div style={{ display:"flex", gap:8, marginBottom:"1.5rem" }}>
          {["Week 1 — Cleanse","Week 2 — Build","Week 3 — Thrive"].map((w,i) => (
            <div key={i} style={{ flex:1, background:"rgba(255,255,255,0.12)", borderRadius:10, padding:"10px 6px", textAlign:"center" }}>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>{w}</div>
            </div>
          ))}
        </div>
        <button onClick={() => setScreen("register")} style={{ background:"#F7F3EC", color:"#2D4A28", border:"none", borderRadius:50, padding:"14px 40px", fontSize:15, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", marginBottom:14, width:"100%" }}>Begin your journey</button>
        <button onClick={startDemo} style={{ background:"rgba(255,255,255,0.12)", color:"#fff", border:"1px solid rgba(255,255,255,0.3)", borderRadius:50, padding:"14px 40px", fontSize:15, fontWeight:400, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", width:"100%" }}>Sign in</button>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:12, marginTop:"2rem" }}>No bread · No pastries · Just results</p>
      </div>
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:100, background:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 1440 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q360 0 720 50 Q1080 100 1440 50 L1440 100 L0 100Z' fill='%23F7F3EC'/%3E%3C/svg%3E\")", backgroundSize:"cover" }} />
    </div>
  );

  // ── REGISTER ───────────────────────────────────────────────────────────────
  if (screen === "register") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC" }}>
      <div style={{ background:"#4A6741", padding:"1rem 1.5rem", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={() => step===1 ? setScreen("welcome") : setStep(s=>s-1)} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", fontSize:20, padding:"4px 8px 4px 0" }}>←</button>
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", gap:6 }}>{[1,2,3].map(s => <div key={s} style={{ height:3, flex:1, borderRadius:2, background:s<=step?"#C9E4A0":"rgba(255,255,255,0.25)", transition:"background 0.3s" }} />)}</div>
          <p style={{ color:"rgba(255,255,255,0.7)", fontSize:12, marginTop:6 }}>Step {step} of 3</p>
        </div>
      </div>
      <div style={{ maxWidth:480, margin:"0 auto", padding:"2rem 1.5rem" }}>
        {step===1 && <>
          <h2 className="serif" style={{ fontSize:34, fontWeight:500, marginBottom:6, fontStyle:"italic" }}>Tell us about you</h2>
          <p style={{ color:"#7A6E61", fontSize:14, marginBottom:"2rem" }}>We'll personalise your programme based on your profile.</p>
          <Field label="First name" value={profile.firstName} onChange={v => setProfile(p=>({...p,firstName:v}))} placeholder="e.g. Maria" />
          <Field label="Last name" value={profile.lastName} onChange={v => setProfile(p=>({...p,lastName:v}))} placeholder="e.g. Popescu" />
          <div style={{ marginBottom:"1.25rem" }}>
            <label style={{ display:"block", fontSize:13, color:"#7A6E61", marginBottom:6, fontWeight:500 }}>Gender</label>
            <div style={{ display:"flex", gap:10 }}>
              {["Female","Male","Prefer not to say"].map(g => (
                <button key={g} onClick={() => setProfile(p=>({...p,gender:g}))} style={{ flex:1, padding:"10px 8px", borderRadius:10, border:`1.5px solid ${profile.gender===g?"#4A6741":"#DDD5C8"}`, background:profile.gender===g?"#EDF4E6":"#fff", color:profile.gender===g?"#2D4A28":"#7A6E61", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:profile.gender===g?500:400 }}>{g}</button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom:"1.25rem" }}>
            <label style={{ display:"block", fontSize:13, color:"#7A6E61", marginBottom:8, fontWeight:500 }}>Why are you joining?</label>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {REASONS.map(r => (
                <button key={r} onClick={() => setProfile(p=>({...p,reason:r}))} style={{ padding:"11px 16px", borderRadius:10, border:`1.5px solid ${profile.reason===r?"#4A6741":"#DDD5C8"}`, background:profile.reason===r?"#EDF4E6":"#fff", color:profile.reason===r?"#2D4A28":"#4A3F35", fontSize:14, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", textAlign:"left" }}>{r}</button>
              ))}
            </div>
          </div>
          <NavBtn label="Continue →" onClick={() => setStep(2)} disabled={!profile.firstName||!profile.gender||!profile.reason} />
        </>}
        {step===2 && <>
          <h2 className="serif" style={{ fontSize:34, fontWeight:500, marginBottom:6, fontStyle:"italic" }}>Your measurements</h2>
          <p style={{ color:"#7A6E61", fontSize:14, marginBottom:"2rem" }}>These are your starting point. You'll track progress here throughout the programme.</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:"1rem" }}>
            {[["Chest","chest","cm"],["Waist","waist","cm"],["Hips","hips","cm"],["Legs (thigh)","legs","cm"],["Arms (bicep)","arms","cm"],["Weight","weight","kg"]].map(([label,key,unit]) => (
              <MeasureField key={key} label={label} unit={unit} value={profile[key]} onChange={v=>setProfile(p=>({...p,[key]:v}))} />
            ))}
          </div>
          <div style={{ background:"#EDF4E6", borderRadius:12, padding:"12px 16px", marginBottom:"1.5rem" }}>
            <p style={{ fontSize:12, color:"#4A6741", lineHeight:1.6 }}>📏 Measure first thing in the morning, before eating or drinking, for the most consistent baseline.</p>
          </div>
          <NavBtn label="Continue →" onClick={() => { setMeasurementHistory([{point:"Start",...profile}]); setStep(3); }} disabled={!profile.weight} />
        </>}
        {step===3 && <>
          <h2 className="serif" style={{ fontSize:34, fontWeight:500, marginBottom:6, fontStyle:"italic" }}>Set your goals</h2>
          <p style={{ color:"#7A6E61", fontSize:14, marginBottom:"2rem" }}>Choose everything that resonates with you.</p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginBottom:"2rem" }}>
            {GOALS_OPTIONS.map(g => (
              <button key={g} onClick={() => toggleGoal(g)} style={{ padding:"10px 18px", borderRadius:50, border:`1.5px solid ${profile.goals.includes(g)?"#4A6741":"#DDD5C8"}`, background:profile.goals.includes(g)?"#4A6741":"#fff", color:profile.goals.includes(g)?"#fff":"#4A3F35", fontSize:14, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>{g}</button>
            ))}
          </div>
          <NavBtn label="View my programme →" onClick={() => setScreen("purchase")} disabled={profile.goals.length===0} />
        </>}
      </div>
    </div>
  );

  // ── PURCHASE ───────────────────────────────────────────────────────────────
  if (screen === "purchase") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC" }}>
      <div style={{ background:"#4A6741", padding:"1rem 1.5rem" }}>
        <button onClick={() => setScreen("register")} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.7)", cursor:"pointer", fontSize:14, fontFamily:"'DM Sans',sans-serif" }}>← Back</button>
      </div>
      <div style={{ maxWidth:480, margin:"0 auto", padding:"2rem 1.5rem" }}>
        <h2 className="serif" style={{ fontSize:36, fontWeight:500, fontStyle:"italic", marginBottom:6 }}>Ready, {profile.firstName||"you"}?</h2>
        <p style={{ color:"#7A6E61", fontSize:14, marginBottom:"2rem" }}>Your personalised 3-week health reset awaits.</p>
        <div style={{ background:"#fff", borderRadius:20, padding:"1.5rem", marginBottom:"1.5rem", border:"1px solid #E8E0D5" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.25rem" }}>
            <div>
              <div style={{ fontSize:11, letterSpacing:"0.2em", color:"#9E8E7E", marginBottom:4, textTransform:"uppercase" }}>Complete Programme</div>
              <h3 className="serif" style={{ fontSize:26, fontWeight:500, fontStyle:"italic" }}>3-Week Health Reset</h3>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:28, fontWeight:500, color:"#2D4A28" }}>€49</div>
              <div style={{ fontSize:12, color:"#9E8E7E", textDecoration:"line-through" }}>€89</div>
            </div>
          </div>
          {["Week 1 — Cleanse & Reset · 7 daily plans","Week 2 — Build & Strengthen · 7 daily plans","Week 3 — Maintain & Thrive · 7 daily plans"].map((item,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:20, height:20, borderRadius:"50%", background:"#EDF4E6", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:"#4A6741", flexShrink:0 }}>✓</div>
              <span style={{ fontSize:14, color:"#4A3F35" }}>{item}</span>
            </div>
          ))}
          <div style={{ height:1, background:"#F0E8DE", margin:"1rem 0" }} />
          {["Full recipe cards with step-by-step instructions","Body measurement progress chart","Personal goal tracking","Daily meal completion tracking"].map((f,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#C9E4A0", flexShrink:0 }} />
              <span style={{ fontSize:13, color:"#7A6E61" }}>{f}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setScreen("dashboard")} style={{ width:"100%", background:"#2D4A28", color:"#fff", border:"none", borderRadius:50, padding:"16px", fontSize:16, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>Start my programme — €49</button>
        <p style={{ textAlign:"center", fontSize:12, color:"#9E8E7E" }}>Secure checkout · 7-day money-back guarantee</p>
      </div>
    </div>
  );

  // ── DASHBOARD ──────────────────────────────────────────────────────────────
  if (screen === "dashboard") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC", paddingBottom:80 }}>
      {openRecipe && <RecipeModal recipeName={openRecipe} onClose={() => setOpenRecipe(null)} />}
      <div style={{ background:"linear-gradient(135deg,#2D4A28,#4A6741)", padding:"1.5rem 1.5rem 2.5rem" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1.25rem" }}>
          <div>
            <div style={{ fontSize:11, letterSpacing:"0.2em", color:"rgba(255,255,255,0.55)", marginBottom:4, textTransform:"uppercase" }}>iuliadargent.com</div>
            <h2 className="serif" style={{ fontSize:28, color:"#fff", fontWeight:500, fontStyle:"italic" }}>Hello, {profile.firstName||"there"} 🌿</h2>
          </div>
          <button onClick={() => setScreen("profile")} style={{ width:42, height:42, borderRadius:"50%", background:"rgba(255,255,255,0.15)", border:"1.5px solid rgba(255,255,255,0.25)", color:"#fff", fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'DM Sans',sans-serif" }}>
            {(profile.firstName||"U")[0].toUpperCase()}
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[["Days done",totalDone,"/ 21"],["Weight",profile.weight||"—","kg"],["Goals",profile.goals.length,"set"]].map(([label,val,sub]) => (
            <div key={label} style={{ background:"rgba(255,255,255,0.12)", borderRadius:14, padding:"12px 10px", textAlign:"center" }}>
              <div style={{ fontSize:22, fontWeight:500, color:"#fff", lineHeight:1 }}>{val}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.55)", marginTop:3 }}>{sub}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)", marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"1.5rem" }}>
        <div style={{ display:"flex", gap:8, marginBottom:"1.5rem" }}>
          {[0,1,2].map(w => (
            <button key={w} onClick={() => setCurrentWeek(w)} style={{ flex:1, padding:"10px", borderRadius:12, border:`1.5px solid ${currentWeek===w?"#4A6741":"#DDD5C8"}`, background:currentWeek===w?"#EDF4E6":"#fff", color:currentWeek===w?"#2D4A28":"#9E8E7E", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:currentWeek===w?500:400 }}>
              Week {w+1}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <h3 className="serif" style={{ fontSize:22, fontWeight:500, fontStyle:"italic" }}>{WEEK_THEMES[currentWeek]}</h3>
          <span style={{ fontSize:11, background:"#EDF4E6", color:"#4A6741", padding:"4px 12px", borderRadius:20 }}>{weekCompletions(currentWeek)}/7 days</span>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:"1.5rem" }}>
          {ALL_WEEKS[currentWeek].map(day => {
            const key = `day-w${currentWeek}-${day.day}`;
            const done = checkedItems[key];
            return (
              <button key={day.day} onClick={() => { setSelectedDay({...day, weekIdx:currentWeek}); setScreen("dayDetail"); }} style={{ background:"#fff", border:"1px solid #E8E0D5", borderRadius:14, padding:"14px 16px", display:"flex", alignItems:"center", gap:14, cursor:"pointer", textAlign:"left", fontFamily:"'DM Sans',sans-serif", width:"100%" }}>
                <div style={{ width:36, height:36, borderRadius:10, background:done?"#4A6741":"#F0E8DE", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:done?"#fff":"#9E8E7E", flexShrink:0, fontWeight:500 }}>{done?"✓":day.day%7||7}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:500, color:"#2C2416", marginBottom:3 }}>{day.label}</div>
                  <div style={{ fontSize:12, color:"#9E8E7E" }}>Dinner: <span style={{ color:DINNER_COLORS[day.dinnerTag] }}>{DINNER_NAMES[day.dinnerTag]}</span></div>
                </div>
                <span style={{ fontSize:16, color:"#C9BBA8" }}>›</span>
              </button>
            );
          })}
        </div>

        {currentWeek === 0 && (
          <div style={{ background:"#FFF8F0", borderRadius:14, padding:"14px 16px", border:"1px solid #F0E0C8" }}>
            <div style={{ fontSize:13, fontWeight:500, color:"#8B5E3C", marginBottom:8 }}>Week 1 Rules</div>
            {["No bread","No pastries","Keep meals clean and simple","Hydrate well throughout the day"].map((r,i) => (
              <div key={i} style={{ fontSize:13, color:"#7A6E61", marginBottom:4, paddingLeft:12, position:"relative" }}>
                <span style={{ position:"absolute", left:0, color:"#C9884A" }}>·</span>{r}
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );

  // ── DAY DETAIL ─────────────────────────────────────────────────────────────
  if (screen === "dayDetail" && selectedDay) {
    const weekIdx = selectedDay.weekIdx ?? 0;
    const dayKey = `day-w${weekIdx}-${selectedDay.day}`;
    return (
      <div style={{ minHeight:"100vh", background:"#F7F3EC", paddingBottom:80 }}>
        {openRecipe && <RecipeModal recipeName={openRecipe} onClose={() => setOpenRecipe(null)} />}
        <div style={{ background:"#2D4A28", padding:"1rem 1.5rem 1.5rem" }}>
          <button onClick={() => setScreen("dashboard")} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.7)", cursor:"pointer", fontSize:14, fontFamily:"'DM Sans',sans-serif", marginBottom:"0.75rem" }}>← Back to programme</button>
          <h2 className="serif" style={{ fontSize:30, color:"#fff", fontWeight:500, fontStyle:"italic" }}>{selectedDay.label}</h2>
          <p style={{ color:"rgba(255,255,255,0.6)", fontSize:13 }}>Week {weekIdx+1} — {WEEK_THEMES[weekIdx]}</p>
        </div>
        <div style={{ padding:"1.5rem" }}>
          <MealCard title="🌅 Morning Routine" items={selectedDay.morning} color="#EDF4E6" textColor="#2D4A28" borderColor="#C9E4A0" />
          <MealCard title="🍽 Breakfast" items={selectedDay.breakfast} color="#FFF8F0" textColor="#8B5E3C" borderColor="#F0D8B8" />
          <MealCard title="🥗 Lunch" items={selectedDay.lunch} color="#EDF4E6" textColor="#2D4A28" borderColor="#C9E4A0" />
          <div style={{ background:"#fff", borderRadius:16, padding:"16px", marginBottom:"1rem", border:`1.5px solid ${DINNER_COLORS[selectedDay.dinnerTag]}30` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"0.75rem" }}>
              <div style={{ fontSize:13, fontWeight:500, color:DINNER_COLORS[selectedDay.dinnerTag] }}>🌇 Dinner (4:30 PM)</div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <button onClick={() => setOpenRecipe(selectedDay.recipe)} style={{ fontSize:11, background:DINNER_COLORS[selectedDay.dinnerTag]+"18", color:DINNER_COLORS[selectedDay.dinnerTag], padding:"4px 10px", borderRadius:20, border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>Recipe ›</button>
                <span style={{ fontSize:11, background:"#F7F3EC", color:"#9E8E7E", padding:"4px 10px", borderRadius:20 }}>{selectedDay.dinner.title}</span>
              </div>
            </div>
            {selectedDay.dinner.items.map((item,i) => (
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:8 }}>
                <button onClick={() => toggleCheck(`d${weekIdx}-${selectedDay.day}-dinner-${i}`)} style={{ width:22, height:22, borderRadius:6, border:`1.5px solid ${checkedItems[`d${weekIdx}-${selectedDay.day}-dinner-${i}`]?DINNER_COLORS[selectedDay.dinnerTag]:"#DDD5C8"}`, background:checkedItems[`d${weekIdx}-${selectedDay.day}-dinner-${i}`]?DINNER_COLORS[selectedDay.dinnerTag]:"transparent", color:"#fff", fontSize:11, cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {checkedItems[`d${weekIdx}-${selectedDay.day}-dinner-${i}`]&&"✓"}
                </button>
                <span style={{ fontSize:14, color:"#4A3F35", lineHeight:1.5 }}>{item}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { toggleCheck(dayKey); setScreen("dashboard"); }} style={{ width:"100%", background:checkedItems[dayKey]?"#6B8C62":"#2D4A28", color:"#fff", border:"none", borderRadius:50, padding:"15px", fontSize:15, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
            {checkedItems[dayKey]?"✓ Day completed!":"Mark day as complete"}
          </button>
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    );
  }

  // ── GOALS ──────────────────────────────────────────────────────────────────
  if (screen === "goals") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC", paddingBottom:80 }}>
      <div style={{ background:"#2D4A28", padding:"1.5rem" }}>
        <h2 className="serif" style={{ fontSize:28, color:"#fff", fontWeight:500, fontStyle:"italic" }}>Your Goals</h2>
      </div>
      <div style={{ padding:"1.5rem" }}>
        <p style={{ fontSize:14, color:"#7A6E61", marginBottom:"1.25rem" }}>Track what matters most to you this programme.</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginBottom:"2rem" }}>
          {GOALS_OPTIONS.map(g => (
            <button key={g} onClick={() => toggleGoal(g)} style={{ padding:"10px 18px", borderRadius:50, border:`1.5px solid ${profile.goals.includes(g)?"#4A6741":"#DDD5C8"}`, background:profile.goals.includes(g)?"#4A6741":"#fff", color:profile.goals.includes(g)?"#fff":"#4A3F35", fontSize:14, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>{g}</button>
          ))}
        </div>
        <h3 className="serif" style={{ fontSize:22, fontWeight:500, fontStyle:"italic", marginBottom:"1rem" }}>Daily Intentions</h3>
        {["Drink 2 glasses of water upon waking","Complete every meal in the plan","Move my body for at least 20 min","Sleep 7–8 hours each night","Avoid bread and pastries all week","Prepare tomorrow's juice tonight"].map((g,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, background:"#fff", borderRadius:12, padding:"13px 16px", marginBottom:10, border:"1px solid #E8E0D5" }}>
            <button onClick={() => toggleCheck(`goal-${i}`)} style={{ width:24, height:24, borderRadius:8, border:`1.5px solid ${checkedItems[`goal-${i}`]?"#4A6741":"#DDD5C8"}`, background:checkedItems[`goal-${i}`]?"#4A6741":"transparent", color:"#fff", fontSize:12, cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              {checkedItems[`goal-${i}`]&&"✓"}
            </button>
            <span style={{ fontSize:14, color:"#4A3F35" }}>{g}</span>
          </div>
        ))}
      </div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );

  // ── PROGRESS ───────────────────────────────────────────────────────────────
  if (screen === "progress") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC", paddingBottom:80 }}>
      <div style={{ background:"linear-gradient(135deg,#2D4A28,#4A6741)", padding:"1.5rem" }}>
        <h2 className="serif" style={{ fontSize:28, color:"#fff", fontWeight:500, fontStyle:"italic" }}>Your Progress</h2>
        <p style={{ color:"rgba(255,255,255,0.65)", fontSize:13, marginTop:4 }}>Track your body transformation week by week</p>
      </div>
      <div style={{ padding:"1.5rem" }}>
        <div style={{ background:"#fff", borderRadius:16, padding:"16px", marginBottom:"1.25rem", border:"1px solid #E8E0D5" }}>
          <MeasurementChart history={measurementHistory} selectedMetric={selectedMetric} setSelectedMetric={setSelectedMetric} />
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <h3 className="serif" style={{ fontSize:20, fontWeight:500, fontStyle:"italic" }}>Measurement Log</h3>
          <button onClick={() => setShowLogForm(f=>!f)} style={{ fontSize:13, background:"#2D4A28", color:"#fff", border:"none", borderRadius:20, padding:"8px 16px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>+ Log measurements</button>
        </div>

        {showLogForm && (
          <div style={{ background:"#fff", borderRadius:16, padding:"1.25rem", marginBottom:"1.25rem", border:"1.5px solid #C9E4A0" }}>
            <div style={{ marginBottom:"1rem" }}>
              <label style={{ fontSize:13, color:"#7A6E61", marginBottom:6, display:"block", fontWeight:500 }}>Checkpoint</label>
              <div style={{ display:"flex", gap:8 }}>
                {["Week 1","Week 2","Week 3"].map(p => (
                  <button key={p} onClick={() => setLogPoint(p)} style={{ flex:1, padding:"8px", borderRadius:10, border:`1.5px solid ${logPoint===p?"#4A6741":"#DDD5C8"}`, background:logPoint===p?"#EDF4E6":"#fff", color:logPoint===p?"#2D4A28":"#9E8E7E", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>{p}</button>
                ))}
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:"1rem" }}>
              {[["Weight","weight","kg"],["Chest","chest","cm"],["Waist","waist","cm"],["Hips","hips","cm"],["Legs","legs","cm"],["Arms","arms","cm"]].map(([label,key,unit]) => (
                <div key={key} style={{ background:"#F7F3EC", borderRadius:12, padding:"10px 12px" }}>
                  <label style={{ fontSize:10, color:"#9E8E7E", display:"block", marginBottom:4, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label} ({unit})</label>
                  <input type="number" value={logValues[key]} onChange={e => setLogValues(v=>({...v,[key]:e.target.value}))} placeholder="0" style={{ width:"100%", border:"none", background:"transparent", fontSize:18, fontWeight:500, color:"#2C2416", fontFamily:"'DM Sans',sans-serif", outline:"none" }} />
                </div>
              ))}
            </div>
            <button onClick={submitLog} style={{ width:"100%", background:"#2D4A28", color:"#fff", border:"none", borderRadius:50, padding:"13px", fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>Save measurements</button>
          </div>
        )}

        {measurementHistory.length > 0 ? (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {measurementHistory.map((entry,i) => (
              <div key={i} style={{ background:"#fff", borderRadius:14, padding:"14px 16px", border:"1px solid #E8E0D5" }}>
                <div style={{ fontSize:13, fontWeight:500, color:"#4A6741", marginBottom:10 }}>{entry.point}</div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
                  {[["Weight","weight","kg"],["Chest","chest","cm"],["Waist","waist","cm"],["Hips","hips","cm"],["Legs","legs","cm"],["Arms","arms","cm"]].map(([label,key,unit]) => (
                    entry[key] ? (
                      <div key={key} style={{ textAlign:"center" }}>
                        <div style={{ fontSize:16, fontWeight:500, color:"#2C2416" }}>{entry[key]}</div>
                        <div style={{ fontSize:10, color:"#C9BBA8" }}>{unit}</div>
                        <div style={{ fontSize:11, color:"#9E8E7E" }}>{label}</div>
                      </div>
                    ) : null
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign:"center", padding:"2rem", color:"#9E8E7E" }}>
            <div style={{ fontSize:32, marginBottom:"0.5rem" }}>📏</div>
            <p style={{ fontSize:14 }}>No measurements logged yet. Tap the button above to add your first checkpoint.</p>
          </div>
        )}
      </div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );

  // ── PROFILE ────────────────────────────────────────────────────────────────
  if (screen === "profile") return (
    <div style={{ minHeight:"100vh", background:"#F7F3EC", paddingBottom:80 }}>
      <div style={{ background:"linear-gradient(135deg,#2D4A28,#4A6741)", padding:"2rem 1.5rem 3rem", textAlign:"center" }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(255,255,255,0.2)", margin:"0 auto 1rem", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, color:"#fff", fontWeight:500 }}>
          {(profile.firstName||"U")[0].toUpperCase()}
        </div>
        <h2 className="serif" style={{ fontSize:26, color:"#fff", fontWeight:500, fontStyle:"italic" }}>{profile.firstName} {profile.lastName}</h2>
        <p style={{ color:"rgba(255,255,255,0.65)", fontSize:13, marginTop:4 }}>{profile.gender} · {profile.weight?`${profile.weight}kg`:"Weight not set"}</p>
      </div>
      <div style={{ padding:"1.5rem" }}>
        <h3 className="serif" style={{ fontSize:20, fontWeight:500, fontStyle:"italic", marginBottom:"1rem" }}>Body Measurements</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:"1.5rem" }}>
          {[["Chest",profile.chest,"cm"],["Waist",profile.waist,"cm"],["Hips",profile.hips,"cm"],["Legs",profile.legs,"cm"],["Arms",profile.arms,"cm"],["Weight",profile.weight,"kg"]].map(([label,val,unit]) => (
            <div key={label} style={{ background:"#fff", borderRadius:14, padding:"12px", border:"1px solid #E8E0D5", textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:500, color:"#2D4A28" }}>{val||"—"}</div>
              <div style={{ fontSize:10, color:"#9E8E7E" }}>{unit}</div>
              <div style={{ fontSize:11, color:"#7A6E61", marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>
        <h3 className="serif" style={{ fontSize:20, fontWeight:500, fontStyle:"italic", marginBottom:"0.75rem" }}>My Goals</h3>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:"1.5rem" }}>
          {profile.goals.map(g => <span key={g} style={{ padding:"8px 16px", borderRadius:50, background:"#EDF4E6", color:"#2D4A28", fontSize:13, fontWeight:500 }}>{g}</span>)}
        </div>
        <div style={{ background:"#fff", borderRadius:14, padding:"14px 16px", border:"1px solid #E8E0D5", marginBottom:10 }}>
          <div style={{ fontSize:12, color:"#9E8E7E", marginBottom:4 }}>Reason for joining</div>
          <div style={{ fontSize:14, color:"#4A3F35" }}>{profile.reason||"Not specified"}</div>
        </div>
        <div style={{ background:"#EDF4E6", borderRadius:14, padding:"14px 16px", border:"1px solid #C9E4A0", marginBottom:"1rem" }}>
          <div style={{ fontSize:12, color:"#4A6741", marginBottom:2, fontWeight:500 }}>Programme progress</div>
          <div style={{ display:"flex", gap:12 }}>
            {[["W1",w1Done],["W2",w2Done],["W3",weekCompletions(2)]].map(([label,done]) => (
              <div key={label} style={{ textAlign:"center" }}>
                <div style={{ fontSize:18, fontWeight:500, color:"#2D4A28" }}>{done}/7</div>
                <div style={{ fontSize:11, color:"#7A6E61" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => setScreen("welcome")} style={{ width:"100%", background:"transparent", color:"#B05A3A", border:"1.5px solid #F0D0C0", borderRadius:50, padding:"13px", fontSize:14, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>Sign out</button>
      </div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );

  return null;
}