# 鍋編 AI｜RiverFish AI Assistant

川魚堂藥膳火鍋的 AI 行銷與營運助手展示專案。

## 目前版本
第一階段：前端可操作展示版。
- AI 行銷小編：依主題、平台、語氣產生模擬文案，可複製及儲存草稿。
- 好評變素材：將示範評論轉成社群貼文、輪播貼文及短影音腳本。
- 競品情報觀察：瀏覽示範情報及對川魚堂的行動靈感。
- 食材與進貨管理：查看季節食材建議、新增及刪除進貨價格紀錄。
- 使用 localStorage 儲存草稿與進貨紀錄。

## 如何執行
1. 下載或複製整個專案資料夾。
2. 使用 VS Code 開啟 `riverfish-ai`。
3. 使用 VS Code Live Server 開啟 `index.html`，或直接以瀏覽器開啟。
4. 建議使用 Chrome 或 Edge。

## 重要限制
- 目前 AI 生成為模擬邏輯，尚未呼叫 Gemini API。
- 評論與競品資料為示範資料，並非即時擷取。
- 進貨紀錄存在目前瀏覽器的 localStorage，不會自動同步到其他裝置。
- 正式串接 AI 時，API Key 必須放在後端環境變數，不可寫在前端或提交到公開 GitHub。
- 發文目前採草稿複製流程，沒有直接串接 Instagram、Facebook 或 LINE 發布 API。

## 專案結構
```text
riverfish-ai/
├── index.html
├── README.md
├── css/
│   └── style.css
├── data/
│   └── demo-data.js
└── js/
    ├── app.js
    ├── storage.js
    ├── marketing.js
    ├── reviews.js
    ├── competitor.js
    └── ingredients.js
```

## 下一步
1. 依實際店家資料校正品牌內容。
2. 將模擬文案生成改為 Gemini API。
3. 增加貼文編輯、排程及匯出功能。
4. 評估公開競品資料來源與合法的 API 整合方式。
5. 增加送貨單圖片辨識與價格歷史圖表。
