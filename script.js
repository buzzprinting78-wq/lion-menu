const DATA = [
  ["كريب اللحوم","سوسيس 110|كفتة 110|هوت دوج 105|سجق بلدي 115|برجر 105|بطاطس 80"],
  ["كريب الفراخ","كرانشي 130|زنجر 130|بانيه فريش 135|كوردن بلو فريش 115|شاورما فراخ فريش 135|شيش طاووق فريش 135|بانيه حلواني 115"],
  ["ساندوتشات الفراخ","كرانشي 90|زنجر 95|بانيه فريش 100|كوردن بلو فريش 95|شاورما فراخ 100|شيش طاووق 100|بانيه حلواني 75|بطاطس 65"],
  ["الميكسات","ميكس فراخ 140|ميكس لحوم 145|ميكس ليث 140|ميكس شيف 145"],
  ["ساندوتشات اللحوم","سوسيس 85|كفتة 90|سجق بلدي 95|برجر 90"],
  ["البطاطس","بوم فريت 35|فريسكس 45|تشيز فرايز 50|تكساس فرايز 70|سويت شيلي فرايز 70|تشيكن فرايز 80"],
  ["إضافات وأكسترا","علبة صوص 15|مخلل 5|كاتشب ظرف 2|كونو 30|إضافة جبنة 15|إضافة بطاطس 20|إضافة فراخ / لحم 25"]
];
const items = DATA.flatMap(([cat, list]) => list.split("|").map(s => {
  const at = s.lastIndexOf(" ");
  const name = s.slice(0, at);
  return { id: cat + ":" + name, cat, name, price: +s.slice(at + 1) };
}));
const $ = id => document.getElementById(id);
const ar = n => n.toLocaleString("ar-EG");
const norm = s => s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
let cart = {}, active = "الكل";
try { cart = JSON.parse(localStorage.getItem("lion-cart")) || {}; } catch {}

function renderMenu() {
  const q = norm($("search").value);
  const html = DATA.map(([cat]) => {
    if (active !== "الكل" && active !== cat) return "";
    const rows = items.filter(x => x.cat === cat && norm(x.name + " " + cat).includes(q));
    if (!rows.length) return "";
    return `<section><h2>${cat}</h2>` + rows.map(x => `
      <div class="item"><span>${x.name}</span><i></i><b>${ar(x.price)}</b>
      <button class="add ${cart[x.id] ? "on" : ""}" data-id="${x.id}" aria-label="أضف ${x.name}">${cart[x.id] ? ar(cart[x.id]) : "+"}</button></div>`).join("") + "</section>";
  }).join("");
  $("menu").innerHTML = html || '<p class="empty">مفيش صنف بالاسم ده. جرّب كلمة تانية أو اختار «الكل».</p>';
}

function renderCart() {
  const chosen = items.filter(x => cart[x.id]);
  const total = chosen.reduce((t, x) => t + x.price * cart[x.id], 0);
  const count = chosen.reduce((t, x) => t + cart[x.id], 0);
  $("bar").hidden = !count;
  $("bar").textContent = `عرض الطلب (${ar(count)}) — ${ar(total)} جنيه`;
  $("lines").innerHTML = chosen.map(x => `<li><span>${x.name}<br><small>${x.cat}</small></span>
    <button data-id="${x.id}" data-d="-1" aria-label="قلل">−</button><span>${ar(cart[x.id])}</span>
    <button data-id="${x.id}" data-d="1" aria-label="زود">+</button></li>`).join("") || "<li>لسه ما اخترتش حاجة.</li>";
  $("total").textContent = `الإجمالي: ${ar(total)} جنيه (من غير التوصيل)`;
  const msg = ["طلب جديد من المنيو:", ...chosen.map(x => `${cart[x.id]} × ${x.name} (${x.cat})`), `الإجمالي: ${total} جنيه`, $("note").value].join("\n");
  $("wa").href = "https://wa.me/201038300320?text=" + encodeURIComponent(msg);
  $("wa").hidden = !count;
}

function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] < 1) delete cart[id];
  try { localStorage.setItem("lion-cart", JSON.stringify(cart)); } catch {}
  renderMenu(); renderCart();
}

$("tabs").innerHTML = ["الكل", ...DATA.map(d => d[0])].map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join("");
$("tabs").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  active = b.textContent;
  [...$("tabs").children].forEach(x => x.setAttribute("aria-pressed", x === b));
  renderMenu();
};
$("menu").onclick = e => { const b = e.target.closest(".add"); if (b) change(b.dataset.id, 1); };
$("lines").onclick = e => { const b = e.target.closest("button"); if (b) change(b.dataset.id, +b.dataset.d); };
$("search").oninput = renderMenu;
$("note").oninput = renderCart;
$("bar").onclick = () => $("cart").showModal();
$("close").onclick = () => $("cart").close();
renderMenu(); renderCart();
