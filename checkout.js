/* =========================================================
   STEP Clothing — checkout page (needs store.js loaded first)
   Orders are sent to the shop on WhatsApp; nothing is charged online.
   ========================================================= */

const INFO_KEY = "step-checkout-info"; // remembers the customer's details on their own device
const ORDER_KEY = "step-last-order";
const ORDERS_KEY = "step-orders"; // every order placed on this device, newest first
const state = { delivery: DELIVERY[0].id, code: "", pct: 0 };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const val = (sel) => $(sel).value.trim();
const optById = (id) => DELIVERY.find((d) => d.id === id) || DELIVERY[0];
const feeFor = (opt, subtotal) => (opt.freeOver && subtotal >= opt.freeOver ? 0 : opt.fee);

function totals() {
  const subtotal = cartTotal();
  const discount = Math.round((subtotal * state.pct) / 100);
  const delivery = feeFor(optById(state.delivery), subtotal);
  return { subtotal, discount, delivery, saved: cartSavings() + discount, total: subtotal - discount + delivery };
}

/* ---------- Summary (right column) ---------- */
function itemsHtml(lines) {
  return lines.map((l) => {
    const p = byId(l.id); if (!p) return "";
    const c = p.colors[l.ci] || p.colors[0];
    return `<div class="co-item">
      <div class="co-item__img"><img src="${c.imgs[0]}" alt="" /><span class="co-item__qty">${l.qty}</span></div>
      <div class="co-item__info"><p>${p.name[lang]}</p><small>${colorName(c)} · ${sizeText(l.size)}</small></div>
      <div class="co-item__price">${p.was ? `<s>${money(p.was * l.qty)}</s>` : ""}<span>${money(p.price * l.qty)}</span></div>
    </div>`;
  }).join("");
}

function totalsHtml(tt, code, deliveryId) {
  const opt = optById(deliveryId);
  return `
    <div><dt>${t("cart_sub")}</dt><dd>${money(tt.subtotal)}</dd></div>
    ${tt.discount ? `<div class="is-accent"><dt>${t("co_discount")} <span class="co-tag">${esc(code)}</span></dt><dd>−${money(tt.discount)}</dd></div>` : ""}
    <div><dt>${t("co_delivery")} <small>${opt.name[lang]}</small></dt><dd>${tt.delivery ? money(tt.delivery) : t("co_free")}</dd></div>
    <div class="co-totals__grand"><dt>${t("co_total")}</dt><dd>${money(tt.total)}</dd></div>
    ${tt.saved ? `<div class="co-totals__save"><dt>${t("co_savings")}</dt><dd>${money(tt.saved)}</dd></div>` : ""}`;
}

function renderSummary() {
  const tt = totals();
  $("#coItems").innerHTML = itemsHtml(cart);
  $("#coTotals").innerHTML = totalsHtml(tt, state.code, state.delivery);
  $("#toggleTotal").textContent = money(tt.total);
  $("#placeTotal").textContent = money(tt.total);
  $("#codeForm").hidden = !Object.keys(DISCOUNT_CODES).length;
}

/* ---------- Form pieces that depend on language ---------- */
function renderAreas() {
  const sel = $("#fArea"), cur = sel.value;
  sel.innerHTML = `<option value="">${t("co_area_ph")}</option>` +
    AREAS.map(([en, ar]) => `<option value="${en}">${lang === "ar" ? ar : en}</option>`).join("");
  sel.value = cur;
}

const allowed = (d) => !d.areas || !$("#fArea").value || d.areas.includes($("#fArea").value);

function renderDelivery() {
  const sub = cartTotal();
  if (!allowed(optById(state.delivery))) state.delivery = DELIVERY.find(allowed).id;
  $("#deliveryList").innerHTML = DELIVERY.map((d) => {
    const fee = feeFor(d, sub), ok = allowed(d);
    return `<label class="choice ${d.id === state.delivery ? "is-checked" : ""} ${ok ? "" : "is-disabled"}">
      <input type="radio" name="delivery" value="${d.id}" ${d.id === state.delivery ? "checked" : ""} ${ok ? "" : "disabled"} />
      <span class="choice__body"><strong>${d.name[lang]}</strong><small>${d.eta[lang]}</small></span>
      <span class="choice__price">${fee ? money(fee) : t("co_free")}</span>
    </label>`;
  }).join("");
}

$("#fArea").addEventListener("change", () => { renderDelivery(); renderSummary(); });
$("#deliveryList").addEventListener("change", (e) => {
  state.delivery = e.target.value;
  renderDelivery();
  renderSummary();
});

/* ---------- Discount code ---------- */
$("#codeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = val("#fCode").toUpperCase();
  const pct = DISCOUNT_CODES[code];
  if (pct) { Object.assign(state, { code, pct }); $("#codeErr").textContent = ""; }
  else { Object.assign(state, { code: "", pct: 0 }); $("#codeErr").textContent = t("co_bad_code"); }
  renderSummary();
});

/* ---------- Mobile summary toggle ---------- */
$("#summaryToggle").addEventListener("click", () => {
  const open = $("#coSide").classList.toggle("is-open");
  $("#summaryToggle").setAttribute("aria-expanded", open);
  $("#summaryToggle").classList.toggle("is-open", open);
  $("#toggleText").textContent = t(open ? "co_hide" : "co_show");
});

/* ---------- Validation ---------- */
$("#fPhone").addEventListener("input", (e) => (e.target.value = e.target.value.replace(/\D/g, "").slice(0, 8)));
$("#coForm").addEventListener("input", (e) => {
  const f = e.target.closest(".field");
  if (f && f.classList.contains("has-error")) { f.classList.remove("has-error"); $(".field__err", f).textContent = ""; }
});

function validate() {
  const e = {};
  if (!/^[3567]\d{7}$/.test(val("#fPhone"))) e.phone = t("err_phone");
  const email = val("#fEmail");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t("err_email");
  if (!val("#fFirst")) e.first = t("err_first");
  if (!val("#fLast")) e.last = t("err_last");
  if (!val("#fArea")) e.area = t("err_area");
  if (!val("#fAddress")) e.address = t("err_address");
  $$("[data-err]").forEach((el) => {
    const msg = e[el.dataset.err] || "";
    el.textContent = msg;
    el.closest(".field").classList.toggle("has-error", !!msg);
  });
  const first = $(".field.has-error input, .field.has-error select");
  if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: "smooth", block: "center" }); }
  return !first;
}

/* ---------- Order message for WhatsApp ---------- */
function orderMessage(o) {
  const c = o.customer, tt = o.totals, opt = optById(o.delivery);
  return [
    t("ot_new")(o.no), "",
    ...o.lines.filter((l) => byId(l.id)).map(lineText), "",
    `${t("cart_sub")}: ${money(tt.subtotal)}`,
    tt.discount ? `${t("co_discount")} (${o.code}): −${money(tt.discount)}` : null,
    `${t("co_delivery")} (${opt.name[lang]}): ${tt.delivery ? money(tt.delivery) : t("co_free")}`,
    `${t("co_total")}: ${money(tt.total)}`,
    `${t("co_payment")}: ${t("co_cod")}`, "",
    `${t("ot_name")}: ${c.first} ${c.last}`,
    `${t("ot_mobile")}: +974 ${c.phone}`,
    c.email ? `${t("ot_email")}: ${c.email}` : null,
    `${t("ot_area")}: ${areaName(c.area)}`,
    `${t("ot_address")}: ${c.address}`,
    c.apt ? `${t("ot_apt")}: ${c.apt}` : null,
    c.maps ? `${t("ot_location")}: ${c.maps}` : null,
    c.note ? `${t("ot_note")}: ${c.note}` : null,
  ].filter((x) => x !== null).join("\n");
}

/* ---------- Place order ---------- */
$("#coForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!cart.length || !validate()) return;
  const customer = {
    phone: val("#fPhone"), email: val("#fEmail"), first: val("#fFirst"), last: val("#fLast"),
    area: val("#fArea"), address: val("#fAddress"), apt: val("#fApt"), maps: val("#fMaps"), note: val("#fNote"),
  };
  const order = {
    no: "STEP-" + Date.now().toString(36).toUpperCase().slice(-6),
    date: new Date().toISOString(),
    customer, lines: cart.map((l) => ({ ...l })),
    delivery: state.delivery, code: state.code, totals: totals(),
  };
  const { note, ...remember } = customer;
  localStorage.setItem(INFO_KEY, JSON.stringify(remember));
  localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  storeOrder(order);
  cart = []; save();
  history.replaceState(null, "", "#order=" + order.no); // coming back from WhatsApp lands on this order
  renderDone(order, true);
  scrollTo({ top: 0 });
  sendOrder(orderMessage(order)); // opens WhatsApp with the order typed in (and keeps a copy)
});

/* ---------- Confirmation ---------- */
/* ---------- Saved orders ---------- */
function loadOrders() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch { list = []; }
  if (!list.length && lastOrder()) list = [lastOrder()]; // orders placed before the list existed
  return list;
}
function storeOrder(o) {
  const list = [o, ...loadOrders().filter((x) => x.no !== o.no)].slice(0, 30);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}
const findOrder = (no) => loadOrders().find((o) => o.no === no);
const fmtDate = (iso) => new Date(iso).toLocaleString(lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB",
  { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

/* Put an old order's items back in the bag and open checkout with them */
function orderAgain(o) {
  o.lines.forEach((l) => {
    if (!byId(l.id)) return;
    const same = cart.find((x) => x.id === l.id && x.ci === l.ci && x.size === l.size);
    same ? (same.qty += l.qty) : cart.push({ id: l.id, ci: l.ci, size: l.size, qty: l.qty });
  });
  save();
  location.href = "checkout.html";
}

/* ---------- Confirmation (fresh = just placed) ---------- */
function nextSteps(o) {
  const opt = optById(o.delivery);
  const steps = [
    [t("next_send_t"), t("next_send_d")],
    [t("next_confirm_t"), t("next_confirm_d")],
    [t("next_deliver_t"), `${opt.name[lang]}: ${opt.eta[lang]}`],
    [t("next_pay_t"), t("next_pay_d")(money(o.totals.total))],
  ];
  return `<div class="co-card co-next">
      <h3>${t("done_next")}</h3>
      <ol class="co-steps">${steps.map(([h, p], i) => `
        <li class="${i === 0 ? "is-now" : ""}"><span class="co-steps__n">${i + 1}</span><div><strong>${h}</strong><p>${p}</p></div></li>`).join("")}
      </ol>
    </div>`;
}

function renderDone(o, fresh = false) {
  const c = o.customer, opt = optById(o.delivery);
  $("#summaryToggle").hidden = true;
  $("#coGrid").className = "co-grid co-grid--done";
  $("#coGrid").innerHTML = `
    <section class="co-done">
      <div class="co-done__head">
        <span class="co-done__check"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></span>
        <div><p class="eyebrow">${t("done_order")(o.no)} · ${fmtDate(o.date)}</p><h1>${t("done_thanks")(esc(c.first))}</h1></div>
      </div>
      ${fresh ? `<div class="co-alert">${t(WHATSAPP_NUMBER ? "done_step_prefilled" : "done_step")}</div>` : ""}
      <button class="btn btn--wa btn--block" id="resendBtn" type="button">
        <svg viewBox="0 0 32 32"><path fill="currentColor" stroke="none" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3z"/></svg>
        <span>${t("done_send")}</span>
      </button>
      <div class="co-done__actions">
        <button class="btn btn--outline" id="copyBtn" type="button">${t("done_copy")}</button>
        <a class="btn btn--outline" href="#orders">${t("done_orders")}</a>
      </div>
      ${nextSteps(o)}
      <div class="co-card">
        <h3>${t("done_details")}</h3>
        <div class="co-card__grid">
          <div><h4>${t("co_contact")}</h4><p><span dir="ltr">+974 ${esc(c.phone)}</span>${c.email ? `<br>${esc(c.email)}` : ""}</p></div>
          <div><h4>${t("co_ship")}</h4><p>${esc(c.first)} ${esc(c.last)}<br>${esc(c.address)}${c.apt ? `<br>${esc(c.apt)}` : ""}<br>${areaName(c.area)}, ${t("co_qatar")}</p></div>
          <div><h4>${t("co_method")}</h4><p>${opt.name[lang]}<br><small>${opt.eta[lang]}</small></p></div>
          <div><h4>${t("co_payment")}</h4><p>${t("co_cod")}<br><strong>${money(o.totals.total)}</strong></p></div>
        </div>
        <div class="co-items">${itemsHtml(o.lines)}</div>
        <dl class="co-totals">${totalsHtml(o.totals, o.code, o.delivery)}</dl>
      </div>
      <p class="co-done__help">${t("done_help")(`<a href="${waLink(t("done_help_msg")(o.no))}" target="_blank" rel="noopener">${t("done_help_link")}</a>`)}</p>
      <a href="index.html" class="btn btn--dark co-done__continue">${t("co_continue")}</a>
    </section>`;
  $("#resendBtn").addEventListener("click", () => sendOrder(orderMessage(o)));
  $("#copyBtn").addEventListener("click", () => { copyText(orderMessage(o)); toast(t("done_copied")); });
}

/* ---------- My orders ---------- */
function orderRow(o) {
  const lines = o.lines.filter((l) => byId(l.id));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const thumbs = lines.slice(0, 4).map((l) => { const p = byId(l.id); return `<img src="${(p.colors[l.ci] || p.colors[0]).imgs[0]}" alt="" />`; }).join("");
  return `<article class="co-order">
      <div class="co-order__thumbs">${thumbs}</div>
      <div class="co-order__info"><strong><bdi>${esc(o.no)}</bdi></strong><small>${fmtDate(o.date)} · ${t("orders_items")(count)}</small></div>
      <strong class="co-order__total">${money(o.totals.total)}</strong>
      <div class="co-order__actions">
        <a class="btn btn--outline" href="#order=${encodeURIComponent(o.no)}">${t("orders_view")}</a>
        ${count ? `<button class="btn btn--dark" type="button" data-again="${esc(o.no)}">${t("orders_again")}</button>` : ""}
      </div>
    </article>`;
}

function renderOrders() {
  const list = loadOrders();
  $("#summaryToggle").hidden = true;
  $("#coGrid").className = "co-grid co-grid--done";
  $("#coGrid").innerHTML = `
    <section class="co-done co-orders">
      <h1 class="co-orders__title">${t("orders_title")}</h1>
      ${list.length
        ? `<p class="co-orders__sub">${t("orders_sub")}</p><div class="co-orders__list">${list.map(orderRow).join("")}</div>`
        : `<div class="co-empty"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><p>${t("orders_empty")}</p></div>`}
      <a href="index.html" class="btn btn--dark co-done__continue">${t("co_continue")}</a>
    </section>`;
  $$("[data-again]").forEach((b) => b.addEventListener("click", () => orderAgain(findOrder(b.dataset.again))));
}

function renderEmpty() {
  $("#summaryToggle").hidden = true;
  $("#coGrid").className = "co-grid co-grid--done";
  $("#coGrid").innerHTML = `<section class="co-empty">
      <svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
      <p>${t("co_empty")}</p>
      <a href="index.html?to=shop" class="btn btn--dark">${t("co_continue")}</a>
    </section>`;
}

/* ---------- Page state + language ---------- */
function lastOrder() {
  try { return JSON.parse(localStorage.getItem(ORDER_KEY)); } catch { return null; }
}

function render() {
  applyStatic();
  document.title = t("co_doc");
  const view = decodeURIComponent(location.hash.slice(1));
  if (view === "orders") return renderOrders();
  if (view.startsWith("order=") && findOrder(view.slice(6))) return renderDone(findOrder(view.slice(6)));
  if (view === "done" && loadOrders().length) return renderDone(loadOrders()[0]);
  if (!cart.length) return renderEmpty();
  renderAreas();
  renderDelivery();
  renderSummary();
  $("#toggleText").textContent = t($("#coSide").classList.contains("is-open") ? "co_hide" : "co_show");
}

// moving between the form, an order and My orders: start that view fresh
addEventListener("hashchange", () => location.reload());

$("#langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("step-lang", lang);
  render();
});

render();

/* Prefill details saved from a previous order on this device */
try {
  const info = JSON.parse(localStorage.getItem(INFO_KEY) || "null");
  if (info && $("#fPhone")) {
    const map = { phone: "#fPhone", email: "#fEmail", first: "#fFirst", last: "#fLast", area: "#fArea", address: "#fAddress", apt: "#fApt", maps: "#fMaps" };
    Object.entries(map).forEach(([k, sel]) => { if (info[k]) $(sel).value = info[k]; });
    renderDelivery(); renderSummary();
  }
} catch { /* ignore */ }
