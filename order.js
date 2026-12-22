const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
document.body.insertAdjacentHTML("beforeend", `
<button id="basket" aria-label="السلة"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h18l-2 12H5zM8 8a4 5 0 018 0"/></svg><span id="count"></span></button>
<dialog id="checkout"><div class="head"><h2>بيانات الأوردر</h2><button type="button" id="back">رجوع</button></div>
<form id="form">
<label>الاسم<input name="name" required autocomplete="name"></label>
<label>رقم الموبايل<input name="phone" type="tel" required autocomplete="tel"></label>
<label>طريقة الاستلام<select name="type"><option>توصيل</option><option>استلام من المطعم</option></select></label>
<label id="addr">العنوان بالتفصيل<textarea name="address" rows="2" required></textarea></label>
<label>ملاحظات (اختياري)<textarea name="notes" rows="2" placeholder="مثلاً: من غير مخلل"></textarea></label>
<button class="btn">تأكيد البيانات</button></form></dialog>
<dialog id="receipt"></dialog>`);
$("total").insertAdjacentHTML("afterend", '<button class="btn" id="go">إتمام الطلب</button><button class="btn line" id="last">اعرض آخر إيصال</button>');

const baseCart = renderCart;
renderCart = () => {
  baseCart();
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  $("count").textContent = n ? ar(n) : "";
  $("go").hidden = !n;
  $("total").hidden = !n;
  if (!n) $("lines").innerHTML = "<li>سلتك فاضية لسه. اختار من المنيو ودوس على علامة +</li>";
  let last = null;
  try { last = localStorage.getItem("lion-last"); } catch {}
  $("last").hidden = !!n || !last;
};

function showReceipt(o) {
  const rows = o.lines.map(l => `<div class="row"><span>${ar(l.q)} × ${esc(l.name)}<br><small>${esc(l.cat)}</small></span><b>${ar(l.q * l.price)}</b></div>`).join("");
  const msg = [`أوردر رقم ${o.id}`, ...o.lines.map(l => `${l.q} × ${l.name} (${l.cat}) = ${l.q * l.price}`), `الإجمالي: ${o.total} جنيه (من غير التوصيل)`, `الاسم: ${o.name}`, `الموبايل: ${o.phone}`, `الاستلام: ${o.type}`, o.address && `العنوان: ${o.address}`, o.notes && `ملاحظات: ${o.notes}`].filter(Boolean).join("\n");
  $("receipt").innerHTML = `<h2>إيصال طلبك</h2><p class="num">${esc(o.id)}</p><p>${esc(o.date)}</p>${rows}
  <div class="row"><b>الإجمالي</b><b>${ar(o.total)} جنيه</b></div><p><small>مصاريف التوصيل مش محسوبة.</small></p>
  <p>${esc(o.name)}، ${esc(o.phone)}<br>${esc(o.type)} ${esc(o.address)}<br>${esc(o.notes)}</p>
  <p><b>فاضل خطوة: ابعت الطلب على واتساب عشان يوصل للمطعم.</b></p>
  <a class="btn" target="_blank" rel="noopener" href="https://wa.me/201038300320?text=${encodeURIComponent(msg)}">ابعت الطلب على واتساب</a>
  <button class="btn line" onclick="print()">اطبع أو احفظ الإيصال</button>
  <button class="btn line" onclick="this.closest('dialog').close()">إغلاق</button>`;
  $("receipt").showModal();
}

$("basket").onclick = () => { renderCart(); $("cart").showModal(); };
$("go").onclick = () => { $("cart").close(); $("checkout").showModal(); };
$("back").onclick = () => { $("checkout").close(); $("cart").showModal(); };
$("last").onclick = () => { $("cart").close(); showReceipt(JSON.parse(localStorage.getItem("lion-last"))); };
const form = $("form");
form.elements.type.onchange = e => {
  const delivery = e.target.value === "توصيل";
  $("addr").hidden = !delivery;
  form.elements.address.required = delivery;
};
form.elements.phone.oninput = e => e.target.setCustomValidity("");
form.onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const phone = f.phone.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\s/g, "");
  if (!/^01[0125]\d{8}$/.test(phone)) {
    form.elements.phone.setCustomValidity("اكتب رقم موبايل صحيح من ١١ رقم");
    form.reportValidity();
    return;
  }
  const lines = items.filter(x => cart[x.id]).map(x => ({ name: x.name, cat: x.cat, price: x.price, q: cart[x.id] }));
  if (!lines.length) return;
  const now = new Date();
  const order = { ...f, phone, address: f.type === "توصيل" ? f.address : "", lines,
    total: lines.reduce((t, l) => t + l.q * l.price, 0),
    date: now.toLocaleString("ar-EG"),
    id: "LN-" + now.getTime().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 5).toUpperCase() };
  try { localStorage.setItem("lion-last", JSON.stringify(order)); localStorage.removeItem("lion-cart"); } catch {}
  cart = {};
  renderMenu(); renderCart();
  form.reset(); $("addr").hidden = false; form.elements.address.required = true;
  $("checkout").close();
  showReceipt(order);
};
renderCart();
