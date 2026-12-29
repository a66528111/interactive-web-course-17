# GAS 15、16 週實作
1. 使用自己的 Google 試算表（新建空白，避免改動舊資料），開啟擴充功能 → Apps Script。
2. 將 Code.gs 貼入新專案，儲存。確認帳號是自己的。
3. 執行 setupDemo，確認模擬名單 S01–S20、抽籤紀錄、作業期限三張工作表已建立。
4. 執行 drawStudent 三次，逐次檢查抽籤紀錄有代號與時間，不使用真實姓名。
5. 修改作業期限的示範項目後執行 checkDueTasks，查看執行記錄。不寄信。
6. 若要傳提醒，本人確認並授予 MailApp 權限後才執行 sendReminderToSelf；若真的需要自動通知，確認後才執行 installDailyReminder，會建立每日約 8 時觸發器，可在觸發條件頁刪除。不應在未驗收前啟用自動寄信。
7. makeDemoCertificate 在自己的 Drive 產生課堂示範證書；需文件權限，不公開。
網站內的抽籤、提醒與證書是本機展示，不是已在 Google 執行的證據。程式在此未經使用者 Google 帳號授權及真實試算表測試。

## 已實測版本
Code.tested.gs 是 12/29 綁定試算表驗收的實際版本（不含 MailApp、DocumentApp 或排程），結果見實測結果.md；原 Code.gs 是供額外進階功能自行授權的範例。
