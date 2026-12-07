/* =========================================================
   STEP Clothing — shared store data (products, text, cart)
   Used by index.html (script.js) and checkout.html (checkout.js).
   ---------------------------------------------------------
   SETTINGS YOU SHOULD EDIT
   - WHATSAPP_LINK: your WhatsApp chat link. Every WhatsApp button opens it.
     A wa.me/message/... link can't carry a typed message, so the order
     buttons copy the order and ask the customer to paste it in the chat.
   - WHATSAPP_NUMBER (optional): if you add your number, country code first,
     digits only (e.g. "97455512345"), orders arrive already typed instead.
   - After changing any file, bump the ?v=... number in index.html and
     checkout.html so visitors' browsers load the new version.
   - INSTAGRAM_URL: your Instagram profile link.
   - DELIVERY: delivery options and fees shown at checkout.
   - DISCOUNT_CODES: codes customers can enter at checkout (empty = field hidden).
   - Prices in PRODUCTS are in Qatari riyals (QAR); "was" is the crossed-out old price.
   ========================================================= */

const WHATSAPP_LINK = "https://wa.me/message/PDXWMDMY6I4EL1";
const WHATSAPP_NUMBER = "97471715872";
const INSTAGRAM_URL = "https://www.instagram.com/step_clothing7/";
const FREE_DELIVERY = 200; // QAR: standard delivery is free from this subtotal

/* Delivery options at checkout. fee in QAR; freeOver makes it free from that subtotal;
   areas limits an option to those areas (leave it out to offer it everywhere). */
const DELIVERY = [
  { id: "standard", fee: 10, freeOver: FREE_DELIVERY,
    name: { en: "Standard delivery", ar: "توصيل عادي" },
    eta: { en: "1–2 days, anywhere in Qatar", ar: "خلال 1–2 يوم، لكل مناطق قطر" } },
  { id: "express", fee: 25, areas: ["Doha"], // only offered for these areas
    name: { en: "Same-day delivery", ar: "توصيل في نفس اليوم" },
    eta: { en: "Doha only, order before 2 pm", ar: "الدوحة فقط، اطلب قبل الساعة 2 ظهراً" } },
];

/* Discount codes: { "CODE": percent off }. Example: { "STEP10": 10 }. Empty hides the field. */
const DISCOUNT_CODES = {};

const AREAS = [
  ["Doha", "الدوحة"], ["Al Rayyan", "الريان"], ["Al Wakrah", "الوكرة"], ["Lusail", "لوسيل"],
  ["Al Khor", "الخور"], ["Umm Salal", "أم صلال"], ["Al Daayen", "الضعاين"], ["Mesaieed", "مسيعيد"],
  ["Al Shamal", "الشمال"], ["Dukhan", "دخان"], ["Other", "أخرى"],
];
const SIZES = ["S", "M", "L", "XL"];

/* Size guide (cm): [chest width, length], measured flat. Edit these to match your stock. */
const SIZE_CHART = {
  tees:  { S: [56, 71], M: [58, 73], L: [60, 75], XL: [62, 77] }, // oversized tees & jerseys
  polos: { S: [51, 68], M: [54, 70], L: [57, 72], XL: [60, 74] },
};
const RING_MM = { 7: 17.3, 8: 18.1, 9: 18.9, 10: 19.8, 11: 20.6 }; // US ring size -> inner diameter (mm)
const IMG = (n) => `assets/products/${n}.jpg`;
const CUTOUT = (n) => `assets/products/${n}.webp`; // product cut out of its photo, transparent background
const JERSEY = (n) => [CUTOUT(`jersey-${n}-front`), CUTOUT(`jersey-${n}-back`)]; // front, back
const TEE = (n) => [CUTOUT(`tee-${n}-front`), CUTOUT(`tee-${n}-back`)]; // front, back

/* Accessory helpers */
const ACC_TYPES = {
  necklace: { en: "Necklace", ar: "قلادة" }, bracelet: { en: "Bracelet", ar: "سوار" },
  ring: { en: "Ring", ar: "خاتم" }, eyewear: { en: "Eyewear", ar: "نظارات" },
  cap: { en: "Cap", ar: "كاب" }, socks: { en: "Socks", ar: "جوارب" },
};
const SUNGLASSES = { en: "Sunglasses", ar: "نظارة شمسية" };
const RING_SIZES = ["7", "8", "9", "10", "11"]; // US ring sizes
const col = (name, hex, img) => ({ name, hex, imgs: [IMG(img)] });
const accessory = (o) => ({ brand: "STEP", cat: "accessories", sizes: ["OS"], label: ACC_TYPES[o.type], ...o });

/* ---------- Products ----------
   price = selling price in QAR, was = old price shown crossed out (remove "was" for no discount).
   Accessories use cat: "accessories" and sizes: ["OS"] (one size). */
const PRODUCTS = [
  {
    id: 1, brand: "STEP", cat: "polo", price: 50, was: 60, badge: "new",
    name: { en: "Cream Half-Zip Polo", ar: "بولو كريمي بسحّاب نصفي" },
    label: { en: "Half-Zip Polo", ar: "بولو بسحّاب نصفي" },
    desc: {
      en: "Diagonal-textured knit polo with a metal half-zip placket and navy-tipped collar and cuffs. A clean, light colour that dresses up or down.",
      ar: "بولو محبوك بنسيج مائل مع سحّاب معدني نصفي وياقة وأكمام بحواف كحلية. لون فاتح وأنيق يناسب كل الإطلالات.",
    },
    colors: [{ name: "Cream", hex: "#ece6d6", imgs: [IMG("polo-cream")] }],
  },
  {
    id: 19, brand: "STEP", cat: "polo", price: 55, was: 65, badge: "hot",
    name: { en: "Teal Half-Zip Polo", ar: "بولو أزرق مخضر بسحّاب نصفي" },
    label: { en: "Half-Zip Polo", ar: "بولو بسحّاب نصفي" },
    desc: {
      en: "Diagonal-textured knit polo with a metal half-zip placket in a deep teal with white-tipped collar and cuffs. Soft, rich texture with a smart finish.",
      ar: "بولو محبوك بنسيج مائل مع سحّاب معدني نصفي بلون أزرق مخضر عميق وياقة وأكمام بحواف بيضاء. ملمس ناعم ولمسة أنيقة.",
    },
    colors: [{ name: "Teal", hex: "#1f4a52", imgs: [IMG("polo-teal-2")] }],
  },
  {
    id: 21, brand: "STEP", cat: "polo", price: 55, was: 65, badge: "new",
    name: { en: "Black Half-Zip Polo", ar: "بولو أسود بسحّاب نصفي" },
    label: { en: "Half-Zip Polo", ar: "بولو بسحّاب نصفي" },
    desc: {
      en: "Diagonal-textured knit polo with a metal half-zip placket in black with crisp white-tipped collar and cuffs. Easy to wear, day or night.",
      ar: "بولو محبوك بنسيج مائل مع سحّاب معدني نصفي باللون الأسود وياقة وأكمام بحواف بيضاء. سهل التنسيق نهاراً وليلاً.",
    },
    colors: [{ name: "Black", hex: "#1b1b1d", imgs: [IMG("polo-black")] }],
  },
  {
    id: 20, brand: "STEP", cat: "polo", price: 50, was: 60,
    name: { en: "Chocolate Half-Zip Polo", ar: "بولو بني شوكولاتة بسحّاب نصفي" },
    label: { en: "Half-Zip Polo", ar: "بولو بسحّاب نصفي" },
    desc: {
      en: "Diagonal-textured knit polo with a metal half-zip placket in chocolate brown with white-tipped collar and cuffs. Warm, rich and grown-up.",
      ar: "بولو محبوك بنسيج مائل مع سحّاب معدني نصفي بلون بني شوكولاتة وياقة وأكمام بحواف بيضاء. لون دافئ وراقٍ.",
    },
    colors: [{ name: "Chocolate", hex: "#4a2f26", imgs: [IMG("polo-chocolate")] }],
  },
  {
    id: 22, brand: "STEP", cat: "polo", price: 50, was: 60,
    name: { en: "Camel Half-Zip Polo", ar: "بولو جملي بسحّاب نصفي" },
    label: { en: "Half-Zip Polo", ar: "بولو بسحّاب نصفي" },
    desc: {
      en: "Diagonal-textured knit polo with a metal half-zip placket in camel with navy-tipped collar and cuffs. A soft neutral that goes with everything.",
      ar: "بولو محبوك بنسيج مائل مع سحّاب معدني نصفي باللون الجملي وياقة وأكمام بحواف كحلية. لون محايد يتناسق مع كل شيء.",
    },
    colors: [{ name: "Camel", hex: "#c9a582", imgs: [IMG("polo-camel")] }],
  },
  {
    id: 12, brand: "STEP", cat: "jersey", price: 45, was: 55, badge: "hot",
    name: { en: "Brazil Retro Jersey – Neymar 10", ar: "جيرسي البرازيل الكلاسيكي – نيمار 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Brazil jersey in canary yellow with dark green panels and a round collar. NEYMAR and the number 10 on the back.",
      ar: "جيرسي البرازيل الكلاسيكي بقصة واسعة باللون الأصفر مع لوحات خضراء داكنة وياقة دائرية. اسم NEYMAR والرقم 10 على الظهر.",
    },
    colors: [{ name: "Yellow / Green", hex: "#f2c200", imgs: JERSEY("brazil") }],
  },
  {
    id: 5, brand: "Kattire", cat: "graphic", price: 39, was: 49,
    name: { en: "Kattire Passion Tee", ar: "تيشيرت كاتاير باشن" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Oversized tee with a small landscape badge on the chest and a full 'Passion' sunset artwork with script text on the back.",
      ar: "تيشيرت واسع بشعار منظر طبيعي صغير على الصدر ورسمة «Passion» كاملة لغروب الشمس على الظهر.",
    },
    colors: [
      { name: "Green", hex: "#1f6b4f", imgs: [IMG("kattire-green-back"), IMG("kattire-green-front")] },
      { name: "Blue", hex: "#4a6fa5", imgs: [IMG("kattire-group"), IMG("kattire-group-2")] },
      { name: "Pink", hex: "#c87a6c", imgs: [IMG("kattire-group-2"), IMG("kattire-group")] },
    ],
  },
  {
    id: 13, brand: "STEP", cat: "jersey", price: 45, was: 55,
    name: { en: "Germany Retro Jersey – Kroos 8", ar: "جيرسي ألمانيا الكلاسيكي – كروس 8" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Germany jersey in black with gold, red and grey graphic panels and stripes down the sleeves. T. KROOS and the number 8 on the back.",
      ar: "جيرسي ألمانيا الكلاسيكي بقصة واسعة باللون الأسود مع لوحات ذهبية وحمراء ورمادية وخطوط على الأكمام. اسم T. KROOS والرقم 8 على الظهر.",
    },
    colors: [{ name: "Black / Gold", hex: "#151515", imgs: JERSEY("germany") }],
  },
  {
    id: 14, brand: "STEP", cat: "jersey", price: 49, was: 59, badge: "new",
    name: { en: "Milan Retro Jersey – Leão 10", ar: "جيرسي ميلان الكلاسيكي – لياو 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Milan away jersey in white with dark burgundy panels and Champions League sleeve badges. RAFA LEÃO and the number 10 on the back.",
      ar: "جيرسي ميلان الكلاسيكي بقصة واسعة باللون الأبيض مع لوحات عنابية داكنة وشعارات دوري الأبطال على الأكمام. اسم RAFA LEÃO والرقم 10 على الظهر.",
    },
    colors: [{ name: "White / Burgundy", hex: "#f4f2ee", imgs: JERSEY("milan") }],
  },
  {
    id: 15, brand: "STEP", cat: "jersey", price: 45, was: 55, badge: "new",
    name: { en: "Brazil White Retro Jersey – Kaká 8", ar: "جيرسي البرازيل الأبيض الكلاسيكي – كاكا 8" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Brazil away jersey in white with blue and green slashes and a yellow-tipped cuff. KAKÁ and the number 8 on the back.",
      ar: "جيرسي البرازيل الكلاسيكي بقصة واسعة باللون الأبيض مع خطوط زرقاء وخضراء وأكمام بحافة صفراء. اسم KAKÁ والرقم 8 على الظهر.",
    },
    colors: [{ name: "White / Green", hex: "#ffffff", imgs: JERSEY("brazil-white") }],
  },
  {
    id: 16, brand: "STEP", cat: "jersey", price: 39, was: 49,
    name: { en: "Paris Retro Jersey – Dembélé 10", ar: "جيرسي باريس الكلاسيكي – ديمبيلي 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Paris jersey in navy with a burgundy centre panel, white pinstripes and a script sponsor across the chest. DEMBELLE and the number 10 on the back.",
      ar: "جيرسي باريس الكلاسيكي بقصة واسعة باللون الكحلي مع لوحة عنابية في المنتصف وخطوط بيضاء وشعار راعٍ بخط مكتوب على الصدر. اسم DEMBELLE والرقم 10 على الظهر.",
    },
    colors: [{ name: "Navy / Burgundy", hex: "#1c2a44", imgs: JERSEY("paris") }],
  },
  {
    id: 17, brand: "STEP", cat: "jersey", price: 39, was: 49,
    name: { en: "France Retro Jersey – Mbappé 10", ar: "جيرسي فرنسا الكلاسيكي – مبابي 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro France jersey in royal blue with red and white dotted panels, a white collar and white cuffs. MBAPPÉ and the number 10 on the back.",
      ar: "جيرسي فرنسا الكلاسيكي بقصة واسعة باللون الأزرق الملكي مع لوحات منقطة بالأحمر والأبيض وياقة وأكمام بيضاء. اسم MBAPPÉ والرقم 10 على الظهر.",
    },
    colors: [{ name: "Blue / Red", hex: "#2a3a9c", imgs: JERSEY("france") }],
  },
  {
    id: 23, brand: "STEP", cat: "jersey", price: 45, was: 55, badge: "new",
    name: { en: "France Navy Retro Jersey – Zidane 10", ar: "جيرسي فرنسا الكحلي الكلاسيكي – زيدان 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro France jersey in navy with white curved panels, a white collar and red, white and blue chest stripes. Gold number 10 on the chest, ZIDANE and a gold 10 on the back.",
      ar: "جيرسي فرنسا الكلاسيكي بقصة واسعة باللون الكحلي مع لوحات بيضاء منحنية وياقة بيضاء وخطوط بالأحمر والأبيض والأزرق على الصدر. الرقم 10 بالذهبي على الصدر، واسم ZIDANE والرقم 10 بالذهبي على الظهر.",
    },
    colors: [{ name: "Navy / White", hex: "#1f3566", imgs: JERSEY("zidane") }],
  },
  {
    id: 18, brand: "STEP", cat: "jersey", price: 35, was: 45,
    name: { en: "Croatia Retro Jersey – Modrić 10", ar: "جيرسي كرواتيا الكلاسيكي – مودريتش 10" },
    label: { en: "Football Jersey", ar: "جيرسي كرة قدم" },
    desc: {
      en: "Oversized retro Croatia jersey in white with an all-over navy dot print, a navy centre stripe with red side stripes and the crest on the chest. MODRIĆ and the number 10 on the back.",
      ar: "جيرسي كرواتيا الكلاسيكي بقصة واسعة باللون الأبيض بنقاط كحلية وشريط كحلي في المنتصف مع خطوط حمراء جانبية والشعار على الصدر. اسم MODRIĆ والرقم 10 على الظهر.",
    },
    colors: [{ name: "White / Navy", hex: "#ffffff", imgs: JERSEY("croatia") }],
  },
  {
    id: 32, brand: "Kattire", cat: "washed", price: 42, was: 49, badge: "new",
    name: { en: "Kattire Passion Tee – Forest Green", ar: "تيشيرت كاتاير باشن – أخضر غامق" },
    label: { en: "Oversized Tee", ar: "تيشيرت واسع" },
    desc: {
      en: "Heavyweight oversized tee in deep forest green. Embroidered Kattire landscape badge on the chest, and a large 'Passion' desert-sunset artwork with script text on the back.",
      ar: "تيشيرت واسع بقماش سميك باللون الأخضر الغامق. شعار كاتاير مطرّز بمنظر طبيعي على الصدر، ورسمة «Passion» كبيرة لغروب الصحراء مع نص مكتوب على الظهر.",
    },
    colors: [{ name: "Forest Green", hex: "#1d5a44", imgs: [IMG("passion-green-back"), IMG("passion-green-front")] }],
  },
  {
    id: 33, brand: "Kattire", cat: "washed", price: 45, was: 55, badge: "limited",
    name: { en: "Kattire Passion Bleach-Wash Tee", ar: "تيشيرت كاتاير باشن بغسلة تبييض" },
    label: { en: "Bleach Tee", ar: "تيشيرت مبيّض" },
    desc: {
      en: "Oversized black tee with a hand-bleached rust fade at the hem and sleeves. Embroidered Kattire landscape badge on the chest and the full 'Passion' artwork on the back. Every fade is unique.",
      ar: "تيشيرت أسود واسع مع تدرّج تبييض يدوي بلون الصدأ عند الأطراف والأكمام. شعار كاتاير مطرّز على الصدر ورسمة «Passion» كاملة على الظهر. كل تدرّج فريد من نوعه.",
    },
    colors: [{ name: "Black / Rust", hex: "#2a1a12", imgs: [IMG("passion-bleach2-back"), IMG("passion-bleach2-front")] }],
  },
  {
    id: 34, brand: "Willys", cat: "washed", price: 42, was: 49, badge: "hot",
    name: { en: "Willys Bleach Splash Tee", ar: "تيشيرت ويليز بلمسة تبييض" },
    label: { en: "Bleach Tee", ar: "تيشيرت مبيّض" },
    desc: {
      en: "Oversized tee with a bold bleached splash running from the shoulder down the body, finished with a white Willys print on the chest. No two are exactly alike.",
      ar: "تيشيرت واسع بلمسة تبييض جريئة تمتد من الكتف على طول الجسم، مع طباعة ويليز بيضاء على الصدر. لا توجد قطعتان متطابقتان تماماً.",
    },
    colors: [
      { name: "Black", hex: "#111111", imgs: [IMG("willys-splash-black")] },
      { name: "Brown", hex: "#5a2a1e", imgs: [IMG("willys-splash-brown")] },
    ],
  },
  {
    id: 7, brand: "STEP", cat: "washed", price: 45, was: 49,
    name: { en: "Feel The Fear Acid-Wash Tee", ar: "تيشيرت Feel The Fear بغسلة أسيد" },
    label: { en: "Acid-Wash Tee", ar: "تيشيرت أسيد ووش" },
    desc: {
      en: "Crinkle acid-wash tee with a vintage brown-black finish, small chest hit and an oversized 'Feel The Fear' back print.",
      ar: "تيشيرت بغسلة أسيد مجعّدة ولمسة عتيقة بني-أسود، مع شعار صغير على الصدر وطباعة كبيرة «Feel The Fear» على الظهر.",
    },
    colors: [{ name: "Washed Brown", hex: "#3b2418", imgs: [IMG("fear-back"), IMG("fear-front"), IMG("fear-back-2")] }],
  },
  {
    id: 9, brand: "HEZ", cat: "graphic", price: 39, was: 49, badge: "new",
    name: { en: "The Beginning / The End Oversized Tee", ar: "تيشيرت The Beginning / The End الواسع" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Drop-shoulder oversized tee with a sketched 'The Beginning' print on the chest and a big dripping, hand-drawn 'The End' graphic with a hidden eye on the back.",
      ar: "تيشيرت واسع بأكتاف منسدلة بطباعة «The Beginning» مرسومة على الصدر، ورسمة «The End» كبيرة بتأثير التقطير مع تفصيل عين مخفية على الظهر.",
    },
    colors: [
      { name: "White", hex: "#f1efe8", imgs: [IMG("hez-beginning-duo-2"), IMG("hez-end-duo-2")] },
      { name: "Black", hex: "#111111", imgs: [IMG("hez-beginning-duo-2"), IMG("hez-end-duo-2")] },
    ],
  },
  {
    id: 26, brand: "STEP", cat: "graphic", price: 45, was: 55, badge: "new",
    name: { en: "Octane Built On Pressure Tee", ar: "تيشيرت Octane Built On Pressure" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Oversized white tee with a bold black Octane graffiti logo and patch details on the front, and a dripping number 9 with stars on the back.",
      ar: "تيشيرت أبيض واسع بشعار Octane بأسلوب الجرافيتي باللون الأسود وتفاصيل رقع على الأمام، والرقم 9 بتأثير التقطير مع نجوم على الظهر.",
    },
    colors: [{ name: "White", hex: "#f7f7f5", imgs: TEE("octane") }],
  },
  {
    id: 27, brand: "STEP", cat: "graphic", price: 39, was: 49,
    name: { en: "Spider Drip Oversized Tee", ar: "تيشيرت العنكبوت الواسع" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Heavyweight oversized tee in cream with a small burgundy spider on the chest and a large dripping spider print across the back.",
      ar: "تيشيرت واسع بقماش سميك باللون الكريمي مع عنكبوت صغير بالعنابي على الصدر، وطباعة عنكبوت كبيرة بتأثير التقطير على الظهر.",
    },
    colors: [{ name: "Cream", hex: "#efe9dc", imgs: TEE("spider") }],
  },
  {
    id: 28, brand: "STEP", cat: "graphic", price: 45, was: 55, badge: "new",
    name: { en: "The North Face Acid Wash Tee", ar: "تيشيرت The North Face بغسلة أسيد" },
    label: { en: "Acid Wash Tee", ar: "تيشيرت بغسلة أسيد" },
    desc: {
      en: "Drop-shoulder oversized tee in acid-washed black. Small logo on the chest, and a big 'The North Face' mountain line-art print with 'Never Stop Exploring' on the back.",
      ar: "تيشيرت واسع بأكتاف منسدلة باللون الأسود بغسلة أسيد. شعار صغير على الصدر، وطباعة كبيرة لـ«The North Face» مع رسمة جبال وعبارة «Never Stop Exploring» على الظهر.",
    },
    colors: [{ name: "Washed Black", hex: "#2e2e2e", imgs: [CUTOUT("tee-northface-back"), CUTOUT("tee-northface-both")] }],
  },
  {
    id: 30, brand: "STEP", cat: "graphic", price: 45, was: 55, badge: "new",
    name: { en: "Adidas Three Stripes Tee", ar: "تيشيرت أديداس الخطوط الثلاثة" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Relaxed white tee with a big green three-bar graphic and 'The brand with the three stripes' on the front, green piping down both sides and a small green logo under the collar on the back.",
      ar: "تيشيرت أبيض بقصة مريحة مع رسمة كبيرة بثلاثة أشرطة خضراء وعبارة «The brand with the three stripes» على الأمام، وخطوط خضراء على الجانبين وشعار أخضر صغير أسفل الياقة على الظهر.",
    },
    colors: [{ name: "White / Green", hex: "#f4f4f0", imgs: [IMG("tee-adidas-front"), IMG("tee-adidas-back")] }],
  },
  {
    id: 31, brand: "STEP", cat: "graphic", price: 45, was: 55, badge: "hot",
    name: { en: "Astroworld 2018 Oversized Tee", ar: "تيشيرت Astroworld 2018 الواسع" },
    label: { en: "Graphic Tee", ar: "تيشيرت مطبوع" },
    desc: {
      en: "Heavyweight oversized tee with a small 'Astroworld ©2018' print on the chest and a large Travis Scott 'Astroworld' 2018 graphic on the back.",
      ar: "تيشيرت واسع بقماش سميك بطباعة «Astroworld ©2018» صغيرة على الصدر، ورسمة Travis Scott «Astroworld» 2018 كبيرة على الظهر.",
    },
    colors: [
      { name: "Pink", hex: "#f0c8bb", imgs: [IMG("tee-astro-pink-front"), IMG("tee-astro-pink-back")] },
      { name: "Mustard", hex: "#c39b16", imgs: [IMG("tee-astro-mustard-front"), IMG("tee-astro-mustard-back")] },
    ],
  },

  /* ---------- Accessories ----------
     Made with accessory({...}): type is one of ACC_TYPES (bracelet, necklace, ring, eyewear, cap, socks).
     One size unless sizes is given (rings use US sizes; def is the size picked by default). */
  ...[
    /* Necklaces */
    accessory({ id: 108, type: "necklace", price: 18,
      name: { en: "Angel Wing Pendant", ar: "قلادة جناح الملاك" },
      desc: { en: "Detailed silver angel-wing pendant on a box chain.", ar: "قلادة جناح ملاك فضية بتفاصيل دقيقة على سلسلة مربعة." },
      colors: [col("Silver", "#c4c4c4", "acc-necklace-wing")] }),
    accessory({ id: 109, type: "necklace", price: 15, was: 22, badge: "hot",
      name: { en: "Ace of Spades Pendant", ar: "قلادة آس البستوني" },
      desc: { en: "Steel playing-card pendant with a black ace of spades, on a ball chain.", ar: "قلادة ستيل على شكل ورقة لعب بآس بستوني أسود، على سلسلة كرات." },
      colors: [col("Silver", "#c4c4c4", "acc-necklace-ace")] }),
    accessory({ id: 110, type: "necklace", price: 15,
      name: { en: "Bar Pendant Necklace", ar: "قلادة بار عمودية" },
      desc: { en: "Minimal vertical bar pendant on a box chain. Choose black, silver or gold.", ar: "قلادة بار عمودية بسيطة على سلسلة مربعة. متوفرة بالأسود أو الفضي أو الذهبي." },
      colors: [col("Black", "#141414", "acc-necklace-bar"), col("Silver", "#c4c4c4", "acc-necklace-bar"), col("Gold", "#d4a637", "acc-necklace-bar")] }),
    accessory({ id: 111, type: "necklace", price: 25, was: 35, badge: "new",
      name: { en: "Gothic Dagger Pendant", ar: "قلادة الخنجر القوطي" },
      desc: { en: "Antique-silver dagger with a black stone at the cross guard, hung from a heavy ring chain.", ar: "خنجر بلون فضي عتيق مع حجر أسود في المنتصف، معلّق بسلسلة حلقات عريضة." },
      colors: [col("Silver", "#a9a9a9", "acc-necklace-dagger")] }),
    accessory({ id: 112, type: "necklace", price: 20,
      name: { en: "Spider Pendant", ar: "قلادة العنكبوت" },
      desc: { en: "Silver spider pendant with a black stone body, on a fine box chain.", ar: "قلادة عنكبوت فضية بجسم من حجر أسود، على سلسلة مربعة رفيعة." },
      colors: [col("Silver / Black", "#c4c4c4", "acc-necklace-spider")] }),
    accessory({ id: 113, type: "necklace", price: 15,
      name: { en: "Padlock Pendant", ar: "قلادة القفل" },
      desc: { en: "Polished padlock pendant on a fine link chain.", ar: "قلادة قفل مصقولة على سلسلة حلقات رفيعة." },
      colors: [col("Silver", "#c4c4c4", "acc-necklace-padlock")] }),

    /* Bracelets */
    accessory({ id: 101, type: "bracelet", price: 15, was: 22, badge: "hot",
      name: { en: "Lion Head Bead Bracelet", ar: "سوار خرز برأس الأسد" },
      desc: { en: "Matte black beads and polished silver beads around a lion-head charm. Stretch fit, slips straight on.", ar: "خرز أسود مطفي وخرز فضي لامع حول دلّاية رأس أسد. مطاطي ويُلبس بسهولة." },
      colors: [col("Black / Silver", "#1a1a1a", "acc-bracelet-lion")] }),
    accessory({ id: 102, type: "bracelet", price: 20,
      name: { en: "Wheat Chain Bracelet", ar: "سوار سلسلة القمح" },
      desc: { en: "Thick woven wheat chain in polished stainless steel with a lobster clasp.", ar: "سلسلة قمح منسوجة سميكة من الستانلس ستيل المصقول مع قفل محكم." },
      colors: [col("Silver", "#c4c4c4", "acc-bracelet-wheat")] }),
    accessory({ id: 103, type: "bracelet", price: 18, was: 25, badge: "new",
      name: { en: "North Star Layered Bracelet", ar: "سوار نجمة الشمال المزدوج" },
      desc: { en: "Two chunky cable chains joined by a four-point star, with a Good Luck tag and an adjustable extender.", ar: "سلسلتان عريضتان تجمعهما نجمة رباعية، مع بطاقة Good Luck ووصلة لضبط المقاس." },
      colors: [col("Silver", "#c4c4c4", "acc-bracelet-star")] }),
    accessory({ id: 104, type: "bracelet", price: 18,
      name: { en: "Zircon Star Bracelet", ar: "سوار النجمة بالزركون" },
      desc: { en: "Cable chain layered with a fine snake chain and a star charm set with a sparkling stone. Adjustable length.", ar: "سلسلة حلقات مع سلسلة ناعمة ونجمة مرصعة بحجر لامع. الطول قابل للتعديل." },
      colors: [col("Silver", "#c4c4c4", "acc-bracelet-zircon-star")] }),
    accessory({ id: 105, type: "bracelet", price: 12,
      name: { en: "Braided Leather Bracelet", ar: "سوار جلد مضفور" },
      desc: { en: "Double braided black leather cord with engraved silver-tone sliders and clasp.", ar: "سوار مزدوج من الجلد الأسود المضفور مع حلقات وقفل بلون فضي منقوش." },
      colors: [col("Black", "#141414", "acc-bracelet-leather")] }),
    accessory({ id: 106, type: "bracelet", price: 20,
      name: { en: "Onyx Link Bracelet", ar: "سوار حلقات بحجر أسود" },
      desc: { en: "Bold rectangular silver links with a black onyx-style bar in the centre.", ar: "حلقات فضية مستطيلة عريضة مع قطعة سوداء بلمسة الأونيكس في المنتصف." },
      colors: [col("Silver / Black", "#c4c4c4", "acc-bracelet-onyx-link")] }),
    accessory({ id: 107, type: "bracelet", price: 20, badge: "new",
      name: { en: "Black Stone Cross Bracelet", ar: "سوار الصليب بالحجر الأسود" },
      desc: { en: "Silver cable chain woven with a fine black chain, a black crystal centre and a cross charm. Adjustable.", ar: "سلسلة فضية متداخلة مع سلسلة سوداء رفيعة، كريستالة سوداء في الوسط ودلّاية صليب. قابل للتعديل." },
      colors: [col("Silver / Black", "#c4c4c4", "acc-bracelet-cross")] }),

    /* Rings */
    accessory({ id: 114, type: "ring", price: 15, was: 22, badge: "hot", sizes: RING_SIZES, def: "9",
      name: { en: "Thorn Crown Ring", ar: "خاتم تاج الأشواك" },
      desc: { en: "Sculpted thorn-crown band with a dark oxidised finish.", ar: "خاتم منحوت على شكل تاج أشواك بلمسة فضية داكنة." },
      colors: [col("Silver", "#a9a9a9", "acc-ring-thorn-crown")] }),
    accessory({ id: 115, type: "ring", price: 20, was: 29, badge: "new", sizes: RING_SIZES, def: "9",
      name: { en: "Ice Spike Ring", ar: "خاتم الأشواك الجليدية" },
      desc: { en: "Spiked silver ring set with ice-blue stones.", ar: "خاتم فضي بأشواك مرصّع بأحجار زرقاء جليدية." },
      colors: [col("Silver / Blue", "#a9d6e5", "acc-ring-spike-blue")] }),
    accessory({ id: 116, type: "ring", price: 15, sizes: RING_SIZES, def: "9",
      name: { en: "Twin Stone Thorn Ring", ar: "خاتم الأشواك بحجرين" },
      desc: { en: "Fine thorn band set with two clear marquise stones.", ar: "خاتم رفيع بأشواك مرصّع بحجرين شفافين بقصّة ماركيز." },
      colors: [col("Silver", "#c4c4c4", "acc-ring-thorn-stone")] }),
    accessory({ id: 117, type: "ring", price: 10,
      name: { en: "North Star Open Ring", ar: "خاتم نجمة الشمال المفتوح" },
      desc: { en: "Oxidised silver ring with a raised star and fleur detail. Open back, so it fits most fingers.", ar: "خاتم فضي داكن بنجمة بارزة ونقوش. مفتوح من الخلف ليناسب أغلب المقاسات." },
      colors: [col("Silver", "#a9a9a9", "acc-ring-star")] }),
    accessory({ id: 118, type: "ring", price: 18, sizes: RING_SIZES, def: "10",
      name: { en: "Greek Key Onyx Ring", ar: "خاتم أونيكس بنقشة يونانية" },
      desc: { en: "Black onyx-style stone on a silver signet with a Greek key stripe.", ar: "خاتم فضي بحجر أسود بلمسة الأونيكس وشريط بنقشة يونانية." },
      colors: [col("Silver / Black", "#1c1c1c", "acc-ring-onyx-key")] }),
    accessory({ id: 119, type: "ring", price: 18, sizes: RING_SIZES, def: "10",
      name: { en: "Ribbed Onyx Signet", ar: "خاتم أونيكس مضلّع" },
      desc: { en: "Cushion-cut black stone signet with ribbed sides and a Greek key panel.", ar: "خاتم بحجر أسود مربع وجوانب مضلّعة ولوحة بنقشة يونانية." },
      colors: [col("Silver / Black", "#1c1c1c", "acc-ring-onyx-stripe")] }),
    accessory({ id: 120, type: "ring", price: 12, sizes: RING_SIZES, def: "9",
      name: { en: "Black Signet Ring", ar: "خاتم سيغنيت أسود" },
      desc: { en: "Clean flat-top signet ring in glossy black steel.", ar: "خاتم سيغنيت بسطح مسطح من الستيل الأسود اللامع." },
      colors: [col("Black", "#111111", "acc-ring-black-signet")] }),

    /* Sunglasses & glasses */
    accessory({ id: 121, type: "eyewear", price: 20, was: 29, badge: "hot", label: SUNGLASSES,
      name: { en: "Jewel Cat-Eye Sunglasses", ar: "نظارة شمسية عين القطة بجوهرة" },
      desc: { en: "Glossy black cat-eye frames with dark lenses and a crystal hinge detail.", ar: "إطار عين القطة أسود لامع بعدسات داكنة وتفصيلة كريستال عند المفصل." },
      colors: [col("Black", "#0f0f0f", "acc-sun-cateye")] }),
    accessory({ id: 122, type: "eyewear", price: 25, was: 35, badge: "new", label: SUNGLASSES,
      name: { en: "Silver Shield Sunglasses", ar: "نظارة شمسية درع فضية" },
      desc: { en: "Futuristic one-piece mirrored shield lens in a chrome frame.", ar: "نظارة مستقبلية بعدسة درع واحدة عاكسة وإطار كروم." },
      colors: [col("Silver", "#c4c4c4", "acc-sun-shield")] }),
    accessory({ id: 123, type: "eyewear", price: 22, label: SUNGLASSES,
      name: { en: "Chrome Flame Sunglasses", ar: "نظارة شمسية كروم باللهب" },
      desc: { en: "Y2K oval frames with flame-cut arms, star details and mirrored lenses.", ar: "إطار بيضاوي بطابع Y2K بأذرع على شكل لهب ونجوم وعدسات عاكسة." },
      colors: [col("Chrome", "#bfc3c7", "acc-sun-flame")] }),
    accessory({ id: 124, type: "eyewear", price: 25, label: SUNGLASSES,
      name: { en: "Mirror Sport Sunglasses", ar: "نظارة شمسية رياضية عاكسة" },
      desc: { en: "Wraparound sport frame in gunmetal with sculpted detailing and smoke lenses.", ar: "إطار رياضي ملتف بلون معدني داكن بتفاصيل منحوتة وعدسات مدخّنة." },
      colors: [col("Gunmetal", "#6d6a63", "acc-sun-sport")] }),
    accessory({ id: 125, type: "eyewear", price: 25, label: SUNGLASSES,
      name: { en: "Rimless Panther Sunglasses", ar: "نظارة شمسية بدون إطار" },
      desc: { en: "Rimless rectangle black lenses with silver arms and a panther detail.", ar: "عدسات مستطيلة سوداء بدون إطار مع أذرع فضية وتفصيلة نمر." },
      colors: [col("Black / Silver", "#111111", "acc-sun-rimless")] }),
    accessory({ id: 126, type: "eyewear", price: 25, label: SUNGLASSES,
      name: { en: "Y2K Wrap Sunglasses", ar: "نظارة شمسية ملتفة Y2K" },
      desc: { en: "Low-profile wrap frame in silver and smoke with black lenses.", ar: "إطار ملتف نحيف بالفضي والرمادي الشفاف مع عدسات سوداء." },
      colors: [col("Silver / Black", "#b9b9b9", "acc-sun-wrap")] }),
    accessory({ id: 127, type: "eyewear", price: 18, label: { en: "Glasses", ar: "نظارة" },
      name: { en: "Cross Detail Glasses", ar: "نظارة بتفصيلة الصليب" },
      desc: { en: "Square black frames with silver cross details and clear lenses.", ar: "إطار مربع أسود مع تفاصيل فضية وعدسات شفافة." },
      colors: [col("Black", "#141414", "acc-glasses-black")] }),

    /* Caps */
    accessory({ id: 128, type: "cap", price: 20, was: 29, badge: "hot",
      name: { en: "Chain Ring Cap", ar: "كاب بالحلقات والسلاسل" },
      desc: { en: "White cotton cap with silver rings through the brim and chain details down the side. Adjustable strap.", ar: "كاب قطني أبيض بحلقات فضية على الحافة وسلاسل على الجانب. حزام قابل للتعديل." },
      colors: [col("White", "#f4f4f2", "acc-cap-chain-white")] }),
    accessory({ id: 129, type: "cap", price: 18, was: 25, badge: "new",
      name: { en: "Spider Web Cap", ar: "كاب شبكة العنكبوت" },
      desc: { en: "White cap with an embroidered red-back spider and a web across the brim.", ar: "كاب أبيض بتطريز عنكبوت أحمر وشبكة على الحافة." },
      colors: [col("White", "#f4f4f2", "acc-cap-spider-white")] }),
    accessory({ id: 130, type: "cap", price: 18,
      name: { en: "Graffiti Print Cap", ar: "كاب بطبعة جرافيتي" },
      desc: { en: "Tie-dye effect cap covered in black graffiti lettering.", ar: "كاب بتأثير الصبغة مغطى بكتابات جرافيتي سوداء." },
      colors: [col("Black / White", "#8a8a8a", "acc-cap-graffiti")] }),
    accessory({ id: 131, type: "cap", price: 18,
      name: { en: "Trust Hope Snapback", ar: "كاب سناب باك Trust Hope" },
      desc: { en: "Flat-brim white snapback with an embroidered emblem and all-over slogan prints.", ar: "كاب سناب باك أبيض بحافة مسطحة مع شعار مطرز وعبارات مطبوعة." },
      colors: [col("White", "#f4f4f2", "acc-cap-snapback-white")] }),
    accessory({ id: 132, type: "cap", price: 18,
      name: { en: "Distressed Denim Cap", ar: "كاب جينز ممزّق" },
      desc: { en: "Washed black denim cap with frayed rips on the crown and brim.", ar: "كاب جينز أسود مغسول بتمزقات على الأعلى والحافة." },
      colors: [col("Washed Black", "#2b2b2e", "acc-cap-distressed-black")] }),
    accessory({ id: 133, type: "cap", price: 18,
      name: { en: "Ripped Denim Cap", ar: "كاب جينز بتمزق كبير" },
      desc: { en: "Black denim cap with a bold frayed rip across the front panel.", ar: "كاب جينز أسود بتمزق جريء على الواجهة." },
      colors: [col("Black", "#1d1d1f", "acc-cap-ripped-black")] }),
    accessory({ id: 134, type: "cap", price: 18,
      name: { en: "New Distressed Cap", ar: "كاب New ممزّق" },
      desc: { en: "Washed black cap with 3D gothic 'New' embroidery and distressed edges.", ar: "كاب أسود مغسول بتطريز New بخط قوطي بارز وحواف ممزقة." },
      colors: [col("Washed Black", "#2b2b2e", "acc-cap-new-black")] }),

    /* Socks */
    accessory({ id: 135, type: "socks", price: 10, was: 15, badge: "hot",
      name: { en: "Checker Stripe Socks", ar: "جوارب بشريط مربعات" },
      desc: { en: "Ribbed crew socks with a checkerboard band. Pick grey, red or black.", ar: "جوارب قطنية مضلّعة بشريط مربعات. متوفرة بالرمادي أو الأحمر أو الأسود." },
      colors: [col("White / Black", "#ffffff", "acc-socks-checker-black"), col("White / Red", "#c8202a", "acc-socks-checker-red"), col("Grey / Black", "#a6a6a6", "acc-socks-checker-grey")] }),
    accessory({ id: 136, type: "socks", price: 12,
      name: { en: "Checkerboard Socks", ar: "جوارب مربعات كاملة" },
      desc: { en: "All-over black and white checkerboard crew socks.", ar: "جوارب بمربعات سوداء وبيضاء على كامل الجورب." },
      colors: [col("Black / White", "#111111", "acc-socks-checkerboard")] }),
    accessory({ id: 137, type: "socks", price: 12, was: 18,
      name: { en: "Duck Socks", ar: "جوارب البط" },
      desc: { en: "Light blue crew socks covered in little yellow ducks.", ar: "جوارب زرقاء فاتحة مليئة ببطات صفراء صغيرة." },
      colors: [col("Light Blue", "#a9c9ea", "acc-socks-duck")] }),
    accessory({ id: 138, type: "socks", price: 12,
      name: { en: "Smiley Socks", ar: "جوارب الوجوه المبتسمة" },
      desc: { en: "White ribbed crew socks with an all-over yellow smiley print.", ar: "جوارب بيضاء مضلّعة بطبعة وجوه مبتسمة صفراء." },
      colors: [col("White / Yellow", "#f2c318", "acc-socks-smiley")] }),
    accessory({ id: 139, type: "socks", price: 12,
      name: { en: "Flame Socks", ar: "جوارب اللهب" },
      desc: { en: "White crew socks with a black cuff and pink flames.", ar: "جوارب بيضاء بأعلى أسود ولهب وردي." },
      colors: [col("Black / Pink", "#e0568f", "acc-socks-flame")] }),
    accessory({ id: 140, type: "socks", price: 12,
      name: { en: "Fast Food Socks", ar: "جوارب الوجبات السريعة" },
      desc: { en: "White crew socks with burger, drink and flame prints and a checker cuff.", ar: "جوارب بيضاء بطبعات برغر ومشروب ولهب وشريط مربعات." },
      colors: [col("White / Black", "#ffffff", "acc-socks-fastfood")] }),
  ],
];

const COLOR_AR = {
  Ivory: "عاجي", Teal: "أزرق مخضر", Brown: "بني", Black: "أسود", Red: "أحمر", Green: "أخضر",
  Blue: "أزرق", Pink: "وردي", White: "أبيض", "Black / Rust": "أسود / صدئي", "Washed Brown": "بني مغسول", "Forest Green": "أخضر غامق",
  Maroon: "عنابي", Sand: "رملي", "Black / Gold": "أسود / ذهبي", "Navy / White": "كحلي / أبيض",
  "Teal / Pearl": "أخضر مزرق / لؤلؤي", Gold: "ذهبي", Silver: "فضي", Wood: "خشبي", Onyx: "أسود أونيكس", Tortoise: "صدفي",
  "Black / Silver": "أسود / فضي", "Silver / Black": "فضي / أسود", "Silver / Blue": "فضي / أزرق", Chrome: "كروم",
  Gunmetal: "رمادي معدني", "Black / White": "أسود / أبيض", "Washed Black": "أسود مغسول", "White / Black": "أبيض / أسود",
  "White / Red": "أبيض / أحمر", "Grey / Black": "رمادي / أسود", "Light Blue": "أزرق فاتح", "White / Yellow": "أبيض / أصفر",
  "Black / Pink": "أسود / وردي", "Yellow / Green": "أصفر / أخضر", "White / Burgundy": "أبيض / عنابي", "White / Green": "أبيض / أخضر",
  "Navy / Burgundy": "كحلي / عنابي", "Blue / Red": "أزرق / أحمر", "White / Navy": "أبيض / كحلي",
  Cream: "كريمي", Chocolate: "بني شوكولاتة", Camel: "جملي", Mustard: "خردلي",
};

/* ---------- Text (English / Arabic) ---------- */
const T = {
  en: {
    nav_new: "New In", nav_shop: "Shop", nav_acc: "Accessories", nav_about: "About", nav_contact: "Contact",
    search_ph: "Search products…",
    hero_title: "Take<br /><em>The</em><br />Step.",
    hero_sub: "Oversized tees, football jerseys, textured polos and accessories. Streetwear picked for the streets of Qatar.",
    btn_shop: "Shop Now",
    t1: "Delivery across Qatar", t1s: "Doha, Al Wakrah, Al Rayyan & more",
    t2: "Cash on delivery", t2s: "Pay when it arrives",
    t3: "Easy exchange", t3s: "Within 7 days",
    t4: "Order on WhatsApp", t4s: "Quick replies from our team",
    col_eyebrow: "The Collection", col_title: "New <em>In</em>",
    tab_all: "All", tab_polo: "Polos", tab_graphic: "Graphic Tees", tab_jersey: "Jerseys", tab_washed: "Washed",
    empty: "No products match your search.",
    cat_eyebrow: "Shop by category", cat_title: "Find Your <em>Fit</em>", cat_cta: "Shop",
    cat_polo: ["Polos", "Textured half-zip"], cat_graphic: ["Graphic Tees", "Oversized prints"],
    cat_jersey: ["Jerseys", "Match-day style"], cat_washed: ["Washed & Bleach", "One-of-a-kind finishes"],
    story_eyebrow: "Our Story", story_title: "Every Journey Starts With A <em>Step</em>",
    story_p1: "STEP is a Qatar-based streetwear store built on a simple idea: clothes you actually want to wear every day. Bold graphics and football jerseys sit next to textured polos with a classic, grown-up finish.",
    story_p2: "We pick every piece ourselves and check each order by hand before it reaches your door.",
    story_btn: "Shop the collection →",
    news_eyebrow: "Stay in the loop", news_title: "Never Miss A <em>Drop</em>", news_sub: "New drops, restocks and offers, straight to your inbox.",
    news_ph: "Your email address", news_btn: "Subscribe",
    foot_tag: "Streetwear from Qatar. Made to move.", foot_shop: "Shop", foot_help: "Help", foot_ship: "Shipping & Returns",
    foot_size: "Size Guide", foot_faq: "FAQ", foot_contact: "Contact", foot_wa: "WhatsApp us", foot_loc: "Doha, Qatar",
    foot_rights: "All rights reserved.",
    help_eyebrow: "Help", help_title: "Good To <em>Know</em>",
    help_tab_size: "Size Guide", help_tab_shipping: "Shipping & Returns", help_tab_faq: "FAQ",
    sz_tees: "Oversized tees & jerseys", sz_polos: "Polos", sz_rings: "Rings",
    sz_size: "Size", sz_chest: "Chest width", sz_length: "Length", sz_us: "US size", sz_diam: "Inner diameter",
    sz_how: "How to measure",
    sz_how_p1: "Lay a tee that fits you well flat. Measure the chest straight across, just below the armpits, and the length from the top of the shoulder to the hem.",
    sz_how_p2: "Our tees and jerseys have a relaxed, oversized fit. Take your usual size for the oversized look, or one size down for a closer fit.",
    sz_note: "All measurements are in cm and can vary by 1–2 cm. Necklaces, bracelets, sunglasses, caps and socks are one size.",
    sh_delivery: "Delivery", sh_free_over: (m) => `Free on orders over ${m}`,
    sh_pay: "Payment", sh_pay_p: "Cash on delivery: you pay in cash when your order arrives.",
    sh_confirm: "Order confirmation", sh_confirm_p: "Every order is sent to us on WhatsApp. We confirm the details with you before it goes out for delivery.",
    sh_returns: "Exchanges",
    sh_returns_p1: "You can exchange an item for another size or product within 7 days of delivery.",
    sh_returns_p2: "Items must be unworn and unwashed, with the original tags attached. Message us on WhatsApp to arrange your exchange.",
    sh_area: "Where we deliver",
    sh_area_p: "We deliver across Qatar: Doha, Al Rayyan, Al Wakrah, Lusail, Al Khor and more. We don't ship outside Qatar at the moment.",
    faq: [
      ["How do I place an order?", "Add the items you want to your bag and check out. Your order is sent to us on WhatsApp and we confirm it with you. You can also message us directly on WhatsApp or Instagram."],
      ["How do I pay?", "Cash on delivery. You pay in cash when your order arrives."],
      ["How long does delivery take?", "Standard delivery takes 1–2 days anywhere in Qatar. Same-day delivery is available in Doha for orders placed before 2 pm."],
      ["How much is delivery?", (std, free, exp) => `Standard delivery is ${std}, and free on orders over ${free}. Same-day delivery in Doha is ${exp}.`],
      ["What size should I get?", "Our tees and jerseys are an oversized fit. Take your usual size for a relaxed look, or one size down for a closer fit. The size guide has the measurements for every size."],
      ["Can I exchange an item?", "Yes. You can exchange an item for another size or product within 7 days of delivery, as long as it's unworn and unwashed with the tags attached. Message us on WhatsApp to arrange it."],
      ["Do you deliver outside Qatar?", "Not at the moment. We deliver across Qatar only."],
      ["How can I contact you?", "Message us on WhatsApp or on Instagram at @step_clothing7, or email twistedteesqa@gmail.com."],
    ],
    cart_title: "Your Bag", cart_sub: "Subtotal", cart_note: "Delivery and discount codes are added at checkout.", cart_wa: "Order via WhatsApp",
    cart_empty: "Your bag is empty.", remove: "Remove", size: "Size",
    ship_left: (a) => `You're <strong>${a}</strong> away from free delivery`,
    ship_done: "You've unlocked <strong>free delivery</strong> ✦",
    m_colour: "Colour", m_size: "Size", m_add: "Add to Bag", m_wa: "Order on WhatsApp",
    quick: "+ Add to Bag", quick_short: "+ Add", one_size: "One size",
    prev_photo: "Previous photo", next_photo: "Next photo",
    acc_eyebrow: "Accessories", acc_title: "Finish The <em>Look</em>", acc_sub: "Necklaces, bracelets, rings, sunglasses, caps and socks to finish any fit.",
    acc_all: "All", acc_necklace: "Necklaces", acc_bracelet: "Bracelets", acc_ring: "Rings",
    acc_eyewear: "Sunglasses", acc_cap: "Caps", acc_socks: "Socks",
    acc_more: (n) => `View all accessories (${n})`,
    badge_new: "New", badge_hot: "Trending", badge_limited: "Limited",
    added: (n) => `${n} added to your bag`, subscribed: "Thanks for subscribing ✦", bag_empty: "Your bag is empty",
    wa_hello: "Hello STEP, I'd like to order:", wa_total: "Total", wa_name: "Name:", wa_area: "Area:", wa_pay: "Payment: Cash on delivery",
    wa_ask: "Hello STEP, I have a question.",
    wa_copied: "Your order is copied. Paste it in the WhatsApp chat and send.",
    wa_copied_backup: "Opening WhatsApp with your order. It's also copied: if the chat opens empty, paste it and send.",
    cart_checkout: "Checkout", cart_wa_alt: "or order on WhatsApp",
    you_save: (a) => `You save ${a}`,
    adding: "Adding…", added_btn: "Added to cart ✓", added_short: "Added ✓",
    m_buy: "Buy it now",
    co_doc: "Checkout — STEP Clothing", co_secure: "Secure checkout",
    co_show: "Show order summary", co_hide: "Hide order summary",
    co_contact: "Contact", co_phone: "Mobile number", co_phone_help: "We'll confirm your order on this number.",
    co_email: "Email (optional)",
    co_ship: "Delivery address", co_country: "Country", co_qatar: "Qatar",
    co_first: "First name", co_last: "Last name", co_area: "Area / city", co_area_ph: "Select your area",
    co_address: "Zone, street and building number", co_address_help: "You'll find these on the blue plate on your building.",
    co_apt: "Apartment, villa or landmark (optional)", co_maps: "Google Maps location link (optional)",
    co_method: "Delivery method", co_free: "Free",
    co_payment: "Payment", co_cod: "Cash on delivery", co_cod_sub: "Pay in cash when your order arrives.",
    co_confirm_note: "We confirm every order with you on WhatsApp before delivery.",
    co_note: "Order note (optional)", co_note_ph: "Preferred delivery time, gift message…",
    co_place: "Complete order", co_back: "Return to bag",
    co_summary: "Order summary", co_code_ph: "Discount code", co_apply: "Apply", co_bad_code: "Enter a valid discount code.",
    co_discount: "Discount", co_delivery: "Delivery", co_total: "Total", co_savings: "You save",
    co_empty: "Your bag is empty.", co_continue: "Continue shopping",
    err_phone: "Enter an 8-digit Qatar mobile number.", err_email: "Enter a valid email or leave it empty.",
    err_first: "Enter your first name.", err_last: "Enter your last name.", err_area: "Select your area.",
    err_address: "Enter your zone, street and building number.",
    done_order: (n) => `Order ${n}`, done_thanks: (n) => `Thank you, ${n}!`,
    done_step: "<strong>One last step:</strong> send your order to us on WhatsApp so we can confirm it. We've copied it for you: paste it in the chat and press send.",
    done_step_prefilled: "<strong>One last step:</strong> press send in WhatsApp so we receive your order.",
    done_send: "Send order on WhatsApp", done_details: "Order details",
    done_copy: "Copy order", done_copied: "Order copied.", done_orders: "My orders",
    done_next: "What happens next",
    next_send_t: "Send your order on WhatsApp", next_send_d: "Press send in the WhatsApp chat so your order reaches us.",
    next_confirm_t: "We confirm it", next_confirm_d: "We reply on WhatsApp to confirm your items, sizes and delivery time.",
    next_deliver_t: "We deliver", next_pay_t: "Pay on delivery",
    next_pay_d: (total) => `Pay ${total} in cash when your order arrives.`,
    done_help: (link) => `Need to change or cancel your order? ${link} with your order number.`,
    done_help_link: "Message us on WhatsApp", done_help_msg: (n) => `Hi, about my order ${n}: `,
    orders_title: "My orders", orders_sub: "Orders placed on this device. Newest first.",
    orders_empty: "You haven't placed an order on this device yet.",
    orders_items: (n) => (n === 1 ? "1 item" : `${n} items`),
    orders_view: "View order", orders_again: "Order again", foot_orders: "My orders",
    ot_new: (n) => `New order ${n}`, ot_name: "Name", ot_mobile: "Mobile", ot_email: "Email", ot_area: "Area",
    ot_address: "Address", ot_apt: "Apartment / landmark", ot_location: "Location", ot_note: "Note",
    lang_btn: "العربية",
  },
  ar: {
    nav_new: "وصل حديثاً", nav_shop: "تسوّق", nav_acc: "الإكسسوارات", nav_about: "من نحن", nav_contact: "تواصل معنا",
    search_ph: "ابحث عن منتج…",
    hero_title: "خُذ<br /><em>الخطوة</em><br />الأولى.",
    hero_sub: "تيشيرتات واسعة، جيرسي كرة قدم، بولو بنسيج مميز وإكسسوارات. ستريت وير مختار لشوارع قطر.",
    btn_shop: "تسوّق الآن",
    t1: "التوصيل لكل قطر", t1s: "الدوحة، الوكرة، الريان والمزيد",
    t2: "الدفع عند الاستلام", t2s: "ادفع عند وصول طلبك",
    t3: "استبدال سهل", t3s: "خلال 7 أيام",
    t4: "اطلب عبر واتساب", t4s: "رد سريع من فريقنا",
    col_eyebrow: "المجموعة", col_title: "وصل <em>حديثاً</em>",
    tab_all: "الكل", tab_polo: "بولو", tab_graphic: "تيشيرتات مطبوعة", tab_jersey: "جيرسي", tab_washed: "مغسول ومبيّض",
    empty: "لا توجد منتجات مطابقة لبحثك.",
    cat_eyebrow: "تسوّق حسب الفئة", cat_title: "اختر <em>ستايلك</em>", cat_cta: "تسوّق",
    cat_polo: ["بولو", "بسحّاب نصفي"], cat_graphic: ["تيشيرتات مطبوعة", "طبعات واسعة"],
    cat_jersey: ["جيرسي", "بطابع الملاعب"], cat_washed: ["مغسول ومبيّض", "لمسات فريدة"],
    story_eyebrow: "قصتنا", story_title: "كل رحلة تبدأ <em>بخطوة</em>",
    story_p1: "STEP متجر ستريت وير مقرّه قطر، قائم على فكرة بسيطة: ملابس ترغب فعلاً بارتدائها كل يوم. الطبعات الجريئة وقمصان كرة القدم جنباً إلى جنب مع بولو بنسيج مميز ولمسة كلاسيكية راقية.",
    story_p2: "نختار كل قطعة بأنفسنا ونراجع كل طلب يدوياً قبل أن يصل إلى بابك.",
    story_btn: "تسوّق المجموعة ←",
    news_eyebrow: "ابقَ على اطلاع", news_title: "لا تفوّت أي <em>إصدار</em>", news_sub: "إصدارات جديدة، إعادة توفير وعروض، مباشرة إلى بريدك.",
    news_ph: "بريدك الإلكتروني", news_btn: "اشترك",
    foot_tag: "ستريت وير من قطر. صُمّم للحركة.", foot_shop: "تسوّق", foot_help: "المساعدة", foot_ship: "الشحن والاستبدال",
    foot_size: "دليل المقاسات", foot_faq: "الأسئلة الشائعة", foot_contact: "تواصل", foot_wa: "راسلنا على واتساب", foot_loc: "الدوحة، قطر",
    foot_rights: "جميع الحقوق محفوظة.",
    help_eyebrow: "المساعدة", help_title: "معلومات <em>تهمّك</em>",
    help_tab_size: "دليل المقاسات", help_tab_shipping: "الشحن والاستبدال", help_tab_faq: "الأسئلة الشائعة",
    sz_tees: "تيشيرتات وجيرسيات واسعة", sz_polos: "بولو", sz_rings: "خواتم",
    sz_size: "المقاس", sz_chest: "عرض الصدر", sz_length: "الطول", sz_us: "المقاس الأمريكي", sz_diam: "القطر الداخلي",
    sz_how: "طريقة القياس",
    sz_how_p1: "ضع تيشيرتاً يناسبك على سطح مستوٍ. قِس الصدر بخط مستقيم أسفل الإبطين مباشرة، والطول من أعلى الكتف حتى الحافة السفلية.",
    sz_how_p2: "تيشيرتاتنا وجيرسياتنا بقصة واسعة ومريحة. اختر مقاسك المعتاد لإطلالة واسعة، أو مقاساً أصغر لقصة أقرب للجسم.",
    sz_note: "جميع القياسات بالسنتيمتر وقد تختلف بمقدار 1–2 سم. القلادات والأساور والنظارات والقبعات والجوارب بمقاس واحد.",
    sh_delivery: "التوصيل", sh_free_over: (m) => `مجاني للطلبات فوق ${m}`,
    sh_pay: "الدفع", sh_pay_p: "الدفع عند الاستلام: تدفع نقداً عند وصول طلبك.",
    sh_confirm: "تأكيد الطلب", sh_confirm_p: "يصلنا كل طلب عبر واتساب، ونؤكد التفاصيل معك قبل خروجه للتوصيل.",
    sh_returns: "الاستبدال",
    sh_returns_p1: "يمكنك استبدال أي منتج بمقاس آخر أو بمنتج آخر خلال 7 أيام من الاستلام.",
    sh_returns_p2: "يجب أن يكون المنتج غير ملبوس وغير مغسول، مع بطاقاته الأصلية. راسلنا على واتساب لترتيب الاستبدال.",
    sh_area: "مناطق التوصيل",
    sh_area_p: "نوصّل لكل مناطق قطر: الدوحة، الريان، الوكرة، لوسيل، الخور وغيرها. لا نشحن خارج قطر حالياً.",
    faq: [
      ["كيف أطلب؟", "أضف المنتجات التي تريدها إلى السلة وأكمل الطلب. يصلنا طلبك عبر واتساب ونؤكده معك. يمكنك أيضاً مراسلتنا مباشرة على واتساب أو إنستغرام."],
      ["كيف أدفع؟", "الدفع عند الاستلام. تدفع نقداً عند وصول طلبك."],
      ["كم يستغرق التوصيل؟", "التوصيل العادي خلال 1–2 يوم لكل مناطق قطر. والتوصيل في نفس اليوم متاح في الدوحة للطلبات قبل الساعة 2 ظهراً."],
      ["كم تكلفة التوصيل؟", (std, free, exp) => `التوصيل العادي بـ ${std}، ومجاني للطلبات فوق ${free}. التوصيل في نفس اليوم داخل الدوحة بـ ${exp}.`],
      ["ما المقاس المناسب لي؟", "تيشيرتاتنا وجيرسياتنا بقصة واسعة. اختر مقاسك المعتاد لإطلالة مريحة، أو مقاساً أصغر لقصة أقرب للجسم. ستجد قياسات كل مقاس في دليل المقاسات."],
      ["هل يمكنني استبدال منتج؟", "نعم. يمكنك استبدال المنتج بمقاس آخر أو بمنتج آخر خلال 7 أيام من الاستلام، بشرط أن يكون غير ملبوس وغير مغسول مع بطاقاته. راسلنا على واتساب لترتيب ذلك."],
      ["هل توصلون خارج قطر؟", "ليس حالياً. نوصّل داخل قطر فقط."],
      ["كيف أتواصل معكم؟", "راسلنا على واتساب أو على إنستغرام ⁦@step_clothing7⁩، أو عبر البريد الإلكتروني ⁦twistedteesqa@gmail.com⁩."],
    ],
    cart_title: "حقيبتك", cart_sub: "المجموع الفرعي", cart_note: "تُضاف رسوم التوصيل وأكواد الخصم عند إتمام الطلب.", cart_wa: "اطلب عبر واتساب",
    cart_empty: "حقيبتك فارغة.", remove: "إزالة", size: "المقاس",
    ship_left: (a) => `أضف <strong>${a}</strong> للحصول على توصيل مجاني`,
    ship_done: "لقد حصلت على <strong>توصيل مجاني</strong> ✦",
    m_colour: "اللون", m_size: "المقاس", m_add: "أضف للحقيبة", m_wa: "اطلب عبر واتساب",
    quick: "+ أضف للحقيبة", quick_short: "+ أضف", one_size: "مقاس واحد",
    prev_photo: "الصورة السابقة", next_photo: "الصورة التالية",
    acc_eyebrow: "الإكسسوارات", acc_title: "أكمل <em>إطلالتك</em>", acc_sub: "قلادات، أساور، خواتم، نظارات شمسية، كابات وجوارب لإكمال إطلالتك.",
    acc_all: "الكل", acc_necklace: "قلادات", acc_bracelet: "أساور", acc_ring: "خواتم",
    acc_eyewear: "نظارات", acc_cap: "كابات", acc_socks: "جوارب",
    acc_more: (n) => `عرض كل الإكسسوارات (${n})`,
    badge_new: "جديد", badge_hot: "رائج", badge_limited: "محدود",
    added: (n) => `تمت إضافة ${n} إلى حقيبتك`, subscribed: "شكراً لاشتراكك ✦", bag_empty: "حقيبتك فارغة",
    wa_hello: "مرحباً STEP، أرغب بطلب:", wa_total: "المجموع", wa_name: "الاسم:", wa_area: "المنطقة:", wa_pay: "الدفع: عند الاستلام",
    wa_ask: "مرحباً STEP، لدي سؤال.",
    wa_copied: "تم نسخ طلبك. الصقه في محادثة واتساب وأرسله.",
    wa_copied_backup: "جارٍ فتح واتساب مع طلبك. لقد نسخناه أيضاً: إذا فُتحت المحادثة فارغة، الصقه وأرسله.",
    cart_checkout: "إتمام الطلب", cart_wa_alt: "أو اطلب عبر واتساب",
    you_save: (a) => `وفّرت ${a}`,
    adding: "جارٍ الإضافة…", added_btn: "أُضيف إلى الحقيبة ✓", added_short: "أُضيف ✓",
    m_buy: "اشترِ الآن",
    co_doc: "إتمام الطلب — STEP Clothing", co_secure: "إتمام طلب آمن",
    co_show: "عرض ملخص الطلب", co_hide: "إخفاء ملخص الطلب",
    co_contact: "معلومات التواصل", co_phone: "رقم الجوال", co_phone_help: "سنؤكد طلبك على هذا الرقم.",
    co_email: "البريد الإلكتروني (اختياري)",
    co_ship: "عنوان التوصيل", co_country: "الدولة", co_qatar: "قطر",
    co_first: "الاسم الأول", co_last: "اسم العائلة", co_area: "المنطقة / المدينة", co_area_ph: "اختر منطقتك",
    co_address: "رقم المنطقة والشارع والمبنى", co_address_help: "تجدها على اللوحة الزرقاء على مبناك.",
    co_apt: "الشقة أو الفيلا أو علامة مميزة (اختياري)", co_maps: "رابط الموقع على خرائط جوجل (اختياري)",
    co_method: "طريقة التوصيل", co_free: "مجاناً",
    co_payment: "الدفع", co_cod: "الدفع عند الاستلام", co_cod_sub: "ادفع نقداً عند وصول طلبك.",
    co_confirm_note: "نؤكد كل طلب معك عبر واتساب قبل التوصيل.",
    co_note: "ملاحظة على الطلب (اختياري)", co_note_ph: "وقت التوصيل المفضل، رسالة هدية…",
    co_place: "إتمام الطلب", co_back: "العودة إلى الحقيبة",
    co_summary: "ملخص الطلب", co_code_ph: "كود الخصم", co_apply: "تطبيق", co_bad_code: "أدخل كود خصم صالح.",
    co_discount: "الخصم", co_delivery: "التوصيل", co_total: "الإجمالي", co_savings: "وفّرت",
    co_empty: "حقيبتك فارغة.", co_continue: "متابعة التسوق",
    err_phone: "أدخل رقم جوال قطري من 8 أرقام.", err_email: "أدخل بريداً صحيحاً أو اتركه فارغاً.",
    err_first: "أدخل اسمك الأول.", err_last: "أدخل اسم العائلة.", err_area: "اختر منطقتك.",
    err_address: "أدخل رقم المنطقة والشارع والمبنى.",
    done_order: (n) => `الطلب ${n}`, done_thanks: (n) => `شكراً لك، ${n}!`,
    done_step: "<strong>خطوة أخيرة:</strong> أرسل طلبك إلينا عبر واتساب لنؤكده. لقد نسخناه لك: الصقه في المحادثة واضغط إرسال.",
    done_step_prefilled: "<strong>خطوة أخيرة:</strong> اضغط إرسال في واتساب ليصلنا طلبك.",
    done_send: "أرسل الطلب عبر واتساب", done_details: "تفاصيل الطلب",
    done_copy: "نسخ الطلب", done_copied: "تم نسخ الطلب.", done_orders: "طلباتي",
    done_next: "ماذا بعد؟",
    next_send_t: "أرسل طلبك عبر واتساب", next_send_d: "اضغط إرسال في محادثة واتساب ليصلنا طلبك.",
    next_confirm_t: "نؤكد الطلب", next_confirm_d: "نرد عليك عبر واتساب لتأكيد القطع والمقاسات وموعد التوصيل.",
    next_deliver_t: "نوصل طلبك", next_pay_t: "ادفع عند الاستلام",
    next_pay_d: (total) => `ادفع ${total} نقداً عند وصول طلبك.`,
    done_help: (link) => `تريد تعديل الطلب أو إلغاءه؟ ${link} واذكر رقم الطلب.`,
    done_help_link: "راسلنا عبر واتساب", done_help_msg: (n) => `مرحباً، بخصوص طلبي ${n}: `,
    orders_title: "طلباتي", orders_sub: "الطلبات التي أرسلتها من هذا الجهاز، الأحدث أولاً.",
    orders_empty: "لم تقم بأي طلب من هذا الجهاز بعد.",
    orders_items: (n) => (n === 1 ? "قطعة واحدة" : n === 2 ? "قطعتان" : n <= 10 ? `${n} قطع` : `${n} قطعة`),
    orders_view: "عرض الطلب", orders_again: "اطلب مرة أخرى", foot_orders: "طلباتي",
    ot_new: (n) => `طلب جديد ${n}`, ot_name: "الاسم", ot_mobile: "الجوال", ot_email: "البريد", ot_area: "المنطقة",
    ot_address: "العنوان", ot_apt: "الشقة / علامة مميزة", ot_location: "الموقع", ot_note: "ملاحظة",
    lang_btn: "English",
  },
};

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const isTouch = matchMedia("(hover: none)").matches;

let lang = localStorage.getItem("step-lang") === "ar" ? "ar" : "en";
const t = (k) => T[lang][k];
const money = (n) => (lang === "ar" ? `${n.toLocaleString("en-US")} ر.ق` : `QAR ${n.toLocaleString("en-US")}`);
const colorName = (c) => (lang === "ar" ? COLOR_AR[c.name] || c.name : c.name);
const isPhone = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
// Links that arrive with the message already typed. Phones: api.whatsapp.com opens the WhatsApp app.
// Computers: go straight to WhatsApp Web; its "continue to chat" detour can lose the message.
const waLink = (text) => {
  if (!WHATSAPP_NUMBER) return WHATSAPP_LINK;
  const q = `phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
  return isPhone ? `https://api.whatsapp.com/send?${q}` : `https://web.whatsapp.com/send?${q}`;
};

/* Copy text synchronously (inside the click) so it works before WhatsApp opens */
function copyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  if (!ok && navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
}

function sendOrder(text) {
  // always keep a copy: if WhatsApp ever opens without the message, it only needs pasting
  copyText(text);
  toast(t(WHATSAPP_NUMBER ? "wa_copied_backup" : "wa_copied"), 7000);
  // phones (and in-app browsers like Instagram's) often block new windows: open WhatsApp from this tab
  if (isPhone) location.href = waLink(text);
  else window.open(waLink(text), "_blank", "noopener");
}

/* ---------- Static text ---------- */
function applyStatic() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $("#langBtn").textContent = t("lang_btn");
}

/* ---------- Product helpers ---------- */
const isAcc = (p) => p.cat === "accessories";
const sizesOf = (p) => p.sizes || SIZES;
const defSize = (p) => p.def || (p.sizes ? p.sizes[0] : "M");
const sizeText = (s) => (s === "OS" ? t("one_size") : `${t("size")} ${s}`);
const priceHtml = (p) => p.was
  ? `<s>${money(p.was)}</s> <span class="sale">${money(p.price)}</span>`
  : money(p.price);


/* ---------- Cart storage ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("step-cart-v2") || "[]").filter((l) => byId(l.id)); } catch { cart = []; }
const save = () => localStorage.setItem("step-cart-v2", JSON.stringify(cart));
const cartTotal = () => cart.reduce((s, l) => s + l.qty * byId(l.id).price, 0);
const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
const cartSavings = () => cart.reduce((s, l) => { const p = byId(l.id); return s + (p.was ? (p.was - p.price) * l.qty : 0); }, 0);
const areaName = (en) => { const a = AREAS.find((x) => x[0] === en); return a ? a[lang === "ar" ? 1 : 0] : en; };

/* One order line for WhatsApp. Product and colour names stay in English so the shop reads them the same way. */
function lineText(l, i) {
  const p = byId(l.id), c = p.colors[l.ci] || p.colors[0];
  return `${i + 1}. ${p.name.en} — ${c.name}, ${sizeText(l.size)} × ${l.qty} = ${money(p.price * l.qty)}`;
}


/* ---------- Toast ---------- */
let toastTimer;
function toast(msg, ms = 2600) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("is-show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("is-show"), ms);
}

