# H5P × p5.js 遊戲地圖專案（20261216）

本專案為網頁教材課程作業，整合 **H5P 遊戲地圖（Game Map）** 與 **p5.js 互動畫布**，並具備即時作答紀錄、總分統計、CSV 匯出與 H5P 載入檢查功能。

## 📁 檔案結構
```
20261216/
├── .vscode/
│   └── settings.json        # VS Code Live Server 與格式化設定
├── h5p/
│   ├── main/                # 我的內容（數位探索闖關地圖，共 5 關）
│   │   ├── h5p.json
│   │   └── content/content.json
│   └── examples/gamemap/    # 範例：遊戲地圖（生活英語闖關，共 4 關）
│       ├── h5p.json
│       └── content/content.json
├── index.html               # 主網頁結構
├── style.css                # 介面樣式與響應式設計
├── app.js                   # H5P 內容載入、作答紀錄、CSV 匯出與診斷報告
├── sketch.js                # p5.js 互動地圖畫布與答對慶祝粒子特效
└── README.md                # 專案說明
```

## 🚀 如何在 VS Code 開啟與執行
1. 解壓縮 `20261216.zip`，在 VS Code 點選 **檔案 → 開啟資料夾**，選擇 `20261216`。
2. 安裝並使用 **Live Server** 擴充套件，在 `index.html` 點擊右鍵 → **Open with Live Server**。
3. 也可直接上傳至 GitHub Repository 並啟用 **GitHub Pages** 即可線上瀏覽。
