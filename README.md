# 66 號公路 14 天慢慢開

芝加哥到聖塔莫尼卡的 14 天自駕行程網頁，淺色跑車風格。手機上是 app 式介面（底部分頁、每天一頁左右滑），也可以加到主畫面。

直接用瀏覽器打開 `index.html` 就可以，不需要安裝或建置。

| 檔案 | 內容 |
| --- | --- |
| `data.js` | 每日行程、里程、吃住、行李清單、路況、預算假設，改行程改這裡 |
| `photos.js`、`photos/` | 每個景點的照片和作者、授權 |
| `stickers.js` | 每天一枚的 SVG 徽章 |
| `app.js` | 畫面產生、地圖、日期、預算試算 |
| `styles.css` | 樣式與 RWD |

## 資料來源

封路與票價於 2026 年 12 月 17 日查詢，里程與車程為估計值，出發前請再確認。

- [Route 66 Road Map 封路清單](https://route66roadmap.com/route-66-closures-and-travel-alerts/)
- [San Bernardino County 道路公告](https://dpw.sbcounty.gov/operations/nth-road-closures/)
- [大峽谷國家公園票價](https://www.nps.gov/grca/planyourvisit/fees.htm)
- [石化森林國家公園票價](https://www.nps.gov/pefo/planyourvisit/fees.htm)
- [卡圖薩藍鯨重新開放](https://route66roadmap.com/event/blue-whale-grand-opening-rt-66-blue-whale-run/)
- [長榮航空台北到北美票價](https://flights.evaair.com/zh-tw/northamerica)（機票估計）
- [AAA 全美平均油價](https://gasprices.aaa.com/)（油價估計）

## 照片授權

照片來自 Wikimedia Commons，採 CC BY 或 CC BY-SA 授權，已裁切成 3:2。每張照片的作者、授權和原始頁面都列在 `photos.js`，也標示在網頁的照片下方。裁切後的照片沿用原本的授權。
