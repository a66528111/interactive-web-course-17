export const weeks = [
 {n:1,title:'Vibecoding（一）：課程介紹與能力地圖',short:'AI 協作與能力地圖',group:'基礎與規劃',tags:['AI 協作','Git','GitHub'],desc:'把需求轉化為可驗收的開發任務，建立工具與能力地圖，留下 AI 協作紀錄。',goal:'認識 VS Code、Git、GitHub、與 AI 協作的分工；記錄需求、回應、判斷與修正。',demo:'AI 協作紀錄產生器'},
 {n:2,title:'HTML5 及表單設計',short:'HTML5 表單設計',group:'基礎與規劃',tags:['HTML5','語意化','表單驗證'],desc:'透過標籤、表單、必填驗證與語意化結構，建立可操作的輸入介面。',goal:'使用 label、input、required、type 及表單提交事件，讓資訊完整且可驗證。',demo:'活動報名表單'},
 {n:3,title:'CSS／RWD 版面設計',short:'CSS 與響應式版面',group:'基礎與規劃',tags:['CSS','Flex','Grid','RWD'],desc:'使版面適應不同螢幕寬度，並保持清楚的閱讀層級。',goal:'運用 Grid、Flexbox、斷點與相對寬度，避免水平溢出。',demo:'多裝置版面預覽'},
 {n:4,title:'JavaScript（ES6+）核心語法',short:'ES6+ 核心語法',group:'基礎與規劃',tags:['ES6','陣列','事件'],desc:'從資料陣列取得結果，練習 map、filter、reduce、箭頭函式與事件處理。',goal:'將資料處理與呈現分離，重新計算篩選結果及統計。',demo:'商品清單與金額統計'},
 {n:5,title:'Vibecoding（二）：提示工程與架構描述',short:'提示工程與架構',group:'基礎與規劃',tags:['Prompt','架構','驗收'],desc:'先描述需求、資料與互動規則，再要求 AI 實作與檢驗。',goal:'以可執行的規格取代含糊指令，並清楚記錄假設與驗收標準。',demo:'提示詞與架構規格產生器'},
 {n:6,title:'本地端 AI 建置與串連',short:'本地端 AI 建置與串連',group:'基礎與規劃',tags:['Local AI','Ollama','API'],desc:'理解瀏覽器、模型服務與本地端推論流程，區分實際連線與示範。',goal:'以 HTTP 請求與 JSON 結果理解本地模型服務；連線失敗時明確呈現狀態。',demo:'本地 AI API 檢視器'},
 {n:7,title:'Vue 3 前端框架基礎',short:'Vue 3 BMI 計算機',group:'Vue 與資料',tags:['Vue 3','ref','computed','v-model'],desc:'保留原本 BMI 成果的核心邏輯。輸入改變時，畫面自動重新計算。',goal:'使用 Vue 3 響應式資料、computed、v-model；作業另外要求至少兩輪 AI 對話與個人看法。',demo:'原始 BMI 計算機整合版'},
 {n:8,title:'互動式網頁設計：AI 輔助元件化開發',short:'Vue 元件化開發',group:'Vue 與資料',tags:['Props','Emit','Component'],desc:'將作品卡、興趣卡及標籤拆成可重複使用的 Vue 元件。',goal:'透過 props 傳入資料、emit 發送事件，避免重複程式。',demo:'作品集卡片元件'},
 {n:9,title:'期中考',short:'期中整合複習',group:'Vue 與資料',tags:['整合','驗證','計算'],desc:'期中考原始考題已截止無法讀取。本頁提供依前八週主題自製的整合練習，不冒充原考卷。',goal:'整合表單、JavaScript 邏輯、Vue 響應式狀態與 CSS 版面。',demo:'購物清單整合練習'},
 {n:10,title:'Fetch API 與資料串接',short:'Fetch API 與資料串接',group:'Vue 與資料',tags:['Fetch','async/await','JSON'],desc:'串接不需金鑰的 MyMemory 翻譯 API，以 async/await 取得回應，支援重新抓取。',goal:'公開 API 真實請求、資料呈現、載入提示、錯誤處理和重新抓取按鈕。',demo:'即時翻譯 API'},
 {n:11,title:'3D 網站：我的 3D 地圖規劃',short:'3D 地圖規劃',group:'3D 與 AI Skill',tags:['場景','動線','規劃'],desc:'以虛構學習島規劃場景、統一視覺、互動功能與內容動線。',goal:'依教師的四項要求：場景與原因、視覺風格、操作方式、資料與走訪動線。',demo:'3D 地圖設計規劃板'},
 {n:12,title:'3D 網站：個人 3D 地圖展示',short:'3D 個人學習島',group:'3D 與 AI Skill',tags:['Three.js','WebGL','視角'],desc:'將課程內容設計為可旋轉、縮放、點擊的低多邊形學習島。',goal:'實際呈現與說明自製 3D 地圖，點選地標開啟對應內容。',demo:'學習島｜3D 地圖初版'},
 {n:13,title:'3D 網站：作品回饋與修正',short:'3D 作品回饋',group:'3D 與 AI Skill',tags:['回饋','迭代','QA'],desc:'收集與分類作品使用回饋，記錄待改善事項，不填寫虛構同學評語。',goal:'根據實際回饋排列修正優先順序，保留改版紀錄。',demo:'3D 回饋與修正清單'},
 {n:14,title:'3D 網站設計成 Skill',short:'3D 網站 Skill 與全新地圖',group:'3D 與 AI Skill',tags:['Skill','規則','新素材'],desc:'整理前兩週 AI 協作規則，建立可重用 SKILL.md，再使用不同素材生成第二個真實 3D 地圖。',goal:'教師要求修正版 Skill、新舊兩個網站網址及公開網路展示；公開需先確認。',demo:'星際學習站｜新版 3D 地圖'},
 {n:15,title:'Google Apps Script（一）',short:'GAS 隨機抽籤器',group:'自動化與驗收',tags:['GAS','SpreadsheetApp','亂數'],desc:'依老師簡報，從 S01–S20 模擬名單隨機抽出一位，寫回試算表並記錄時間。',goal:'教師要求使用模擬代號不放真實個資，親自成功執行至少三次；提供正式 Apps Script 程式與本機展示，12/29 雲端三次寫入已驗收。',demo:'模擬名單抽籤器'},
 {n:16,title:'GAS：指揮 AI 做提醒與證書',short:'GAS 提醒與證書',group:'自動化與驗收',tags:['GAS','Trigger','提醒','證書'],desc:'建立作業期限提醒與學習證書的可操作流程，提供腳本和明確測試模式。',goal:'依教師任選作業期限、社團、證照到期等情境，採作業期限；12/29 已真正執行雲端提醒預覽並寫回試算表；證書為網頁示範，不假裝寄送。',demo:'到期提醒及證書產生'},
 {n:17,title:'網站健檢與修版 Skill',short:'網站健檢與修版',group:'自動化與驗收',tags:['QA','可及性','RWD','Skill'],desc:'使用實際檢查項目找出問題，紀錄修正及重新驗證，並產出可重複使用的網站健檢 Skill。',goal:'按可讀性、操作性、資料驗證、響應式及錯誤狀態檢查自己的網站。',demo:'網站健檢與報告'}
]
export const groups=['基礎與規劃','Vue 與資料','3D 與 AI Skill','自動化與驗收']
export const initialProducts=[
 {id:1,name:'網頁設計筆記',category:'學習',price:90,qty:1},
 {id:2,name:'USB 隨身碟',category:'用品',price:250,qty:1},
 {id:3,name:'CSS 速查卡',category:'學習',price:50,qty:2},
 {id:4,name:'滑鼠墊',category:'用品',price:120,qty:1}
]
