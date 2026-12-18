const $ = (s) => document.querySelector(s);
const KM = 1.609;
const fmt = (n) => Math.round(n).toLocaleString("zh-TW");
// 無痕模式可能禁用 localStorage，失敗時網頁照常運作
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* 不儲存也沒關係 */ } },
};

const total = DAYS.reduce((sum, d) => sum + d.mi, 0);
$("#total-mi").textContent = `${fmt(total)} 英里`;
$("#total-km").textContent = `${fmt(total * KM)} 公里`;

/* 每日行程 */
function mapsUrl([origin, destination, waypoints]) {
  const q = new URLSearchParams({ api: 1, origin, destination, waypoints: waypoints.join("|"), travelmode: "driving" });
  return `https://www.google.com/maps/dir/?${q}`;
}

// 小里程表：指針指向到當天為止累積開了多少
function dial(sum) {
  const ticks = Array.from({ length: 7 }, (_, i) => `<path d="M50 12v9" transform="rotate(${-120 + i * 40} 50 50)"/>`).join("");
  return `<svg class="dial" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/>${ticks}
    <path class="needle" d="M47 54 50 18l3 36z" transform="rotate(${-120 + (sum / total) * 240} 50 50)"/><circle class="hub" cx="50" cy="50" r="6"/></svg>`;
}

/* 照片和授權標示 */
function photo(key, name, day) {
  const [by, lic, page, cap] = PHOTOS[key];
  const [, type, ver] = lic.match(/^CC (BY(?:-SA)?) ([\d.]+)/);
  return {
    img: `<img src="photos/${key}.jpg" width="840" height="560" alt="${cap || name}"${day > 1 ? ' loading="lazy"' : ""}>`,
    credit: `<small>照片：${cap ? `${cap}，` : ""}<a href="${page}" target="_blank" rel="noopener">${by}</a>，<a href="https://creativecommons.org/licenses/${type.toLowerCase()}/${ver}/" target="_blank" rel="noopener">${lic}</a></small>`,
  };
}

function dayHtml(n) {
  const d = DAYS[n - 1];
  const sum = DAYS.slice(0, n).reduce((t, x) => t + x.mi, 0);
  const stats = d.mi ? `<dl class="stats">
      <div><dt>里程</dt><dd><b class="num">${d.mi}</b> 英里<small>${fmt(d.mi * KM)} 公里</small></dd></div>
      <div><dt>車程</dt><dd><b class="num">${d.hrs}</b> 小時<small>不含停留</small></dd></div>
      <div class="sum"><dt>累積</dt><dd><b class="num">${fmt(sum)}</b> 英里</dd>${dial(sum)}</div>
    </dl>` : "";
  return `<article class="day" id="day-${n}" aria-labelledby="t-${n}">
    <header class="day-card">
      <p class="day-no">第 <span class="num">${n}</span> 天 <span class="day-state">${STATES.find((s) => s.days.includes(n)).name}</span> <time class="day-date" data-day="${n}"></time></p>
      <h3 id="t-${n}">${d.title.replace("，", "，<wbr>")}</h3>
      <p class="drive">${d.mi ? `${d.from}到${d.to}` : "今天不開車，在市區散步"}</p>
      <svg class="art" viewBox="-4 -4 208 188" aria-hidden="true"><g stroke="#66757e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${STICKERS[n - 1]}</g></svg>
    </header>
    ${stats}
    <div class="day-body">
      <ol class="stops">${d.stops.map(([zh, en, why], i) => { const p = photo(`${n}-${i + 1}`, zh, n); return `<li>${p.img}<div class="stop"><h4>${zh}</h4><span lang="en">${en}</span><p>${why}</p>${p.credit}</div></li>`; }).join("")}</ol>
      <div class="day-more">
        <dl class="eat-stay">
          <div><dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5M9 3v5M11 3v7a2 2 0 0 1-2 2M17 21V3c-2 1-3 4-3 8h3"/></svg>吃</dt><dd>${d.eat}</dd></div>
          <div><dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M7 12.5a1.8 1.8 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z"/></svg>住</dt><dd>${d.stay}</dd></div>
        </dl>
        <p class="tip">${d.tip}</p>
        ${d.route ? `<a class="btn" href="${mapsUrl(d.route)}" target="_blank" rel="noopener" aria-label="用 Google 地圖開啟第 ${n} 天路線">開啟 Google 地圖</a>` : ""}
      </div>
    </div>
  </article>`;
}

$("#states").innerHTML = STATES.map((s) => `<section class="state" style="--band:${s.color};--deep:${s.deep}">
  <h2>${s.name} <span lang="en">${s.en}</span></h2>${s.days.map(dayHtml).join("")}</section>`).join("");

/* 天數列 */
$("#day-nav").innerHTML = DAYS.map((d, i) => `<li><a href="#day-${i + 1}" aria-label="第 ${i + 1} 天，${d.title}">${i + 1}</a></li>`).join("");
const links = [...document.querySelectorAll("#day-nav a")];
const days = [...document.querySelectorAll(".day")];
const list = $("#day-nav");
const pager = $("#states");
const phone = matchMedia("(max-width: 759px)");
let current = -1;
let jumpTo = -1; // 程式切頁中，忽略中途的捲動事件
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function setCurrent(now, smooth = true) {
  if (now === current) return;
  links[current]?.removeAttribute("aria-current");
  current = now;
  const a = links[now];
  if (!a) return;
  a.setAttribute("aria-current", "true");
  $(".lap").style.setProperty("--p", now / (DAYS.length - 1));
  centerChip(smooth);
}
// 只捲動天數列本身，不動到頁面
function centerChip(smooth = false) {
  const a = links[current];
  if (a) list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2, behavior: smooth && !calm.matches ? "smooth" : "instant" });
}
// 跳很遠時不一路捲過去：直接換頁，新的一天從行進方向淡入
function arrive(el, dir) {
  if (calm.matches || !el.animate) return;
  el.animate([{ opacity: 0, transform: `translate${phone.matches ? "X" : "Y"}(${dir * 24}px)` }, { opacity: 1, transform: "none" }], { duration: 240, easing: "cubic-bezier(.2, .7, .3, 1)" });
}

/* 桌面：整頁捲動 */
function onPageScroll() {
  if (phone.matches) return;
  const line = innerHeight * 0.4;
  let now = -1;
  days.forEach((el, i) => { if (el.getBoundingClientRect().top < line) now = i; });
  setCurrent(now);
}
addEventListener("scroll", onPageScroll, { passive: true });

/* 手機：底部分頁切換畫面，行程一天一頁左右滑 */
pager.addEventListener("scroll", () => {
  if (!phone.matches || !pager.clientWidth) return;
  const now = Math.round(pager.scrollLeft / pager.clientWidth);
  if (jumpTo >= 0) {
    if (now !== jumpTo) return;
    jumpTo = -1;
  }
  if (now === current) return;
  setCurrent(now);
  history.replaceState(null, "", `#day-${now + 1}`);
}, { passive: true });

function route() {
  const hash = location.hash;
  const day = Number(/^#day-(\d+)$/.exec(hash)?.[1]) || 0;
  if (!phone.matches) {
    if (day) $(hash)?.scrollIntoView({ behavior: "instant" });
    onPageScroll();
    return;
  }
  const view = day || hash === "#trip" ? "plan" : ["#budget", "#alerts", "#prep"].includes(hash) ? hash.slice(1) : "home";
  const wasPlan = document.body.dataset.view === "plan";
  document.body.dataset.view = view;
  document.querySelectorAll(".tabs a").forEach((a) => {
    const on = a.hash === (view === "plan" ? "#trip" : `#${view}`);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  scrollTo(0, 0);
  if (view === "plan") {
    const i = Math.min(Math.max(day ? day - 1 : current, 0), DAYS.length - 1);
    const far = !wasPlan || Math.abs(i - current) > 1;
    if (!wasPlan || day) {
      if (wasPlan && i !== current) days[i].scrollTop = 0;
      jumpTo = i;
      pager.scrollTo({ left: i * pager.clientWidth, behavior: far ? "instant" : "smooth" });
      if (Math.round(pager.scrollLeft / pager.clientWidth) === i) jumpTo = -1;
      if (far && wasPlan) arrive(days[i], Math.sign(i - current));
    }
    setCurrent(i, wasPlan);
  }
  if (view === "home") showMapStart();
}
addEventListener("hashchange", () => { if (phone.matches) route(); });

// 桌面點天數：隔壁天平滑捲動，遠的直接跳過去再淡入
list.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || phone.matches) return;
  const i = links.indexOf(a);
  if (Math.abs(i - current) <= 1) return;
  e.preventDefault();
  history.pushState(null, "", a.hash);
  days[i].scrollIntoView({ behavior: "instant" });
  arrive(days[i], Math.sign(i - current));
  onPageScroll();
});
phone.addEventListener("change", route);
addEventListener("resize", () => {
  if (phone.matches && document.body.dataset.view === "plan") pager.scrollTo({ left: current * pager.clientWidth, behavior: "instant" });
  else onPageScroll();
});

/* 地圖 */
const pts = DAYS.map((d) => d.pin);
let path = `M${pts[0][0]} ${pts[0][1]}`;
for (let i = 1; i < pts.length; i++) {
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2;
  path += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
}
const label = {
  above: [0, -28, "middle"], below: [0, 42, "middle"], left: [-28, 6, "end"],
  right: [28, 8, "start"], "right-below": [-22, 44, "start"], "below-right": [34, 38, "middle"],
};
$("#map").innerHTML = `<path d="${path}" class="m-edge"/><path d="${path}" class="m-road"/><path d="${path}" class="m-dash"/>` +
  DAYS.map((d, i) => {
    const [x, y, side] = d.pin, [dx, dy, anchor] = label[side];
    return `<a href="#day-${i + 1}" aria-label="第 ${i + 1} 天，住${d.to}"><g transform="translate(${x} ${y})">
      <circle r="24" fill="transparent"/><circle class="m-pin" r="19"/><text class="num" y="7" text-anchor="middle">${i + 1}</text>
      <text class="m-label" x="${dx}" y="${dy}" text-anchor="${anchor}">${d.to.replace("（密蘇里）", "")}</text></g></a>`;
  }).join("");
const scroller = $(".map-scroll");
let mapShown = false;
function showMapStart() { // 手機上從芝加哥開始看；之後保留使用者滑到的位置
  if (mapShown) return;
  mapShown = true;
  scroller.scrollLeft = scroller.scrollWidth;
}

/* 出發日期 */
const start = $("#start");
function showDates() {
  const [y, m, d] = start.value.split("-").map(Number);
  const on = Boolean(y);
  const at = (n) => new Date(y, m - 1, d + n - 1).toLocaleDateString("zh-TW", { month: "long", day: "numeric", weekday: "short" });
  document.querySelectorAll(".day-date").forEach((el) => { el.textContent = on ? at(+el.dataset.day) : ""; });
  $("#date-out").textContent = on ? `${at(14)}會看到太平洋。` : "選好日期，每天的行程會標上日期。";
  store.set("r66-start", start.value);
}
start.value = store.get("r66-start") || "";
start.addEventListener("input", showDates);
showDates();

/* 路況 */
$("#alert-n").textContent = ALERTS.length;
$("#alert-list").innerHTML = ALERTS.map((a) => `<li>
    <p class="tags"><span class="tag${a.type === "封路" ? " stop" : ""}">${a.type}</span><a href="#day-${a.day}">第 ${a.day} 天的行程</a></p>
    <h4>${a.title}</h4><p>${a.what}</p><p class="todo"><b>怎麼走</b>${a.todo}</p></li>`).join("");
$("#road-links").innerHTML = ROAD_LINKS.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${name}</a></li>`).join("");

/* 預算 */
const costForm = $("#cost");
const num = (id) => Number(document.getElementById(id).value);
function budget() {
  const [people, air, mpg, price, rate] = ["people", "air", "mpg", "price", "rate"].map(num);
  const level = Number(costForm.elements.level.value);
  $("#level-note").textContent = BUDGET.notes[level];
  if (!(people >= 1 && air >= 0 && mpg > 0 && price > 0 && rate > 0)) {
    $("#cost-total").textContent = "請把每一格都填上大於 0 的數字。";
    $("#cost-list").innerHTML = "";
    return;
  }
  const rooms = Math.ceil(people / 2);
  const B = BUDGET;
  const rows = [
    ["機票", air * people, `${people} 人，台北到芝加哥、洛杉磯回台北`],
    ["住宿", B.room[level] * B.nights * rooms * rate, `${rooms} 間房 ${B.nights} 晚，每晚約 ${B.room[level]} 美元`],
    ["餐飲", B.food[level] * 14 * people * rate, `每人每天約 ${B.food[level]} 美元`],
    ["租車", (B.car[level] * B.carDays + B.oneWay) * rate, `${B.carDays} 天，含異地還車費約 ${B.oneWay} 美元`],
    ["油錢", (total / mpg) * price * rate, `${fmt(total)} 英里，約 ${fmt((total / mpg) * price)} 美元`],
    ["門票", (parkFee(people) + B.fun * people) * rate, `國家公園 ${parkFee(people)} 美元，其他景點每人約 ${B.fun} 美元`],
    ["其他", B.misc * people * rate, "ESTA、網路、旅平險、停車、小費"],
  ];
  const sum = rows.reduce((t, x) => t + x[1], 0);
  const top = Math.max(...rows.map((x) => x[1]));
  const ntd = (n) => fmt(Math.round(n / 100) * 100);
  $("#cost-total").innerHTML = `<span>每人約 <b class="num">${ntd(sum / people)}</b> 元</span><span>${people} 人共約 ${ntd(sum)} 元</span>`;
  $("#cost-list").innerHTML = rows.map(([name, n, note]) => `<li><b>${name}</b><span class="amt">${ntd(n)} 元</span>
    <i style="--w:${(n / top) * 100}%" aria-hidden="true"></i><small>${note}</small></li>`).join("");
}
costForm.addEventListener("input", budget);
costForm.addEventListener("submit", (e) => e.preventDefault());
costForm.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (!b) return;
  const i = document.getElementById(b.dataset.for);
  const next = Math.min(Math.max(Number(i.value) + Number(b.dataset.step), Number(i.min)), Number(i.max));
  i.value = Math.round(next * 10) / 10;
  budget();
});
budget();

/* 行李 */
let packed = [];
try { packed = JSON.parse(store.get("r66-pack")) || []; } catch { /* 資料壞掉就重新開始 */ }
$("#pack").innerHTML = Object.entries(PACK).map(([group, items]) => `<fieldset><legend>${group}</legend>${items.map((p) =>
  `<label><input type="checkbox" value="${p}"${packed.includes(p) ? " checked" : ""}><span>${p}</span></label>`).join("")}</fieldset>`).join("");
const boxes = [...document.querySelectorAll("#pack input")];
function showPacked() {
  const done = boxes.filter((c) => c.checked).length;
  $("#pack-n").textContent = done === boxes.length ? "都帶齊了！" : `${done} / ${boxes.length}`;
  $("#pack-bar").max = boxes.length;
  $("#pack-bar").value = done;
  $("#pack-reset").hidden = !done;
}
function savePacked() {
  store.set("r66-pack", JSON.stringify(boxes.filter((c) => c.checked).map((c) => c.value)));
  showPacked();
}
$("#pack").addEventListener("change", savePacked);
$("#pack-reset").addEventListener("click", () => { boxes.forEach((c) => { c.checked = false; }); savePacked(); boxes[0].focus(); });
showPacked();

/* 內容是載入後才產生的，所以從 #day-5 這類連結進來時要自己跳過去 */
route();
addEventListener("load", route);
