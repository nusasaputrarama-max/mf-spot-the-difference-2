// game.js — Kopi Senja game state: marking differences, counter, timer,
// hints, score, keyboard crosshair and the win flow across three scenes.
import { SCENES, VIEW } from "./scenes.js";
import { playFound, playMiss, playHint, playWin, toggleMute, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const panels = [$("panel-left"), $("panel-right")];
const SVGNS = "http://www.w3.org/2000/svg";

const state = {
  scene: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  score: 0,
  combo: 0,
  startedAt: null,
  elapsedBefore: 0,
  timerId: null,
  finished: false,
  cross: { x: VIEW.w / 2, y: VIEW.h / 2, visible: false },
};

function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
function elapsed() {
  return state.elapsedBefore + (state.startedAt ? (Date.now() - state.startedAt) / 1000 : 0);
}
function setMessage(text, kind = "") {
  const el = $("message");
  el.textContent = text;
  el.className = kind;
}

function svgEl(tag, attrs) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

/* Draw a satisfying ring + tick on both panels at a found difference. */
function drawMarker(diff, animate = true) {
  for (const panel of panels) {
    const svg = panel.querySelector("svg");
    const g = svgEl("g", { class: animate ? "marker-pop" : "" });
    g.appendChild(svgEl("circle", { class: "marker-ring", cx: diff.x, cy: diff.y, r: diff.r }));
    const s = diff.r * 0.42;
    g.appendChild(svgEl("path", {
      class: "marker-check",
      d: `M${diff.x - s} ${diff.y} l${s * 0.75} ${s * 0.8} l${s * 1.25} ${-s * 1.5}`,
    }));
    svg.appendChild(g);
  }
}

function drawCrosshair() {
  document.querySelectorAll(".crosshair").forEach((n) => n.remove());
  if (!state.cross.visible || state.finished) return;
  for (const panel of panels) {
    const svg = panel.querySelector("svg");
    svg.appendChild(svgEl("circle", { class: "crosshair", cx: state.cross.x, cy: state.cross.y, r: 22 }));
    svg.appendChild(svgEl("circle", { class: "crosshair", cx: state.cross.x, cy: state.cross.y, r: 2.5 }));
  }
}

function renderHud() {
  const scene = SCENES[state.scene];
  const total = scene.diffs.length;
  const remaining = total - state.found.size;
  $("level-name").textContent = `${state.scene + 1} · ${scene.name}`;
  $("remaining-count").textContent = remaining;
  $("found-count").textContent = `${state.found.size} / ${total}`;
  $("score").textContent = state.score;
  $("mistakes").textContent = state.mistakes;
  $("hint-count").textContent = `(${state.hintsLeft} left)`;
  $("btn-hint").disabled = state.hintsLeft <= 0 || state.finished;
  $("btn-next").disabled = !state.finished || state.scene >= SCENES.length - 1;
  const dots = $("progress-dots");
  dots.innerHTML = "";
  scene.diffs.forEach((_, i) => {
    const d = document.createElement("span");
    d.className = "dot" + (state.found.has(i) ? " found" : "");
    d.textContent = "✓";
    dots.appendChild(d);
  });
}

function pulseRemaining() {
  const box = $("hud-remaining");
  box.classList.remove("pulse");
  void box.offsetWidth;
  box.classList.add("pulse");
}

function startTimer() {
  stopTimer();
  state.startedAt = Date.now();
  state.timerId = setInterval(() => {
    const secs = elapsed();
    $("timer").textContent = fmtTime(secs);
    // Time pressure you can feel: past par time the clock turns red and the
    // remaining counter throbs until the scene is finished.
    const over = secs > SCENES[state.scene].par;
    $("timer").classList.toggle("over-par", over);
    $("hud-remaining").classList.toggle("urgent", over && !state.finished);
  }, 250);
  $("timer").textContent = fmtTime(elapsed());
}
function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = null;
  if (state.startedAt) state.elapsedBefore = elapsed();
  state.startedAt = null;
}

function loadScene(index, keepScore = true) {
  state.scene = index;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.combo = 0;
  state.finished = false;
  state.elapsedBefore = 0;
  if (!keepScore) state.score = 0;
  const scene = SCENES[index];
  panels[0].innerHTML = scene.build(0);
  panels[1].innerHTML = scene.build(1);
  $("win-overlay").hidden = true;
  setMessage(`${scene.blurb} ${scene.diffs.length} differences are hiding — click either picture.`);
  renderHud();
  drawCrosshair();
  startTimer();
}

function nearestDiff(x, y) {
  const scene = SCENES[state.scene];
  let best = -1, bestDist = Infinity;
  scene.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  return best;
}

function markAt(x, y, panel) {
  if (state.finished) return;
  const scene = SCENES[state.scene];
  const idx = nearestDiff(x, y);
  if (idx >= 0) {
    state.found.add(idx);
    state.combo += 1;
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    drawMarker(scene.diffs[idx]);
    playFound(state.combo);
    pulseRemaining();
    const remaining = scene.diffs.length - state.found.size;
    setMessage(remaining > 0
      ? `Found it — ${scene.diffs[idx].label}. +${gained} · ${remaining} still hiding.`
      : `Found it — ${scene.diffs[idx].label}. That's the last one!`, "good");
    renderHud();
    if (remaining === 0) finishScene();
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 30);
    playMiss();
    const svg = panel.querySelector("svg");
    const xMark = svgEl("path", {
      class: "miss-x",
      d: `M${x - 10} ${y - 10} l20 20 M${x + 10} ${y - 10} l-20 20`,
    });
    svg.appendChild(xMark);
    setTimeout(() => xMark.remove(), 650);
    panel.classList.remove("shake");
    void panel.offsetWidth;
    panel.classList.add("shake");
    setMessage("No difference there — the two pictures agree at that spot. −30", "bad");
    renderHud();
  }
}

function finishScene() {
  state.finished = true;
  stopTimer();
  const scene = SCENES[state.scene];
  const secs = Math.round(elapsed());
  const timeBonus = Math.max(0, (scene.par - secs) * 5);
  state.score += timeBonus;
  playWin();
  const stars = state.mistakes === 0 && state.hintsLeft === 3 ? "★★★"
    : state.mistakes <= 3 ? "★★☆" : "★☆☆";
  $("win-stars").textContent = stars;
  const last = state.scene >= SCENES.length - 1;
  $("win-title").textContent = last ? "All three scenes complete!" : `${scene.name} complete!`;
  $("win-detail").innerHTML =
    `${scene.diffs.length} differences found in <b>${fmtTime(secs)}</b> · ` +
    `${state.mistakes} mistake${state.mistakes === 1 ? "" : "s"} · ` +
    `time bonus <b>+${timeBonus}</b><br>Total score <b>${state.score}</b>` +
    (last ? "<br>You have a sharp eye. Play again from the café?" : "");
  $("btn-win-next").textContent = last ? "↺ Play again" : "Next scene →";
  $("win-overlay").hidden = false;
  renderHud();
}

function useHint() {
  if (state.finished || state.hintsLeft <= 0) return;
  const scene = SCENES[state.scene];
  const open = scene.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  const idx = open[Math.floor(Math.random() * open.length)];
  const diff = scene.diffs[idx];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  playHint();
  for (const panel of panels) {
    const ring = svgEl("circle", { class: "hint-ring", cx: diff.x, cy: diff.y, r: diff.r + 12 });
    panel.querySelector("svg").appendChild(ring);
    setTimeout(() => ring.remove(), 2200);
  }
  setMessage("A hint ring pulses around one hiding difference. −50");
  renderHud();
}

function nextScene() {
  if (state.scene < SCENES.length - 1) loadScene(state.scene + 1);
  else loadScene(0, false);
}

/* Mouse: click either panel, coordinates mapped into picture space. */
panels.forEach((panel) => {
  panel.addEventListener("click", (ev) => {
    const rect = panel.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * VIEW.w;
    const y = (ev.clientY - rect.top) / rect.height * VIEW.h;
    markAt(x, y, panel);
  });
});

/* Keyboard: crosshair mirrors on both panels; Enter marks. */
document.addEventListener("keydown", (ev) => {
  const step = ev.shiftKey ? 6 : 18;
  const key = ev.key.toLowerCase();
  if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(key)) ev.preventDefault();
  if (key === "arrowleft" || key === "a") { state.cross.x = Math.max(0, state.cross.x - step); state.cross.visible = true; }
  else if (key === "arrowright" || key === "d") { state.cross.x = Math.min(VIEW.w, state.cross.x + step); state.cross.visible = true; }
  else if (key === "arrowup" || key === "w") { state.cross.y = Math.max(0, state.cross.y - step); state.cross.visible = true; }
  else if (key === "arrowdown" || key === "s") { state.cross.y = Math.min(VIEW.h, state.cross.y + step); state.cross.visible = true; }
  else if (key === "enter" || key === " ") { state.cross.visible = true; markAt(state.cross.x, state.cross.y, panels[0]); }
  else if (key === "h") useHint();
  else if (key === "r") loadScene(state.scene);
  else if (key === "m") toggleSound();
  else if (key === "n" && state.finished) nextScene();
  drawCrosshair();
});

function toggleSound() {
  const muted = toggleMute();
  $("btn-sound").textContent = muted ? "🔇 Sound off" : "🔊 Sound on";
  $("btn-sound").setAttribute("aria-pressed", String(!muted));
}

$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => loadScene(state.scene));
$("btn-next").addEventListener("click", nextScene);
$("btn-win-next").addEventListener("click", nextScene);
$("btn-sound").addEventListener("click", toggleSound);

/* Demo mode for screenshots and curious players: ?scene=2&found=4 pre-marks
   the first differences through the same marking path a click uses. */
const params = new URLSearchParams(location.search);
const startScene = Math.min(SCENES.length - 1, Math.max(0, Number(params.get("scene") || 0)));
loadScene(startScene, false);
const preFound = Math.min(SCENES[startScene].diffs.length - 1, Math.max(0, Number(params.get("found") || 0)));
for (let i = 0; i < preFound; i++) {
  const d = SCENES[startScene].diffs[i];
  markAt(d.x, d.y, panels[0]);
}
if (params.get("crosshair") === "1") { state.cross.visible = true; drawCrosshair(); }
