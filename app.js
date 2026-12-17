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

// 里程表：指針指向到當天為止累積開了多少
function dial(n) {
  const sum = DAYS.slice(0, n).reduce((t, d) => t + d.mi, 0);
  const ticks = Array.from({ length: 11 }, (_, i) => `<path d="M100 22v${i % 5 ? 9 : 16}" transform="rotate(${-120 + i * 24} 100 100)"/>`).join("");
  return `<svg class="dial" viewBox="0 0 200 200" role="img" aria-label="累積 ${fmt(sum)} 英里">
    <circle cx="100" cy="100" r="96" fill="#c9cdca"/><circle cx="100" cy="100" r="88" fill="#1f2725"/>
    <g stroke="#ece8dc" stroke-width="4">${ticks}</g>
    <path d="M97 112 100 34l3 78z" fill="#c46a5c" transform="rotate(${-120 + (sum / total) * 240} 100 100)"/><circle cx="100" cy="100" r="9" fill="#c9cdca"/>
    <text class="num" x="100" y="150" text-anchor="middle" font-size="36" fill="#f6f5f0">${fmt(sum)}</text>
    <text x="100" y="172" text-anchor="middle" font-size="15" fill="#ece8dc">累積英里</text></svg>`;
}

function dayHtml(n) {
  const d = DAYS[n - 1];
  const drive = d.mi
    ? `${d.from}到${d.to}，約 ${d.mi} 英里（${fmt(d.mi * KM)} 公里），開車 ${d.hrs} 小時`
    : "今天不開車，在市區散步";
  return `<article class="day" id="day-${n}" aria-labelledby="t-${n}">
    <div class="day-side"><svg class="badge" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#c9cdca"/><circle cx="100" cy="100" r="88" fill="#24443a"/><circle cx="100" cy="100" r="81" fill="#ece8dc"/>
      <g transform="translate(34 40.6) scale(.66)" stroke="#1f2725" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${STICKERS[n - 1]}</g></svg>${dial(n)}</div>
    <div class="day-head">
      <p class="day-no">第 <span class="num">${n}</span> 天 <time class="day-date" data-day="${n}"></time></p>
      <h3 id="t-${n}">${d.title}</h3>
      <p class="drive">${drive}</p>
    </div>
    <div class="day-body">
      <ul class="stops">${d.stops.map(([zh, en, why]) => `<li><b>${zh}</b> <span lang="en">${en}</span><p>${why}</p></li>`).join("")}</ul>
      <dl class="eat-stay"><div><dt>吃</dt><dd>${d.eat}</dd></div><div><dt>住</dt><dd>${d.stay}</dd></div></dl>
      <p class="tip">${d.tip}</p>
      ${d.route ? `<a class="btn small" href="${mapsUrl(d.route)}" target="_blank" rel="noopener" aria-label="用 Google 地圖開啟第 ${n} 天路線">開啟 Google 地圖</a>` : ""}
    </div>
  </article>`;
}

$("#states").innerHTML = STATES.map((s) => `<section class="state" style="--band:${s.color}">
  <h2>${s.name} <span lang="en">${s.en}</span></h2>${s.days.map(dayHtml).join("")}</section>`).join("");

/* 天數列 */
$("#day-nav").innerHTML = DAYS.map((d, i) => `<li><a href="#day-${i + 1}" aria-label="第 ${i + 1} 天，${d.title}">${i + 1}</a></li>`).join("");
const links = [...document.querySelectorAll("#day-nav a")];
const days = [...document.querySelectorAll(".day")];
const list = $("#day-nav");
let current = -1;
function markCurrent() {
  const line = innerHeight * 0.4;
  let now = -1;
  days.forEach((el, i) => { if (el.getBoundingClientRect().top < line) now = i; });
  if (now === current) return;
  links[current]?.removeAttribute("aria-current");
  current = now;
  const a = links[now];
  if (!a) return;
  a.setAttribute("aria-current", "true");
  // 只捲動天數列本身，不動到頁面
  list.scrollLeft = a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2;
}
addEventListener("scroll", markCurrent, { passive: true });
addEventListener("resize", markCurrent);
markCurrent();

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
scroller.scrollLeft = scroller.scrollWidth; // 手機上從芝加哥開始看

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

/* 油錢 */
function gas() {
  const [mpg, price, people] = ["#mpg", "#price", "#people"].map((s) => Number($(s).value));
  if (!(mpg > 0 && price > 0 && people >= 1)) { $("#gas-out").textContent = "請把三格都填上大於 0 的數字。"; return; }
  const cost = (total / mpg) * price;
  $("#gas-out").textContent = `全程約 ${fmt(cost)} 美元，每人 ${fmt(cost / people)} 美元`;
}
$("#gas").addEventListener("input", gas);
$("#gas").addEventListener("submit", (e) => e.preventDefault());
gas();

/* 行李 */
let packed = [];
try { packed = JSON.parse(store.get("r66-pack")) || []; } catch { /* 資料壞掉就重新開始 */ }
$("#pack").innerHTML = PACK.map((p) => `<label><input type="checkbox" value="${p}"${packed.includes(p) ? " checked" : ""}> <span>${p}</span></label>`).join("");
$("#pack").addEventListener("change", () => {
  store.set("r66-pack", JSON.stringify([...document.querySelectorAll("#pack :checked")].map((c) => c.value)));
});

/* 內容是載入後才產生的，所以從 #day-5 這類連結進來時要自己跳過去 */
addEventListener("load", () => {
  if (/^#day-\d+$/.test(location.hash)) $(location.hash)?.scrollIntoView({ behavior: "instant" });
});
