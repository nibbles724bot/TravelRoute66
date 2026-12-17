// 行程資料：要改行程，改這個檔案就好。
// mi = 當日估計英里；pin = 地圖座標與標籤位置；route = Google 地圖導航點（中途點最多 3 個，手機才能全部顯示）
const STATES = [
  { name: "伊利諾州", en: "Illinois", color: "#f1f5ee", deep: "#dce8d2", days: [1, 2] },
  { name: "密蘇里州", en: "Missouri", color: "#edf4f3", deep: "#cfe4df", days: [3, 4] },
  { name: "堪薩斯州和奧克拉荷馬州", en: "Kansas & Oklahoma", color: "#f7f1ec", deep: "#f3decf", days: [5, 6] },
  { name: "德州", en: "Texas", color: "#f7f4e9", deep: "#f3e7bb", days: [7] },
  { name: "新墨西哥州", en: "New Mexico", color: "#f6f0f1", deep: "#f0d8de", days: [8, 9, 10] },
  { name: "亞利桑那州", en: "Arizona", color: "#f7efe8", deep: "#f5d9c2", days: [11, 12, 13] },
  { name: "加州", en: "California", color: "#ecf3f7", deep: "#cbe2ee", days: [14] },
];

const DAYS = [
  {
    title: "芝加哥，先睡飽再說", from: "芝加哥", to: "芝加哥", mi: 0, hrs: 0,
    pin: [930, 50, "left"],
    stops: [
      ["66 號公路起點路牌", "Begin Route 66 Sign", "在 Adams Street 上，旅程第一張合照在這裡拍。"],
      ["千禧公園", "Millennium Park", "對著亮晶晶的雲門「大豆子」做鬼臉。"],
      ["芝加哥河岸步道", "Chicago Riverwalk", "傍晚散步調時差，也可以搭建築遊船。"],
    ],
    eat: "深盤披薩", stay: "芝加哥市中心",
    tip: "市區停車很貴。今天先不要租車，明天早上再取車。",
  },
  {
    title: "巨人和玉米熱狗", from: "芝加哥", to: "春田市", mi: 220, hrs: 4.5,
    pin: [872, 122, "left"],
    stops: [
      ["雙子星巨人", "Gemini Giant, Wilmington", "戴著太空頭盔、抱著火箭的綠色大個子。"],
      ["龐蒂亞克壁畫和博物館", "Pontiac", "老城牆上有超大的 66 盾牌，逛一圈大約一小時。"],
      ["抱熱狗的巨人", "Paul Bunyon, Atlanta", "小鎮 Atlanta 的招牌人物，手上的熱狗比人還大。"],
    ],
    eat: "Cozy Dog 玉米熱狗", stay: "伊利諾州春田市",
    tip: "早上 9 點後再出城，可以避開上班車潮。",
    route: ["Chicago, IL", "Springfield, IL", ["Gemini Giant, Wilmington, IL", "Route 66 Hall of Fame Museum, Pontiac, IL", "Paul Bunyon Statue, Atlanta, IL"]],
  },
  {
    title: "穿過大拱門，吃冰去", from: "春田市", to: "聖路易", mi: 110, hrs: 2.5,
    pin: [846, 186, "right"],
    stops: [
      ["林肯故居", "Lincoln Home", "早上先散步看看林肯住過的社區。"],
      ["老岩鏈橋", "Old Chain of Rocks Bridge", "橋中間會轉彎，可以走路或騎車過密西西比河。"],
      ["聖路易大拱門", "Gateway Arch", "搭小小的膠囊電車到頂端，票要先訂。"],
    ],
    eat: "Ted Drewes 冷凍卡士達，倒過來也不會掉", stay: "聖路易",
    tip: "老岩鏈橋請從密蘇里側的 Chain of Rocks Park 進去。車上不要留行李。",
    route: ["Springfield, IL", "St. Louis, MO", ["Lincoln Home National Historic Site, Springfield, IL", "Chain of Rocks Park, Riverview Dr, St. Louis, MO", "Gateway Arch, St. Louis, MO"]],
  },
  {
    title: "鑽山洞，坐巨人的搖椅", from: "聖路易", to: "春田市（密蘇里）", mi: 230, hrs: 4.5,
    pin: [770, 232, "below"],
    stops: [
      ["梅勒梅克鐘乳石洞", "Meramec Caverns", "傳說是大盜傑西．詹姆斯的藏身處，洞裡涼，帶外套。"],
      ["古巴鎮壁畫", "Cuba, Missouri", "整個小鎮都是畫布，下車慢慢找。"],
      ["紅色大搖椅", "Red Rocker, Fanning", "超過 12 公尺高，怎麼拍都像小人國。"],
    ],
    eat: "密蘇里烤肉或腰果雞", stay: "密蘇里州春田市",
    tip: "Lebanon 的 Munger Moss 汽車旅館目前停業，但霓虹招牌還在，路過可以看看。",
    route: ["St. Louis, MO", "Springfield, MO", ["Meramec Caverns, Stanton, MO", "Cuba, MO", "Route 66 Red Rocker, Fanning, MO"]],
  },
  {
    title: "一天三個州，找大鯨魚玩", from: "春田市（密蘇里）", to: "塔爾薩", mi: 200, hrs: 4.5,
    pin: [692, 256, "above"],
    stops: [
      ["Cars on the Route", "Galena, Kansas", "《汽車總動員》拖線的靈感來源就停在這裡。"],
      ["彩虹橋", "Rainbow Bridge, Riverton", "堪薩斯只有約 13 英里的 66 號公路，這座白色拱橋是亮點。"],
      ["卡圖薩藍鯨", "Blue Whale of Catoosa", "2026 年 5 月整修後重新開放，免費，可以走進鯨魚肚子裡。"],
    ],
    eat: "塔爾薩市區的漢堡小店", stay: "塔爾薩",
    tip: "藍鯨的水池不能游泳。遊客中心約下午 5 點關，早一點到。",
    route: ["Springfield, MO", "Tulsa, OK", ["Cars on the Route, Galena, KS", "Rainbow Bridge, Riverton, KS", "Blue Whale of Catoosa, OK"]],
  },
  {
    title: "選一瓶最怪的汽水", from: "塔爾薩", to: "奧克拉荷馬市", mi: 115, hrs: 2.5,
    pin: [622, 276, "below"],
    stops: [
      ["太空牛仔巴克", "Buck Atom's Cosmic Curios", "塔爾薩的太空牛仔巨人，旁邊是紀念品店。"],
      ["圓形穀倉", "Arcadia Round Barn", "1898 年蓋的紅色圓穀倉，抬頭看木頭屋頂。"],
      ["POPS 66 汽水店", "Pops, Arcadia", "門口有 66 英尺高的汽水瓶，店裡有幾百種口味。"],
    ],
    eat: "奧克拉荷馬洋蔥漢堡", stay: "奧克拉荷馬市",
    tip: "今天車程短，適合洗衣服。傍晚再回去看汽水瓶亮燈也來得及。",
    route: ["Tulsa, OK", "Oklahoma City, OK", ["Buck Atom's Cosmic Curios, Tulsa, OK", "Arcadia Round Barn, OK", "Pops 66, Arcadia, OK"]],
  },
  {
    title: "戴上牛仔帽，吃大牛排", from: "奧克拉荷馬市", to: "阿馬里洛", mi: 270, hrs: 4.5,
    pin: [498, 286, "above"],
    stops: [
      ["奧克拉荷馬 66 號公路博物館", "Clinton, Oklahoma", "照年代走一遍這條路的故事。"],
      ["U-Drop Inn 塔樓加油站", "Shamrock, Texas", "裝飾藝術風的老加油站，傍晚霓虹燈最美。"],
      ["歪歪水塔", "Leaning Tower of Texas, Groom", "故意蓋歪的，免費、路邊就看得到。"],
    ],
    eat: "Big Texan 牛排館", stay: "德州阿馬里洛",
    tip: "Big Texan 的 72 盎司牛排要一小時內連配菜吃完才免費。點一般份量就很滿足了。",
    route: ["Oklahoma City, OK", "Amarillo, TX", ["Oklahoma Route 66 Museum, Clinton, OK", "U-Drop Inn, Shamrock, TX", "Leaning Tower of Texas, Groom, TX"]],
  },
  {
    title: "幫凱迪拉克畫新衣服", from: "阿馬里洛", to: "土庫姆卡里", mi: 115, hrs: 2,
    pin: [432, 270, "below"],
    stops: [
      ["凱迪拉克農場", "Cadillac Ranch", "10 台車頭朝下插在田裡，大家都可以噴漆。"],
      ["66 號公路中點", "Midpoint, Adrian", "到芝加哥和洛杉磯都是 1,139 英里，開一半了！"],
      ["格倫里奧鬼鎮", "Glenrio", "剛好在德州和新墨西哥的州界上。"],
    ],
    eat: "Adrian 中點咖啡館的派，先查是否營業", stay: "土庫姆卡里，推薦 Blue Swallow 汽車旅館",
    tip: "Glenrio 往西的碎石老路有斷橋，請回到 I-40。空噴漆罐帶去垃圾桶丟。",
    route: ["Amarillo, TX", "Tucumcari, NM", ["Cadillac Ranch, Amarillo, TX", "Midpoint Cafe, Adrian, TX", "Glenrio, TX"]],
  },
  {
    title: "藍洞和泥土色的小城", from: "土庫姆卡里", to: "聖塔菲", mi: 170, hrs: 3,
    pin: [372, 212, "above"],
    stops: [
      ["聖羅莎藍洞", "Blue Hole, Santa Rosa", "沙漠裡的藍色泉水，全年約 17°C，跳下去會尖叫。"],
      ["聖塔菲廣場", "Santa Fe Plaza", "土磚房子圓圓的，1937 年以前的 66 號公路經過這裡。"],
      ["峽谷路藝廊街", "Canyon Road", "一整條路都是藝廊和院子裡的雕塑。"],
    ],
    eat: "新墨西哥辣椒料理，問你紅或綠，就說 Christmas", stay: "聖塔菲",
    tip: "聖塔菲海拔約 2,100 公尺，多喝水，第一晚少喝酒。",
    route: ["Tucumcari, NM", "Santa Fe, NM", ["Blue Hole, Santa Rosa, NM"]],
  },
  {
    title: "氣球的故鄉，明星的旅館", from: "聖塔菲", to: "蓋洛普", mi: 205, hrs: 3.5,
    pin: [294, 264, "below"],
    stops: [
      ["阿布奎基老城", "Albuquerque Old Town", "逛小店，中午吃藍玉米捲餅。"],
      ["岩畫國家保護區", "Petroglyph National Monument", "在火山岩上找古老的鳥和笑臉。"],
      ["中央大道霓虹燈", "Central Avenue", "市區一段長長的 66 號公路，老招牌很多。"],
    ],
    eat: "66 Diner 奶昔", stay: "蓋洛普的 El Rancho 旅館，很多西部片明星住過",
    tip: "想看滿天熱氣球，要配合 10 月上旬的國際熱氣球節，住宿得提早很多訂。",
    route: ["Santa Fe, NM", "Gallup, NM", ["Old Town, Albuquerque, NM", "Petroglyph National Monument Visitor Center, Albuquerque, NM"]],
  },
  {
    title: "彩色沙漠和帳篷旅館", from: "蓋洛普", to: "旗桿市", mi: 215, hrs: 4,
    pin: [216, 252, "below"],
    stops: [
      ["石化森林國家公園", "Petrified Forest", "彩色沙漠、石頭樹幹，還有一台 66 號公路老車。"],
      ["帳篷汽車旅館", "Wigwam Motel, Holbrook", "水泥做的圓錐帳篷，門口停著古董車。"],
      ["站在溫斯洛街角", "Standin' on the Corner, Winslow", "老鷹合唱團歌迷必拍的街角。"],
    ],
    eat: "旗桿市老城的披薩", stay: "旗桿市 Flagstaff",
    tip: "公園大約下午 5 點關門，早點進去。石化木一小塊都不能帶走。想睡圓錐帳篷的話，可以改住 Holbrook。",
    route: ["Gallup, NM", "Flagstaff, AZ", ["Painted Desert Visitor Center, AZ", "Wigwam Motel, Holbrook, AZ", "Standin' on the Corner Park, Winslow, AZ"]],
  },
  {
    title: "繞去大峽谷，哇一整天", from: "旗桿市", to: "威廉斯", mi: 145, hrs: 3,
    pin: [156, 208, "above"],
    stops: [
      ["馬瑟觀景點", "Mather Point", "第一眼就會哇的地方，從遊客中心走過去很近。"],
      ["南緣步道", "Rim Trail", "大部分平緩，累了就搭免費接駁車。"],
      ["威廉斯老街", "Williams", "最後一個被州際公路取代的 66 號小鎮，晚上很熱鬧。"],
    ],
    eat: "威廉斯老街的美式餐館", stay: "威廉斯，或提早訂公園裡的旅館",
    tip: "不要離崖邊太近，也不要餵松鼠。觀景點冬天會結冰，穿好走的鞋。",
    route: ["Flagstaff, AZ", "Williams, AZ", ["Grand Canyon Visitor Center, South Rim, AZ"]],
  },
  {
    title: "老理髮師和小毛驢", from: "威廉斯", to: "尼德爾斯", mi: 185, hrs: 4.5,
    pin: [106, 280, "below-right"],
    stops: [
      ["塞利格曼", "Seligman", "66 號公路保存運動從這裡開始，也是《汽車總動員》的靈感之一。"],
      ["哈克貝里雜貨店", "Hackberry General Store", "老加油機、古董車和冰汽水。"],
      ["奧特曼小毛驢", "Oatman", "野生小毛驢會在街上閒晃，擋路的時候等牠就好。"],
    ],
    eat: "Seligman 的 Snow Cap 冰淇淋，冬天可能休息", stay: "加州尼德爾斯 Needles",
    tip: "Kingman 到 Oatman 山路又窄又彎，請白天開。開大型露營車要改走 I-40。",
    route: ["Williams, AZ", "Needles, CA", ["Seligman, AZ", "Hackberry General Store, AZ", "Oatman, AZ"]],
  },
  {
    title: "穿過沙漠，看到海了！", from: "尼德爾斯", to: "聖塔莫尼卡", mi: 300, hrs: 6,
    pin: [40, 316, "right-below"],
    stops: [
      ["羅伊加油站", "Roy's, Amboy", "沙漠中間的大箭頭招牌，路上的 66 標誌也很好拍。"],
      ["瓶子樹農場", "Elmer's Bottle Tree Ranch", "幾百棵用玻璃瓶做成的樹，風吹會叮噹響。"],
      ["聖塔莫尼卡碼頭", "Santa Monica Pier", "找到 End of the Trail 路牌，再去坐摩天輪。"],
    ],
    eat: "碼頭邊的炸魚薯條，配夕陽", stay: "聖塔莫尼卡",
    tip: "全程最長的一天，早上 7 點前出發。進沙漠前加滿油，每人帶 4 公升水。",
    route: ["Needles, CA", "Santa Monica Pier, CA", ["Kelbaker Rd & I-40, CA", "Roy's Motel and Cafe, Amboy, CA", "Elmer's Bottle Tree Ranch, Oro Grande, CA"]],
  },
];

const PACK = {
  "證件和錢": ["護照和 ESTA 或簽證", "駕照正本和國際駕照", "信用卡和一點現金"],
  "車上用": ["離線地圖", "車用手機架和充電器", "每人 4 公升飲水"],
  "隨身帶": ["太陽眼鏡和防曬", "薄外套（山洞、高海拔會冷）", "裝紀念品的空袋子"],
};

// 路況提醒，依天數排序。type 會顯示成標籤：封路 / 施工 / 整修
const ALERTS = [
  { day: 3, type: "封路", title: "老岩鏈橋，伊利諾側進不去", what: "運河橋施工中，只剩密蘇里側可以上橋。", todo: "導航到聖路易的 Chain of Rocks Park。" },
  { day: 13, type: "施工", title: "I-40，Seligman 以西", what: "路面施工，預計到 2027 年春末。", todo: "照行程走歷史 66 號公路，不會碰到。" },
  { day: 14, type: "封路", title: "加州 Amboy 以東的老路", what: "Kelbaker Road 經 Essex 到 Mountain Springs Road 不通，沒有公布重開日期。", todo: "先走 I-40，再從 Kelbaker Road 南下到 Amboy。" },
  { day: 14, type: "整修", title: "聖塔莫尼卡碼頭的拱門招牌", what: "原版拆下修復，預計 2027 年底回來。", todo: "碼頭照常開放，可以和縮小版複製品合照。" },
];

const ROAD_LINKS = [
  ["伊利諾州", "https://www.gettingaroundillinois.com/"], ["密蘇里州", "https://traveler.modot.org/map/"],
  ["堪薩斯州", "https://www.kandrive.gov/"], ["奧克拉荷馬州", "https://oktraffic.org/"],
  ["德州", "https://drivetexas.org/"], ["新墨西哥州", "https://nmroads.com/"],
  ["亞利桑那州", "https://www.az511.gov/"], ["加州", "https://quickmap.dot.ca.gov/"],
];

// 預算假設。美元，三個數字依序是 省錢 / 舒適 / 享受
const BUDGET = {
  notes: ["平價汽車旅館，多吃簡餐和超市", "中價旅館，每天一餐好的", "市區精品旅館，想吃就吃"],
  room: [95, 150, 240],     // 每間每晚，兩人一間
  nights: 14,
  food: [40, 65, 110],      // 每人每天
  car: [55, 65, 95],        // 每天租金
  carDays: 13,              // 第 2 天取車，第 14 天還車
  oneWay: 500,              // 異地還車費
  fun: 80,                  // 每人：大拱門、鐘乳石洞、博物館等
  misc: 200,                // 每人：ESTA、網路、旅平險、停車、小費
};
// 國家公園：分開買，或一張非居民年票（一台車最多 4 人）
const parkFee = (people) => Math.min(35 + 25 + 100 * people, 250);
