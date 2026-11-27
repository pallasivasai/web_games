(function (root) {
  "use strict";
  const CHOICES = ["rock", "paper", "scissors"];
  const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  const COUNTER = { rock: "paper", paper: "scissors", scissors: "rock" };
  const TARGET_SCORE = 3;

  function getWinner(playerMove, rivalMove) {
    if (!CHOICES.includes(playerMove) || !CHOICES.includes(rivalMove)) throw new Error("Moves must be rock, paper, or scissors.");
    if (playerMove === rivalMove) return "tie";
    return BEATS[playerMove] === rivalMove ? "player" : "rival";
  }
  function pick(items, randomFn) { return items[Math.floor(randomFn() * items.length)]; }
  function chooseRivalMove(playerHistory, mode, randomFn) {
    const random = randomFn || Math.random;
    if (mode !== "reader" || playerHistory.length < 2) return pick(CHOICES, random);
    const counts = { rock: 0, paper: 0, scissors: 0 };
    playerHistory.forEach(function (move) { if (Object.prototype.hasOwnProperty.call(counts, move)) counts[move] += 1; });
    const highest = Math.max(counts.rock, counts.paper, counts.scissors);
    const mostUsed = CHOICES.filter(function (move) { return counts[move] === highest; });
    const predictedMove = pick(mostUsed, random);
    return random() < 0.7 ? COUNTER[predictedMove] : pick(CHOICES, random);
  }
  function createMatchState() {
    return { active: false, finished: false, winner: null, playerScore: 0, rivalScore: 0, rounds: 0, playerHistory: [], history: [] };
  }
  function startMatch() { const state = createMatchState(); state.active = true; return state; }
  function playRound(state, playerMove, rivalMove) {
    if (!state.active || state.finished) return state;
    const outcome = getWinner(playerMove, rivalMove);
    const next = { ...state, rounds: state.rounds + 1, playerHistory: state.playerHistory.concat(playerMove), history: state.history.concat({ playerMove, rivalMove, outcome }) };
    if (outcome === "player") next.playerScore += 1;
    if (outcome === "rival") next.rivalScore += 1;
    if (next.playerScore >= TARGET_SCORE || next.rivalScore >= TARGET_SCORE) {
      next.finished = true; next.active = false;
      next.winner = next.playerScore > next.rivalScore ? "player" : "rival";
    }
    return next;
  }

  const api = { CHOICES, TARGET_SCORE, getWinner, chooseRivalMove, createMatchState, startMatch, playRound };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const $ = function (selector) { return document.querySelector(selector); };
  const playerScoreEl = $("#playerScore"), rivalScoreEl = $("#cpuScore"), statusEl = $("#status");
  const resultEl = $("#roundResult"), historyEl = $("#historyList"), progressEl = $("#progress");
  const modeEl = $("#rivalMode"), startButton = $("#startButton");
  const moveButtons = Array.from(document.querySelectorAll("[data-move]"));
  const winsEl = $("#wins"), lossesEl = $("#losses"), STORAGE_KEY = "rps-arena-career-v1";
  let state = createMatchState(), records = loadRecords(), recordSaved = false;

  function loadRecords() {
    try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); return { wins: Number(value.wins) || 0, losses: Number(value.losses) || 0 }; }
    catch (_) { return { wins: 0, losses: 0 }; }
  }
  function saveRecords() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); } catch (_) { /* Game remains playable without storage. */ } }
  function label(move) { return move.charAt(0).toUpperCase() + move.slice(1); }

  function render() {
    playerScoreEl.textContent = String(state.playerScore);
    rivalScoreEl.textContent = String(state.rivalScore);
    winsEl.textContent = String(records.wins); lossesEl.textContent = String(records.losses);
    modeEl.disabled = state.active;
    moveButtons.forEach(function (button) {
      button.disabled = !state.active || state.finished;
      button.setAttribute("aria-pressed", String(state.history.length > 0 && state.history[state.history.length - 1].playerMove === button.dataset.move));
    });
    startButton.textContent = state.finished ? "Play again" : (state.active ? "Restart match" : "Start match");
    Array.from(progressEl.children).forEach(function (point, index) {
      point.className = "point";
      if (index < state.playerScore) point.classList.add("player");
      else if (index < state.playerScore + state.rivalScore) point.classList.add("cpu");
    });
    if (state.history.length === 0) {
      historyEl.innerHTML = '<li class="empty">No rounds played yet.</li>';
      resultEl.textContent = "Your throws will appear here.";
    } else {
      historyEl.innerHTML = "";
      state.history.forEach(function (round, index) {
        const item = document.createElement("li"), left = document.createElement("span");
        const right = document.createElement("span"), outcome = document.createElement("strong");
        left.textContent = "#" + (index + 1) + " · You " + label(round.playerMove) + " / Rival " + label(round.rivalMove);
        outcome.className = "outcome " + (round.outcome === "player" ? "win" : round.outcome === "rival" ? "loss" : "tie");
        outcome.textContent = round.outcome === "player" ? "Win" : round.outcome === "rival" ? "Loss" : "Tie";
        right.appendChild(outcome); item.append(left, right); historyEl.appendChild(item);
      });
      const last = state.history[state.history.length - 1];
      const outcomeText = last.outcome === "player" ? "You take the round!" : last.outcome === "rival" ? "Rival takes the round." : "A tie — no point awarded.";
      resultEl.innerHTML = '<span class="versus-moves">You ' + label(last.playerMove) + ' · Rival ' + label(last.rivalMove) + '</span><strong class="' + (last.outcome === "player" ? "win" : last.outcome === "rival" ? "loss" : "tie") + '">' + outcomeText + '</strong>';
    }
    if (state.finished) statusEl.innerHTML = state.winner === "player" ? "<strong>🏆 Match won!</strong> You claimed the arena." : "<strong>Match lost.</strong> Your rival takes the arena — run it back?";
    else if (state.active) statusEl.textContent = "Round " + (state.rounds + 1) + " · Choose Rock, Paper, or Scissors.";
    else statusEl.innerHTML = 'Choose a rival and press <strong>Start match</strong> to begin.';
  }
  function finishAndSaveIfNeeded(wasFinished) {
    if (!wasFinished && state.finished && !recordSaved) {
      if (state.winner === "player") records.wins += 1; else records.losses += 1;
      recordSaved = true; saveRecords();
    }
  }
  function beginOrRestart() { state = startMatch(); recordSaved = false; resultEl.textContent = "Your throws will appear here."; render(); }
  function makeMove(move) {
    if (!state.active || state.finished) return;
    const rivalMove = chooseRivalMove(state.playerHistory, modeEl.value);
    state = playRound(state, move, rivalMove);
    finishAndSaveIfNeeded(false); render();
  }
  startButton.addEventListener("click", beginOrRestart);
  moveButtons.forEach(function (button) { button.addEventListener("click", function () { makeMove(button.dataset.move); }); });
  document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
    const keyMap = { r: "rock", p: "paper", s: "scissors" }, move = keyMap[event.key.toLowerCase()];
    if (move) { event.preventDefault(); makeMove(move); }
  });
  render();
})(typeof globalThis !== "undefined" ? globalThis : this);