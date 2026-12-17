// 14 張手繪風貼紙，每天一張。畫布都是 200 x 180。
const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="none">
  <circle cx="-13" r="5" fill="#33264d"/><circle cx="13" r="5" fill="#33264d"/>
  <circle cx="-11" cy="-2" r="1.8" fill="#fff"/><circle cx="15" cy="-2" r="1.8" fill="#fff"/>
  <ellipse cx="-23" cy="9" rx="6" ry="4" fill="#f0476b" opacity=".6"/><ellipse cx="23" cy="9" rx="6" ry="4" fill="#f0476b" opacity=".6"/>
  <path d="M-6 6q6 8 12 0" fill="none" stroke="#33264d" stroke-width="3.5" stroke-linecap="round"/></g>`;

const caddy = (x, c) => `<g transform="translate(${x} 150) rotate(14)">
  <path d="M-19 6v-84q0-12 6-26l6 14H7l6-14q6 14 6 26V6z" fill="${c}"/>
  <path d="M-12-58h24v18h-24z" fill="#e6f8ff"/><circle cx="-19" cy="-26" r="9" fill="#33264d"/><circle cx="19" cy="-26" r="9" fill="#33264d"/></g>`;

const STICKERS = [
  // 1 芝加哥天際線
  `<path d="M20 164V92h36v72M144 164v-58h38v58" fill="#8fd8ee"/><path d="M56 164V62h26v102M118 164V80h28v84" fill="#ffc93c"/>
   <path d="M86 40V14M114 40V14"/><path d="M74 164V40h52v124z" fill="#a993e0"/><path d="M30 106h16M30 122h16M154 120h18M154 136h18"/>
   <path d="M60 164q0-32 40-32t40 32q-12 4-20-6-20-10-40 0-8 10-20 6z" fill="#e4eef5"/>${face(100, 76, .85)}`,
  // 2 玉米熱狗
  `<path d="M100 132v40" stroke-width="12"/><path d="M100 132v38" stroke="#ffe0a8" stroke-width="5"/>
   <rect x="62" y="10" width="76" height="130" rx="38" fill="#e9a04b"/><path d="M78 36q12-12 22 0t22 0M76 56q12-12 24 0t24 0" fill="none" stroke="#ffe14d" stroke-width="9"/>${face(100, 92)}`,
  // 3 拱門與冷凍卡士達
  `<path d="M14 166Q36 10 100 10t86 156h-20Q148 34 100 34T34 166z" fill="#dfe9f2"/>
   <path d="M66 108q-4-18 14-20-2-20 20-26 20 10 18 26 20 2 16 20z" fill="#fff6d8"/><path d="M62 108h76l-10 58H72z" fill="#ff8fab"/>${face(100, 132, .9)}`,
  // 4 紅搖椅
  `<path d="M24 152q76 34 152 0" fill="none" stroke-width="14"/><path d="M24 152q76 34 152 0" fill="none" stroke="#e8345e" stroke-width="6"/>
   <path d="M56 110v54M144 110v54" stroke-width="14"/><path d="M56 112v50M144 112v50" stroke="#e8345e" stroke-width="5"/>
   <rect x="52" y="12" width="96" height="84" rx="16" fill="#f0476b"/><rect x="38" y="94" width="124" height="24" rx="10" fill="#f0476b"/>${face(100, 50, 1.1)}`,
  // 5 藍鯨
  `<path d="M150 92q24-8 18-40-14 2-18 14-8-12-22-10 2 30 14 40" fill="#5bbfe6"/>
   <path d="M12 118q0-58 66-58 50 0 70 36 14 26 34 26-4 40-60 40H62q-50 0-50-44z" fill="#5bbfe6"/>
   <path d="M14 126q40 18 92 10 4 18-12 26H62q-42 0-48-36z" fill="#e6f8ff"/>
   <path d="M42 62q-2-12 4-12V28h44v22q8 0 6 12-28 8-54 0z" fill="#ffc93c"/><path d="M46 48h44" stroke="#e8345e"/>${face(58, 98, 1.1)}<path d="M6 168q14-10 28 0t28 0 28 0 28 0 28 0 28 0 20 0" fill="none" stroke="#1d8bb5"/>`,
  // 6 汽水瓶
  `<path d="M84 12h32v10l-2 4 2 30q22 18 22 44v58q0 10-10 10H72q-10 0-10-10v-58q0-26 22-44l2-30-2-4z" fill="#ff8fab"/>
   <path d="M64 92h72v46H64z" fill="#fff"/>${face(100, 110, .95)}<path d="M108 24 136 2" stroke-width="9"/><path d="M108 24 136 2" stroke="#ffc93c" stroke-width="4"/>
   <circle cx="36" cy="60" r="8" fill="#e6f8ff"/><circle cx="164" cy="84" r="10" fill="#e6f8ff"/><circle cx="28" cy="110" r="6" fill="#e6f8ff"/>`,
  // 7 牛仔牛排
  `<path d="M26 112q-4-46 56-46 30 0 48 10 48 8 44 46-4 46-62 46-82 2-86-56z" fill="#fff0e6"/><path d="M40 112q0-34 44-34 26 0 42 10 36 6 34 32-4 34-50 34-68 2-70-42z" fill="#e0685a"/>
   <path d="M34 66q22 10 40 6-2-42 14-50 10 8 20 0 18 8 20 46 20 2 34-12 4 30-64 34-60 2-64-24z" fill="#c98a4b"/><path d="M76 66q26 8 50-2" stroke="#ffc93c"/>${face(98, 118, 1.1)}`,
  // 8 凱迪拉克農場
  `${caddy(44, "#ff8fab")}${caddy(98, "#5bd0c0")}${caddy(152, "#ffc93c")}<path d="M6 172q10-32 60-30 60-8 90 0 34 0 38 30z" fill="#e9b872"/>${face(98, 156, .75)}`,
  // 9 土磚屋
  `<path d="M18 166V84q0-12 12-12h30V46q0-14 14-14h54q14 0 14 14v38h26q14 0 14 14v68z" fill="#e8966a"/>
   <path d="M70 56h12M120 56h12M40 90h10" stroke-width="7"/><path d="M84 166v-28q0-18 18-18t18 18v28z" fill="#35b4b4"/>
   <rect x="36" y="110" width="26" height="24" rx="5" fill="#35b4b4"/><path d="M160 92v10" /><path d="M160 100q-14 18 0 44 14-26 0-44z" fill="#e8345e"/>${face(101, 88, 1)}`,
  // 10 熱氣球
  `<path d="M78 124l8 22M122 124l-8 22"/><path d="M100 8q62 0 62 56 0 36-44 62H82Q38 100 38 64 38 8 100 8z" fill="#ffc93c"/>
   <path d="M100 8Q66 24 66 64t20 62h28q20-22 20-62T100 8z" fill="#ff8fab"/><rect x="80" y="146" width="40" height="26" rx="7" fill="#c98a4b"/>${face(100, 68, 1.05)}<path d="M10 120q4-14 18-10 10-10 18 10z" fill="#fff"/>`,
  // 11 圓錐帳篷
  `<path d="M92 26 80 6M108 26l12-20M100 26V4"/><path d="M100 18 168 166H32z" fill="#fff"/><path d="m62 100 12 10 13-10 13 10 13-10 13 10 12-10" fill="none" stroke="#e8345e" stroke-width="7"/>
   <path d="M78 166q0-40 22-46 22 6 22 46z" fill="#e8345e"/>${face(100, 76, .8)}<path d="M8 166h184"/>`,
  // 12 大峽谷
  `<circle cx="100" cy="62" r="44" fill="#ffc93c"/><path d="M100 8V2M150 34l6-5M50 34l-6-5"/>${face(100, 54, 1)}
   <path d="M8 170V82h48l10 24h12l10 30h24l10-30h12l10-24h48v88z" fill="#e8784f"/><path d="M8 106h58M134 106h58" stroke="#ffd9a8" stroke-width="7"/><path d="M8 136h72M120 136h72" stroke="#b84a5a" stroke-width="7"/><path d="M84 170q8-16 22-12 8 4 4 12z" fill="#5bbfe6"/>`,
  // 13 小毛驢
  `<path d="M66 62Q38 34 50 6q26 10 34 46M134 62q28-28 16-56-26 10-34 46" fill="#b5a3c9"/><path d="M60 88q0-46 40-46t40 46l-6 46q-4 36-34 36t-34-36z" fill="#b5a3c9"/>
   <path d="M84 46q4-24 16-28 12 6 16 28-16 14-32 0z" fill="#6b5b8c"/><path d="M68 132q0-22 32-22t32 22q-2 38-32 38t-32-38z" fill="#fff0f3"/>
   <g stroke="none"><circle cx="80" cy="88" r="6.5" fill="#33264d"/><circle cx="120" cy="88" r="6.5" fill="#33264d"/><circle cx="82" cy="86" r="2.2" fill="#fff"/><circle cx="122" cy="86" r="2.2" fill="#fff"/><ellipse cx="90" cy="130" rx="3.5" ry="5" fill="#33264d"/><ellipse cx="110" cy="130" rx="3.5" ry="5" fill="#33264d"/></g><path d="M90 148q10 9 20 0" fill="none"/>`,
  // 14 摩天輪
  `<path d="M100 78 64 160M100 78l36 82" stroke-width="8"/><circle cx="100" cy="76" r="58" fill="#fff"/><path d="M100 18v116M42 76h116M59 35l82 82M141 35l-82 82" stroke="#8fd8ee" stroke-width="4"/>
   <g><circle cx="100" cy="18" r="11" fill="#e8345e"/><circle cx="141" cy="35" r="11" fill="#ffc93c"/><circle cx="158" cy="76" r="11" fill="#5bd0c0"/><circle cx="141" cy="117" r="11" fill="#ff8fab"/><circle cx="59" cy="117" r="11" fill="#ffc93c"/><circle cx="42" cy="76" r="11" fill="#a993e0"/><circle cx="59" cy="35" r="11" fill="#5bd0c0"/></g>
   <circle cx="100" cy="76" r="32" fill="#ffc93c"/>${face(100, 74, .9)}<path d="M6 160q12-12 24 0t24 0 24 0 24 0 24 0 24 0 24 0 20 0v14H6z" fill="#5bbfe6"/>`,
];
