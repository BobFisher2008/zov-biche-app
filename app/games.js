"use strict";
(() => {
  // src/games/levels.ts
  var LEVELS = [
    { game: "letter", options: 2, icon: "\u{1F524}", name: "\u042D\u0445\u043D\u0438\u0439 \u04AF\u0441\u044D\u0433", ask: "\u042F\u043C\u0430\u0440 \u04AF\u0441\u0433\u044D\u044D\u0440 \u044D\u0445\u044D\u043B\u0434\u044D\u0433 \u0432\u044D?", hint: "\u0417\u0443\u0440\u0433\u0438\u0439\u0433 \u0445\u0430\u0440\u0430\u0430\u0434 \u044D\u0445\u043D\u0438\u0439 \u04AF\u0441\u0433\u0438\u0439\u0433 \u043D\u044C \u043E\u043B.", sticker: "\u{1F423}" },
    { game: "match", options: 2, icon: "\u{1F5BC}\uFE0F", name: "\u0417\u0443\u0440\u0430\u0433, \u04AF\u0433", ask: "\u042D\u043D\u044D \u044E\u0443 \u0432\u044D?", hint: "\u0417\u0443\u0440\u0430\u0433\u0442 \u0442\u043E\u0445\u0438\u0440\u043E\u0445 \u04AF\u0433\u0438\u0439\u0433 \u043E\u043B.", sticker: "\u{1F425}" },
    { game: "build", icon: "\u{1F9E9}", name: "\u04AE\u0433 \u0443\u0433\u0441\u0430\u0440", ask: "\u04AE\u0433\u044D\u044D \u0443\u0433\u0441\u0430\u0440!", hint: "\u04AE\u0441\u0433\u04AF\u04AF\u0434\u0438\u0439\u0433 \u0434\u0430\u0440\u0430\u0430\u043B\u043B\u0430\u0430\u0440 \u043D\u044C \u0434\u0430\u0440\u0436, \u04AF\u0433\u044D\u044D \u0443\u0433\u0441\u0430\u0440. \u04AE\u0433 \u0442\u043E\u043C \u04AF\u0441\u0433\u044D\u044D\u0440 \u044D\u0445\u044D\u043B\u043D\u044D.", sticker: "\u{1F430}" },
    { game: "missing", icon: "\u{1F50D}", name: "\u04AE\u0441\u044D\u0433 \u043D\u04E9\u0445", ask: "\u0410\u043B\u044C \u04AF\u0441\u044D\u0433 \u0434\u0443\u0442\u0443\u0443 \u0431\u0430\u0439\u043D\u0430?", hint: "\u0414\u0443\u0442\u0443\u0443 \u04AF\u0441\u0433\u0438\u0439\u0433 \u043E\u043B\u043E\u043E\u0434 \u043D\u04E9\u0445\u04E9\u04E9\u0440\u044D\u0439.", sticker: "\u{1F98A}" },
    { game: "build2", icon: "\u{1F9F1}", name: "\u0423\u0440\u0442 \u04AF\u0433 \u0443\u0433\u0441\u0430\u0440", ask: "\u04AE\u0433\u044D\u044D \u0443\u0433\u0441\u0430\u0440!", hint: "\u0423\u0440\u0442 \u04AF\u0433\u0438\u0439\u0433 \u04AF\u0441\u044D\u0433 \u04AF\u0441\u0433\u044D\u044D\u0440 \u043D\u044C \u0443\u0433\u0441\u0430\u0440. \u042D\u0445\u043D\u0438\u0439 \u04AF\u0441\u044D\u0433 \u043D\u044C \u0442\u043E\u043C.", sticker: "\u{1F43C}" },
    { game: "long", options: 2, icon: "\u{1F3B5}", name: "\u0423\u0440\u0442 \u044D\u0433\u0448\u0438\u0433", ask: "\u0410\u043B\u044C \u043D\u044C \u0437\u04E9\u0432 \u0431\u044D?", hint: "\xAB\u0430\u0430\xBB, \xAB\u043E\u043E\xBB, \xAB\u044D\u044D\xBB, \xAB\u04AF\u04AF\xBB \u0433\u044D\u0445 \u043C\u044D\u0442 \u0443\u0440\u0442 \u044D\u0433\u0448\u0433\u0438\u0439\u0433 \u0441\u0430\u0439\u043D \u0445\u0430\u0440.", sticker: "\u{1F981}" },
    { game: "spelling", icon: "\u270F\uFE0F", name: "\u0417\u04E9\u0432 \u0431\u0438\u0447\u043B\u044D\u0433", ask: "\u0410\u043B\u044C \u043D\u044C \u0437\u04E9\u0432 \u0431\u044D?", hint: "\u04AE\u0433\u0438\u0439\u0433 \u0441\u0430\u0439\u043D \u0445\u0430\u0440\u0430\u0430\u0434 \u0437\u04E9\u0432 \u0431\u0438\u0447\u0441\u044D\u043D\u0438\u0439\u0433 \u043D\u044C \u043E\u043B.", sticker: "\u{1F42F}" },
    { game: "particle", icon: "\u2753", name: "\u0443\u0443, \u04AF\u04AF", ask: "", hint: "\xAB\u0430, \u043E, \u0443\xBB-\u0442\u0430\u0439 \u04AF\u0433\u044D\u043D\u0434 \xAB\u0443\u0443\xBB, \xAB\u044D, \u04E9, \u04AF, \u0438\xBB-\u0442\u044D\u0439 \u04AF\u0433\u044D\u043D\u0434 \xAB\u04AF\u04AF\xBB. \u04AE\u0433 \xAB\u0430\u0430\xBB, \xAB\u044D\u044D\xBB, \xAB\u043E\u0439\xBB, \xAB\u0438\u0439\xBB \u0433\u044D\u0445 \u043C\u044D\u0442\u044D\u044D\u0440 \u0442\u04E9\u0433\u0441\u0432\u04E9\u043B \xAB\u044E\u0443\xBB, \xAB\u044E\u04AF\xBB.", sticker: "\u{1F418}" },
    { game: "beve", icon: "\u{1F4AC}", name: "\u0431\u044D, \u0432\u044D", ask: "", hint: "\u04AE\u0433 \xAB\u0432, \u043C, \u043D\xBB \u04AF\u0441\u0433\u044D\u044D\u0440 \u0442\u04E9\u0433\u0441\u0441\u04E9\u043D \u0431\u043E\u043B \xAB\u0431\u044D\xBB, \u0431\u0443\u0441\u0430\u0434 \u04AF\u0435\u0434 \xAB\u0432\u044D\xBB.", sticker: "\u{1F992}" },
    { game: "capital", icon: "\u{1F520}", name: "\u0422\u043E\u043C \u04AF\u0441\u044D\u0433", ask: "\u0410\u043B\u044C \u043D\u044C \u0437\u04E9\u0432 \u0431\u044D?", hint: "\u04AE\u0433, \u04E9\u0433\u04AF\u04AF\u043B\u0431\u044D\u0440\u0438\u0439\u0433 \u0442\u043E\u043C \u04AF\u0441\u0433\u044D\u044D\u0440 \u044D\u0445\u043B\u04AF\u04AF\u043B\u043D\u044D.", sticker: "\u{1F984}" }
  ];
  var PRAISE = ["\u0413\u0430\u0439\u0445\u0430\u043B\u0442\u0430\u0439!", "\u0421\u0430\u0439\u043D \u0431\u0430\u0439\u043D\u0430!", "\u0401\u0441\u0442\u043E\u0439 \u043C\u0443\u043D\u0434\u0430\u0433!", "\u0417\u04E9\u0432!", "\u042F\u0433 \u0437\u04E9\u0432!"];
  var TRY_AGAIN = "\u0414\u0430\u0445\u0438\u0430\u0434 \u043E\u0440\u043E\u043B\u0434\u043E\u043E\u0440\u043E\u0439!";

  // src/games/placement.ts
  var SPRT = { notYet: 0.3, mastered: 0.85, alpha: 0.1, beta: 0.2, minItems: 2, maxItems: 6 };
  function guessRate(game, options) {
    if (game === "build" || game === "build2") return 0.02;
    return 1 / Math.max(2, options);
  }
  function decide(answers, s = SPRT) {
    const upper = Math.log((1 - s.beta) / s.alpha), lower = Math.log(s.beta / (1 - s.alpha));
    let llr = 0;
    for (const { right: right2, g } of answers) {
      const p0 = g + (1 - g) * s.notYet, p1 = g + (1 - g) * s.mastered;
      llr += right2 ? Math.log(p1 / p0) : Math.log((1 - p1) / (1 - p0));
    }
    if (answers.length >= s.minItems) {
      if (llr >= upper) return "mastered";
      if (llr <= lower) return "not-yet";
    }
    if (answers.length >= s.maxItems) return llr > 0 ? "mastered" : "not-yet";
    return "continue";
  }
  var PLACEMENT_START = 2;
  var PLACEMENT_MAX_QUESTIONS = 30;
  var startPlacement = (levels, start = PLACEMENT_START) => ({ start: Math.min(start, levels - 1), level: Math.min(start, levels - 1), answers: [], results: {}, streak: 0, asked: 0 });
  function next(s, last) {
    const R = s.results;
    const tested = Object.keys(R).map(Number);
    const passed = tested.filter((l) => R[l] === "mastered");
    if (!passed.length) {
      const f = Math.min(...tested);
      return f === 0 ? { result: 0 } : { level: f - 1 };
    }
    const H = Math.max(...passed);
    if (H === last) return { result: last };
    const up = H + 1;
    if (R[up] === void 0) {
      const failedAbove = tested.some((l) => l > H && R[l] === "not-yet");
      let step = failedAbove ? 1 : Math.min(Math.max(s.streak, 1), 2);
      while (step > 1 && (H + step > last || R[H + step] !== void 0)) step--;
      return { level: H + step };
    }
    if (H < s.start || up === last || R[up + 1] === "not-yet") return { result: up };
    return { level: up + 1 };
  }
  function answerPlacement(st, answer, levels) {
    const s = { ...st, answers: [...st.answers, answer], results: { ...st.results }, asked: st.asked + 1 };
    const last = levels - 1;
    const d = decide(s.answers);
    if (d !== "continue") {
      s.results[s.level] = d;
      s.streak = d === "mastered" ? s.streak + 1 : 0;
      s.answers = [];
      const n = next(s, last);
      if ("result" in n) {
        s.result = n.result;
        return s;
      }
      s.level = n.level;
    }
    if (s.asked >= PLACEMENT_MAX_QUESTIONS) {
      const passed = Object.keys(s.results).map(Number).filter((l) => s.results[l] === "mastered");
      s.result = Math.min(passed.length ? Math.max(...passed) + 1 : 0, last);
    }
    return s;
  }
  var ROUND_SIZE = 5;
  var PASS_RIGHT = 4;
  var WEAK_RIGHT = 2;
  var WEAK_ROUNDS = 2;
  function roundOutcome(right2, weakBefore, level) {
    if (right2 >= PASS_RIGHT) return "up";
    if (right2 <= WEAK_RIGHT && level > 0 && weakBefore + 1 >= WEAK_ROUNDS) return "down";
    return "stay";
  }

  // src/games/games.ts
  var STORE = "mn-spellcheck-kids-v2";
  var NEXT_DELAY = 1300;
  var $ = (id) => document.getElementById(id);
  var el = (tag, cls = "", text = "") => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  var shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var starsFor = (right2) => right2 >= 5 ? 3 : right2 === 4 ? 2 : right2 === 3 ? 1 : 0;
  var isTiles = (g) => g === "build" || g === "build2";
  var progress = (() => {
    var _a;
    const empty = { unlocked: 0, best: {}, weak: {}, placed: false, muted: false };
    try {
      return { ...empty, ...JSON.parse((_a = localStorage.getItem(STORE)) != null ? _a : "{}") };
    } catch (e) {
      return empty;
    }
  })();
  var save = () => {
    try {
      localStorage.setItem(STORE, JSON.stringify(progress));
    } catch (e) {
    }
  };
  var currentLevel = () => {
    var _a;
    return Math.min((_a = progress.current) != null ? _a : progress.unlocked, progress.unlocked);
  };
  var totalStars = () => Object.values(progress.best).reduce((a, b) => a + b, 0);
  var audio = null;
  function tones(freqs, length = 0.12, type = "sine", volume = 0.18) {
    if (progress.muted) return;
    try {
      audio != null ? audio : audio = new AudioContext();
      if (audio.state === "suspended") void audio.resume();
      freqs.forEach((f, i) => {
        const t = audio.currentTime + i * length * 0.8;
        const osc = audio.createOscillator(), gain = audio.createGain();
        osc.type = type;
        osc.frequency.value = f;
        gain.gain.setValueAtTime(volume, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + length);
        osc.connect(gain).connect(audio.destination);
        osc.start(t);
        osc.stop(t + length + 0.02);
      });
    } catch (e) {
    }
  }
  var sfx = {
    tap: () => tones([660], 0.07),
    ok: () => tones([660, 880, 1175], 0.11),
    no: () => tones([240, 200], 0.16, "triangle", 0.12),
    win: () => tones([523, 659, 784, 1047, 1319], 0.15)
  };
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el("div", "confetti");
    box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 28; i++) {
      const s = el("span", "", pick(["\u2B50", "\u{1F389}", "\u{1F388}", "\u2728", "\u{1F31F}", "\u{1F38A}"]));
      s.style.left = `${Math.random() * 100}%`;
      s.style.animationDelay = `${Math.random() * 0.8}s`;
      s.style.fontSize = `${22 + Math.random() * 22}px`;
      box.append(s);
    }
    document.body.append(box);
    setTimeout(() => box.remove(), 3200);
  }
  var bank;
  var screen = "map";
  var mode = "level";
  var levelIndex = 0;
  var items = [];
  var index = 0;
  var right = 0;
  var missed = false;
  var locked = false;
  var timer = 0;
  var built = 0;
  var place = null;
  var guess = 0.5;
  var recent = {};
  function show(id) {
    clearTimeout(timer);
    screen = id;
    for (const s of ["welcome", "map", "intro", "play", "done", "placed"]) $(s).hidden = s !== id;
    window.scrollTo(0, 0);
  }
  function drawItems(game, n) {
    var _a;
    const seen = (_a = recent[game]) != null ? _a : [];
    const pool = bank.games[game];
    const fresh = shuffle(pool.filter((i) => !seen.includes(i.word)));
    const out = (fresh.length >= n ? fresh : [...fresh, ...shuffle(pool.filter((i) => seen.includes(i.word)))]).slice(0, n);
    recent[game] = [...seen, ...out.map((i) => i.word)].slice(-Math.floor(pool.length / 2));
    return out;
  }
  function renderWelcome() {
    show("welcome");
  }
  function renderMap() {
    var _a, _b;
    $("total").textContent = `\u2B50 ${totalStars()}`;
    const stickers = LEVELS.filter((_, i) => {
      var _a2;
      return i < progress.unlocked || ((_a2 = progress.best[i]) != null ? _a2 : 0) >= 2;
    }).map((l) => l.sticker);
    $("stickers").textContent = stickers.join(" ") || "\u2014";
    $("path").replaceChildren(...LEVELS.map((l, i) => {
      const open = i <= progress.unlocked;
      const b = el("button", `node${open ? "" : " locked"}${i === currentLevel() ? " now" : ""}`);
      b.disabled = !open;
      const num = el("span", "num", open ? l.icon : "\u{1F512}");
      num.setAttribute("aria-hidden", "true");
      const text = el("span", "txt");
      text.append(el("small", "", `\u0422\u04AF\u0432\u0448\u0438\u043D ${i + 1}`), el("b", "", l.name));
      const best = progress.best[i];
      const stars = el("span", "best", best !== void 0 ? "\u2B50".repeat(best) + "\u2606".repeat(3 - best) : i < progress.unlocked ? "\u2713" : "");
      b.append(num, text, stars);
      b.addEventListener("click", () => {
        sfx.tap();
        renderIntro(i);
      });
      return b;
    }));
    $("mute").textContent = progress.muted ? "\u{1F507}" : "\u{1F50A}";
    $("mute").setAttribute("aria-label", progress.muted ? "\u0414\u0443\u0443 \u0430\u0441\u0430\u0430\u0445" : "\u0414\u0443\u0443 \u0445\u0430\u0430\u0445");
    show("map");
    (_b = (_a = $("path").querySelector(".now")) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "center" });
  }
  function renderIntro(i) {
    levelIndex = i;
    const l = LEVELS[i];
    $("intro-icon").textContent = l.icon;
    $("intro-level").textContent = `\u0422\u04AF\u0432\u0448\u0438\u043D ${i + 1}`;
    $("intro-name").textContent = l.name;
    $("intro-hint").textContent = l.hint;
    show("intro");
  }
  function startLevel(i) {
    mode = "level";
    levelIndex = i;
    items = drawItems(LEVELS[i].game, ROUND_SIZE);
    index = 0;
    right = 0;
    $("mode").textContent = `\u0422\u04AF\u0432\u0448\u0438\u043D ${i + 1}`;
    $("quit").textContent = "\u2190 \u0411\u0443\u0446\u0430\u0445";
    show("play");
    renderQuestion();
  }
  function startPlacement2() {
    mode = "placement";
    place = startPlacement(LEVELS.length);
    $("mode").textContent = "\u0422\u04AF\u0432\u0448\u0438\u043D \u0442\u043E\u0433\u0442\u043E\u043E\u0445";
    $("quit").textContent = "\u0410\u043B\u0433\u0430\u0441\u0430\u0445 \u2192";
    placementQuestion();
  }
  function placementQuestion() {
    levelIndex = place.level;
    items = drawItems(LEVELS[levelIndex].game, 1);
    index = 0;
    show("play");
    renderQuestion();
  }
  function placementNext() {
    place = answerPlacement(place, { right: !missed, g: guess }, LEVELS.length);
    if (place.result === void 0) {
      placementQuestion();
      return;
    }
    const result = place.result;
    progress.unlocked = Math.max(progress.unlocked, result);
    progress.current = result;
    progress.weak = {};
    progress.placed = true;
    save();
    sfx.win();
    confetti();
    $("placed-icon").textContent = LEVELS[result].icon;
    $("placed-level").textContent = `\u0422\u04AF\u0432\u0448\u0438\u043D ${result + 1}: ${LEVELS[result].name}`;
    levelIndex = result;
    show("placed");
  }
  function skipPlacement() {
    var _a;
    progress.current = Math.min((_a = progress.current) != null ? _a : 0, progress.unlocked);
    progress.placed = true;
    save();
    renderMap();
  }
  function renderDots() {
    $("dots").hidden = mode === "placement";
    $("dots").replaceChildren(...items.map((_, i) => el("i", i < index ? "done" : i === index ? "now" : "")));
  }
  function renderAsk(item, filled) {
    const q = $("q");
    q.replaceChildren();
    q.classList.toggle("word", !!item.prompt && !item.prompt.includes(" "));
    if (!item.prompt) {
      q.textContent = LEVELS[levelIndex].ask;
      return;
    }
    const [before, after] = item.prompt.split("___");
    const gap = el("span", filled ? "gap filled" : "gap", filled ? item.answer : " ");
    q.append(before, gap, after);
  }
  function renderQuestion() {
    var _a;
    const item = items[index];
    const level = LEVELS[levelIndex];
    missed = false;
    locked = false;
    built = 0;
    renderDots();
    $("play").dataset.level = String(levelIndex);
    const pic = $("pic");
    pic.classList.remove("cheer");
    pic.textContent = item.emoji;
    pic.setAttribute("aria-label", item.word);
    renderAsk(item, false);
    const say = $("say");
    say.textContent = "";
    say.className = "say";
    $("hint").hidden = true;
    $("hint").textContent = level.hint;
    const slots = $("slots");
    slots.hidden = !isTiles(level.game);
    const opts = $("opts");
    opts.className = "opts";
    if (isTiles(level.game)) {
      slots.replaceChildren(...[...item.answer].map(() => el("span", "slot")));
      opts.classList.add("tiles");
      guess = guessRate(level.game, item.options.length);
      opts.replaceChildren(...shuffle(item.options).map((letter) => {
        const b = el("button", "opt tile", letter);
        b.addEventListener("click", () => tap(b, letter));
        return b;
      }));
      return;
    }
    const shown = mode === "placement" ? 3 : (_a = level.options) != null ? _a : 3;
    const wrongs = item.options.filter((o) => o !== item.answer).slice(0, shown - 1);
    guess = guessRate(level.game, wrongs.length + 1);
    if (item.options.some((o) => o.length > 12)) opts.classList.add("long");
    opts.replaceChildren(...shuffle([item.answer, ...wrongs]).map((o) => {
      const b = el("button", "opt", o);
      b.addEventListener("click", () => choose(b, o));
      return b;
    }));
  }
  function wrong(button, disable) {
    missed = true;
    sfx.no();
    if (disable) {
      button.disabled = true;
      button.classList.add("no");
    } else {
      button.classList.remove("shake");
      void button.offsetWidth;
      button.classList.add("shake");
    }
    const say = $("say");
    say.textContent = `${TRY_AGAIN} \u{1F4AA}`;
    say.className = "say no";
    if (LEVELS[levelIndex].game !== "letter" && LEVELS[levelIndex].game !== "match") $("hint").hidden = false;
  }
  function choose(button, value) {
    if (locked) return;
    if (value !== items[index].answer) {
      wrong(button, true);
      return;
    }
    button.classList.add("ok");
    correct();
  }
  function tap(button, letter) {
    if (locked || button.disabled) return;
    const word = [...items[index].answer];
    if (letter !== word[built]) {
      wrong(button, false);
      return;
    }
    sfx.tap();
    button.disabled = true;
    button.classList.add("used");
    const slot = $("slots").children[built];
    slot.textContent = letter;
    slot.classList.add("filled");
    if (++built === word.length) correct();
  }
  function correct() {
    const item = items[index];
    locked = true;
    if (!missed) right++;
    sfx.ok();
    for (const b of $("opts").querySelectorAll(".opt")) b.disabled = true;
    if (!isTiles(LEVELS[levelIndex].game)) renderAsk(item, true);
    $("pic").classList.add("cheer");
    const say = $("say");
    say.textContent = `${pick(PRAISE)} ${missed ? "\u{1F44D}" : "\u2B50"}`;
    say.className = "say ok";
    timer = window.setTimeout(next2, NEXT_DELAY);
  }
  function next2() {
    var _a, _b, _c;
    if (mode === "placement") {
      placementNext();
      return;
    }
    if (++index < items.length) {
      renderQuestion();
      return;
    }
    const stars = starsFor(right);
    progress.best[levelIndex] = Math.max((_a = progress.best[levelIndex]) != null ? _a : 0, stars);
    const outcome = roundOutcome(right, (_b = progress.weak[levelIndex]) != null ? _b : 0, levelIndex);
    const last = LEVELS.length - 1;
    const opened = outcome === "up" && levelIndex === progress.unlocked && levelIndex < last;
    if (opened) progress.unlocked++;
    if (outcome === "up") {
      progress.current = Math.min(levelIndex + 1, last);
      progress.weak[levelIndex] = 0;
    } else if (outcome === "down") {
      progress.current = levelIndex - 1;
      progress.weak[levelIndex] = 0;
    } else {
      progress.current = levelIndex;
      progress.weak[levelIndex] = right <= WEAK_RIGHT ? ((_c = progress.weak[levelIndex]) != null ? _c : 0) + 1 : 0;
    }
    save();
    const row = $("stars");
    row.replaceChildren(...[0, 1, 2].map((i) => el("span", i < stars ? "" : "off", "\u2B50")));
    row.setAttribute("aria-label", `${stars} / 3`);
    $("score").textContent = `${right} / ${items.length}`;
    $("msg").textContent = stars === 3 ? "\u0411\u04AF\u0433\u0434 \u0437\u04E9\u0432! \u0427\u0438 \u0451\u0441\u0442\u043E\u0439 \u043C\u0443\u043D\u0434\u0430\u0433!" : stars === 2 ? "\u0421\u0430\u0439\u043D \u0431\u0430\u0439\u043D\u0430!" : stars === 1 ? "\u0411\u043E\u043B\u043B\u043E\u043E! \u0414\u0430\u0445\u0438\u0430\u0434 \u0442\u043E\u0433\u043B\u043E\u043E\u0434 \u04AF\u0437\u044C\u0435!" : "\u0414\u0430\u0445\u0438\u0430\u0434 \u0442\u043E\u0433\u043B\u043E\u043E\u0434 \u04AF\u0437\u044C\u0435!";
    const unlock = $("unlock");
    unlock.hidden = !opened;
    if (opened) {
      $("unlock-sticker").textContent = LEVELS[levelIndex].sticker;
      $("unlock-name").textContent = `\u0422\u04AF\u0432\u0448\u0438\u043D ${levelIndex + 2}: ${LEVELS[levelIndex + 1].name}`;
    }
    const down = $("down");
    down.hidden = outcome !== "down";
    if (outcome === "down") $("down-name").textContent = `\u0422\u04AF\u0432\u0448\u0438\u043D ${levelIndex}: ${LEVELS[levelIndex - 1].name}`;
    const nextLevel = outcome === "down" ? levelIndex - 1 : levelIndex + 1;
    $("next").hidden = !(outcome === "down" || levelIndex < progress.unlocked && levelIndex < last);
    $("next").textContent = outcome === "down" ? `\u0422\u04AF\u0432\u0448\u0438\u043D ${levelIndex} \u25B6` : "\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D \u0442\u04AF\u0432\u0448\u0438\u043D \u25B6";
    $("next").dataset.level = String(nextLevel);
    if (stars >= 2) {
      sfx.win();
      confetti();
    }
    show("done");
  }
  function armed(button, action) {
    const label = button.textContent;
    button.addEventListener("click", () => {
      if (button.dataset.armed) {
        delete button.dataset.armed;
        button.textContent = label;
        action();
        return;
      }
      button.dataset.armed = "1";
      button.textContent = "\u0418\u0442\u0433\u044D\u043B\u0442\u044D\u0439 \u0431\u0430\u0439\u043D\u0430 \u0443\u0443? \u0414\u0430\u0445\u0438\u043D \u0434\u0430\u0440";
      setTimeout(() => {
        delete button.dataset.armed;
        button.textContent = label;
      }, 4e3);
    });
  }
  $("start").addEventListener("click", () => {
    sfx.tap();
    startLevel(levelIndex);
  });
  $("intro-back").addEventListener("click", renderMap);
  $("quit").addEventListener("click", () => mode === "placement" ? skipPlacement() : renderMap());
  $("again").addEventListener("click", () => startLevel(levelIndex));
  $("next").addEventListener("click", () => renderIntro(Number($("next").dataset.level)));
  $("menu").addEventListener("click", renderMap);
  $("placed-go").addEventListener("click", () => renderIntro(levelIndex));
  $("mute").addEventListener("click", () => {
    progress.muted = !progress.muted;
    save();
    renderMap();
  });
  $("begin").addEventListener("click", () => {
    sfx.tap();
    startPlacement2();
  });
  $("begin-1").addEventListener("click", () => {
    sfx.tap();
    skipPlacement();
  });
  armed($("replace"), () => renderWelcome());
  armed($("reset"), () => {
    Object.assign(progress, { unlocked: 0, current: 0, best: {}, weak: {}, placed: false });
    save();
    renderWelcome();
  });
  window.mnKidsBack = () => {
    if (screen === "map" || screen === "welcome" && !progress.placed) return false;
    if (screen === "play" && mode === "placement") skipPlacement();
    else renderMap();
    return true;
  };
  if (/MnKidsApp/.test(navigator.userAgent) || new URLSearchParams(location.search).has("app")) document.documentElement.classList.add("app");
  var installPrompt = null;
  var installButtons = () => document.querySelectorAll(".install");
  var showInstall = (on) => installButtons().forEach((b) => {
    b.hidden = !on;
  });
  if (/^https?:$/.test(location.protocol) && !document.documentElement.classList.contains("app")) {
    const link = el("link");
    Object.assign(link, { rel: "manifest", href: "manifest.webmanifest" });
    document.head.append(link);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {
    });
  }
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    showInstall(true);
  });
  addEventListener("appinstalled", () => {
    installPrompt = null;
    showInstall(false);
  });
  installButtons().forEach((b) => b.addEventListener("click", () => {
    if (!installPrompt) return;
    void installPrompt.prompt();
    installPrompt = null;
    showInstall(false);
  }));
  if (window.MN_KIDS_BANK) {
    bank = window.MN_KIDS_BANK;
    $("rule-particle").textContent = bank.rules.particle;
    $("rule-beve").textContent = bank.rules.beve;
    $("rule-capital").textContent = bank.rules.capital;
    if (progress.placed) renderMap();
    else renderWelcome();
  } else {
    $("load-error").hidden = false;
    show("map");
  }
})();
//# sourceMappingURL=games.js.map
