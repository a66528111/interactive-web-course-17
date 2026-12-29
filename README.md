# 互動式網頁設計｜17 週期末成果網站
獨立 Vue 3 + Vite + Three.js 專案。曾士宸／3B032088；對應 TronClass《互動式網頁設計》115-1 章節。保留先前公開 GitHub BMI App.vue 的計算邏輯及來源。沒有覆寫任何原始網站。

[線上期末展示](https://interactive-web-course-17.shichen0630.chatgpt.site) · [第 10 週 Fetch API](https://interactive-web-course-17.shichen0630.chatgpt.site/#week/10)

## 本機執行
需要 Node.js（建議 22 或較新 LTS）。
1. 解壓縮來源 ZIP，於資料夾開啟終端機。
2. `npm install`（若含 package-lock，可用 `npm ci`）。
3. `npm run dev`，用終端機顯示的 localhost 網址。
4. `npm run build` 建立 dist；`npm run preview` 預覽。建議展示用事先執行本機版本，保持網路以供 W10 API。
5. `npm test` 檢查核心資料邏輯。
網站使用 hash 路由，可直接開第 12 週 `#week/12`、第 14 週 `#week/14`（兩張地圖）。發表模式隱藏側欄，可用左右方向鍵切換週次。每週的「標記我已驗收」是本機狀態，不是學校成績。

## 課程對應
- W1 AI 協作紀錄工具；W2 HTML5 表單；W3 RWD 寬度；W4 ES6 篩選和統計；W5 提示詞架構；W6 本機 AI 清單與推論（需在展示電腦啟動服務）。
- W7 BMI（原有成果）；W8 Vue 自製元件 Props/Emit、可互動作品卡；W9 期中整合複習（期中考原始內容已截止，非原題）。
- W10 使用真正的公開 MyMemory API；可重新抓取，呈現載入與失敗狀態。
- W11 四項地圖規劃；W12 低多邊形學習島；W13 使用者回饋與自我驗收（標示範例，不冒充同學）；W14 學習島轉為星際學習站，差異化素材，附 Skill 和新舊路由。原始歷史對話必須由本人確認，不捏造。
- W15 GAS 模擬名單 S01-S20、抽籤及時間；W16 作業期限提醒、證書；附實際可貼入 Google Apps Script 的 `gas/Code.gs`。本機展示和 Google 授權實際執行是兩件事。
- W17 網站健檢：檢查 17 週數目、可視控制、水平溢出、BMI、亂數及提醒邏輯，附可重用 Skill、報告下載。

## 原始碼
`src/App.vue`：主頁、所有週互動；`src/weeks.js` 課程索引；`src/logic.js` 邏輯；`src/components/` 元件、Three.js WebGL 及 Canvas 軟體三維投影備援。
`gas/README.md` 實際 GAS 安裝驗收流程；`local-ai/README.md` 本機模型串連；`skills/` 兩份 Skill；`tests/` 單元測試。
外部服務：只有使用者按下 W6 或 W10 的功能時才發送相應請求，W10 會送出輸入文字，避免敏感資料。W15/W16 本機範例不寄信、不傳出資料。

## 老師要求與尚待確認
從 TronClass 核對 17 章節；W7 至少兩輪實際 AI 協作紀錄、W10 公開 API 與 GitHub 更新、W11 四項規劃、W12 地圖展示、W14 新舊地圖、公開網址與修正 Skill、W15 模擬名單及實際 GAS 執行至少三次、W16 任選提醒情境。已經本人同意公開網站與此獨立 GitHub 專案；未替本人提交學校作業或寄信。
教師 W9 原題已截止，W15 外部素材包未取得存取權。實作依已核實的課程主題、作業說明和可讀取簡報重建，不能聲稱完整複製所有歷史作業。W6 本地服務仍須在展示電腦驗收；W14 經本人確認已公開；W15/16 在本人授權後已完成實際 GAS 執行及試算表寫入，詳見 gas/實測結果.md。

## 測試
瀏覽器已核對 17 個章節可切換；表單、RWD、ES6 資料、Vue BMI、元件選取、購物練習、MyMemory 真實回應、3D 兩個不同場景的 Canvas 軟體渲染與縮放、點選和拖曳、抽籤三次本機紀錄、提醒及證書、網站健檢。雲端瀏覽器 WebGL 被停用，Three.js 硬體渲染路徑未在該環境驗證；因此提供實際 3D 座標投影 Canvas 備援。已驗收實際 Google Apps Script 抽籤三次與提醒預覽寫入；本機 Ollama 未在使用者展示電腦驗收，未啟用寄信或觸發器。
