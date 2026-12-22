const icon = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONS = {
  crepe: icon("M11 16L24 44 37 16M9 16q4-9 10-4 5-10 11-1 7-4 9 5zM15 24l15 8M33 24l-14 14"),
  mix: icon("M6 24h36c-2 11-9 17-18 17S8 35 6 24zM13 24c0-8 9-9 11-3 2-8 12-6 11 3M17 8q-3 3 0 6M27 6q-3 3 0 7"),
  sandwich: icon("M7 20C9 4 39 4 41 20zM6 26q5-4 9 0t9 0 9 0 9 0M8 31h32M7 36h34q-1 6-7 6H14q-6 0-7-6M18 13h.1M27 11h.1M32 15h.1"),
  fries: icon("M12 21q12 8 24 0l-4 22H16zM16 22L13 8l5-1 3 17M22 24V5h5v19M29 23l3-17 5 2-4 14")
};
const header = document.querySelector("header");
const logo = header.querySelector("svg").outerHTML.replace(/#071563/g, "#fff");
const picks = ["ميكس ليث ١٤٠", "كريب زنجر ١٣٠", "ساندوتش كرانشي ٩٠", "تشيز فرايز ٥٠", "كريب كفتة ١١٠"].map(t => `<span dir="rtl">${t}</span>`).join("");
header.innerHTML = `<div class="intro">${logo}<h1><b>ليث</b>كافيه ومطعم</h1><p>كريب وساندوتشات وبطاطس، اختار وابعت طلبك.</p>
<div class="actions"><a href="#menu">اطلب دلوقتي</a><a href="tel:01038300320">كلّمنا</a></div><p class="slogan">ليث؟ لأن السلام ينبتُ من القوة</p></div>
<div class="ticker" dir="ltr" aria-hidden="true"><div>${picks}${picks}</div></div>`;

const cats = document.createElement("div");
cats.className = "cats";
cats.innerHTML = [["crepe","كريب الفراخ","الكريب"],["mix","الميكسات","الميكسات"],["sandwich","ساندوتشات الفراخ","الساندوتشات"],["fries","البطاطس","البطاطس"]].map(([i, c, label]) => `<button data-cat="${c}">${ICONS[i]}<span>${label}</span></button>`).join("");
document.querySelector(".tiles").after(cats);
cats.onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  [...$("tabs").children].find(t => t.textContent === b.dataset.cat).click();
  $("menu").scrollIntoView();
};
document.body.insertAdjacentHTML("beforeend", '<div id="progress"></div><button id="up" aria-label="ارجع لفوق" hidden>↑</button>');
$("up").onclick = () => scrollTo({ top: 0 });
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("up").hidden = scrollY < 600;
}, { passive: true });
$("menu").addEventListener("click", e => {
  if (e.target.closest(".add")) $("bar").animate([{ transform: "scale(1.07)" }, { transform: "scale(1)" }], 250);
});
