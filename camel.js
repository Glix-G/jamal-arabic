// JAMAL camel: photographs of the 3D model (brand/camel-3d) laid one over another.
//
// How it works: the camel and every thing were photographed by the same camera, so all layers fit together.
// Blender:  tools/camel3d/layers.py takes the photographs, tools/camel3d/pack_layers.py puts them into camel/ and
// writes their places (x, y, width, height on a 760 × 1100 canvas) between PLACES and END below.
// To add a thing: build it in tools/camel3d, take its photographs, add one entry to ITEMS.
//   bald   the hair is hidden under it          long   trousers are not seen under it
//   season only between the dates of SEASON
//   gift   comes free together with this thing  price 0   free for everyone
(() => {
  const PLACES = /*PLACES*/{"body":[215,426,317,600],"head-hair":[223,130,315,301],"head-bald":[223,141,315,290],"lids":[248,235,216,82],"babouche":[236,953,280,92],"beads":[309,454,124,159],"beanie":[245,39,285,227],"bisht":[180,397,389,618],"bisht_white":[180,432,389,583],"bomber":[205,391,338,402],"book":[430,751,136,181],"cap":[252,114,270,159],"cap_mono":[252,114,271,159],"cap_trucker":[252,114,270,159],"coffee":[449,660,202,214],"cord":[204,393,340,372],"crown":[248,84,279,167],"football":[430,785,129,202],"glasses":[235,219,265,111],"ghutra":[185,113,381,582],"ghutra_white":[185,113,381,579],"hoodie":[198,385,353,412],"jeans":[237,659,278,315],"jeans_dark":[231,653,285,359],"jeans_light":[261,678,255,332],"lantern":[439,778,103,240],"loafers":[231,920,289,135],"medal":[320,454,103,197],"misbaha":[442,782,90,236],"ny_boots":[231,889,288,166],"ny_hat":[237,17,295,247],"ny_coat":[182,437,383,550],"oud":[440,779,163,252],"pyjama":[206,393,336,411],"pyjama_pants":[232,661,284,329],"sash":[267,654,212,146],"sandals":[237,927,277,122],"scarf":[301,396,165,291],"sheepskin":[205,435,341,337],"shirt":[227,451,305,325],"shorts":[236,660,279,231],"sirwal":[252,621,264,366],"sneakers":[229,899,292,156],"suede_black":[229,916,292,139],"suede_blue":[229,916,292,139],"suit_pants":[231,653,284,338],"sunglasses":[233,209,268,119],"tank":[263,481,208,268],"sweats":[259,674,257,335],"tarbush":[258,55,267,200],"track_mono":[207,394,333,400],"track_pants":[260,674,255,307],"thawb":[199,432,348,582],"track_velour":[207,390,332,400],"turban":[240,91,291,174],"tuxedo":[209,395,331,390],"vest":[260,487,210,235],"watch":[205,719,74,36]}/*END*/;
  const SLOTS = [["head", ruEn("Голова", "Head")], ["body", ruEn("Одежда", "Clothes")], ["legs", ruEn("Штаны", "Trousers")], ["feet", ruEn("Обувь", "Shoes")], ["face", ruEn("Очки", "Glasses")], ["neck", ruEn("Шея", "Neck")], ["wrist", ruEn("Часы", "Watch")], ["hand", ruEn("В руке", "In hand")]];

  // ---------- Catalogue ----------
  // price: points. ar: Arabic word with vowels (it is read aloud), tr: how it sounds, ru: meaning, en: meaning in English.
  const ITEMS = [
    // New Year suit: free for everyone, only in the season (see SEASON)
    { id: "ny_hat", slot: "head", price: 0, ar: "قُبَّعَةُ رَأْسِ السَّنَة", tr: "кубба‘ату ра’си с-сана", ru: "новогодняя шапка", en: "New Year hat", tr_en: "qubba‘atu ra’si s-sana", bald: 1, season: 1 },
    { id: "ny_coat", slot: "body", price: 0, ar: "مِعْطَف أَحْمَر", tr: "ми‘таф ахмар", ru: "красная шуба", en: "red fur coat", long: 1, season: 1 },
    { id: "ny_boots", slot: "feet", price: 0, ar: "حِذَاء شَتَوِيّ", tr: "хиза̄’ шатавӣ", ru: "зимние сапоги", en: "winter boots", season: 1 },
    // Head
    { id: "tarbush", slot: "head", price: 50, ar: "طَرْبُوش", tr: "тарбӯш", ru: "феска", en: "fez", bald: 1 },
    { id: "cap", slot: "head", price: 90, ar: "قُبَّعَة", tr: "кубба‘а", ru: "кепка", en: "cap", bald: 1 },
    { id: "beanie", slot: "head", price: 100, ar: "قُبَّعَة صُوفِيَّة", tr: "кубба‘а сӯфиййа", ru: "шерстяная шапка", en: "woolly hat", bald: 1 },
    { id: "turban", slot: "head", price: 120, ar: "عِمَامَة", tr: "‘има̄ма", ru: "чалма", en: "turban", bald: 1 },
    { id: "cap_trucker", slot: "head", price: 130, ar: "قُبَّعَة رِيَاضِيَّة", tr: "кубба‘а рийа̄диййа", ru: "спортивная кепка", en: "sports cap", bald: 1 },
    { id: "ghutra", slot: "head", price: 180, ar: "كُوفِيَّة", tr: "кӯфиййа", ru: "куфия, клетчатый платок", en: "keffiyeh, checked headscarf", bald: 1 },
    { id: "ghutra_white", slot: "head", price: 180, ar: "كُوفِيَّة بَيْضَاء", tr: "кӯфиййа байда̄’", ru: "белая куфия", en: "white keffiyeh", bald: 1 },
    { id: "cap_mono", slot: "head", price: 200, ar: "قُبَّعَة مُزَخْرَفَة", tr: "кубба‘а музахрафа", ru: "кепка с узором", en: "patterned cap", bald: 1 },
    { id: "crown", slot: "head", price: 600, ar: "تَاج", tr: "та̄дж", ru: "корона", en: "crown" },
    // Clothes
    { id: "tank", slot: "body", price: 50, ar: "قَمِيص دَاخِلِيّ", tr: "камӣс да̄хилӣ", ru: "майка", en: "tank top" },
    { id: "shirt", slot: "body", price: 80, ar: "قَمِيص", tr: "камӣс", ru: "рубашка, футболка", en: "shirt, T-shirt" },
    { id: "pyjama", slot: "body", price: 120, ar: "بِيجَامَا", tr: "бӣджа̄ма̄", ru: "пижама", en: "pyjamas" },
    { id: "thawb", slot: "body", price: 150, ar: "ثَوْب", tr: "сауб", ru: "длинная рубаха", en: "long robe", long: 1 },
    { id: "hoodie", slot: "body", price: 170, ar: "سُتْرَة بِقُبَّعَة", tr: "сутра би-кубба‘а", ru: "худи, кофта с капюшоном", en: "hoodie" },
    { id: "track_velour", slot: "body", price: 220, ar: "سُتْرَة رِيَاضِيَّة", tr: "сутра рийа̄диййа", ru: "спортивная кофта", en: "sports jacket" },
    { id: "cord", slot: "body", price: 240, ar: "سُتْرَة بُنِّيَّة", tr: "сутра бунниййа", ru: "коричневая куртка", en: "brown jacket" },
    { id: "vest", slot: "body", price: 260, ar: "صَدْرِيَّة", tr: "садриййа", ru: "жилет", en: "waistcoat" },
    { id: "bomber", slot: "body", price: 280, ar: "سُتْرَة زَرْقَاء", tr: "сутра зарка̄’", ru: "синяя куртка", en: "blue jacket" },
    { id: "track_mono", slot: "body", price: 320, ar: "سُتْرَة مُزَخْرَفَة", tr: "сутра музахрафа", ru: "кофта с узором", en: "patterned jacket" },
    { id: "sheepskin", slot: "body", price: 400, ar: "سُتْرَة جِلْدِيَّة", tr: "сутра джилдиййа", ru: "кожаная куртка, дублёнка", en: "leather jacket, sheepskin coat" },
    { id: "bisht", slot: "body", price: 450, ar: "بِشْت", tr: "бишт", ru: "парадный плащ", en: "formal cloak", long: 1 },
    { id: "bisht_white", slot: "body", price: 450, ar: "بِشْت أَبْيَض", tr: "бишт абйад", ru: "белая накидка", en: "white cloak", long: 1 },
    { id: "tuxedo", slot: "body", price: 500, ar: "بَدْلَة رَسْمِيَّة", tr: "бадла расмиййа", ru: "парадный костюм", en: "formal suit" },
    // Trousers
    { id: "shorts", slot: "legs", price: 0, ar: "بَنْطَلُون قَصِير", tr: "банталӯн касӣр", ru: "шорты", en: "shorts" },
    { id: "pyjama_pants", slot: "legs", price: 80, ar: "بَنْطَلُون النَّوْم", tr: "банталӯн ан-наум", ru: "штаны для сна", en: "pyjama trousers" },
    { id: "sweats", slot: "legs", price: 110, ar: "بَنْطَلُون رِيَاضِيّ", tr: "банталӯн рийа̄дӣ", ru: "спортивные штаны", en: "sports trousers" },
    { id: "jeans", slot: "legs", price: 120, ar: "بَنْطَلُون جِينْز", tr: "банталӯн джӣнз", ru: "джинсы", en: "jeans" },
    { id: "sirwal", slot: "legs", price: 140, ar: "سِرْوَال", tr: "сирва̄л", ru: "шаровары", en: "baggy trousers", gift: "vest" },
    { id: "jeans_light", slot: "legs", price: 160, ar: "بَنْطَلُون أَزْرَق", tr: "банталӯн азрак", ru: "синие штаны", en: "blue trousers" },
    { id: "jeans_dark", slot: "legs", price: 160, ar: "بَنْطَلُون أَسْوَد", tr: "банталӯн асвад", ru: "чёрные штаны", en: "black trousers" },
    { id: "suit_pants", slot: "legs", price: 200, ar: "بَنْطَلُون رَسْمِيّ", tr: "банталӯн расмӣ", ru: "брюки к костюму", en: "suit trousers" },
    { id: "track_pants", slot: "legs", price: 220, ar: "بَنْطَلُون مُزَخْرَف", tr: "банталӯн музахраф", ru: "штаны с узором", en: "patterned trousers" },
    // Shoes
    { id: "sandals", slot: "feet", price: 40, ar: "صَنْدَل", tr: "сандал", ru: "сандалии", en: "sandals" },
    { id: "babouche", slot: "feet", price: 130, ar: "بُلْغَة", tr: "булга", ru: "остроносые туфли", en: "pointed slippers" },
    { id: "suede_blue", slot: "feet", price: 170, ar: "حِذَاء أَزْرَق", tr: "хиза̄’ азрак", ru: "синие кеды", en: "blue shoes" },
    { id: "suede_black", slot: "feet", price: 170, ar: "حِذَاء أَسْوَد", tr: "хиза̄’ асвад", ru: "чёрные кеды", en: "black shoes" },
    { id: "sneakers", slot: "feet", price: 200, ar: "حِذَاء رِيَاضِيّ", tr: "хиза̄’ рийа̄дӣ", ru: "кроссовки", en: "trainers" },
    { id: "loafers", slot: "feet", price: 260, ar: "حِذَاء رَسْمِيّ", tr: "хиза̄’ расмӣ", ru: "туфли к костюму", en: "dress shoes" },
    // Glasses
    { id: "glasses", slot: "face", price: 70, ar: "نَظَّارَة", tr: "назза̄ра", ru: "очки", en: "glasses" },
    { id: "sunglasses", slot: "face", price: 140, ar: "نَظَّارَة شَمْسِيَّة", tr: "назза̄ра шамсиййа", ru: "солнечные очки", en: "sunglasses" },
    // Neck
    { id: "beads", slot: "neck", price: 60, ar: "عِقْد", tr: "‘икд", ru: "бусы", en: "necklace" },
    { id: "scarf", slot: "neck", price: 110, ar: "وِشَاح", tr: "виша̄х", ru: "шарф", en: "scarf" },
    { id: "medal", slot: "neck", price: 220, ar: "مِيدَالِيَّة", tr: "мӣда̄лиййа", ru: "медаль", en: "medal" },
    // Wrist
    { id: "watch", slot: "wrist", price: 250, ar: "سَاعَة", tr: "са̄‘а", ru: "часы", en: "watch" },
    // Hand
    { id: "book", slot: "hand", price: 60, ar: "كِتَاب", tr: "кита̄б", ru: "книга", en: "book" },
    { id: "misbaha", slot: "hand", price: 90, ar: "مِسْبَحَة", tr: "мисбаха", ru: "чётки", en: "prayer beads" },
    { id: "football", slot: "hand", price: 100, ar: "كُرَة", tr: "кура", ru: "мяч", en: "ball" },
    { id: "coffee", slot: "hand", price: 160, ar: "دَلَّة", tr: "далла", ru: "арабский кофейник", en: "Arabic coffee pot" },
    { id: "lantern", slot: "hand", price: 240, ar: "فَانُوس", tr: "фа̄нӯс", ru: "фонарь", en: "lantern" },
    { id: "oud", slot: "hand", price: 300, ar: "عُود", tr: "‘ӯд", ru: "уд, струнный инструмент", en: "oud, string instrument" }
  ];
  // Every camel wears the suit until the learner switches to their own outfit (P.santa in index.html). From the day "until" it leaves the shop and the camels by itself.
  // Next year: a new id and new dates are enough.
  const SEASON = { id: "ny2027", from: new Date(2026, 11, 20), until: new Date(2027, 0, 15), last: ruEn("до 14 января", "until 14 Jan"), look: { head: "ny_hat", body: "ny_coat", feet: "ny_boots" } };
  SEASON.on = Date.now() >= +SEASON.from && Date.now() < +SEASON.until;
  if (!SEASON.on) for (let i = ITEMS.length; i--;) if (ITEMS[i].season) ITEMS.splice(i, 1);
  const BY_ID = {}; ITEMS.forEach(x => { BY_ID[x.id] = x; });

  // What is really on the camel. Under a T-shirt, a jacket and so on he never stands without trousers:
  // until the learner chooses a pair, he gets the free ones. legs: "none" = taken off on purpose.
  function outfit(look) {
    const o = Object.assign({}, look), top = BY_ID[o.body];
    if (top && !top.long && !o.legs) o.legs = top.id === "vest" ? "sirwal" : "shorts";
    return o;
  }

  // ---------- The camel ----------
  // view: [x, y, w, h] of the visible part. BUST is for small round places.
  let uid = 0;
  const FULL = [130, 30, 500, 1060], BUST = [205, 105, 340, 340], BUDDY = [185, 20, 380, 471];
  const SVG = "http://www.w3.org/2000/svg", src = n => `camel/${n}.webp`;

  // Layers from back to front: [group, picture]. The two head groups turn together.
  function layers(worn) {
    const o = outfit(worn), on = s => BY_ID[o[s]] ? o[s] : null, top = BY_ID[o.body], hat = BY_ID[o.head], L = [["a", "body"], ["head", "head-" + (hat && hat.bald ? "bald" : "hair")]];
    if (!on("face")) L.push(["head", "lids"]); else L.push(["head", on("face")]);
    if (on("feet")) L.push(["b", on("feet")]);
    if (on("legs") && !(top && top.long)) { L.push(["b", on("legs")]); if (o.legs === "sirwal" && (!top || top.id === "vest")) L.push(["b", "sash"]); }
    if (on("wrist")) L.push(["b", on("wrist")]);
    if (top) L.push(["b", top.id]);
    if (on("neck")) L.push(["b", on("neck")]);
    if (hat) L.push(["hat", hat.id]);
    if (on("hand")) L.push(["b2", on("hand")]);
    return L;
  }
  const picture = n => { const p = PLACES[n] || [0, 0, 0, 0]; return `<image data-n="${n}" class="cm-${n === "lids" ? "lid" : "pic"}" href="${src(n)}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/>`; };
  function svg(worn, opt) {
    opt = opt || {};
    const v = opt.view || FULL, L = layers(worn), id = "cmsh" + (++uid), g = k => L.filter(l => l[0] === k).map(l => picture(l[1])).join("");
    return `<svg class="camel${opt.still ? " still" : ""}" viewBox="${v.join(" ")}" ${opt.label ? `role="img" aria-label="${opt.label}"` : 'aria-hidden="true"'}><defs><radialGradient id="${id}"><stop offset="0" stop-color="#1E0810" stop-opacity="0.55"/><stop offset="0.6" stop-color="#1E0810" stop-opacity="0.28"/><stop offset="1" stop-color="#1E0810" stop-opacity="0"/></radialGradient></defs><ellipse class="cm-shadow" cx="368" cy="1034" rx="205" ry="34" fill="url(#${id})"/><g class="cm-all"><g class="cm-body"><g data-g="a">${g("a")}</g><g class="cm-head" data-g="head">${g("head")}</g><g data-g="b">${g("b")}</g><g class="cm-head" data-g="hat">${g("hat")}</g><g data-g="b2">${g("b2")}</g></g></g></svg>`;
  }
  // Puts the camel into el, or changes only the things that differ: the rest stays on the screen without a flash
  function draw(el, worn, opt) {
    const s = el.querySelector(".camel"); if (!s) { el.innerHTML = svg(worn, opt); return; }
    const L = layers(worn);
    s.querySelectorAll("[data-g]").forEach(g => {
      const want = L.filter(l => l[0] === g.dataset.g).map(l => l[1]);
      [...g.children].forEach(n => { if (!want.includes(n.dataset.n)) n.remove(); });
      want.forEach((n, i) => {
        if (g.children[i] && g.children[i].dataset.n === n) return;
        const t = document.createElementNS(SVG, "g"); t.innerHTML = picture(n); g.insertBefore(t.firstChild, g.children[i] || null);
      });
    });
  }

  // Picture of one thing without the camel, for the shop
  const thumb = id => `<img src="${src(id + "-s")}" alt="" loading="lazy" decoding="async">`;

  // Short reactions: "happy" (jumps with closed eyes), "sad" (head down)
  function act(el, kind) {
    const s = el && (el.matches(".camel") ? el : el.querySelector(".camel")); if (!s) return;
    s.classList.remove("happy", "sad", "wave"); void s.getBoundingClientRect(); s.classList.add(kind);
    clearTimeout(s._t); s._t = setTimeout(() => s.classList.remove(kind), kind === "sad" ? 1400 : 1700);
  }

  window.JAMAL_CAMEL = { SLOTS, ITEMS, BY_ID, SEASON, FULL, BUST, BUDDY, svg, draw, thumb, act, outfit, layers };
})();
