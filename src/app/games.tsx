"use client";

import { ArrowLeft, FlaskConical, Grid2X2, Landmark, Leaf, Sparkles, Sword, Timer, Wheat } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type GameId = "siege" | "farm" | "dungeon" | "alchemy" | "tavern" | "maze" | "runes" | "memory";
type GameInfo = { id: GameId; name: string; subtitle: string; icon: typeof Wheat; number: string };
type Point = { x: number; y: number };
type Crop = { stage: 0 | 1 | 2 | 3; growth: number; watered: boolean };
type Enemy = Point & { hp: number; speed: number };

const gameList: GameInfo[] = [
  { id: "siege", name: "Ortaçağ Kuşatması", subtitle: "Nişan al, ateş et, kaleni güçlendir.", icon: Landmark, number: "01" },
  { id: "farm", name: "Karanlık Hasat Çiftliği", subtitle: "Ekin yetiştir, altın kazan, tarlanı aç.", icon: Wheat, number: "02" },
  { id: "dungeon", name: "Zindan Şövalyesi", subtitle: "İskeletleri yen, kapıya ulaş.", icon: Sword, number: "03" },
  { id: "alchemy", name: "Simyacı İksir Atölyesi", subtitle: "Tarifi tamamla, siparişleri yetiştir.", icon: FlaskConical, number: "04" },
  { id: "tavern", name: "Kraliyet Han Zarı", subtitle: "Farkle: risk al, puanı zamanında sakla.", icon: Sparkles, number: "05" },
  { id: "maze", name: "Gölge Labirenti", subtitle: "Meşale ışığında çıkışı bul.", icon: Leaf, number: "06" },
  { id: "runes", name: "2048: Kadim Rünler", subtitle: "Rünleri kaydır ve birleştir.", icon: Grid2X2, number: "07" },
  { id: "memory", name: "Mistik Hafıza & Refleks", subtitle: "Sırayı hatırla, mührü tamamla.", icon: Timer, number: "08" },
];

type GameState = {
  id: GameId;
  active: boolean;
  finished: boolean;
  seconds: number;
  elapsed: number;
  score: number;
  gold: number;
  seeds: number;
  crops: Crop[];
  fieldCount: number;
  castleHp: number;
  wave: number;
  archers: number;
  mage: boolean;
  enemies: Enemy[];
  arrows: (Point & { vx: number; vy: number })[];
  spawnTimer: number;
  autoFire: number;
  aim: Point;
  knight: Point;
  knightHp: number;
  shielding: boolean;
  skeletons: Enemy[];
  enemyTick: number;
  order: number[];
  orderPosition: number;
  ordersDone: number;
  recipeFlash: number;
  dice: number[];
  held: boolean[];
  turnScore: number;
  selectionScore: number;
  maze: Point;
  runes: number[];
  runeTouch: Point;
  sequence: number[];
  sequenceInput: number[];
  memoryPhase: "ready" | "show" | "input" | "lost";
  memoryTimer: number;
};

const mazeRows = [
  "111111111",
  "100000101",
  "101110101",
  "101000001",
  "101011101",
  "100010001",
  "111010101",
  "100000001",
  "111111111",
];
const runeSymbols = ["☾", "✦", "♜", "⚔"];

function createGame(id: GameId): GameState {
  const crops = Array.from({ length: 8 }, (_, index): Crop => ({
    stage: index < 3 ? 0 : 0,
    growth: 0,
    watered: false,
  }));
  const runes = Array(16).fill(0);
  runes[5] = 2;
  runes[10] = 2;
  return {
    id, active: id === "alchemy", finished: false,
    seconds: id === "siege" ? 90 : id === "dungeon" || id === "maze" ? 60 : id === "alchemy" ? 60 : id === "tavern" ? 60 : 30,
    elapsed: 0, score: 0, gold: id === "farm" ? 18 : id === "siege" ? 20 : 0, seeds: 3,
    crops, fieldCount: 3, castleHp: 8, wave: 1, archers: 0, mage: false,
    enemies: [], arrows: [], spawnTimer: 1.8, autoFire: 0, aim: { x: 0, y: 0 },
    knight: { x: 1, y: 1 }, knightHp: 5, shielding: false,
    skeletons: [{ x: 5, y: 2, hp: 1, speed: 0 }, { x: 6, y: 5, hp: 1, speed: 0 }, { x: 3, y: 5, hp: 1, speed: 0 }],
    enemyTick: 0, order: [0, 2, 1], orderPosition: 0, ordersDone: 0, recipeFlash: 0,
    dice: [], held: [], turnScore: 0, selectionScore: 0,
    maze: { x: 1, y: 1 }, runes, runeTouch: { x: 1, y: 1 },
    sequence: [], sequenceInput: [], memoryPhase: "ready", memoryTimer: 0,
  };
}

function copyGameState(state: GameState): GameState {
  return {
    ...state,
    crops: state.crops.map((crop) => ({ ...crop })),
    enemies: state.enemies.map((enemy) => ({ ...enemy })),
    arrows: state.arrows.map((arrow) => ({ ...arrow })),
    skeletons: state.skeletons.map((enemy) => ({ ...enemy })),
    aim: { ...state.aim },
    knight: { ...state.knight },
    maze: { ...state.maze },
    runes: [...state.runes],
    runeTouch: { ...state.runeTouch },
    sequence: [...state.sequence],
    sequenceInput: [...state.sequenceInput],
    order: [...state.order],
    dice: [...state.dice],
    held: [...state.held],
  };
}

function playTone(contextRef: { current: AudioContext | null }, frequency = 460, duration = .14) {
  const context = contextRef.current ?? new window.AudioContext();
  contextRef.current = context;
  if (context.state === "suspended") void context.resume();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(.055, context.currentTime + .012);
  gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
}

function updateGame(state: GameState, dt: number, width: number, height: number) {
  if (state.id === "farm") {
    for (const crop of state.crops) {
      if (crop.stage === 2 && crop.watered) {
        crop.growth += dt;
        if (crop.growth > 4 && crop.growth <= 9) crop.stage = 3;
        if (crop.growth > 9) { crop.stage = 3; crop.watered = false; }
      }
    }
    return;
  }
  if (!state.active || state.finished) return;
  state.elapsed += dt;
  state.seconds = Math.max(0, state.seconds - dt);
  if (state.seconds === 0) {
    state.active = false;
    state.finished = true;
    if (state.id === "memory") state.memoryPhase = "lost";
    return;
  }

  if (state.id === "siege") {
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      state.wave += 1;
      state.enemies.push({ x: width + 20, y: height * (.26 + Math.random() * .52), hp: state.mage ? 3 : 2, speed: 30 + state.wave * 2.8 });
      state.spawnTimer = Math.max(1.25, 4.1 - state.wave * .08);
    }
    state.autoFire += dt;
    if (state.archers && state.autoFire > Math.max(.4, 1.9 - state.archers * .08)) {
      state.autoFire = 0;
      const target = state.enemies[0];
      if (target) {
        const dx = target.x - 104, dy = target.y - height * .53, length = Math.hypot(dx, dy) || 1;
        state.arrows.push({ x: 104, y: height * .53, vx: dx / length * 390, vy: dy / length * 390 });
      }
    }
    state.enemies = state.enemies.filter((enemy) => {
      enemy.x -= enemy.speed * dt;
      if (enemy.x < 130) { state.castleHp -= 1; return false; }
      return true;
    });
    state.arrows = state.arrows.filter((arrow) => {
      arrow.x += arrow.vx * dt; arrow.y += arrow.vy * dt;
      const hit = state.enemies.find((enemy) => Math.hypot(enemy.x - arrow.x, enemy.y - arrow.y) < 19);
      if (hit) {
        hit.hp -= state.mage ? 2 : 1;
        if (hit.hp <= 0) { state.enemies.splice(state.enemies.indexOf(hit), 1); state.gold += 5; state.score += 1; }
        return false;
      }
      return arrow.x < width + 30 && arrow.y > 0 && arrow.y < height;
    });
    if (state.castleHp <= 0) { state.finished = true; state.active = false; }
  } else if (state.id === "dungeon") {
    state.enemyTick += dt;
    if (state.enemyTick > .8) {
      state.enemyTick = 0;
      for (const skeleton of state.skeletons) {
        const dx = Math.sign(state.knight.x - skeleton.x), dy = Math.sign(state.knight.y - skeleton.y);
        if (Math.abs(state.knight.x - skeleton.x) + Math.abs(state.knight.y - skeleton.y) <= 1) {
          if (state.shielding) state.shielding = false;
          else state.knightHp -= 1;
        }
        else if (Math.abs(dx) >= Math.abs(dy)) skeleton.x += dx;
        else skeleton.y += dy;
      }
      state.skeletons = state.skeletons.filter((enemy) => enemy.hp > 0);
      if (state.knightHp <= 0) { state.finished = true; state.active = false; }
    }
  } else if (state.id === "alchemy") {
    state.recipeFlash = Math.max(0, state.recipeFlash - dt);
  } else if (state.id === "maze") {
    if (state.maze.x === 7 && state.maze.y === 7) { state.score += 1; state.finished = true; state.active = false; }
  } else if (state.id === "memory") {
    state.memoryTimer += dt;
    if (state.memoryPhase === "show" && state.memoryTimer > 1.1 + state.sequence.length * .32) {
      state.memoryPhase = "input";
      state.memoryTimer = 0;
    }
  }
}

function drawGame(context: CanvasRenderingContext2D, width: number, height: number, state: GameState, now: number) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#09090b";
  context.fillRect(0, 0, width, height);
  const line = "#28282d";
  const gold = "#d4af37";
  const soft = "#e5c158";
  const text = (value: string, x: number, y: number, size = 14, color = gold, align: CanvasTextAlign = "left") => {
    context.fillStyle = color;
    context.font = `${size}px Georgia, serif`;
    context.textAlign = align;
    context.fillText(value, x, y);
  };
  if (state.id === "siege") {
    const ground = height * .78;
    context.fillStyle = "#121216"; context.fillRect(0, ground, width, height - ground);
    context.strokeStyle = line; context.beginPath(); context.moveTo(0, ground); context.lineTo(width, ground); context.stroke();
    context.fillStyle = "#1d1d22"; context.fillRect(25, ground - 113, 120, 113);
    context.fillRect(20, ground - 145, 32, 145); context.fillRect(118, ground - 145, 32, 145);
    context.fillStyle = "#25252a"; context.fillRect(53, ground - 91, 64, 91);
    for (let i = 0; i < state.archers; i += 1) {
      context.fillStyle = soft; context.beginPath(); context.arc(55 + (i % 5) * 19, ground - 110 - Math.floor(i / 5) * 22, 4, 0, Math.PI * 2); context.fill();
    }
    for (const enemy of state.enemies) {
      context.fillStyle = "#5b5148";
      context.beginPath(); context.arc(enemy.x, enemy.y, 13, 0, Math.PI * 2); context.fill();
      context.strokeStyle = "#aaa69f"; context.lineWidth = 3; context.beginPath(); context.moveTo(enemy.x - 10, enemy.y + 13); context.lineTo(enemy.x, enemy.y - 14); context.lineTo(enemy.x + 10, enemy.y + 13); context.stroke();
    }
    context.strokeStyle = soft; context.lineWidth = 2;
    for (const arrow of state.arrows) { context.beginPath(); context.moveTo(arrow.x, arrow.y); context.lineTo(arrow.x - arrow.vx * .035, arrow.y - arrow.vy * .035); context.stroke(); }
    context.strokeStyle = "#a9a49a"; context.beginPath(); context.arc(state.aim.x, state.aim.y, 11, 0, Math.PI * 2); context.moveTo(state.aim.x - 16, state.aim.y); context.lineTo(state.aim.x + 16, state.aim.y); context.moveTo(state.aim.x, state.aim.y - 16); context.lineTo(state.aim.x, state.aim.y + 16); context.stroke();
    text(`DALGA ${state.wave}`, width - 18, 30, 12, gold, "right");
    text(`KALE ${Math.max(0, state.castleHp)} ♥`, width - 18, 52, 12, soft, "right");
    text(`${Math.ceil(state.seconds)} sn`, 20, 28, 12);
  } else if (state.id === "farm") {
    text("KARANLIK TOPRAK", 26, 30, 12);
    const cell = Math.min((width - 72) / 4, (height - 110) / 2);
    const left = (width - cell * 4) / 2, top = 58;
    state.crops.forEach((crop, index) => {
      const x = left + index % 4 * cell, y = top + Math.floor(index / 4) * cell;
      context.fillStyle = index < state.fieldCount ? "#17171b" : "#101013";
      context.fillRect(x + 4, y + 4, cell - 8, cell - 8);
      context.strokeStyle = index < state.fieldCount ? "#303035" : "#222226"; context.strokeRect(x + 4, y + 4, cell - 8, cell - 8);
      if (index >= state.fieldCount) { text("KİLİTLİ", x + cell / 2, y + cell / 2, 9, "#77736a", "center"); return; }
      if (crop.stage) {
        const size = crop.stage === 1 ? 7 : crop.stage === 2 ? 11 : 15;
        context.fillStyle = crop.stage === 3 ? soft : "#aaa69f";
        context.beginPath(); context.arc(x + cell / 2, y + cell / 2, size, 0, Math.PI * 2); context.fill();
        if (crop.stage > 1) { context.strokeStyle = "#77736a"; context.beginPath(); context.moveTo(x + cell / 2, y + cell / 2 + size); context.lineTo(x + cell / 2, y + cell - 17); context.stroke(); }
      } else text("TOHUM", x + cell / 2, y + cell / 2, 9, "#696970", "center");
      text(crop.stage === 3 ? "HASAT" : crop.stage === 2 ? "BÜYÜYOR" : crop.stage === 1 ? "SULA" : "EK", x + cell / 2, y + cell - 12, 8, gold, "center");
    });
    text(`◈ ${state.gold}    TOHUM ${state.seeds}`, 26, height - 20, 12);
  } else if (state.id === "dungeon") {
    const cell = Math.min((width - 60) / 9, (height - 70) / 7), left = (width - cell * 9) / 2, top = (height - cell * 7) / 2;
    for (let y = 0; y < 7; y += 1) for (let x = 0; x < 9; x += 1) {
      const wall = (x === 3 && y < 4) || (x === 6 && y > 1 && y < 6) || (x === 1 && y === 4) || (x === 4 && y === 5);
      context.fillStyle = wall ? "#222226" : "#111115"; context.fillRect(left + x * cell, top + y * cell, cell - 2, cell - 2);
    }
    text("▣", left + 8 * cell + cell / 2, top + 6 * cell + cell * .7, 18, soft, "center");
    for (const skeleton of state.skeletons) text("♟", left + skeleton.x * cell + cell / 2, top + skeleton.y * cell + cell * .7, 23, "#b8b6b0", "center");
    text(state.shielding ? "♙" : "♜", left + state.knight.x * cell + cell / 2, top + state.knight.y * cell + cell * .7, 25, soft, "center");
    text(`♥ ${state.knightHp}     ${Math.ceil(state.seconds)} sn`, 24, 28, 12);
    text(state.finished ? state.knightHp > 0 ? "KAPIYA ULAŞTIN" : "ZİNDAN SENİ YENDİ" : "WASD / OKLAR · SPACE / TIK: KILIÇ", width - 20, 28, 10, gold, "right");
  } else if (state.id === "alchemy") {
    text("SİPARİŞ", 24, 30, 11);
    const labels = ["OT", "KRİSTAL", "ŞİŞE"];
    state.order.forEach((item, index) => {
      const x = width / 2 - 100 + index * 100;
      context.strokeStyle = index < state.orderPosition ? soft : line; context.strokeRect(x, 49, 78, 40);
      text(labels[item], x + 39, 74, 9, index < state.orderPosition ? soft : gold, "center");
    });
    context.fillStyle = "#16161a"; context.beginPath(); context.ellipse(width / 2, height * .49, 78, 55, 0, 0, Math.PI * 2); context.fill();
    context.strokeStyle = "#3c3c42"; context.lineWidth = 3; context.stroke();
    for (let i = 0; i < 5; i += 1) {
      const bubble = (now / 750 + i * 1.4) % 1;
      context.strokeStyle = "#68686f"; context.beginPath(); context.arc(width / 2 + Math.sin(i * 3 + now / 600) * 35, height * .49 - bubble * 42, 2 + (i % 3), 0, Math.PI * 2); context.stroke();
    }
    labels.forEach((label, index) => {
      const x = width / 2 - 158 + index * 108;
      context.strokeStyle = line; context.strokeRect(x, height - 89, 92, 48);
      text(`${index + 1}  ${label}`, x + 46, height - 60, 9, gold, "center");
    });
    text(`${Math.ceil(state.seconds)} sn     İKSİR ${state.ordersDone}     ◈ ${state.gold}`, 24, height - 20, 11);
  } else if (state.id === "tavern") {
    text("FARKLE · ZARLARINI SEÇ, SONRA YENİDEN AT VEYA PUANI SAKLA", width / 2, 34, 10, gold, "center");
    const count = Math.max(1, state.dice.length), dieW = Math.min(60, (width - 70) / count);
    const start = (width - count * dieW) / 2;
    state.dice.forEach((value, index) => {
      const x = start + index * dieW, y = height * .42;
      context.fillStyle = state.held[index] ? "#29292e" : "#17171b";
      context.strokeStyle = state.held[index] ? "#77736a" : "#333338";
      context.lineWidth = 2;
      context.beginPath(); context.roundRect(x + 5, y, dieW - 10, dieW - 10, 9); context.fill(); context.stroke();
      const positions = [[.25, .25], [.75, .75], [.25, .75], [.75, .25], [.5, .5], [.5, .25]];
      for (let pip = 0; pip < value; pip += 1) {
        const [px, py] = positions[pip];
        context.fillStyle = soft; context.beginPath(); context.arc(x + 5 + (dieW - 10) * px, y + (dieW - 10) * py, 3.2, 0, Math.PI * 2); context.fill();
      }
    });
    text(`${Math.ceil(state.seconds)} sn · SAKLI ALTIN ${state.gold}`, width / 2, height - 54, 13, soft, "center");
    text(`TUR PUANI ${state.turnScore + state.selectionScore}`, width / 2, height - 29, 11, gold, "center");
  } else if (state.id === "maze") {
    const cell = Math.min((width - 38) / 9, (height - 38) / 9), left = (width - cell * 9) / 2, top = (height - cell * 9) / 2;
    for (let y = 0; y < 9; y += 1) for (let x = 0; x < 9; x += 1) {
      context.fillStyle = mazeRows[y][x] === "1" ? "#28282d" : "#121216";
      context.fillRect(left + x * cell, top + y * cell, cell - 1, cell - 1);
    }
    text("✦", left + 7 * cell + cell / 2, top + 7 * cell + cell * .68, 16, soft, "center");
    text("♟", left + state.maze.x * cell + cell / 2, top + state.maze.y * cell + cell * .7, 19, "#f5f5f5", "center");
    const glow = context.createRadialGradient(left + (state.maze.x + .5) * cell, top + (state.maze.y + .5) * cell, cell * .3, left + (state.maze.x + .5) * cell, top + (state.maze.y + .5) * cell, cell * 3.1);
    glow.addColorStop(0, "rgba(0,0,0,0)"); glow.addColorStop(.55, "rgba(0,0,0,.4)"); glow.addColorStop(1, "rgba(0,0,0,.96)");
    context.fillStyle = glow; context.fillRect(0, 0, width, height);
    text(`${Math.ceil(state.seconds)} sn  ·  WASD / OKLAR`, 18, 24, 10);
  } else if (state.id === "runes") {
    const cell = Math.min((width - 74) / 4, (height - 82) / 4), left = (width - cell * 4) / 2, top = (height - cell * 4) / 2;
    state.runes.forEach((value, index) => {
      const x = left + index % 4 * cell, y = top + Math.floor(index / 4) * cell;
      context.fillStyle = value ? `rgb(${Math.min(45 + Math.log2(value) * 4, 78)},${Math.min(42 + Math.log2(value) * 3, 70)},${Math.min(36 + Math.log2(value) * 2, 58)})` : "#121216";
      context.fillRect(x + 3, y + 3, cell - 6, cell - 6);
      context.strokeStyle = "#303035"; context.strokeRect(x + 3, y + 3, cell - 6, cell - 6);
      if (value) text(String(value), x + cell / 2, y + cell * .62, Math.min(28, cell * .34), soft, "center");
    });
    text(`SKOR ${state.score} · OKLAR / WASD / SÜRÜKLE`, width / 2, height - 13, 10, gold, "center");
  } else if (state.id === "memory") {
    const show = state.memoryPhase === "show";
    text(show ? "SIRAYI EZBERLE" : state.memoryPhase === "input" ? "AYNI SIRAYLA DOKUN" : state.memoryPhase === "lost" ? "SÜRE BİTTİ" : "MÜHRÜ BAŞLAT", width / 2, 34, 12, soft, "center");
    if (show) state.sequence.forEach((symbol, index) => {
      const delay = index * .32;
      const lit = state.memoryTimer > delay && state.memoryTimer < delay + .3;
      const x = width / 2 + (index - (state.sequence.length - 1) / 2) * 48;
      context.fillStyle = lit ? "#44444b" : "#17171b"; context.fillRect(x - 18, height * .34, 36, 36);
      text(runeSymbols[symbol], x, height * .34 + 25, 20, lit ? "#f5f5f5" : gold, "center");
    });
    const cell = Math.min(90, (width - 60) / 4);
    runeSymbols.forEach((symbol, index) => {
      const x = width / 2 - cell * 2 + index * cell;
      context.fillStyle = state.runeTouch?.x === index ? "#34343a" : "#17171b";
      context.fillRect(x + 3, height * .62, cell - 7, cell - 7);
      context.strokeStyle = "#303035"; context.strokeRect(x + 3, height * .62, cell - 7, cell - 7);
      text(`${symbol}  ${index + 1}`, x + cell / 2, height * .62 + cell * .55, 15, soft, "center");
    });
    text(`${Math.ceil(state.seconds)} sn  ·  ${state.score} mühür`, width / 2, height - 15, 11, gold, "center");
  }
}

function moveRunes(state: GameState, direction: "left" | "right" | "up" | "down") {
  if (state.finished) return false;
  const next = [...state.runes];
  for (let line = 0; line < 4; line += 1) {
    const indexes = Array.from({ length: 4 }, (_, i) => direction === "left" || direction === "right" ? line * 4 + i : i * 4 + line);
    let values = indexes.map((index) => state.runes[index]);
    if (direction === "right" || direction === "down") values.reverse();
    const packed = values.filter(Boolean);
    const merged: number[] = [];
    for (let i = 0; i < packed.length; i += 1) {
      if (packed[i] === packed[i + 1]) { merged.push(packed[i] * 2); state.score += packed[i] * 2; i += 1; }
      else merged.push(packed[i]);
    }
    while (merged.length < 4) merged.push(0);
    values = merged;
    if (direction === "right" || direction === "down") values.reverse();
    indexes.forEach((index, i) => { next[index] = values[i]; });
  }
  if (next.every((value, index) => value === state.runes[index])) return false;
  state.runes = next;
  const free = next.map((value, index) => value ? -1 : index).filter((index) => index >= 0);
  if (free.length) next[free[Math.floor(Math.random() * free.length)]] = Math.random() < .9 ? 2 : 4;
  const hasMerge = next.some((value, index) => value && (
    index % 4 < 3 && value === next[index + 1] ||
    Math.floor(index / 4) < 3 && value === next[index + 4]
  ));
  if (next.includes(2048) || (!free.length && !hasMerge)) state.finished = true;
  return true;
}

function scoreDice(values: number[], selected: boolean[]) {
  const counts = new Map<number, number>();
  values.forEach((value, index) => { if (selected[index]) counts.set(value, (counts.get(value) ?? 0) + 1); });
  let score = 0;
  for (const [value, count] of counts) {
    if (count >= 3) score += value === 1 ? 1000 : value * 100;
    else if (value === 1 || value === 5) score += count * (value === 1 ? 100 : 50);
  }
  return score;
}

export function GamesScreen({ onHome }: { onHome: () => void }) {
  const [selected, setSelected] = useState<GameId | null>(null);
  const info = gameList.find((game) => game.id === selected);
  return (
    <section className="games-view">
      <div className="games-heading">
        <div><span className="overline">ORTAÇAĞIN GÖLGESİNDE</span><h1>Tarlalar ve <em>zindanlar.</em></h1><p>Sekiz oyun. Bir dünya. Her tur yeni bir karar.</p></div>
        <button className="back-home" onClick={onHome}><ArrowLeft size={15} /> Ana ekrana dön</button>
      </div>
      {selected && info ? (
        <CanvasGame key={selected} id={selected} info={info} onBack={() => setSelected(null)} />
      ) : <div className="game-library">{gameList.map((game) => {
        const Icon = game.icon;
        return <button key={game.id} className="library-card" onClick={() => setSelected(game.id)}>
          <span className="library-number">{game.number}</span><span className="library-icon"><Icon size={20} /></span>
          <strong>{game.name}</strong><small>{game.subtitle}</small><span className="library-arrow">Oyna ↗</span>
        </button>;
      })}</div>}
    </section>
  );
}

function CanvasGame({ id, info, onBack }: { id: GameId; info: GameInfo; onBack: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<GameState | null>(null);
  if (modelRef.current === null) modelRef.current = createGame(id);
  const [state, setState] = useState(() => createGame(id));
  const audioRef = useRef<AudioContext | null>(null);
  const touchRef = useRef<Point | null>(null);
  const swipedRef = useRef(false);

  const sound = useCallback((frequency = 460) => playTone(audioRef, frequency), []);
  function refresh() {
    setState(copyGameState(modelRef.current!));
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let raf = 0, last = 0, lastUi = 0;
    const model = modelRef.current!;
    function render(now: number) {
      const width = canvas!.clientWidth || 720;
      const height = canvas!.clientHeight || 440;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio);
      if (canvas!.width !== pixelWidth || canvas!.height !== pixelHeight) {
        canvas!.width = pixelWidth; canvas!.height = pixelHeight;
      }
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      const dt = last ? Math.min(.05, Math.max(0, (now - last) / 1000)) : 0;
      last = now;
      updateGame(model, dt, width, height);
      drawGame(context!, width, height, model, now);
      if (now - lastUi > 180) { lastUi = now; setState(copyGameState(model)); }
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [id]);

  useEffect(() => () => {
    if (audioRef.current && audioRef.current.state !== "closed") void audioRef.current.close();
  }, []);

  const fire = useCallback((x: number, y: number, width: number, height: number) => {
    const model = modelRef.current!;
    model.aim = { x, y };
    const dx = x - 104, dy = y - height * .53, distance = Math.hypot(dx, dy) || 1;
    model.arrows.push({ x: 104, y: height * .53, vx: dx / distance * 510, vy: dy / distance * 510 });
    model.active = true;
    sound(540);
  }, [sound]);

  const attack = useCallback(() => {
    const model = modelRef.current!;
    const target = model.skeletons.find((enemy) => Math.abs(enemy.x - model.knight.x) + Math.abs(enemy.y - model.knight.y) <= 1);
    if (target) { model.skeletons.splice(model.skeletons.indexOf(target), 1); model.score += 1; sound(240); }
  }, [sound]);

  const move = useCallback((dx: number, dy: number) => {
    const model = modelRef.current!;
    if (!model.active) model.active = true;
    if (id === "dungeon") {
      if (model.finished) return;
      const next = { x: Math.max(0, Math.min(8, model.knight.x + dx)), y: Math.max(0, Math.min(6, model.knight.y + dy)) };
      if (!((next.x === 3 && next.y < 4) || (next.x === 6 && next.y > 1 && next.y < 6) || (next.x === 1 && next.y === 4) || (next.x === 4 && next.y === 5))) model.knight = next;
      if (next.x === 8 && next.y === 6) { model.finished = true; model.active = false; }
    } else if (id === "maze") {
      const next = { x: model.maze.x + dx, y: model.maze.y + dy };
      if (mazeRows[next.y]?.[next.x] === "0") model.maze = next;
    }
    sound(330);
  }, [id, sound]);

  function onKeyDown(event: KeyboardEvent) {
    const model = modelRef.current!;
    const key = event.key.toLowerCase();
    const directions: Record<string, Point> = {
      arrowup: { x: 0, y: -1 }, w: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 }, d: { x: 1, y: 0 },
    };
    const direction = directions[key];
    if (id === "dungeon" || id === "maze") {
      if (direction) { event.preventDefault(); move(direction.x, direction.y); }
      if (event.code === "Space" && id === "dungeon") { event.preventDefault(); attack(); }
      if (event.key === "Shift" && id === "dungeon") { event.preventDefault(); model.shielding = true; }
    } else if (id === "runes") {
      const runeDirections: Record<string, "up" | "down" | "left" | "right"> = {
        arrowup: "up", w: "up", arrowdown: "down", s: "down", arrowleft: "left", a: "left", arrowright: "right", d: "right",
      };
      const runeDirection = runeDirections[key];
      if (runeDirection) { event.preventDefault(); moveRunes(model, runeDirection); sound(390); }
    } else if (id === "siege" && event.code === "Space") {
      event.preventDefault();
      const canvas = canvasRef.current;
      if (canvas) fire(model.aim.x, model.aim.y, canvas.clientWidth, canvas.clientHeight);
    } else if (id === "tavern" && event.code === "Space") {
      event.preventDefault(); rollDice(model); sound(260);
    } else if (id === "tavern" && event.code === "Enter") {
      event.preventDefault(); bankDice(model); sound(620);
    } else if (id === "alchemy" && /^[1-3]$/.test(event.key)) {
      event.preventDefault(); addIngredient(model, Number(event.key) - 1); sound(430);
    } else if (id === "memory" && /^[1-4]$/.test(event.key)) {
      event.preventDefault(); chooseRune(model, Number(event.key) - 1); sound(480);
    } else if (id === "farm" && event.code === "Space") {
      event.preventDefault(); harvestReady(model); sound(660);
    }
    refresh();
  }

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    function onKeyUp(event: KeyboardEvent) {
      if (id === "dungeon" && event.key === "Shift") {
        modelRef.current!.shielding = false;
        refresh();
      }
    }
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  });

  function canvasClick(event: React.MouseEvent<HTMLCanvasElement>) {
    if (id === "runes" && swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    const model = modelRef.current!;
    if (id === "siege") fire(x, y, rect.width, rect.height);
    else if (id === "farm") {
      const cell = Math.min((rect.width - 72) / 4, (rect.height - 110) / 2);
      const left = (rect.width - cell * 4) / 2, top = 58;
      const col = Math.floor((x - left) / cell), row = Math.floor((y - top) / cell), index = row * 4 + col;
      if (col >= 0 && col < 4 && row >= 0 && row < 2 && index < model.fieldCount) {
        const crop = model.crops[index];
        const ripe = crop.stage === 3;
        if (crop.stage === 0 && model.seeds > 0) { crop.stage = 1; model.seeds -= 1; }
        else if (crop.stage === 1) { crop.stage = 2; crop.watered = true; crop.growth = 0; }
        else if (ripe) { crop.stage = 0; crop.growth = 0; model.gold += 8; model.seeds += 1; model.score += 1; }
        sound(ripe ? 700 : 410);
      }
    } else if (id === "dungeon") {
      if (model.skeletons.some((enemy) => Math.hypot(enemy.x - x / rect.width * 9, enemy.y - y / rect.height * 7) < 1.1)) attack();
      else move(Math.sign(x - rect.width * (model.knight.x + .5) / 9), Math.sign(y - rect.height * (model.knight.y + .5) / 7));
    } else if (id === "alchemy") {
      const item = Math.floor((x - (rect.width / 2 - 158)) / 108);
      if (y > rect.height - 105 && item >= 0 && item < 3) addIngredient(model, item);
      sound(400 + item * 70);
    } else if (id === "tavern") {
      const count = Math.max(1, model.dice.length), dieW = Math.min(60, (rect.width - 70) / count);
      const start = (rect.width - count * dieW) / 2, index = Math.floor((x - start) / dieW);
      if (y > rect.height * .42 && y < rect.height * .42 + dieW && index >= 0 && index < model.dice.length) {
        model.held[index] = !model.held[index];
        model.selectionScore = scoreDice(model.dice, model.held);
      }
      sound(480);
    } else if (id === "maze") {
      const cell = Math.min((rect.width - 38) / 9, (rect.height - 38) / 9), left = (rect.width - cell * 9) / 2, top = (rect.height - cell * 9) / 2;
      const col = Math.floor((x - left) / cell), row = Math.floor((y - top) / cell);
      const dx = col - model.maze.x, dy = row - model.maze.y;
      if (Math.abs(dx) + Math.abs(dy) === 1) move(dx, dy);
    } else if (id === "runes") {
      const cell = Math.min((rect.width - 74) / 4, (rect.height - 82) / 4), left = (rect.width - cell * 4) / 2, top = (rect.height - cell * 4) / 2;
      const col = Math.floor((x - left) / cell), row = Math.floor((y - top) / cell);
      const previous = model.runeTouch;
      const dx = col - previous!.x, dy = row - previous!.y;
      if (col >= 0 && col < 4 && row >= 0 && row < 4 && Math.abs(dx) + Math.abs(dy) === 1) {
        if (Math.abs(dx) > Math.abs(dy)) moveRunes(model, dx > 0 ? "right" : "left");
        else moveRunes(model, dy > 0 ? "down" : "up");
      }
      if (col >= 0 && col < 4 && row >= 0 && row < 4) model.runeTouch = { x: col, y: row };
    } else if (id === "memory") {
      const cell = Math.min(90, (rect.width - 60) / 4), index = Math.floor((x - (rect.width / 2 - cell * 2)) / cell);
      if (y > rect.height * .58 && index >= 0 && index < 4) chooseRune(model, index);
    }
    refresh();
  }

  function pointerMove(event: React.MouseEvent<HTMLCanvasElement>) {
    if (id !== "siege") return;
    const rect = event.currentTarget.getBoundingClientRect();
    modelRef.current!.aim = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function pointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    touchRef.current = { x: event.clientX, y: event.clientY };
    swipedRef.current = false;
  }
  function pointerUp(event: React.PointerEvent<HTMLCanvasElement>) {
    if (id !== "runes" || !touchRef.current) return;
    const dx = event.clientX - touchRef.current.x, dy = event.clientY - touchRef.current.y;
    touchRef.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    swipedRef.current = true;
    const direction = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
    moveRunes(modelRef.current!, direction);
    sound(390);
    refresh();
  }

  function handleToolbarClick(event: React.MouseEvent<HTMLButtonElement>) {
    const action = event.currentTarget.dataset.action;
    const value = Number(event.currentTarget.dataset.value ?? 0);
    const game = modelRef.current!;
    if (action === "siege-toggle") {
      if (game.finished) Object.assign(game, createGame(id));
      else game.active = !game.active;
    } else if (action === "archer" && game.gold >= 15) {
      game.gold -= 15;
      game.archers += 1;
    } else if (action === "mage" && game.gold >= 30 && !game.mage) {
      game.gold -= 30;
      game.mage = true;
    } else if (action === "seeds" && game.gold >= 5) {
      game.gold -= 5;
      game.seeds += 2;
    } else if (action === "field" && game.gold >= 20 && game.fieldCount < 8) {
      game.gold -= 20;
      game.fieldCount += 1;
    } else if (action === "shield") {
        game.shielding = !game.shielding;
    } else if (action === "dungeon-reset" || action === "maze-reset" || action === "runes-reset" || action === "memory-reset") {
      Object.assign(game, createGame(id));
    } else if (action === "ingredient") {
      addIngredient(game, value);
    } else if (action === "maze-move") {
      const moves: Point[] = [{ x: 0, y: -1 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }];
      move(moves[value].x, moves[value].y);
    } else if (action === "memory-start") {
      startMemory(game);
    } else if (action === "tavern-roll") {
      rollDice(game);
    } else if (action === "tavern-bank") {
      bankDice(game);
    } else if (action === "attack") {
      attack();
    }
    refresh();
    sound();
  }
  function actionButton(label: string, action: string, disabled = false, value = 0) {
    return <button className="arcade-action" key={label} data-action={action} data-value={value} onClick={handleToolbarClick} disabled={disabled}>{label}</button>;
  }

  const status = getStatus(state);
  const controls = id === "siege" ? <>
    {actionButton(state.active ? "Kuşatmayı duraklat" : state.finished ? "Yeniden başlat" : "90 saniyeyi başlat", "siege-toggle")}
    {actionButton("Okçu kulesi · 15 ◈", "archer", state.gold < 15)}
    {actionButton("Büyü kulesi · 30 ◈", "mage", state.gold < 30 || state.mage)}
  </> : id === "farm" ? <>
    {actionButton("Tohum al · 5 ◈", "seeds", state.gold < 5)}
    {actionButton("Tarla aç · 20 ◈", "field", state.gold < 20 || state.fieldCount === 8)}
    <span className="arcade-status">◈ {state.gold} · Tohum {state.seeds}</span>
  </> : id === "dungeon" ? <>
    {actionButton("Kılıç savur · Space / tık", "attack")}
    {actionButton("Kalkan · Shift", "shield")}
    {actionButton("Yeni zindan", "dungeon-reset")}
  </> : id === "alchemy" ? <>
    {[0, 1, 2].map((item) => actionButton(`${item + 1} · ${["Ot", "Kristal", "Şişe"][item]}`, "ingredient", false, item))}
    <span className="arcade-status">Sipariş {state.ordersDone} · ◈ {state.gold}</span>
  </> : id === "tavern" ? <>
    {actionButton("Zarları at · Space", "tavern-roll")}
    {actionButton("Puanı sakla · Enter", "tavern-bank", state.turnScore + state.selectionScore <= 0)}
    <span className="arcade-status">◈ {state.gold} altın · {state.turnScore + state.selectionScore} tur puanı</span>
  </> : id === "maze" ? <>
    {actionButton("↑", "maze-move", false, 0)}{actionButton("←", "maze-move", false, 1)}
    {actionButton("↓", "maze-move", false, 2)}{actionButton("→", "maze-move", false, 3)}
    {actionButton("Labirenti yenile", "maze-reset")}
  </> : id === "runes" ? actionButton("Yeni oyun · Space", "runes-reset") : <>
    {actionButton(state.memoryPhase === "ready" || state.memoryPhase === "lost" ? "Başlat / tekrar · Space" : "Sıra sende · 1–4", "memory-start")}
    {actionButton("Yeni mühür", "memory-reset")}
  </>;

  return <div className="canvas-game">
    <button className="back-home game-back" onClick={onBack}><ArrowLeft size={15} /> Oyunlara dön</button>
    <div className="selected-game-title"><span>{info.number}</span><h2>{info.name}</h2><i>{info.subtitle}</i></div>
    <div className="arcade-frame">
      <canvas
        ref={canvasRef}
        className="arcade-canvas"
        aria-label={`${info.name} oynanabilir oyun alanı`}
        onClick={canvasClick}
        onMouseMove={pointerMove}
        onPointerDown={pointerDown}
        onPointerUp={pointerUp}
        onContextMenu={(event) => event.preventDefault()}
      />
      {state.finished && <div className="arcade-result">{status}</div>}
    </div>
    <div className="arcade-toolbar">{controls}</div>
    <p className="arcade-help">{getHelp(id)}</p>
  </div>;
}

function startMemory(state: GameState) {
  state.sequence = Array.from({ length: 3 + Math.min(state.score, 4) }, () => Math.floor(Math.random() * 4));
  state.sequenceInput = [];
  state.memoryPhase = "show";
  state.memoryTimer = 0;
  state.seconds = 30;
  state.active = true;
  state.finished = false;
}

function chooseRune(state: GameState, index: number) {
  if (state.memoryPhase === "ready" || state.memoryPhase === "lost") startMemory(state);
  if (state.memoryPhase !== "input") return;
  state.runeTouch = { x: index, y: 0 };
  const position = state.sequenceInput.length;
  if (state.sequence[position] !== index) {
    state.memoryPhase = "lost";
    state.active = false;
    state.finished = true;
    return;
  }
  state.sequenceInput.push(index);
  if (state.sequenceInput.length === state.sequence.length) {
    state.score += 1;
    state.memoryPhase = "show";
    state.sequence = Array.from({ length: Math.min(3 + state.score, 7) }, () => Math.floor(Math.random() * 4));
    state.sequenceInput = [];
    state.memoryTimer = 0;
  }
}

function addIngredient(state: GameState, ingredient: number) {
  if (state.finished || state.seconds <= 0) return;
  if (state.order[ state.orderPosition ] === ingredient) {
    state.orderPosition += 1;
    state.recipeFlash = .35;
    if (state.orderPosition === state.order.length) {
      state.ordersDone += 1;
      state.gold += 10;
      state.score += 1;
      state.order = Array.from({ length: 3 }, () => Math.floor(Math.random() * 3));
      state.orderPosition = 0;
    }
  } else {
    state.seconds = Math.max(0, state.seconds - 3);
    state.recipeFlash = .1;
  }
}

function rollDice(state: GameState) {
  if (state.finished) return;
  if (!state.active) {
    state.active = true;
    state.seconds = 60;
  }
  if (state.dice.length > 0) {
    if (state.selectionScore <= 0) return;
    state.turnScore += state.selectionScore;
    state.selectionScore = 0;
  }
  if (state.dice.length === 0 || state.held.every(Boolean)) {
    state.dice = Array(5).fill(0);
    state.held = Array(5).fill(false);
  }
  state.dice = state.dice.map((die, index) => state.held[index] ? die : Math.floor(Math.random() * 6) + 1);
  const canScore = state.dice.some((die, index) => !state.held[index] && (die === 1 || die === 5 || state.dice.filter((value) => value === die).length >= 3));
  if (!canScore) {
    state.turnScore = 0;
    state.selectionScore = 0;
    state.dice = [];
    state.held = [];
    return;
  }
  state.selectionScore = 0;
}

function bankDice(state: GameState) {
  const score = state.turnScore + state.selectionScore;
  if (!score) return;
  state.gold += score;
  state.score += score;
  state.turnScore = 0;
  state.selectionScore = 0;
  state.dice = [];
  state.held = [];
}

function harvestReady(state: GameState) {
  for (const crop of state.crops) {
    if (crop.stage !== 3) continue;
    crop.stage = 0;
    crop.growth = 0;
    crop.watered = false;
    state.gold += 8;
    state.seeds += 1;
    state.score += 1;
  }
}

function getStatus(state: GameState) {
  if (state.id === "siege") return state.castleHp <= 0 ? "Kale düştü" : state.seconds <= 0 ? "Kuşatma bitti" : `Dalga ${state.wave}`;
  if (state.id === "dungeon") return state.knightHp <= 0 ? "Şövalye düştü" : state.finished ? "Kapıya ulaştın" : `${Math.ceil(state.seconds)} saniye`;
  if (state.id === "maze") return state.maze.x === 7 && state.maze.y === 7 ? "Çıkışı buldun" : `${Math.ceil(state.seconds)} saniye`;
  if (state.id === "alchemy") return `${Math.ceil(state.seconds)} saniye · ${state.ordersDone} sipariş`;
  if (state.id === "memory") return `${Math.ceil(state.seconds)} saniye · ${state.score} mühür`;
  if (state.id === "farm") return `${state.gold} altın`;
  if (state.id === "tavern") return state.finished ? `Vakit doldu · ${state.gold} altın` : `${state.gold} altın`;
  if (state.id === "runes") return state.runes.includes(2048) ? "Kadim rünü buldun" : state.finished ? "Hamle kalmadı" : `${state.score} puan`;
  return `${state.score} puan`;
}

function getHelp(id: GameId) {
  switch (id) {
    case "siege": return "Mouse ile nişan alıp tıkla; Space de ateş eder. Okçular otomatik saldırır, büyü kulesi okları güçlendirir.";
    case "farm": return "Boş toprağa tıkla: tohum ek. Bir kez daha tıkla: sula. Ekin olgunlaşınca hasat et. Altınla yeni tarla/tohum aç.";
    case "dungeon": return "WASD veya yön tuşlarıyla ilerle; Space ya da tık ile bitişik iskeleti kes. Kapıya varmadan süreyi tüketme.";
    case "alchemy": return "Sipariş kartındaki sırayı izle. 1/2/3 ya da alt malzeme alanlarına tıklayarak doğru sırada kazanı doldur.";
    case "tavern": return "1 veya 5 veren zarları ve üçlüleri seç. Space ile seçili olmayanları yeniden at, Enter ile puanı altına çevir.";
    case "maze": return "Görüş alanın meşale ışığıyla sınırlı. WASD, yön tuşları ya da komşu kareye tıklayarak 60 saniyede çık.";
    case "runes": return "Oklar/WASD ile kaydır; fareyi veya dokunmayı sürükleyerek de oynayabilirsin. Space yeni oyun açar.";
    case "memory": return "Parlayan sırayı aklında tut. 1–4 tuşlarıyla veya sembollere tıklayarak tekrar et; 30 saniyen var.";
  }
}
