/* =========================================================
   STEP Clothing — home page (needs store.js loaded first)
   ========================================================= */

const CATS = [
  { key: "polo", img: IMG("polo-teal") },
  { key: "graphic", img: IMG("kattire-group") },
  { key: "jersey", img: IMG("cat-jerseys") },
  { key: "washed", img: IMG("willys-bleach-group") },
];

/* ---------- Tabs ---------- */
const FILTERS = ["all", "polo", "graphic", "jersey", "washed"];
function renderTabs() {
  $("#tabs").innerHTML = FILTERS.map((f) => `<button class="tab ${f === activeFilter ? "is-active" : ""}" data-filter="${f}">${t("tab_" + f)}</button>`).join("");
}
$("#tabs").addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) setFilter(b.dataset.filter); });

const ACC_FILTERS = ["all", ...Object.keys(ACC_TYPES)];
let accFilter = "all";
function renderAccTabs() {
  $("#accTabs").innerHTML = ACC_FILTERS.map((f) => `<button class="tab ${f === accFilter ? "is-active" : ""}" data-acc="${f}">${t("acc_" + f)}</button>`).join("");
}
$("#accTabs").addEventListener("click", (e) => {
  const b = e.target.closest(".tab"); if (!b) return;
  accFilter = b.dataset.acc;
  $$("#accTabs .tab").forEach((x) => x.classList.toggle("is-active", x === b));
  applyFilter();
});

/* ---------- Products ---------- */
let firstRender = true;
const revealCls = () => (firstRender ? "reveal" : "reveal is-in");

/* Card photos: one photo, or a slider (swipe on phones, arrows on desktop) when there are several */
const ARROW = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
function cardMedia(p, ci) {
  const imgs = p.colors[ci].imgs, alt = `${p.name[lang]} — ${colorName(p.colors[ci])}`;
  if (imgs.length < 2) return `<img class="product__img" src="${imgs[0]}" alt="${alt}" loading="lazy" />`;
  return `
    <div class="slides">
      <div class="slides__track">${imgs.map((s, i) => `<img class="slides__img" src="${s}" alt="${alt} (${i + 1}/${imgs.length})" loading="lazy" draggable="false" />`).join("")}</div>
      <button class="slides__nav slides__nav--prev" data-slide="-1" aria-label="${t("prev_photo")}">${ARROW("m15 6-6 6 6 6")}</button>
      <button class="slides__nav slides__nav--next" data-slide="1" aria-label="${t("next_photo")}">${ARROW("m9 6 6 6-6 6")}</button>
      <span class="slides__dots">${imgs.map((_, i) => `<i class="${i ? "" : "is-active"}"></i>`).join("")}</span>
    </div>`;
}
const isRtl = () => document.documentElement.dir === "rtl";
const slideIndex = (track) => (track ? Math.round(Math.abs(track.scrollLeft) / track.clientWidth) : 0);
function goToSlide(track, i) {
  const n = track.children.length, to = (i + n) % n; // wraps round at either end
  track.scrollTo({ left: to * track.clientWidth * (isRtl() ? -1 : 1), behavior: "smooth" });
}
/* Keep the dots in step with swipes and arrow clicks */
document.addEventListener("scroll", (e) => {
  const track = e.target;
  if (!track.classList || !track.classList.contains("slides__track")) return;
  const i = slideIndex(track);
  $$(".slides__dots i", track.parentElement).forEach((d, k) => d.classList.toggle("is-active", k === i));
}, true);

// lower-case and drop accents/diacritics, so "modric" finds "Modrić"
const fold = (str) => str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function productCard(p) {
  const acc = isAcc(p);
  const search = fold([p.name.en, p.name.ar, p.label.en, p.label.ar, p.brand, ...p.colors.map((c) => c.name + " " + (COLOR_AR[c.name] || ""))].join(" "));
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return `
    <article class="product ${acc ? "product--acc" : ""} ${revealCls()}" data-id="${p.id}" data-cat="${p.cat}" data-type="${p.type || ""}" data-name="${search}">
      <div class="product__media">
        ${p.badge ? `<span class="badge ${p.badge === "limited" ? "badge--accent" : ""}">${t("badge_" + p.badge)}</span>` : ""}
        ${off ? `<span class="badge badge--off"><span dir="ltr">-${off}%</span></span>` : ""}
        <div class="product__photo">${cardMedia(p, 0)}</div>
        <button class="product__quick" data-add>${t(acc ? "quick_short" : "quick")}</button>
      </div>
      <div class="product__info">
        <p class="product__brand">${acc ? p.label[lang] : `${p.brand} · ${p.label[lang]}`}</p>
        <h3 class="product__name">${p.name[lang]}</h3>
        <div class="product__foot">
          <p class="product__price">${priceHtml(p)}</p>
          <span class="swatches">${p.colors.map((c, i) => `<button class="swatch ${i ? "" : "is-active"}" data-swatch="${i}" style="background:${c.hex}" aria-label="${colorName(c)}" title="${colorName(c)}"></button>`).join("")}</span>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  $("#productGrid").innerHTML = PRODUCTS.filter((p) => !isAcc(p)).map(productCard).join("");
  $("#accGrid").innerHTML = mixTypes(PRODUCTS.filter(isAcc)).map(productCard).join("");
  applyFilter();
}

/* "All" accessories: alternate the types (necklace, bracelet, ring, ...) so the preview shows a bit of everything */
function mixTypes(list) {
  const groups = Object.keys(ACC_TYPES).map((k) => list.filter((p) => p.type === k));
  const out = [];
  for (let i = 0; out.length < list.length; i++) groups.forEach((g) => g[i] && out.push(g[i]));
  return out;
}
const ACC_PREVIEW = 12; // accessories shown under "All" before "View all"
let accExpanded = false;
$("#accMore").addEventListener("click", () => { accExpanded = true; applyFilter(); });

let activeFilter = "all";
let query = "";
function applyFilter() {
  let shown = 0, shownAcc = 0;
  $$(".product").forEach((el) => {
    const acc = el.dataset.cat === "accessories";
    const inTab = acc ? query || accFilter === "all" || el.dataset.type === accFilter : activeFilter === "all" || el.dataset.cat === activeFilter;
    const collapsed = acc && !query && accFilter === "all" && !accExpanded;
    const ok = inTab && (!query || el.dataset.name.includes(query)) && !(collapsed && shownAcc >= ACC_PREVIEW);
    el.classList.toggle("is-hidden", !ok);
    if (ok) { acc ? shownAcc++ : shown++; if (!firstRender) el.classList.add("is-in"); }
  });
  const accTotal = PRODUCTS.filter(isAcc).length;
  $("#accMore").hidden = query || accFilter !== "all" || accExpanded || accTotal <= ACC_PREVIEW;
  $("#accMore").textContent = t("acc_more")(accTotal);
  $("#emptyNote").hidden = shown > 0 || (query && shownAcc > 0);
}
function setFilter(f) {
  activeFilter = f;
  $$("#tabs .tab").forEach((b) => b.classList.toggle("is-active", b.dataset.filter === f));
  applyFilter();
}
$$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));

function onGridClick(e) {
  const card = e.target.closest(".product"); if (!card) return;
  const id = +card.dataset.id, p = byId(id);
  const ci = +($(".swatch.is-active", card)?.dataset.swatch || 0);
  const sw = e.target.closest("[data-swatch]");
  if (sw) {
    $$(".swatch", card).forEach((x) => x.classList.toggle("is-active", x === sw));
    $(".product__photo", card).innerHTML = cardMedia(p, +sw.dataset.swatch);
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) { if (!add.disabled) flashAdd(add, () => addToCart(id, ci), isAcc(p)); return; }
  const track = $(".slides__track", card);
  const nav = e.target.closest("[data-slide]");
  if (nav) { goToSlide(track, slideIndex(track) + +nav.dataset.slide); return; }
  openModal(id, ci, slideIndex(track)); // quick view opens on the photo the card is showing
}
$("#productGrid").addEventListener("click", onGridClick);
$("#accGrid").addEventListener("click", onGridClick);

/* 3D tilt + glare on product photos (mouse only). Delegated, so it survives re-renders. */
function tiltGrid(grid) {
  if (isTouch) return;
  let cur = null;
  const reset = () => { if (cur) { cur.classList.remove("is-tilting"); cur.style.transform = ""; } cur = null; };
  grid.addEventListener("pointermove", (e) => {
    const m = e.target.closest(".product__media");
    if (m !== cur) reset();
    if (!m) return;
    cur = m;
    const r = m.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    m.classList.add("is-tilting");
    m.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) translateZ(0)`;
    m.style.setProperty("--gx", `${x * 100}%`);
    m.style.setProperty("--gy", `${y * 100}%`);
  });
  grid.addEventListener("pointerleave", reset);
}
tiltGrid($("#productGrid"));
tiltGrid($("#accGrid"));

/* Search */
$("#searchOpen").addEventListener("click", () => {
  const bar = $("#searchBar");
  bar.classList.toggle("is-open");
  if (bar.classList.contains("is-open")) $("#searchInput").focus();
});
$("#searchInput").addEventListener("input", (e) => {
  query = fold(e.target.value.trim());
  setFilter("all");
  if (query) $("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- Categories (with subtle 3D tilt) ---------- */
function bindTilt(el) {
  if (isTouch) return;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.classList.add("is-tilting");
    el.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg)`;
    el.style.setProperty("--tx", (x - 0.5).toFixed(3));
    el.style.setProperty("--ty", (y - 0.5).toFixed(3));
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  });
  el.addEventListener("mouseleave", () => {
    el.classList.remove("is-tilting");
    el.style.transform = "";
    el.style.setProperty("--tx", 0);
    el.style.setProperty("--ty", 0);
  });
}
function renderCats() {
  $("#catGrid").innerHTML = CATS.map((c) => {
    const [title, sub] = t("cat_" + c.key);
    return `<article class="cat-card ${revealCls()}" data-cat="${c.key}" tabindex="0">
      <img src="${c.img}" alt="${title}" loading="lazy" />
      <div class="cat-card__label"><h3>${title}</h3><p>${sub}</p><span>${t("cat_cta")}</span></div>
    </article>`;
  }).join("");
  $$(".cat-card").forEach((card) => {
    const go = () => { setFilter(card.dataset.cat); $("#shop").scrollIntoView({ behavior: "smooth" }); };
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => e.key === "Enter" && go());
    bindTilt(card);
  });
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Help: size guide, shipping & returns, FAQ ---------- */
const HELP_TABS = ["size", "shipping", "faq"];
let helpTab = "size";
const sizeTable = (chart) => `<table class="size-table">
  <thead><tr><th>${t("sz_size")}</th><th>${t("sz_chest")}</th><th>${t("sz_length")}</th></tr></thead>
  <tbody>${Object.entries(chart).map(([s, [c, l]]) => `<tr><td>${s}</td><td>${c}</td><td>${l}</td></tr>`).join("")}</tbody></table>`;
function helpSize() {
  const rings = `<table class="size-table">
    <thead><tr><th>${t("sz_us")}</th><th>${t("sz_diam")}</th></tr></thead>
    <tbody>${Object.entries(RING_MM).map(([s, mm]) => `<tr><td>${s}</td><td>${mm} mm</td></tr>`).join("")}</tbody></table>`;
  return `<div class="help-grid">
    <div class="help-card"><h3>${t("sz_tees")}</h3>${sizeTable(SIZE_CHART.tees)}</div>
    <div class="help-card"><h3>${t("sz_polos")}</h3>${sizeTable(SIZE_CHART.polos)}</div>
    <div class="help-card"><h3>${t("sz_how")}</h3><p>${t("sz_how_p1")}</p><p>${t("sz_how_p2")}</p><p class="help-note">${t("sz_note")}</p></div>
    <div class="help-card"><h3>${t("sz_rings")}</h3>${rings}</div>
  </div>`;
}
function helpShipping() {
  const opts = DELIVERY.map((d) => `<li><div><strong>${d.name[lang]}</strong><span>${d.eta[lang]}</span></div>
    <div class="help-fee"><strong>${money(d.fee)}</strong>${d.freeOver ? `<span>${t("sh_free_over")(money(d.freeOver))}</span>` : ""}</div></li>`).join("");
  return `<div class="help-grid">
    <div class="help-card"><h3>${t("sh_delivery")}</h3><ul class="help-list">${opts}</ul><p>${t("sh_area_p")}</p></div>
    <div class="help-card"><h3>${t("sh_returns")}</h3><p>${t("sh_returns_p1")}</p><p>${t("sh_returns_p2")}</p>
      <a href="${WHATSAPP_LINK}" class="link-arrow" target="_blank" rel="noopener">${t("foot_wa")} →</a></div>
    <div class="help-card"><h3>${t("sh_pay")}</h3><p>${t("sh_pay_p")}</p></div>
    <div class="help-card"><h3>${t("sh_confirm")}</h3><p>${t("sh_confirm_p")}</p></div>
  </div>`;
}
function helpFaq() {
  const std = DELIVERY.find((d) => d.id === "standard") || DELIVERY[0];
  const exp = DELIVERY.find((d) => d.id === "express") || DELIVERY[DELIVERY.length - 1];
  return `<div class="faq">${t("faq").map(([q, a]) => `<details class="faq__item"><summary>${q}</summary>
    <p>${typeof a === "function" ? a(money(std.fee), money(std.freeOver || FREE_DELIVERY), money(exp.fee)) : a}</p></details>`).join("")}</div>`;
}
function renderHelp() {
  $("#helpTabs").innerHTML = HELP_TABS.map((k) => `<button class="tab ${k === helpTab ? "is-active" : ""}" type="button" data-help="${k}">${t("help_tab_" + k)}</button>`).join("");
  $("#helpBody").innerHTML = { size: helpSize, shipping: helpShipping, faq: helpFaq }[helpTab]();
}
$("#helpTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-help]"); if (b) { helpTab = b.dataset.help; renderHelp(); } });
$$("[data-help-link]").forEach((a) => a.addEventListener("click", () => { helpTab = a.dataset.helpLink; renderHelp(); }));

/* ---------- Cart ---------- */
function addToCart(id, ci = 0, size, qty = 1) {
  const p = byId(id);
  size = size || defSize(p);
  const line = cart.find((l) => l.id === id && l.ci === ci && l.size === size);
  line ? (line.qty += qty) : cart.push({ id, ci, size, qty });
  save(); renderCart();
  const cc = $("#cartCount"); cc.classList.remove("bump"); void cc.offsetWidth; cc.classList.add("bump");
  toast(t("added")(`${p.name[lang]} (${colorName(p.colors[ci])}${size === "OS" ? "" : ", " + size})`));
}

/* "Add" button feedback: Adding… → Added to cart ✓ → back to normal */
function flashAdd(btn, action, short = false) {
  const label = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add("is-busy");
  btn.textContent = t("adding");
  setTimeout(() => {
    action();
    btn.classList.remove("is-busy");
    btn.classList.add("is-added");
    btn.textContent = t(short ? "added_short" : "added_btn");
    setTimeout(() => { btn.innerHTML = label; btn.disabled = false; btn.classList.remove("is-added"); }, 1400);
  }, 450);
}

function renderCart() {
  const total = cartTotal(), saved = cartSavings();
  $("#cartCount").textContent = cartCount();
  $("#cartTotal").textContent = money(total);
  $("#cartSave").textContent = saved ? t("you_save")(money(saved)) : "";
  $("#checkoutBtn").classList.toggle("is-disabled", !cart.length);
  const left = FREE_DELIVERY - total;
  $("#shipMsg").innerHTML = left > 0 ? t("ship_left")(money(left)) : t("ship_done");
  $("#shipBar").style.width = Math.min(100, (total / FREE_DELIVERY) * 100) + "%";
  $("#cartItems").innerHTML = cart.length
    ? cart.map((l, i) => {
        const p = byId(l.id), c = p.colors[l.ci] || p.colors[0];
        return `<div class="cart-item">
          <div class="cart-item__img"><img src="${c.imgs[0]}" alt="" /></div>
          <div><h4>${p.name[lang]}</h4><small>${colorName(c)} · ${sizeText(l.size)}</small>
            <div class="qty"><button data-dec="${i}" aria-label="−">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="+">+</button></div></div>
          <div class="cart-item__right"><strong>${money(p.price * l.qty)}</strong><button class="cart-item__remove" data-rm="${i}">${t("remove")}</button></div>
        </div>`;
      }).join("")
    : `<div class="cart__empty"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><p>${t("cart_empty")}</p>${localStorage.getItem("step-orders") ? `<a href="checkout.html#orders" class="cart__orders">${t("foot_orders")}</a>` : ""}</div>`;
}

$("#cartItems").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.inc) cart[+b.dataset.inc].qty++;
  if (b.dataset.dec) { const l = cart[+b.dataset.dec]; l.qty--; if (!l.qty) cart.splice(+b.dataset.dec, 1); }
  if (b.dataset.rm) cart.splice(+b.dataset.rm, 1);
  save(); renderCart();
});

const openCart = () => { $("#cart").classList.add("is-open"); $("#overlay").classList.add("is-open"); };
const closeCart = () => { $("#cart").classList.remove("is-open"); $("#overlay").classList.remove("is-open"); };
$("#cartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);

/* WhatsApp order: product names stay in English so the shop always reads them the same way */
function orderText(lines) {
  const rows = lines.map(lineText);
  const total = lines.reduce((s, l) => s + l.qty * byId(l.id).price, 0);
  return [t("wa_hello"), ...rows, "", `${t("wa_total")}: ${money(total)}`, "", t("wa_name"), t("wa_area"), t("wa_pay")].join("\n");
}
$("#checkoutBtn").addEventListener("click", (e) => {
  if (!cart.length) { e.preventDefault(); toast(t("bag_empty")); }
});
$("#cartWa").addEventListener("click", () => {
  if (!cart.length) return toast(t("bag_empty"));
  sendOrder(orderText(cart));
});
$$(".js-wa").forEach((a) => {
  a.href = waLink(T.en.wa_ask);
  a.target = "_blank";
  a.rel = "noopener";
  a.addEventListener("click", () => (a.href = waLink(t("wa_ask"))));
});
$$(".js-insta, #instaLink").forEach((a) => { a.href = INSTAGRAM_URL; if (INSTAGRAM_URL !== "#") { a.target = "_blank"; a.rel = "noopener"; } });

/* ---------- Quick view ---------- */
const modal = { p: null, ci: 0, size: "M", img: 0, qty: 1 };
function renderModal() {
  const { p, ci, size, img } = modal, c = p.colors[ci];
  $("#modalCat").textContent = `${p.brand} · ${p.label[lang]}`;
  $("#modalTitle").textContent = p.name[lang];
  $("#modalPrice").innerHTML = priceHtml(p);
  $("#modalSave").textContent = p.was ? t("you_save")(money(p.was - p.price)) : "";
  $("#qtyVal").textContent = modal.qty;
  $("#modalDesc").textContent = p.desc[lang];
  $("#modalMedia").innerHTML = `
    <div class="gallery__main ${isAcc(p) ? "gallery__main--fit" : ""}"><img src="${c.imgs[img]}" alt="${p.name[lang]} — ${colorName(c)}" />
      ${c.imgs.length > 1 ? `
      <button class="slides__nav slides__nav--prev" data-mslide="-1" aria-label="${t("prev_photo")}">${ARROW("m15 6-6 6 6 6")}</button>
      <button class="slides__nav slides__nav--next" data-mslide="1" aria-label="${t("next_photo")}">${ARROW("m9 6 6 6-6 6")}</button>` : ""}</div>
    ${c.imgs.length > 1 ? `<div class="gallery__thumbs">${c.imgs.map((s, i) => `<button class="${i === img ? "is-active" : ""}" data-img="${i}"><img src="${s}" alt="" /></button>`).join("")}</div>` : ""}`;
  $("#modalColors").innerHTML = p.colors.map((x, i) => `<button class="swatch swatch--lg ${i === ci ? "is-active" : ""}" data-ci="${i}" style="background:${x.hex}" title="${colorName(x)}" aria-label="${colorName(x)}"></button>`).join("");
  $("#modalColorName").textContent = colorName(c);
  $("#modalSizes").innerHTML = sizesOf(p).map((s) => `<button class="${s === size ? "is-active" : ""}" data-size="${s}">${s === "OS" ? t("one_size") : s}</button>`).join("");
}
function openModal(id, ci = 0, img = 0) {
  const p = byId(id);
  Object.assign(modal, { p, ci, size: defSize(p), img: Math.min(img, p.colors[ci].imgs.length - 1), qty: 1 });
  renderModal();
  $("#modal").classList.add("is-open");
}
const closeModal = () => $("#modal").classList.remove("is-open");
function stepModalImg(dir) {
  const n = modal.p.colors[modal.ci].imgs.length;
  modal.img = (modal.img + dir + n) % n;
}
/* Swipe the quick-view photo on phones */
let swipeX = null;
$("#modalMedia").addEventListener("touchstart", (e) => { swipeX = e.touches[0].clientX; }, { passive: true });
$("#modalMedia").addEventListener("touchend", (e) => {
  if (swipeX === null) return;
  const dx = e.changedTouches[0].clientX - swipeX; swipeX = null;
  if (Math.abs(dx) < 40 || modal.p.colors[modal.ci].imgs.length < 2) return;
  stepModalImg((dx < 0 ? 1 : -1) * (isRtl() ? -1 : 1));
  renderModal();
});
$("#modal").addEventListener("click", (e) => {
  if (e.target.id === "modal") return closeModal();
  const b = e.target.closest("button"); if (!b) return;
  if (b.id === "qtyInc") modal.qty = Math.min(20, modal.qty + 1);
  else if (b.id === "qtyDec") modal.qty = Math.max(1, modal.qty - 1);
  else if (b.dataset.img) modal.img = +b.dataset.img;
  else if (b.dataset.mslide) stepModalImg(+b.dataset.mslide);
  else if (b.dataset.ci) { modal.ci = +b.dataset.ci; modal.img = 0; }
  else if (b.dataset.size) modal.size = b.dataset.size;
  else return;
  renderModal();
});
$("#modalAdd").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  if (btn.disabled) return;
  const { p, ci, size, qty } = modal;
  flashAdd(btn, () => addToCart(p.id, ci, size, qty));
  setTimeout(() => { closeModal(); openCart(); }, 1300);
});
$("#modalBuy").addEventListener("click", () => {
  addToCart(modal.p.id, modal.ci, modal.size, modal.qty);
  location.href = "checkout.html";
});
$("#modalWa").addEventListener("click", () => sendOrder(orderText([{ id: modal.p.id, ci: modal.ci, size: modal.size, qty: modal.qty }])));
$("#modalClose").addEventListener("click", closeModal);

/* ---------- Mobile menu ---------- */
const menu = $("#mobileMenu");
$("#menuOpen").addEventListener("click", () => menu.classList.add("is-open"));
$("#menuClose").addEventListener("click", () => menu.classList.remove("is-open"));
$$("a", menu).forEach((a) => a.addEventListener("click", () => menu.classList.remove("is-open")));

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeCart(); closeModal(); menu.classList.remove("is-open");
});

/* ---------- Header on scroll ---------- */
// border after a few px; hide when scrolling down, come back when scrolling up; reading-progress line
const headerEl = $("#header"), progressEl = $("#progress");
let lastY = scrollY, scrollTick = false;
function onScroll() {
  scrollTick = false;
  const y = scrollY;
  headerEl.classList.toggle("is-scrolled", y > 10);
  if (Math.abs(y - lastY) > 6) {
    const busy = $("#searchBar").classList.contains("is-open");
    headerEl.classList.toggle("is-hidden", y > lastY && y > 500 && !busy);
    lastY = y;
  }
  if (y < 500) headerEl.classList.remove("is-hidden");
  const max = document.documentElement.scrollHeight - innerHeight;
  progressEl.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  storyParallax();
}
addEventListener("scroll", () => { if (!scrollTick) { scrollTick = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* Story photo drifts slower than the page */
const storyImg = $(".story__img img");
function storyParallax() {
  if (reduceMotion || !storyImg) return;
  const r = storyImg.parentElement.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1 .. 1 across the screen
  storyImg.style.translate = `0 ${(p * -48).toFixed(1)}px`;
}

/* Headings: each word rises out of its own mask when the block comes into view */
function splitWords(root) {
  if (root.querySelector(".w") || !root.closest(".reveal, .hero")) return;
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(part); return; }
        const w = document.createElement("span"), inner = document.createElement("span");
        w.className = "w"; inner.textContent = part; inner.style.setProperty("--i", i++);
        w.append(inner); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
  });
  walk(root);
}
const splitTitles = () => $$(".section__title, .hero__title").forEach(splitWords);



/* ---------- Newsletter ---------- */
$("#newsForm").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast(t("subscribed")); });

/* ---------- Language switch ---------- */
function renderAll() {
  applyStatic();
  splitTitles();
  renderTabs();
  renderAccTabs();
  renderProducts();
  renderCats();
  renderHelp();
  renderCart();
  if ($("#modal").classList.contains("is-open")) renderModal();
}
$("#langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("step-lang", lang);
  renderAll();
});

/* ---------- Reveal on scroll ---------- */
renderAll();
firstRender = false;
// Elements that start fully clipped (clip-path) never count as visible to IntersectionObserver,
// so for those we watch their parent and reveal them through this map.
const revealFor = new Map();
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    (revealFor.get(en.target) || [en.target]).forEach((el) => {
      el.classList.add("is-in");
      setTimeout(() => (el.style.transitionDelay = ""), 1300);
    });
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });
// trust icons draw themselves in: prepare each stroke as a dash the length of the line
$$(".trust__item svg *").forEach((el) => {
  if (!el.getTotalLength) return;
  const len = Math.ceil(el.getTotalLength()) + 1;
  el.style.strokeDasharray = len;
  el.style.strokeDashoffset = len;
});
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 90 + "ms";
  const target = el.matches(".cat-card, .story__img") ? el.parentElement : el;
  if (!revealFor.has(target)) { revealFor.set(target, []); io.observe(target); }
  revealFor.get(target).push(el);
});

/* Intro curtain: logo, then the white panel lifts and the hero plays in */
/* Always open on the hero. Only an explicit ?to=<section> (sent by the checkout page) starts lower down. */
const startSection = (() => {
  const id = new URLSearchParams(location.search).get("to");
  return id && document.getElementById(id);
})();
function placeStart() {
  if (startSection) {
    startSection.scrollIntoView({ block: "start", behavior: "instant" });
    history.replaceState(null, "", location.pathname); // so a reload goes back to the hero
  } else scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("load", placeStart, { once: true });

(function runIntro() {
  const intro = $("#intro");
  const ready = () => document.documentElement.classList.add("is-ready");
  if (!intro) { ready(); return; }
  const start = performance.now();
  let done = false;
  const lift = () => {
    if (done) return;
    done = true;
    setTimeout(() => {
      if (!startSection) scrollTo({ top: 0, behavior: "instant" }); // the curtain lifts onto the hero
      intro.classList.add("is-done");
      ready();
      try { sessionStorage.setItem("step-intro", "1"); } catch (e) {}
      setTimeout(() => intro.remove(), 1100);
    }, Math.max(0, 1150 - (performance.now() - start)));
  };
  if (document.readyState === "complete") lift();
  else { addEventListener("load", lift, { once: true }); setTimeout(lift, 2600); } // don't wait forever on slow images
})();
onScroll();

$("#year").textContent = new Date().getFullYear();
if (location.hash === "#bag") { history.replaceState(null, "", location.pathname); openCart(); }

// in-page links scroll smoothly without writing the #section into the address bar
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const id = a.getAttribute("href").slice(1);
  if (!id || id === "top") { e.preventDefault(); scrollTo({ top: 0 }); return; }
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ block: "start" });
});
