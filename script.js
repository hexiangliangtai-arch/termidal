const commands = [
  { command: "ls", description: "ファイルやフォルダ一覧を表示する", iconType: "folder", level: "basic" },
  { command: "ls images", description: "imagesフォルダの中身を表示する", iconType: "image", level: "basic" },
  { command: "ls -la", description: "隠しファイルも含めて詳しく一覧表示する", iconType: "terminal", level: "middle" },
  { command: "pwd", description: "現在いるディレクトリを表示する", iconType: "terminal", level: "basic" },
  { command: "cd ..", description: "ひとつ上のディレクトリへ移動する", iconType: "folder", level: "basic" },
  { command: "cd develop", description: "developフォルダへ移動する", iconType: "folder", level: "basic" },
  { command: "cd project", description: "projectフォルダへ移動する", iconType: "folder", level: "basic" },
  { command: "cd termidal", description: "termidalフォルダへ移動する", iconType: "folder", level: "basic" },
  { command: "clear", description: "ターミナル画面をきれいにする", iconType: "terminal", level: "basic" },
  { command: "cat README.md", description: "READMEファイルの中身を表示する", iconType: "readme", level: "basic" },
  { command: "cat package.json", description: "package.jsonの中身を表示する", iconType: "package", level: "middle" },
  { command: "touch index.html", description: "index.htmlを作成する", iconType: "html", level: "basic" },
  { command: "touch about.html", description: "about.htmlを作成する", iconType: "html", level: "basic" },
  { command: "touch style.css", description: "style.cssを作成する", iconType: "css", level: "basic" },
  { command: "touch layout.css", description: "layout.cssを作成する", iconType: "css", level: "basic" },
  { command: "touch script.js", description: "script.jsを作成する", iconType: "js", level: "basic" },
  { command: "touch app.js", description: "app.jsを作成する", iconType: "js", level: "basic" },
  { command: "touch memo.txt", description: "memo.txtを作成する", iconType: "txt", level: "basic" },
  { command: "mkdir images", description: "imagesフォルダを作成する", iconType: "folder", level: "basic" },
  { command: "mkdir components", description: "componentsフォルダを作成する", iconType: "folder", level: "basic" },
  { command: "mkdir pages", description: "pagesフォルダを作成する", iconType: "folder", level: "basic" },
  { command: "mkdir styles", description: "stylesフォルダを作成する", iconType: "folder", level: "basic" },
  { command: "mkdir scripts", description: "scriptsフォルダを作成する", iconType: "folder", level: "basic" },
  { command: "rm old-file.txt", description: "古いテキストファイルを削除する", iconType: "txt", level: "middle" },
  { command: "rm memo.md", description: "memo.mdを削除する", iconType: "readme", level: "middle" },
  { command: "rm draft.txt", description: "draft.txtを削除する", iconType: "txt", level: "middle" },
  { command: "cp index.html backup.html", description: "index.htmlをbackup.htmlにコピーする", iconType: "html", level: "middle" },
  { command: "cp style.css style.backup.css", description: "style.cssをバックアップ用CSSにコピーする", iconType: "css", level: "middle" },
  { command: "cp script.js script.backup.js", description: "script.jsをバックアップ用JSにコピーする", iconType: "js", level: "middle" },
  { command: "mv draft.html index.html", description: "draft.htmlをindex.htmlに名前変更する", iconType: "html", level: "middle" },
  { command: "mv sample.js app.js", description: "sample.jsをapp.jsに名前変更する", iconType: "js", level: "middle" },
  { command: "mv main.css style.css", description: "main.cssをstyle.cssに名前変更する", iconType: "css", level: "middle" },
  { command: "code index.html", description: "エディタでindex.htmlを開く", iconType: "html", level: "middle" },
  { command: "code style.css", description: "エディタでstyle.cssを開く", iconType: "css", level: "middle" },
  { command: "code script.js", description: "エディタでscript.jsを開く", iconType: "js", level: "middle" },
  { command: "git status", description: "Gitの変更状態を確認する", iconType: "repo", level: "middle" },
  { command: "git add .", description: "現在の変更をGitの記録候補に追加する", iconType: "repo", level: "middle" },
  { command: "git add index.html", description: "index.htmlをGitの記録候補に追加する", iconType: "repo", level: "middle" },
  { command: 'git commit -m "first commit"', description: "変更をメッセージ付きでコミットする", iconType: "repo", level: "advanced" },
  { command: 'git commit -m "update ui"', description: "UI更新をメッセージ付きでコミットする", iconType: "repo", level: "advanced" },
  { command: "git push", description: "コミットをリモートリポジトリへ送る", iconType: "repo", level: "middle" },
  { command: "git pull", description: "リモートの変更を取り込む", iconType: "repo", level: "middle" },
  { command: "git log", description: "Gitのコミット履歴を表示する", iconType: "repo", level: "middle" },
  { command: "npm install", description: "package.jsonをもとに依存パッケージを入れる", iconType: "package", level: "middle" },
  { command: "npm init -y", description: "初期設定済みのpackage.jsonを作成する", iconType: "package", level: "middle" },
  { command: "npm run dev", description: "開発サーバーを起動する", iconType: "node_modules", level: "middle" },
  { command: "npm run build", description: "公開用ファイルをビルドする", iconType: "node_modules", level: "middle" },
  { command: "python3 -m http.server 8000", description: "簡易Webサーバーを起動する", iconType: "terminal", level: "advanced" },
  { command: "unzip assets.zip", description: "ZIPファイルを展開する", iconType: "zip", level: "middle" },
  { command: "zip dist.zip index.html", description: "index.htmlをdist.zipにまとめる", iconType: "zip", level: "advanced" },
  { command: "open image.png", description: "画像ファイルを開く", iconType: "image", level: "middle" },
  { command: "ls node_modules", description: "node_modulesの中身を表示する", iconType: "node_modules", level: "middle" },
  { command: "man ls", description: "lsコマンドの説明書を見る", iconType: "terminal", level: "basic" },
  { command: "whoami", description: "現在のユーザー名を表示する", iconType: "terminal", level: "basic" },
  { command: "date", description: "現在の日付と時刻を表示する", iconType: "terminal", level: "basic" },
  { command: "tree", description: "フォルダ構造をツリー表示する", iconType: "folder", level: "middle" },
  { command: "head README.md", description: "README.mdの先頭部分を表示する", iconType: "readme", level: "middle" },
  { command: "tail error.log", description: "error.logの末尾部分を表示する", iconType: "txt", level: "middle" },
  { command: "chmod 644 index.html", description: "index.htmlの権限を設定する", iconType: "html", level: "advanced" },
  { command: "curl https://example.com", description: "URLからデータを取得する", iconType: "terminal", level: "advanced" },
  { command: "find . -name index.html", description: "index.htmlを現在の場所から探す", iconType: "html", level: "advanced" },
  { command: "grep TODO README.md", description: "README.mdからTODOの文字を探す", iconType: "readme", level: "advanced" },
  { command: "zip site.zip index.html", description: "index.htmlをZIPにまとめる", iconType: "zip", level: "advanced" },
  { command: "touch guide.pdf", description: "guide.pdfファイルを作成する", iconType: "pdf", level: "middle" },
];

const iconLabels = {
  folder: "dir",
  txt: "TXT",
  html: "HTML",
  css: "CSS",
  js: "JS",
  pdf: "PDF",
  zip: "ZIP",
  image: "IMG",
  readme: "MD",
  package: "{}",
  node_modules: "pkg",
  repo: "git",
  terminal: "$_",
};

const levelWeights = {
  basic: 3,
  middle: 2,
  advanced: 1,
};

const GAME_DURATION = 60;
const QUESTION_DURATION = 7;
const SOUND_STORAGE_KEY = "termidalSoundMuted";
const SOUND_VOLUME = 0.12;
const TYPE_SOUND_MIN_INTERVAL = 35;

const startScreen = document.querySelector("#startScreen");
const playScreen = document.querySelector("#playScreen");
const resultScreen = document.querySelector("#resultScreen");
const soundToggleButton = document.querySelector("#soundToggleButton");
const startButton = document.querySelector("#startButton");
const retryButton = document.querySelector("#retryButton");
const timeDisplay = document.querySelector("#timeDisplay");
const chainDisplay = document.querySelector("#chainDisplay");
const scoreDisplay = document.querySelector("#scoreDisplay");
const missDisplay = document.querySelector("#missDisplay");
const lastPointsDisplay = document.querySelector("#lastPointsDisplay");
const descriptionText = document.querySelector("#descriptionText");
const commandLine = document.querySelector("#commandLine");
const typedText = document.querySelector("#typedText");
const typedLine = document.querySelector("#typedLine");
const feedbackText = document.querySelector("#feedbackText");
const runner = document.querySelector("#runner");
const runnerIcon = document.querySelector("#runnerIcon");
const belt = document.querySelector("#belt");
const finalScore = document.querySelector("#finalScore");
const finalSuccess = document.querySelector("#finalSuccess");
const finalMiss = document.querySelector("#finalMiss");
const finalBestChain = document.querySelector("#finalBestChain");
const resultMessage = document.querySelector("#resultMessage");
const reviewList = document.querySelector("#reviewList");

let state = createInitialState();
let animationId = null;
let lastQuestionIndex = -1;
let audioContext = null;
let lastTypeSoundAt = 0;
let soundMuted = readSoundMuted();

function readSoundMuted() {
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function saveSoundMuted() {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, String(soundMuted));
  } catch {
    // 保存できない環境でも、現在のページ内ではミュート状態を維持する。
  }
}

function ensureAudioContext() {
  if (soundMuted) {
    return null;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }

  try {
    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }

    return audioContext;
  } catch {
    return null;
  }
}

function playTone({ frequency, duration, type = "sine", volume = SOUND_VOLUME, delay = 0 }) {
  const context = ensureAudioContext();
  if (!context) {
    return;
  }

  try {
    const startAt = context.currentTime + delay;
    const stopAt = startAt + duration;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, stopAt);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(stopAt + 0.02);
  } catch {
    // 音が作れない環境でも、ゲーム本体はそのまま続ける。
  }
}

function playStartSound() {
  playTone({ frequency: 880, duration: 0.12, type: "sine", volume: SOUND_VOLUME });
  playTone({ frequency: 1175, duration: 0.09, type: "sine", volume: SOUND_VOLUME * 0.85, delay: 0.08 });
}

function playTypeSound() {
  const now = performance.now();
  if (now - lastTypeSoundAt < TYPE_SOUND_MIN_INTERVAL) {
    return;
  }

  lastTypeSoundAt = now;
  playTone({ frequency: 1500, duration: 0.025, type: "square", volume: SOUND_VOLUME * 0.22 });
}

function playMissSound() {
  playTone({ frequency: 220, duration: 0.11, type: "triangle", volume: SOUND_VOLUME * 0.65 });
}

function playEndSound() {
  playTone({ frequency: 740, duration: 0.14, type: "sine", volume: SOUND_VOLUME });
  playTone({ frequency: 590, duration: 0.2, type: "sine", volume: SOUND_VOLUME, delay: 0.14 });
}

function updateSoundButton() {
  soundToggleButton.textContent = soundMuted ? "SOUND OFF" : "SOUND ON";
  soundToggleButton.setAttribute("aria-pressed", String(soundMuted));
}

function toggleSound() {
  soundMuted = !soundMuted;
  saveSoundMuted();
  updateSoundButton();

  if (!soundMuted) {
    ensureAudioContext();
    playTone({ frequency: 1047, duration: 0.06, type: "sine", volume: SOUND_VOLUME * 0.65 });
  }
}

function createInitialState() {
  return {
    running: false,
    score: 0,
    chain: 0,
    bestChain: 0,
    success: 0,
    miss: 0,
    lastPoints: 0,
    typed: "",
    current: null,
    usedCommands: new Set(),
    reviewItems: [],
    transitioning: false,
    gameStart: 0,
    questionStart: 0,
  };
}

function showScreen(screen) {
  startScreen.classList.toggle("hidden", screen !== "start");
  playScreen.classList.toggle("hidden", screen !== "play");
  resultScreen.classList.toggle("hidden", screen !== "result");
}

function startGame() {
  playStartSound();
  state = createInitialState();
  state.running = true;
  state.gameStart = performance.now();
  showScreen("play");
  updateHud();
  nextQuestion();
  cancelAnimationFrame(animationId);
  animationId = requestAnimationFrame(tick);
}

function endGame() {
  state.running = false;
  cancelAnimationFrame(animationId);
  playEndSound();
  finalScore.textContent = String(state.score);
  finalSuccess.textContent = String(state.success);
  finalMiss.textContent = String(state.miss);
  finalBestChain.textContent = String(state.bestChain);
  resultMessage.textContent = createResultMessage();
  renderReviewList();
  showScreen("result");
}

function createResultMessage() {
  if (state.success >= 24) {
    return "実践コマンドまでかなり打てています。Web制作の初速がぐっと上がりそうです。";
  }

  if (state.success >= 14) {
    return "いいペースです。スペースを含むコマンドにも慣れてきています。";
  }

  if (state.success >= 7) {
    return "まずまずです。短いコマンドとファイル名の組み合わせを確実にしていきましょう。";
  }

  return "ここからです。ls, pwd, touch index.html あたりから手になじませましょう。";
}

function nextQuestion() {
  const index = pickWeightedCommandIndex();

  lastQuestionIndex = index;
  state.current = commands[index];
  state.usedCommands.add(state.current.command);
  state.reviewItems.push({
    command: state.current.command,
    description: state.current.description,
  });
  state.typed = "";
  state.transitioning = false;
  state.questionStart = performance.now();
  runner.classList.remove("success");
  runnerIcon.className = `terminal-icon ${state.current.iconType}`;
  runnerIcon.dataset.label = iconLabels[state.current.iconType] || "file";
  descriptionText.textContent = state.current.description;
  feedbackText.textContent = "type the command";
  updateCommandLine();
  updateHud();
  updateRunner(0);
}

// 基本コマンドを多めに出しつつ、実践的な長い問題も混ぜる。
function pickWeightedCommandIndex() {
  let candidates = commands
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !state.usedCommands.has(item.command));

  // 60秒では使い切りにくい数を用意しているが、全問出たら止めずに次の周回へ入る。
  if (candidates.length === 0) {
    state.usedCommands.clear();
    candidates = commands.map((item, index) => ({ item, index }));
  }

  const pool = [];

  candidates.forEach(({ item, index }) => {
    const weight = levelWeights[item.level] || 1;
    for (let i = 0; i < weight; i += 1) {
      pool.push(index);
    }
  });

  let index = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1) {
    while (index === lastQuestionIndex) {
      index = pool[Math.floor(Math.random() * pool.length)];
    }
  }

  return index;
}

function tick(now) {
  if (!state.running) {
    return;
  }

  const elapsedGame = (now - state.gameStart) / 1000;
  const remainingGame = Math.max(0, Math.ceil(GAME_DURATION - elapsedGame));
  timeDisplay.textContent = String(remainingGame);

  if (elapsedGame >= GAME_DURATION) {
    endGame();
    return;
  }

  if (state.transitioning) {
    animationId = requestAnimationFrame(tick);
    return;
  }

  const elapsedQuestion = (now - state.questionStart) / 1000;
  const progress = Math.min(1, elapsedQuestion / QUESTION_DURATION);
  updateRunner(progress);

  if (progress >= 1) {
    registerMiss("stream timeout");
    nextQuestion();
  }

  animationId = requestAnimationFrame(tick);
}

function updateRunner(progress) {
  const beltWidth = belt.clientWidth;
  const runnerWidth = runner.clientWidth;
  const travel = Math.max(0, beltWidth - runnerWidth - 12);
  const x = 6 + travel * progress;
  runner.style.transform = `translate3d(${x}px, -50%, 0)`;
}

function updateHud() {
  scoreDisplay.textContent = String(state.score);
  chainDisplay.textContent = String(state.chain);
  missDisplay.textContent = String(state.miss);
  lastPointsDisplay.textContent = `+${state.lastPoints}`;
  renderTypedInput();
}

function updateCommandLine() {
  if (!state.current) {
    commandLine.textContent = "";
    return;
  }

  const target = state.current.command;
  const chars = Array.from(target, (char, index) => {
    const status = index < state.typed.length ? "typed" : "remaining";
    const isSpace = char === " ";
    const text = isSpace ? "␠" : char;
    return `<span class="char ${status}${isSpace ? " space" : ""}">${escapeHtml(text)}</span>`;
  });

  commandLine.innerHTML = chars.join("");
  renderTypedInput();
}

function renderTypedInput() {
  const visible = state.typed.replaceAll(" ", "␠");
  typedText.textContent = visible;
}

function handleKeydown(event) {
  if (!state.running) {
    const isStartKey = event.key === "Enter"
    const canStartFromScreen =
      !startScreen.classList.contains("hidden") || !resultScreen.classList.contains("hidden");

    if (isStartKey && canStartFromScreen) {
      event.preventDefault();
      startGame();
    }

    return;
  }

  if (state.transitioning) {
    return;
  }

  if (event.key === "Backspace") {
    event.preventDefault();
    state.typed = state.typed.slice(0, -1);
    feedbackText.textContent = "edit input";
    updateCommandLine();
    return;
  }

  if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  event.preventDefault();
  const target = state.current.command;
  const nextChar = target[state.typed.length];

  if (event.key !== nextChar) {
    playMissSound();
    showInputError();
    return;
  }

  state.typed += event.key;
  playTypeSound();
  feedbackText.textContent = "match";
  updateCommandLine();

  if (state.typed === target) {
    registerSuccess();
  }
}

function registerSuccess() {
  const points = state.current.command.length * 100;
  state.score += points;
  state.lastPoints = points;
  state.chain += 1;
  state.bestChain = Math.max(state.bestChain, state.chain);
  state.success += 1;
  state.transitioning = true;
  runner.classList.add("success");
  feedbackText.textContent = `+${points} pts`;
  updateHud();
  window.setTimeout(() => {
    if (state.running) {
      state.transitioning = false;
      nextQuestion();
    }
  }, 180);
}

function registerMiss(message) {
  state.miss += 1;
  state.chain = 0;
  state.lastPoints = 0;
  feedbackText.textContent = message;
  updateHud();
}

function renderReviewList() {
  reviewList.replaceChildren();

  if (state.reviewItems.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "review-empty";
    emptyMessage.textContent = "出題されたコマンドはありません。";
    reviewList.append(emptyMessage);
    return;
  }

  state.reviewItems.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "review-item";

    const number = document.createElement("span");
    number.className = "review-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const command = document.createElement("code");
    command.className = "review-command";
    command.textContent = item.command;

    const description = document.createElement("span");
    description.className = "review-description";
    description.textContent = item.description;

    row.append(number, command, description);
    reviewList.append(row);
  });
}

function showInputError() {
  feedbackText.textContent = "wrong key";
  typedLine.classList.remove("error");
  void typedLine.offsetWidth;
  typedLine.classList.add("error");
  window.setTimeout(() => typedLine.classList.remove("error"), 260);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

startButton.addEventListener("click", startGame);
retryButton.addEventListener("click", startGame);
soundToggleButton.addEventListener("click", toggleSound);
window.addEventListener("keydown", handleKeydown);
window.addEventListener("resize", () => {
  if (!state.running) {
    return;
  }

  const progress = Math.min(1, (performance.now() - state.questionStart) / 1000 / QUESTION_DURATION);
  updateRunner(progress);
});

updateSoundButton();
