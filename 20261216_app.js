// H5P × p5.js 遊戲地圖核心控制器
// 支援從 h5p/main/content/content.json 動態載入，若直接以 file:// 開啟則自動啟用內建備援資料

const FALLBACK_CONTENTS = {
  "main": {
    "title": "數位探索闖關地圖（我的內容）",
    "subtitle": "點擊地圖上的關卡節點完成挑戰，解鎖下一關並累積分數！",
    "theme": {
      "bgTop": "#0f172a",
      "bgBottom": "#1e3a5f",
      "pathColor": "#38bdf8",
      "accentColor": "#f59e0b"
    },
    "stages": [
      {
        "id": 1,
        "name": "第 1 關：HTML 基礎營地",
        "x": 0.14,
        "y": 0.68,
        "icon": "🏕️",
        "question": "在 HTML 網頁結構中，哪一個標籤用來定義「最主要的大標題」？",
        "options": [
          "<h1>",
          "<head>",
          "<title>",
          "<p>"
        ],
        "answer": 0,
        "points": 20,
        "hint": "標題標籤從 h1 到 h6，數字越小字體越大、層級越高。",
        "explanation": "<h1> 代表第一層級主標題，通常用於頁面最重要的標題。"
      },
      {
        "id": 2,
        "name": "第 2 關：CSS 風格森林",
        "x": 0.32,
        "y": 0.36,
        "icon": "🌲",
        "question": "如果想讓網頁上的元素使用彈性排版（Flexbox），應該設定哪一個 CSS 屬性？",
        "options": [
          "position: flex;",
          "display: flex;",
          "layout: flex;",
          "float: flex;"
        ],
        "answer": 1,
        "points": 20,
        "hint": "這個屬性用來決定元素的「顯示模式」。",
        "explanation": "display: flex; 會將容器設為彈性盒模型，方便進行水平與垂直對齊。"
      },
      {
        "id": 3,
        "name": "第 3 關：p5.js 創意湖泊",
        "x": 0.52,
        "y": 0.65,
        "icon": "🎨",
        "question": "在 p5.js 程式架構中，哪一個函式會在畫布建立後「每秒不斷重複執行」來繪製動畫？",
        "options": [
          "setup()",
          "preload()",
          "draw()",
          "createCanvas()"
        ],
        "answer": 2,
        "points": 20,
        "hint": "setup() 只執行一次，另一個核心函式負責持續更新畫面。",
        "explanation": "draw() 預設每秒執行約 60 次，是 p5.js 製作互動與動畫的核心迴圈。"
      },
      {
        "id": 4,
        "name": "第 4 關：H5P 互動山谷",
        "x": 0.72,
        "y": 0.34,
        "icon": "⛰️",
        "question": "H5P 互動教材中，透過哪一種標準格式可以即時回傳學生的作答紀錄與分數？",
        "options": [
          "xAPI (Experience API)",
          "PDF",
          "MP4",
          "PNG"
        ],
        "answer": 0,
        "points": 20,
        "hint": "這是數位學習領域常用來追蹤學習歷程的 API 標準。",
        "explanation": "H5P 內建 xAPI 事件機制，可即時捕捉學生的作答內容、對錯與得分。"
      },
      {
        "id": 5,
        "name": "第 5 關：GitHub Pages 終點城堡",
        "x": 0.88,
        "y": 0.58,
        "icon": "🏰",
        "question": "將靜態網頁專案發佈到 GitHub Pages 時，根目錄通常需要哪一個預設首頁檔案？",
        "options": [
          "main.txt",
          "home.doc",
          "index.html",
          "start.css"
        ],
        "answer": 2,
        "points": 20,
        "hint": "瀏覽器開啟網站網址時，預設會尋找的 HTML 檔名。",
        "explanation": "網站伺服器與 GitHub Pages 預設皆以 index.html 作為進入點。"
      }
    ]
  },
  "gamemap": {
    "title": "生活英語闖關地圖（Game Map 範例）",
    "subtitle": "跟著地圖環遊生活場景，完成英語小測驗！",
    "theme": {
      "bgTop": "#134e4a",
      "bgBottom": "#0f766e",
      "pathColor": "#5eead4",
      "accentColor": "#fbbf24"
    },
    "stages": [
      {
        "id": 1,
        "name": "第 1 關：咖啡廳點餐",
        "x": 0.16,
        "y": 0.62,
        "icon": "☕",
        "question": "在咖啡廳想點一杯「外帶美式咖啡」，下列哪一句最自然？",
        "options": [
          "I'd like an Americano to go, please.",
          "I want coffee walk outside.",
          "Give me Americano run away.",
          "Coffee is going to home."
        ],
        "answer": 0,
        "points": 25,
        "hint": "外帶常用片語是「to go」或「takeaway」。",
        "explanation": "I'd like ... to go, please. 是最禮貌且道地的點餐外帶用法。"
      },
      {
        "id": 2,
        "name": "第 2 關：捷運問路",
        "x": 0.4,
        "y": 0.35,
        "icon": "🚇",
        "question": "想禮貌詢問「請問最近的捷運站在哪裡？」，應該怎麼說？",
        "options": [
          "Where is MRT go?",
          "Excuse me, could you tell me where the nearest MRT station is?",
          "Tell me MRT station now.",
          "How much is the nearest MRT station?"
        ],
        "answer": 1,
        "points": 25,
        "hint": "使用 Excuse me 與 could you tell me 開頭最禮貌。",
        "explanation": "間接問句語序為 where + 主詞 + 動詞，因此是 where the nearest MRT station is。"
      },
      {
        "id": 3,
        "name": "第 3 關：書店結帳",
        "x": 0.65,
        "y": 0.66,
        "icon": "📚",
        "question": "店員問你「Do you need a receipt?」，這句話的意思是什麼？",
        "options": [
          "你需要塑膠袋嗎？",
          "你需要收據（發票）嗎？",
          "你要刷卡嗎？",
          "你有會員卡嗎？"
        ],
        "answer": 1,
        "points": 25,
        "hint": "receipt 發音為 /rɪˈsiːt/，p 不發音。",
        "explanation": "receipt 的意思是「收據、發票」。"
      },
      {
        "id": 4,
        "name": "第 4 關：機場登機",
        "x": 0.85,
        "y": 0.38,
        "icon": "✈️",
        "question": "在機場看到告示牌寫著「Boarding Gate 12」，代表什麼意思？",
        "options": [
          "12 號行李轉盤",
          "12 號免稅商店",
          "12 號登機門",
          "12 號海關出口"
        ],
        "answer": 2,
        "points": 25,
        "hint": "boarding 是登機，gate 是門。",
        "explanation": "Boarding Gate 即為「登機門」。"
      }
    ]
  }
};

window.GameApp = {
  currentKey: "main",
  currentData: null,
  completedStages: new Set(),
  unlockedMaxIndex: 0,
  records: [],
  activeStageIndex: null,
  selectedOptionIndex: null,
  diagnostics: [],

  async init() {
    this.bindEvents();
    await this.loadContent("main");
  },

  bindEvents() {
    const select = document.getElementById("contentSelect");
    select.addEventListener("change", (e) => {
      this.loadContent(e.target.value);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      this.completedStages.clear();
      this.unlockedMaxIndex = 0;
      this.renderQuickBar();
      this.updateProgressBadge();
      if (typeof window.onMapDataUpdated === "function") {
        window.onMapDataUpdated(this.currentData, this.completedStages, this.unlockedMaxIndex);
      }
    });

    document.getElementById("closeModalBtn").addEventListener("click", () => this.closeModal());
    document.getElementById("modalBackdrop").addEventListener("click", () => this.closeModal());
    document.getElementById("nextStageBtn").addEventListener("click", () => this.closeModal());

    document.getElementById("showHintBtn").addEventListener("click", () => {
      document.getElementById("hintText").classList.remove("hidden");
    });

    document.getElementById("submitAnswerBtn").addEventListener("click", () => this.submitAnswer());

    document.getElementById("exportCsvBtn").addEventListener("click", () => this.exportCsv());
    document.getElementById("clearLogBtn").addEventListener("click", () => {
      this.records = [];
      this.renderRecords();
    });

    document.getElementById("copyReportBtn").addEventListener("click", () => this.copyDiagnosticReport());
  },

  async loadContent(key) {
    this.currentKey = key;
    this.completedStages.clear();
    this.unlockedMaxIndex = 0;
    this.diagnostics = [];

    const jsonPath = key === "main"
      ? "h5p/main/content/content.json"
      : "h5p/examples/gamemap/content/content.json";
    const metaPath = key === "main"
      ? "h5p/main/h5p.json"
      : "h5p/examples/gamemap/h5p.json";

    this.addDiag(`時間：${new Date().toLocaleString("zh-TW")}`);
    this.addDiag(`目前網址：${window.location.href}`);
    this.addDiag(`載入模式：${key === "main" ? "我的內容（h5p/main）" : "範例：遊戲地圖（Game Map）"}`);
    this.addDiag(`p5.js 狀態：${typeof p5 !== "undefined" ? "✅ 已載入" : "❌ 未載入（請檢查網路連線）"}`);

    try {
      const [metaRes, contentRes] = await Promise.all([
        fetch(metaPath),
        fetch(jsonPath)
      ]);
      if (!metaRes.ok || !contentRes.ok) {
        throw new Error(`HTTP 狀態錯誤 (meta: ${metaRes.status}, content: ${contentRes.status})`);
      }
      const meta = await metaRes.json();
      const content = await contentRes.json();
      this.currentData = content;
      this.addDiag(`H5P 套件資訊：✅ 成功載入 ${metaPath}（${meta.mainLibrary || "H5P.GameMap"}）`);
      this.addDiag(`H5P 題庫資料：✅ 成功載入 ${jsonPath}（共 ${content.stages.length} 關）`);
    } catch (err) {
      this.currentData = FALLBACK_CONTENTS[key];
      this.addDiag(`H5P 外部 JSON 載入提示：⚠️ 無法透過 fetch 讀取 ${jsonPath}（若為直接雙擊 HTML 開啟屬正常 CORS 限制，建議使用 VS Code Live Server）`);
      this.addDiag(`備援機制：✅ 已自動切換為內建教材資料（共 ${this.currentData.stages.length} 關），所有功能可正常運作。`);
    }

    document.getElementById("mapTitle").textContent = this.currentData.title;
    document.getElementById("mapSubtitle").textContent = this.currentData.subtitle;
    this.renderQuickBar();
    this.updateProgressBadge();
    this.renderDiagnostics();

    if (typeof window.onMapDataUpdated === "function") {
      window.onMapDataUpdated(this.currentData, this.completedStages, this.unlockedMaxIndex);
    }
  },

  updateProgressBadge() {
    const total = this.currentData ? this.currentData.stages.length : 0;
    const done = this.completedStages.size;
    document.getElementById("progressBadge").textContent = `進度：${done} / ${total} 關`;
  },

  renderQuickBar() {
    const bar = document.getElementById("stageQuickBar");
    bar.innerHTML = "";
    if (!this.currentData) return;

    this.currentData.stages.forEach((stage, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isCompleted = this.completedStages.has(idx);
      const isLocked = idx > this.unlockedMaxIndex;

      btn.className = "stage-pill" + (isCompleted ? " completed" : "") + (isLocked ? " locked" : "");
      btn.disabled = isLocked;
      btn.textContent = `${stage.icon} 第 ${stage.id} 關${isCompleted ? " ✅" : isLocked ? " 🔒" : ""}`;
      btn.addEventListener("click", () => this.openStage(idx));
      bar.appendChild(btn);
    });
  },

  openStage(index) {
    if (!this.currentData || index > this.unlockedMaxIndex) return;
    const stage = this.currentData.stages[index];
    this.activeStageIndex = index;
    this.selectedOptionIndex = null;

    document.getElementById("modalStageTitle").textContent = `${stage.icon} ${stage.name}（${stage.points} 分）`;
    document.getElementById("modalQuestion").textContent = stage.question;

    const hintText = document.getElementById("hintText");
    hintText.textContent = stage.hint;
    hintText.classList.add("hidden");

    const feedbackBox = document.getElementById("feedbackBox");
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";

    document.getElementById("submitAnswerBtn").classList.remove("hidden");
    document.getElementById("nextStageBtn").classList.add("hidden");

    const optionsList = document.getElementById("modalOptions");
    optionsList.innerHTML = "";
    stage.options.forEach((opt, i) => {
      const label = document.createElement("label");
      label.className = "option-item";
      label.innerHTML = `<input type="radio" name="quizOption" value="${i}" /> <span>${this.escapeHtml(opt)}</span>`;
      label.addEventListener("click", () => {
        document.querySelectorAll(".option-item").forEach(el => el.classList.remove("selected"));
        label.classList.add("selected");
        this.selectedOptionIndex = i;
      });
      optionsList.appendChild(label);
    });

    document.getElementById("quizModal").classList.remove("hidden");
  },

  closeModal() {
    document.getElementById("quizModal").classList.add("hidden");
  },

  submitAnswer() {
    if (this.selectedOptionIndex === null) {
      alert("請先選擇一個答案！");
      return;
    }

    const stage = this.currentData.stages[this.activeStageIndex];
    const isCorrect = this.selectedOptionIndex === stage.answer;
    const earned = isCorrect ? stage.points : 0;

    // 標示選項狀態
    const optionEls = document.querySelectorAll(".option-item");
    optionEls.forEach((el, idx) => {
      const input = el.querySelector("input");
      input.disabled = true;
      if (idx === stage.answer) el.classList.add("correct");
      else if (idx === this.selectedOptionIndex && !isCorrect) el.classList.add("wrong");
    });

    const feedbackBox = document.getElementById("feedbackBox");
    feedbackBox.classList.remove("hidden");
    if (isCorrect) {
      feedbackBox.className = "feedback-box correct";
      feedbackBox.textContent = `🎉 答對了！獲得 ${earned} 分。解析：${stage.explanation}`;
      this.completedStages.add(this.activeStageIndex);
      if (this.activeStageIndex + 1 > this.unlockedMaxIndex && this.activeStageIndex + 1 < this.currentData.stages.length) {
        this.unlockedMaxIndex = this.activeStageIndex + 1;
      }
      if (typeof window.triggerCelebration === "function") {
        window.triggerCelebration(stage.x, stage.y);
      }
    } else {
      feedbackBox.className = "feedback-box wrong";
      feedbackBox.textContent = `❌ 答錯囉！正確答案是「${stage.options[stage.answer]}」。解析：${stage.explanation}`;
    }

    // 寫入作答紀錄（仿 H5P xAPI 紀錄格式）
    this.records.push({
      time: new Date().toLocaleTimeString("zh-TW", { hour12: false }),
      stage: `第 ${stage.id} 關`,
      question: stage.question,
      response: stage.options[this.selectedOptionIndex],
      isCorrect,
      score: earned
    });

    this.renderRecords();
    this.renderQuickBar();
    this.updateProgressBadge();

    if (typeof window.onMapDataUpdated === "function") {
      window.onMapDataUpdated(this.currentData, this.completedStages, this.unlockedMaxIndex);
    }

    document.getElementById("submitAnswerBtn").classList.add("hidden");
    document.getElementById("nextStageBtn").classList.remove("hidden");
  },

  renderRecords() {
    const tbody = document.getElementById("recordTableBody");
    const totalCell = document.getElementById("totalScoreCell");

    if (this.records.length === 0) {
      tbody.innerHTML = `<tr class="empty-row"><td colspan="6">尚無作答紀錄，請點擊地圖上的關卡開始挑戰！</td></tr>`;
      totalCell.textContent = "總分：尚未作答";
      return;
    }

    tbody.innerHTML = "";
    let totalScore = 0;
    let correctCount = 0;

    this.records.forEach((rec) => {
      totalScore += rec.score;
      if (rec.isCorrect) correctCount++;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${rec.time}</td>
        <td>${rec.stage}</td>
        <td>${this.escapeHtml(rec.question)}</td>
        <td>${this.escapeHtml(rec.response)}</td>
        <td>${rec.isCorrect ? '<span class="badge-ok">✔ 正確</span>' : '<span class="badge-no">✘ 錯誤</span>'}</td>
        <td><strong>${rec.score}</strong></td>
      `;
      tbody.appendChild(tr);
    });

    totalCell.textContent = `總分：${totalScore} 分（作答 ${this.records.length} 次，答對 ${correctCount} 次）`;
  },

  exportCsv() {
    if (this.records.length === 0) {
      alert("目前還沒有作答紀錄可以匯出喔！");
      return;
    }
    const headers = ["時間", "關", "題目", "作答", "對錯", "得分"];
    const rows = this.records.map(r => [
      r.time,
      r.stage,
      `"${r.question.replace(/"/g, '""')}"`,
      `"${r.response.replace(/"/g, '""')}"`,
      r.isCorrect ? "正確" : "錯誤",
      r.score
    ]);
    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `H5P_GameMap_作答紀錄_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },

  addDiag(line) {
    this.diagnostics.push(line);
  },

  renderDiagnostics() {
    document.getElementById("diagnosticOutput").textContent = this.diagnostics.join("\n");
  },

  async copyDiagnosticReport() {
    const text = document.getElementById("diagnosticOutput").textContent;
    try {
      await navigator.clipboard.writeText(text);
      alert("已複製 H5P 載入檢查報告到剪貼簿！");
    } catch {
      alert("無法自動複製，請手動選取下方報告文字。");
    }
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
};

window.addEventListener("DOMContentLoaded", () => {
  window.GameApp.init();
});
