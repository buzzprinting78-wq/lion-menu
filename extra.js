// صور حقيقية: ارفع hero.jpg و crepe.jpg و sandwich.jpg و fries.jpg في فولدر images وهتظهر مكان الرسومات
const draw = body => `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
const ART = {
  crepe: draw('<path fill="#e9b256" d="M20 30Q50 14 80 30L50 92Z"/><path fill="#4f8a3c" d="M24 31q8-14 16-4 9-15 19-1 11-9 17 5z"/><circle cx="40" cy="27" r="6" fill="#c8432c"/><circle cx="60" cy="26" r="7" fill="#a5552a"/><path fill="#1d3a9e" d="M32 54h36L50 92Z"/>'),
  sandwich: draw('<path fill="#d99a45" d="M14 46Q18 20 50 20t36 26z"/><path fill="#4f8a3c" d="M12 48h76l-8 9-10-6-10 7-11-7-11 7-10-6-10 5z"/><rect x="15" y="57" width="70" height="12" rx="6" fill="#7a3b22"/><path fill="#f4c542" d="M18 57h64L66 66l-8-7z"/><path fill="#d99a45" d="M15 71h70q-2 11-14 11H29q-12 0-14-11z"/>'),
  fries: draw('<g stroke="#f2bd3d" stroke-width="7"><path d="M32 60L25 22M42 58L39 15M50 58V22M59 58l5-43M68 60l9-35"/></g><path fill="#1d3a9e" d="M24 45q26 16 52 0l-8 44H32z"/><path fill="#dcb76c" d="M50 60l12 19H38z"/>')
};
const pic = (name, file = name) => `${ART[name]}<img src="images/${file}.jpg" alt="" onerror="this.remove()">`;
const header = document.querySelector("header");
header.innerHTML = `<div class="intro">${header.innerHTML}<div class="actions"><a href="#menu">اطلب دلوقتي</a><a href="tel:01038300320">كلّمنا</a></div></div><div class="art">${pic("crepe", "hero")}</div>`;
const art = header.querySelector(".art");
header.onpointermove = e => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  art.style.transform = `translate(${(e.clientX / innerWidth - .5) * 24}px, ${(e.clientY / innerHeight - .5) * 24}px)`;
};
const cats = document.createElement("div");
cats.className = "cats";
cats.innerHTML = [["crepe","كريب الفراخ"],["sandwich","ساندوتشات الفراخ"],["fries","البطاطس"]].map(([p, c]) => `<button data-cat="${c}"><span class="pic">${pic(p)}</span>${c}</button>`).join("");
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
