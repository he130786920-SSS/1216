// p5.js 互動遊戲地圖繪製與動態特效
let mapData = null;
let completedSet = new Set();
let unlockedMax = 0;

let stars = [];
let particles = [];
let explorerPos = { x: 0, y: 0 };
let targetPos = { x: 0, y: 0 };
let hoveredIndex = -1;

window.onMapDataUpdated = function (data, completed, unlocked) {
  mapData = data;
  completedSet = new Set(completed);
  unlockedMax = unlocked;

  if (mapData && mapData.stages.length > 0 && typeof width !== "undefined") {
    const curStage = mapData.stages[Math.min(unlockedMax, mapData.stages.length - 1)];
    targetPos.x = curStage.x * width;
    targetPos.y = curStage.y * height;
    if (explorerPos.x === 0 && explorerPos.y === 0) {
      explorerPos.x = targetPos.x;
      explorerPos.y = targetPos.y;
    }
  }
};

window.triggerCelebration = function (normX, normY) {
  if (typeof width === "undefined") return;
  const cx = normX * width;
  const cy = normY * height;
  const colors = ["#fbbf24", "#34d399", "#38bdf8", "#f472b6", "#a78bfa"];
  for (let i = 0; i < 45; i++) {
    const angle = random(TWO_PI);
    const speed = random(2, 7);
    particles.push({
      x: cx,
      y: cy,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed - 2,
      size: random(5, 10),
      color: random(colors),
      alpha: 255
    });
  }
};

function setup() {
  const container = document.getElementById("p5-container");
  const w = container ? container.clientWidth : 960;
  const h = 420;
  const canvas = createCanvas(w, h);
  canvas.parent("p5-container");
  textAlign(CENTER, CENTER);

  for (let i = 0; i < 65; i++) {
    stars.push({
      x: random(w),
      y: random(h),
      r: random(1.2, 3.2),
      phase: random(TWO_PI)
    });
  }

  if (window.GameApp && window.GameApp.currentData) {
    window.onMapDataUpdated(
      window.GameApp.currentData,
      window.GameApp.completedStages,
      window.GameApp.unlockedMaxIndex
    );
  }
}

function windowResized() {
  const container = document.getElementById("p5-container");
  if (!container) return;
  resizeCanvas(container.clientWidth, 420);
  if (mapData && mapData.stages.length > 0) {
    const curStage = mapData.stages[Math.min(unlockedMax, mapData.stages.length - 1)];
    targetPos.x = curStage.x * width;
    targetPos.y = curStage.y * height;
  }
}

function draw() {
  drawGradientBackground();
  drawStars();

  if (!mapData || !mapData.stages) {
    fill(255);
    noStroke();
    textSize(18);
    text("載入互動地圖中...", width / 2, height / 2);
    return;
  }

  drawPaths();
  drawStageNodes();
  drawExplorer();
  drawParticles();
}

function drawGradientBackground() {
  const topCol = color(mapData?.theme?.bgTop || "#0f172a");
  const botCol = color(mapData?.theme?.bgBottom || "#1e3a5f");
  for (let y = 0; y < height; y += 2) {
    const t = y / height;
    stroke(lerpColor(topCol, botCol, t));
    strokeWeight(2);
    line(0, y, width, y);
  }

  // 裝飾山丘輪廓
  noStroke();
  fill(255, 255, 255, 12);
  beginShape();
  vertex(0, height);
  for (let x = 0; x <= width; x += 40) {
    const y = height - 70 - sin(x * 0.008) * 35 - cos(x * 0.015) * 18;
    vertex(x, y);
  }
  vertex(width, height);
  endShape(CLOSE);
}

function drawStars() {
  noStroke();
  for (const s of stars) {
    const alpha = 110 + sin(frameCount * 0.03 + s.phase) * 90;
    fill(255, 255, 255, alpha);
    circle(s.x % width, s.y, s.r);
  }
}

function drawPaths() {
  const stages = mapData.stages;
  const pathCol = color(mapData?.theme?.pathColor || "#38bdf8");

  for (let i = 0; i < stages.length - 1; i++) {
    const x1 = stages[i].x * width;
    const y1 = stages[i].y * height;
    const x2 = stages[i + 1].x * width;
    const y2 = stages[i + 1].y * height;
    const isUnlockedPath = i < unlockedMax;

    strokeWeight(isUnlockedPath ? 6 : 4);
    if (isUnlockedPath) {
      stroke(pathCol);
    } else {
      stroke(148, 163, 184, 110);
    }

    // 繪製虛線路徑
    const steps = 16;
    for (let s = 0; s < steps; s += 2) {
      const t1 = s / steps;
      const t2 = (s + 1) / steps;
      line(lerp(x1, x2, t1), lerp(y1, y2, t1), lerp(x1, x2, t2), lerp(y1, y2, t2));
    }
  }
}

function drawStageNodes() {
  hoveredIndex = -1;
  const stages = mapData.stages;
  const accent = color(mapData?.theme?.accentColor || "#f59e0b");

  stages.forEach((stage, idx) => {
    const x = stage.x * width;
    const y = stage.y * height;
    const isCompleted = completedSet.has(idx);
    const isLocked = idx > unlockedMax;
    const isCurrent = idx === unlockedMax && !isCompleted;

    const d = dist(mouseX, mouseY, x, y);
    const isHover = d < 32 && !isLocked;
    if (isHover) hoveredIndex = idx;

    // 呼吸光圈（目前可挑戰關卡）
    if (isCurrent) {
      const pulse = 38 + sin(frameCount * 0.08) * 7;
      noFill();
      stroke(red(accent), green(accent), blue(accent), 170);
      strokeWeight(3);
      circle(x, y, pulse * 2);
    }

    // 節點主體
    strokeWeight(isHover ? 4 : 3);
    if (isCompleted) {
      fill("#16a34a");
      stroke("#bbf7d0");
    } else if (isLocked) {
      fill("#334155");
      stroke("#64748b");
    } else {
      fill("#2563eb");
      stroke("#fde047");
    }

    const r = isHover ? 32 : 28;
    circle(x, y, r * 2);

    // 圖示
    noStroke();
    textSize(22);
    fill(255);
    text(isLocked ? "🔒" : stage.icon, x, y + 1);

    // 關卡標籤
    fill(15, 23, 42, 210);
    rectMode(CENTER);
    rect(x, y + 46, 132, 24, 12);
    fill(isLocked ? "#94a3b8" : "#f8fafc");
    textSize(12);
    text(`第 ${stage.id} 關${isCompleted ? " ✅" : ""}`, x, y + 46);
  });

  cursor(hoveredIndex !== -1 ? HAND : ARROW);
}

function drawExplorer() {
  explorerPos.x = lerp(explorerPos.x, targetPos.x, 0.08);
  explorerPos.y = lerp(explorerPos.y, targetPos.y, 0.08);

  const bob = sin(frameCount * 0.1) * 4;
  noStroke();
  textSize(24);
  text("🧭", explorerPos.x, explorerPos.y - 44 + bob);
}

function drawParticles() {
  noStroke();
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.alpha -= 4;

    const c = color(p.color);
    c.setAlpha(p.alpha);
    fill(c);
    circle(p.x, p.y, p.size);

    if (p.alpha <= 0) {
      particles.splice(i, 1);
    }
  }
}

function mousePressed() {
  if (hoveredIndex !== -1 && window.GameApp) {
    window.GameApp.openStage(hoveredIndex);
  }
}
