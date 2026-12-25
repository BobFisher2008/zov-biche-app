"use strict";
(() => {
  // src/kids/app/install.ts
  var inApp = /MnKidsApp/.test(navigator.userAgent) || new URLSearchParams(location.search).has("app");
  function setUpInstall() {
    let waiting = null;
    const show = (on) => document.documentElement.classList.toggle("can-install", on);
    if (inApp) document.documentElement.classList.add("app");
    else if (/^https?:$/.test(location.protocol) && !document.documentElement.hasAttribute("data-preview")) {
      const link = document.createElement("link");
      Object.assign(link, { rel: "manifest", href: "manifest.webmanifest" });
      document.head.append(link);
      if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {
      });
    }
    addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      waiting = e;
      show(true);
    });
    addEventListener("appinstalled", () => {
      waiting = null;
      show(false);
    });
    document.addEventListener("click", (e) => {
      if (!waiting || !e.target.closest(".install")) return;
      void waiting.prompt();
      waiting = null;
      show(false);
    });
  }

  // src/kids/content/voice.ts
  var VOICE = false ? true : false;

  // src/kids/content/alphabet.ts
  var L = (id, name, kind, words, inside) => ({ id, upper: id.toUpperCase(), name, kind, words: words.split(" "), ...inside && { inside } });
  var ALPHABET = [
    L("\u0430", "\u0430", "vowel", "\u0430\u043B\u0438\u043C \u0430\u044F\u0433\u0430"),
    L("\u0431", "\u0431\u044D", "consonant", "\u0431\u04E9\u043C\u0431\u04E9\u0433 \u0431\u0430\u0430\u0432\u0433\u0430\u0439"),
    L("\u0432", "\u0432\u044D", "consonant", "\u0432\u0430\u0433\u043E\u043D \u0432\u0430\u0430\u0440"),
    L("\u0433", "\u0433\u044D", "consonant", "\u0433\u044D\u0440 \u0433\u0443\u0442\u0430\u043B"),
    L("\u0434", "\u0434\u044D", "consonant", "\u0434\u044D\u044D\u043B \u0434\u0443\u0433\u0443\u0439"),
    L("\u0435", "\u0435", "glide", "\u0435\u0441 \u0435\u044D\u0432\u044D\u043D"),
    L("\u0451", "\u0451", "glide", "\u0451\u043E\u0442\u043E\u043D"),
    L("\u0436", "\u0436\u044D", "consonant", "\u0436\u04AF\u0440\u0436"),
    L("\u0437", "\u0437\u044D", "consonant", "\u0437\u0430\u0433\u0430\u0441 \u0437\u0430\u0430\u043D"),
    L("\u0438", "\u0438", "vowel", "\u0438\u043D\u0434\u04AF\u04AF"),
    L("\u0439", "\u0445\u0430\u0433\u0430\u0441 \u0438", "vowel", "\u043D\u043E\u0445\u043E\u0439", true),
    L("\u043A", "\u043A\u0430", "consonant", "\u043A\u0430\u043A\u0442\u0443\u0441"),
    L("\u043B", "\u044D\u043B", "consonant", "\u043B\u0430\u0430 \u043B\u0443\u0443\u0432\u0430\u043D"),
    L("\u043C", "\u044D\u043C", "consonant", "\u043C\u043E\u0434 \u043C\u0443\u0443\u0440"),
    L("\u043D", "\u044D\u043D", "consonant", "\u043D\u0430\u0440 \u043D\u043E\u043C"),
    L("\u043E", "\u043E", "vowel", "\u043E\u0434 \u043E\u0439\u043C\u0441"),
    L("\u04E9", "\u04E9", "vowel", "\u04E9\u043D\u0434\u04E9\u0433"),
    L("\u043F", "\u043F\u044D", "consonant", "\u043F\u0438\u043D\u0433\u0432\u0438\u043D"),
    L("\u0440", "\u044D\u0440", "consonant", "\u0440\u043E\u0431\u043E\u0442"),
    L("\u0441", "\u044D\u0441", "consonant", "\u0441\u0430\u0440 \u0441\u04AF\u04AF"),
    L("\u0442", "\u0442\u044D", "consonant", "\u0442\u044D\u043C\u044D\u044D \u0442\u0430\u043B\u0445"),
    L("\u0443", "\u0443", "vowel", "\u0443\u0441 \u0443\u0443\u043B"),
    L("\u04AF", "\u04AF", "vowel", "\u04AF\u04AF\u043B \u04AF\u0437\u044D\u0433"),
    L("\u0444", "\u044D\u0444", "consonant", "\u0444\u043B\u0430\u043C\u0438\u043D\u0433\u043E"),
    L("\u0445", "\u0445\u044D", "consonant", "\u0445\u043E\u043D\u044C \u0445\u0430\u0439\u0447"),
    L("\u0446", "\u0446\u044D", "consonant", "\u0446\u0430\u0441 \u0446\u044D\u0446\u044D\u0433"),
    L("\u0447", "\u0447\u044D", "consonant", "\u0447\u0438\u0445\u044D\u0440 \u0447\u0438\u0445"),
    L("\u0448", "\u044D\u0448", "consonant", "\u0448\u0443\u0432\u0443\u0443 \u0448\u04AF\u0434"),
    L("\u0449", "\u0449\u0430", "consonant", "\u0449\u0438\u0442"),
    L("\u044A", "\u0445\u0430\u0442\u0443\u0443\u0433\u0438\u0439\u043D \u0442\u044D\u043C\u0434\u044D\u0433", "sign", "\u044F\u0432\u044A\u044F", true),
    L("\u044B", "\u044D\u0440 \u04AF\u0433\u0438\u0439\u043D \u044B", "vowel", "\u0430\u0430\u0432\u044B\u043D", true),
    L("\u044C", "\u0437\u04E9\u04E9\u043B\u043D\u0438\u0439 \u0442\u044D\u043C\u0434\u044D\u0433", "sign", "\u043C\u043E\u0440\u044C", true),
    L("\u044D", "\u044D", "vowel", "\u044D\u0440\u0432\u044D\u044D\u0445\u044D\u0439"),
    L("\u044E", "\u044E", "glide", "\u044E\u04AF\u0434\u044D\u043D"),
    L("\u044F", "\u044F", "glide", "\u044F\u043C\u0430\u0430")
  ];
  var VALLEYS = [
    ["\u0430", "\u043E", "\u043D", "\u043C", "\u043B"],
    ["\u0443", "\u0441", "\u0440", "\u0434", "\u044D"],
    ["\u0433", "\u04AF", "\u0445", "\u0442", "\u0431"],
    ["\u0438", "\u0437", "\u0446", "\u0448", "\u0447"],
    ["\u04E9", "\u0439", "\u0436", "\u0432", "\u044F"],
    ["\u0435", "\u044C", "\u044E", "\u043F", "\u043A"],
    ["\u0451", "\u044B", "\u0444", "\u044A", "\u0449"]
  ];
  var ORDER = VALLEYS.flat();
  var BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
  var letter = (id) => {
    const l = BY_ID.get(id.toLowerCase());
    if (!l) throw new Error(`unknown letter ${id}`);
    return l;
  };
  var hasSound = (id) => letter(id).kind !== "sign";

  // src/kids/core/mastery.ts
  var WAIT = [0, 0, 1, 3, 7, 14];
  var TOP = WAIT.length - 1;
  var shuffle = (arr, rand = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // src/kids/ui/dom.ts
  var handled = -1e4;
  addEventListener("click", (e) => {
    if (!e.detail || !e.isTrusted || performance.now() - handled > 500) return;
    handled = -1e4;
    e.stopPropagation();
    e.preventDefault();
  }, true);
  var calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // src/kids/content/words.ts
  var BUILD_WORDS = [
    "\u043B\u0430\u0430",
    "\u043D\u043E\u043C",
    "\u043E\u0434",
    "\u0443\u0441",
    "\u043D\u0430\u0440",
    "\u0441\u0430\u0440",
    "\u043C\u043E\u0434",
    "\u0435\u0441",
    "\u0433\u044D\u0440",
    "\u0443\u0443\u043B",
    "\u04AF\u04AF\u043B",
    "\u0441\u04AF\u04AF",
    "\u0446\u0430\u0441",
    "\u0447\u0438\u0445",
    "\u0448\u04AF\u0434",
    "\u0434\u044D\u044D\u043B",
    "\u0442\u0430\u043B\u0445",
    "\u0437\u0430\u0433\u0430\u0441",
    "\u0445\u043E\u043D\u044C",
    "\u043C\u043E\u0440\u044C",
    "\u0430\u043B\u0438\u043C",
    "\u0437\u0430\u0430\u043D",
    "\u043C\u0443\u0443\u0440",
    "\u0432\u0430\u0430\u0440",
    "\u044F\u043C\u0430\u0430",
    "\u0436\u04AF\u0440\u0436",
    "\u04AF\u0437\u044D\u0433",
    "\u043E\u0439\u043C\u0441",
    "\u0442\u044D\u043C\u044D\u044D",
    "\u0433\u0443\u0442\u0430\u043B",
    "\u0434\u0443\u0433\u0443\u0439",
    "\u0445\u0430\u0439\u0447",
    "\u04E9\u043D\u0434\u04E9\u0433",
    "\u0448\u0443\u0432\u0443\u0443",
    "\u0446\u044D\u0446\u044D\u0433",
    "\u043D\u043E\u0445\u043E\u0439",
    "\u0432\u0430\u0433\u043E\u043D",
    "\u0447\u0438\u0445\u044D\u0440",
    "\u043A\u0430\u043A\u0442\u0443\u0441"
  ];
  var PICTURE_WORDS = [.../* @__PURE__ */ new Set([...ALPHABET.flatMap((l) => l.words), ...BUILD_WORDS])];
  var SYLLABLES = "\u0430\u043D \u043D\u0430 \u0445\u0430 \u0445\u043E \u0445\u0443 \u0445\u044D \u0431\u0430 \u0431\u043E \u0431\u0443".split(" ");

  // src/kids/spelling/words.ts
  var LIST = `
\u043D\u043E\u0445\u043E\u0439 \u{1F436}|\u043C\u0443\u0443\u0440 \u{1F431}|\u043C\u043E\u0440\u044C \u{1F434}|\u04AF\u0445\u044D\u0440 \u{1F404}|\u0445\u043E\u043D\u044C \u{1F411}|\u044F\u043C\u0430\u0430 \u{1F410}|\u0442\u044D\u043C\u044D\u044D \u{1F42B}|\u0433\u0430\u0445\u0430\u0439 \u{1F437}|\u0442\u0430\u0445\u0438\u0430 \u{1F414}|\u0442\u0443\u0443\u043B\u0430\u0439 \u{1F430}|\u0431\u0430\u0430\u0432\u0433\u0430\u0439 \u{1F43B}|
\u0430\u0440\u0441\u043B\u0430\u043D \u{1F981}|\u0431\u0430\u0440 \u{1F42F}|\u0437\u0430\u0430\u043D \u{1F418}|\u043C\u044D\u043B\u0445\u0438\u0439 \u{1F438}|\u0437\u0430\u0433\u0430\u0441 \u{1F41F}|\u0448\u0443\u0432\u0443\u0443 \u{1F426}|\u043C\u043E\u0433\u043E\u0439 \u{1F40D}|\u0445\u0443\u043B\u0433\u0430\u043D\u0430 \u{1F42D}|\u0447\u043E\u043D\u043E \u{1F43A}|\u04AF\u043D\u044D\u0433 \u{1F98A}|\u0441\u0430\u0440\u043C\u0430\u0433\u0447\u0438\u043D \u{1F412}|
\u044D\u0440\u0432\u044D\u044D\u0445\u044D\u0439 \u{1F98B}|\u0437\u04E9\u0433\u0438\u0439 \u{1F41D}|\u0445\u0430\u0432\u0447 \u{1F980}|\u0445\u044F\u0441\u0430\u0430 \u{1F41A}|\u0430\u043B\u0438\u043C \u{1F34E}|\u0433\u0430\u0434\u0438\u043B \u{1F34C}|\u0436\u04AF\u0440\u0436 \u{1F34A}|\u0442\u0430\u0440\u0432\u0430\u0441 \u{1F349}|\u0433\u04AF\u0437\u044D\u044D\u043B\u0437\u0433\u044D\u043D\u044D \u{1F353}|\u043B\u0443\u0443\u0432\u0430\u043D \u{1F955}|
\u0442\u0430\u043B\u0445 \u{1F35E}|\u0441\u04AF\u04AF \u{1F95B}|\u0431\u044F\u043B\u0443\u0443 \u{1F370}|\u0447\u0438\u0445\u044D\u0440 \u{1F36C}|\u0448\u043E\u043A\u043E\u043B\u0430\u0434 \u{1F36B}|\u04E9\u043D\u0434\u04E9\u0433 \u{1F95A}|\u0431\u044F\u0441\u043B\u0430\u0433 \u{1F9C0}|\u0446\u0430\u0439 \u{1F375}|\u043D\u0430\u0440 \u2600\uFE0F|\u0441\u0430\u0440 \u{1F319}|\u043E\u0434 \u2B50|\u0431\u043E\u0440\u043E\u043E \u{1F327}\uFE0F|
\u0446\u0430\u0441 \u2744\uFE0F|\u04AF\u04AF\u043B \u2601\uFE0F|\u0441\u043E\u043B\u043E\u043D\u0433\u043E \u{1F308}|\u0446\u044D\u0446\u044D\u0433 \u{1F338}|\u0441\u0430\u0440\u043D\u0430\u0439 \u{1F339}|\u043D\u0430\u0432\u0447 \u{1F343}|\u043C\u043E\u0434 \u{1F333}|\u0443\u0443\u043B \u26F0\uFE0F|\u0434\u0430\u043B\u0430\u0439 \u{1F30A}|\u0433\u0430\u043B \u{1F525}|\u0443\u0441 \u{1F4A7}|\u0431\u0430\u0439\u0448\u0438\u043D \u{1F3E0}|
\u043C\u0430\u0448\u0438\u043D \u{1F697}|\u043E\u043D\u0433\u043E\u0446 \u2708\uFE0F|\u0434\u0443\u0433\u0443\u0439 \u{1F6B2}|\u0431\u04E9\u043C\u0431\u04E9\u0433 \u26BD|\u0431\u04E9\u043C\u0431\u04E9\u043B\u04E9\u0433 \u{1F388}|\u0431\u044D\u043B\u044D\u0433 \u{1F381}|\u043D\u043E\u043C \u{1F4D6}|\u0445\u0430\u0440\u0430\u043D\u0434\u0430\u0430 \u270F\uFE0F|\u0446\u04AF\u043D\u0445 \u{1F392}|\u043C\u0430\u043B\u0433\u0430\u0439 \u{1F9E2}|
\u0433\u0443\u0442\u0430\u043B \u{1F45F}|\u043E\u0439\u043C\u0441 \u{1F9E6}|\u0446\u0430\u0433 \u23F0|\u0443\u0442\u0430\u0441 \u{1F4F1}|\u0442\u04AF\u043B\u0445\u04AF\u04AF\u0440 \u{1F511}|\u0445\u0430\u0439\u0447 \u2702\uFE0F|\u0430\u044F\u0433\u0430 \u2615|\u0445\u0430\u043B\u0431\u0430\u0433\u0430 \u{1F944}|\u043E\u0440 \u{1F6CF}\uFE0F|\u043D\u04AF\u0434 \u{1F441}\uFE0F|\u0447\u0438\u0445 \u{1F442}|\u0445\u0430\u043C\u0430\u0440 \u{1F443}|
\u0448\u04AF\u0434 \u{1F9B7}|\u0437\u04AF\u0440\u0445 \u2764\uFE0F|\u0433\u0430\u0440 \u270B|\u0445\u04E9\u043B \u{1F9B6}|\u0445\u04AF\u04AF\u0445\u044D\u0434 \u{1F9D2}|\u044D\u044D\u0436 \u{1F469}|\u0430\u0430\u0432 \u{1F468}|\u044D\u043C\u044D\u044D \u{1F475}|\u04E9\u0432\u04E9\u04E9 \u{1F474}|\u0445\u04AF\u04AF \u{1F466}|\u043E\u0445\u0438\u043D \u{1F467}
`;
  var WORDS = LIST.split("|").map((s) => s.trim()).filter(Boolean).map((s) => {
    const [word, emoji] = s.split(" ");
    return { word, emoji };
  });

  // src/kids/content/speech.ts
  var LATIN = Object.fromEntries([..."\u0430\u0431\u0432\u0433\u0434\u0435\u0451\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u04E9\u043F\u0440\u0441\u0442\u0443\u04AF\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E\u044F"].map((ch, i) => [ch, "a b v g d ye yo j z i ii k l m n o oe p r s t u ue f kh ts ch sh shch hh y mm e yu ya".split(" ")[i]]));
  var ascii = (w) => [...w].map((ch) => {
    var _a;
    return (_a = LATIN[ch]) != null ? _a : "_";
  }).join("-");
  var SOUND_TEXT = Object.fromEntries(ALPHABET.filter((l) => hasSound(l.id)).map((l) => [l.id, l.kind !== "consonant" ? l.id : "\u043B\u043C\u043D\u0440\u0441\u0448\u0449\u0432\u0437\u0436\u0444\u0445".includes(l.id) ? l.id.repeat(3) : l.id]));
  var fileOf = (id) => {
    const [kind, what] = id.split(":");
    if (!what) return `line-${id}`;
    return `${kind}-${ascii(what)}`;
  };

  // src/kids/ui/sound.ts
  var muted = false;
  var setMuted = (m) => {
    muted = m;
    if (m) hush();
  };
  var isSilent = () => muted || !VOICE;
  var player = null;
  var turn = 0;
  var onTalk = () => {
  };
  function hush() {
    turn++;
    player == null ? void 0 : player.pause();
    finish();
    onTalk(false);
  }
  var finish = () => {
  };
  function playOne(src) {
    return new Promise((done) => {
      const a = player != null ? player : player = new Audio();
      let guard = 0;
      const mine = () => {
        if (finish !== mine) return;
        finish = () => {
        };
        clearTimeout(guard);
        a.onended = a.onerror = null;
        done();
      };
      finish();
      finish = mine;
      guard = window.setTimeout(mine, 8e3);
      a.onended = a.onerror = mine;
      a.src = src;
      a.play().catch(mine);
    });
  }
  async function say(...ids) {
    const mine = ++turn;
    player == null ? void 0 : player.pause();
    finish();
    if (isSilent()) return;
    onTalk(true);
    for (const id of ids) {
      if (mine !== turn) return;
      await playOne(`audio/${fileOf(id)}.mp3`);
    }
    if (mine === turn) onTalk(false);
  }
  var ctx = null;
  function tones(freqs, length = 0.12, type = "sine", volume = 0.14) {
    if (muted) return;
    try {
      ctx != null ? ctx : ctx = new AudioContext();
      if (ctx.state === "suspended") void ctx.resume();
      freqs.forEach((f, i) => {
        const t = ctx.currentTime + i * length * 0.8;
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = f;
        gain.gain.setValueAtTime(volume, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + length);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + length + 0.02);
      });
    } catch (e) {
    }
  }
  var sfx = {
    tap: () => tones([660], 0.07),
    ok: () => tones([660, 880, 1175], 0.11),
    /** Not a buzzer: a soft low "hm" that means "try another". */
    no: () => tones([330, 294], 0.14, "sine", 0.09),
    pop: () => tones([520, 780], 0.07),
    win: () => tones([523, 659, 784, 1047, 1319], 0.15)
  };

  // src/kids/spelling/levels.ts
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

  // src/kids/art/mascot.ts
  var INK = "#2b2350";
  var mascot = (cls = "idle") => `<svg viewBox="0 0 200 210" class="botgo ${cls}" aria-hidden="true">
<ellipse cx="104" cy="200" rx="66" ry="7" fill="${INK}" opacity=".14"/>
<g class="b-body">
 <path class="b-tail" d="M158 128c16 2 18 18 12 28" fill="none" stroke="#c07f3c" stroke-width="7" stroke-linecap="round"/><circle class="b-tail" cx="169" cy="158" r="7" fill="#8a5530"/>
 <g fill="#c98a45"><rect x="78" y="150" width="17" height="48" rx="8"/><rect x="134" y="150" width="17" height="48" rx="8"/></g>
 <path d="M58 140c0-24 8-34 22-38 4-22 24-26 32-6 6 8 10 8 16 0 10-18 30-12 32 10 6 6 8 18 8 32 0 24-22 34-54 34s-56-8-56-32z" fill="#efb56a"/>
 <path d="M150 90c6 4 10 10 10 16 6 6 8 18 8 32 0 24-22 34-54 34-10 0-20-1-28-3 50 2 76-26 64-79z" fill="#d99a4e"/>
 <path d="M80 104c2-26 26-30 33-6-8 10-26 12-33 6zM128 96c10-20 32-10 32 12-10 6-26 0-32-12z" fill="#9c5f33"/>
 <path d="M84 98c-2-8 3-14 8-16M96 82c3-6 9-4 12 2M134 92c1-7 7-11 11-10M148 84c6-1 9 5 9 10" stroke="#b9763f" stroke-width="5" stroke-linecap="round" fill="none"/>
 <g fill="#efb56a"><rect x="64" y="152" width="18" height="48" rx="8"/><rect x="120" y="152" width="18" height="48" rx="8"/></g>
 <g fill="#8a5530"><rect x="63" y="190" width="20" height="10" rx="4"/><rect x="119" y="190" width="20" height="10" rx="4"/><rect x="77" y="189" width="19" height="10" rx="4"/><rect x="133" y="189" width="19" height="10" rx="4"/></g>
</g>
<g class="b-head">
 <path d="M42 84c-4 26 4 56 32 62 14 2 20-14 12-26-10-12-8-26-6-40z" fill="#efb56a"/>
 <path d="M48 118c12 10 28 8 40-2l3 11c-12 11-28 12-41 3z" fill="#2f86d6"/><path d="M50 126l-8 22 12-4 6 10 6-24z" fill="#58b7ec"/>
 <path class="b-ear" d="M76 38c8-12 20-12 24-8-2 12-10 18-20 18z" fill="#d99a4e"/><path class="b-ear" d="M30 36C22 24 12 26 8 30c4 10 12 16 22 16z" fill="#d99a4e"/>
 <path d="M52 20c26 0 36 18 34 38-1 10-4 16-6 22-2 14-12 24-30 24S20 92 20 78c-2-8-2-14-2-22 0-22 12-36 34-36z" fill="#efb56a"/>
 <path d="M72 26c12 8 15 20 14 32-1 10-4 16-6 22-2 14-12 24-30 24-4 0-8-1-12-2 30-4 40-40 34-76z" fill="#d99a4e" opacity=".75"/>
 <ellipse cx="48" cy="82" rx="28" ry="20" fill="#ffe3b5"/>
 <path d="M34 26c2-14 14-20 20-18-2 4-1 6 1 8 4-6 12-6 15-2-4 3-4 6-2 10 4 2 5 6 3 9-10-6-26-8-37-7z" fill="#9c5f33"/>
 <g class="b-eyes"><ellipse cx="35" cy="54" rx="6" ry="8" fill="${INK}"/><ellipse cx="67" cy="54" rx="6" ry="8" fill="${INK}"/><circle cx="33" cy="50" r="2.400" fill="#fff"/><circle cx="65" cy="50" r="2.400" fill="#fff"/></g>
 <g class="b-lids" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"><path d="M28 55q7 6 14 0M60 55q7 6 14 0"/></g>
 <path d="M28 41q6-6 13-3M61 38q7-3 13 3" stroke="#8a5530" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <circle cx="26" cy="70" r="5.500" fill="#ff9f7a" opacity=".8"/><circle cx="72" cy="70" r="5.500" fill="#ff9f7a" opacity=".8"/>
 <path d="M41 74q2-3 4 0M53 74q2-3 4 0" stroke="#8a5530" stroke-width="3" stroke-linecap="round" fill="none"/>
 <path class="b-smile" d="M36 85q12 11 25 0" stroke="${INK}" stroke-width="3.500" stroke-linecap="round" fill="none"/>
 <path class="b-mouth" d="M37 84q12 3 23 0c0 12-6 16-12 16s-11-5-11-16z" fill="${INK}"/><path class="b-mouth" d="M42 95c3-4 9-4 12-1-2 4-10 5-12 1z" fill="#f0708a"/>
</g></svg>`;

  // src/kids/art/scene.ts
  var INK2 = "#2b2350";
  var line = (d, w = 8, col = "#fff") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  var svg = (body) => `<svg viewBox="0 0 100 100" class="icon" aria-hidden="true">${body}</svg>`;
  var DOORS = {
    letters: line("M12 84L36 16l24 68M20 62h32", 11, "#fff4dc") + line("M88 58c-6-12-26-10-26 7s20 19 26 7M88 48v36", 9, "#ffd23f"),
    games: `<path d="M12 12h34v16c14-8 24 10 12 18 -4 3-8 2-12 0v16H12V46c-14 8-20-14-6-18 2 0 4 0 6 2z" transform="translate(6 0)" fill="#ffd23f"/><path d="M50 50h36v36H50V74c12 6 18-12 6-14-2 0-4 0-6 2z" fill="#fff4dc"/>`,
    stickers: `<path d="M50 8l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z" fill="#ffd23f"/>`,
    spelling: line("M18 82l8-26L70 12l18 18-44 44z", 8, "#fff4dc") + line("M60 24l16 16", 7, "#fff4dc")
  };
  var ICONS = {
    play: svg(`<path d="M32 18c0-6 6-9 11-6l38 31c5 4 5 10 0 14L43 88c-5 3-11 0-11-6z" fill="#fff"/>`),
    home: svg(`<path d="M50 14c14 0 34 18 42 32H8c8-14 28-32 42-32z" fill="${INK2}"/><path d="M14 52h72v32H62V60H38v24H14z" fill="${INK2}"/>`),
    back: svg(line("M62 18L30 50l32 32", 14, INK2)),
    ear: svg(`<path d="M12 36h16l24-20v68L28 64H12z" fill="${INK2}"/>` + line("M66 34c10 10 10 22 0 32M78 22c18 18 18 38 0 56", 8, INK2)),
    mute: svg(`<path d="M12 36h16l24-20v68L28 64H12z" fill="${INK2}"/>` + line("M66 38l24 24M90 38L66 62", 8, INK2)),
    adults: svg(`<circle cx="36" cy="28" r="15" fill="${INK2}"/><path d="M8 84c0-26 12-36 28-36s28 10 28 36z" fill="${INK2}"/><circle cx="74" cy="46" r="10" fill="${INK2}"/><path d="M68 84c2-10 0-16-4-22 14-6 28 2 28 22z" fill="${INK2}"/>`),
    eye: svg(`<path d="M6 50c22-34 66-34 88 0-22 34-66 34-88 0z" fill="#fff"/><circle cx="50" cy="50" r="17" fill="#2f86d6"/><circle cx="50" cy="50" r="8" fill="${INK2}"/><circle cx="45" cy="44" r="4" fill="#fff"/>`),
    pencil: svg(`<g transform="rotate(45 50 50)"><rect x="38" y="4" width="24" height="60" fill="#ffd23f"/><rect x="52" y="4" width="10" height="60" fill="#ffb921"/><rect x="38" y="2" width="24" height="11" rx="4" fill="#f0708a"/><path d="M38 64h24L50 94z" fill="#ffe3b5"/><path d="M45 81h10l-5 13z" fill="${INK2}"/></g>`),
    lens: svg(line("M64 64l24 24", 13, "#8d5a34") + `<circle cx="42" cy="42" r="30" fill="#d7f1fd" stroke="#2f86d6" stroke-width="9"/><path d="M26 38c3-8 9-12 16-12" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`),
    listen: svg(`<path d="M18 62C10 28 32 10 50 10s40 18 32 52" fill="none" stroke="#2f86d6" stroke-width="9" stroke-linecap="round"/><rect x="8" y="50" width="22" height="36" rx="10" fill="#f2672a"/><rect x="70" y="50" width="22" height="36" rx="10" fill="#f2672a"/>`),
    blocks: svg(`<rect x="8" y="50" width="40" height="40" rx="7" fill="#d93a6a"/><rect x="52" y="50" width="40" height="40" rx="7" fill="#2f86d6"/><rect x="30" y="8" width="40" height="40" rx="7" fill="#ffb921"/>`),
    star: svg(`<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="#ffc629"/><path d="M50 6l13 28 31 4-23 21 6 31-27-15z" fill="#ffae17"/>`),
    feed: svg(`<path d="M50 34C36 22 14 30 14 54c0 22 16 38 27 36 5-1 13-1 18 0 11 2 27-14 27-36 0-24-22-32-36-20z" fill="#e8412f"/><path d="M56 26c4-12 18-14 26-10-3 10-15 16-26 10z" fill="#5da336"/>` + line("M50 34c0-9 2-13 5-18", 5, "#6b4226")),
    pairs: svg(`<rect x="8" y="20" width="46" height="62" rx="8" fill="#2f86d6" transform="rotate(-10 31 51)"/><rect x="44" y="18" width="46" height="62" rx="8" fill="#fff4dc" stroke="#ffb921" stroke-width="6" transform="rotate(8 67 49)"/>`),
    hunt: svg(`<path d="M10 88c0-40 20-52 40-52s40 12 40 52z" fill="#5db56a"/><path d="M50 36c20 0 40 12 40 52H62c4-20 0-40-12-52z" fill="#37804a"/><circle cx="38" cy="62" r="7" fill="#fff"/><circle cx="62" cy="62" r="7" fill="#fff"/><circle cx="39" cy="63" r="3.500" fill="${INK2}"/><circle cx="61" cy="63" r="3.500" fill="${INK2}"/>`),
    strips: svg(`<rect x="6" y="14" width="26" height="72" rx="5" fill="#ffb921"/><rect x="37" y="22" width="26" height="72" rx="5" fill="#d93a6a"/><rect x="68" y="6" width="26" height="72" rx="5" fill="#2f86d6"/>`)
  };

  // src/kids/spelling/template.ts
  var template = () => `<section id="welcome" hidden>
  <div class="band">
    <button class="pill home" aria-label="\u041D\u04AF\u04AF\u0440">${ICONS.home}</button>
    <h1>\u0417\u04E9\u0432 \u0431\u0438\u0447\u044C\u0435!</h1>
    <p>\u04AE\u0441\u0433\u044D\u044D\u0441 \u044D\u0445\u043B\u044D\u044D\u0434 \u0437\u04E9\u0432 \u0431\u0438\u0447\u0438\u0445 \u0434\u04AF\u0440\u044D\u043C \u0445\u04AF\u0440\u0442\u044D\u043B.</p>
  </div>
  <main>
    <div class="mascot">${mascot()}</div>
    <div class="bubble">\u0421\u0430\u0439\u043D \u0443\u0443! \u0425\u044D\u0434\u044D\u043D \u0430\u0441\u0443\u0443\u043B\u0442 \u0430\u0441\u0443\u0443\u044F. \u0422\u044D\u0433\u044D\u044D\u0434 \u0447\u0430\u043C\u0434 \u0442\u0430\u0430\u0440\u0430\u0445 \u0442\u043E\u0433\u043B\u043E\u043E\u043C\u044B\u0433 \u043E\u043B\u044A\u0451!</div>
    <div class="actions">
      <button class="btn" id="begin">\u042D\u0445\u043B\u044D\u0445 \u25B6</button>
      <button class="btn alt small" id="begin-1">\u042D\u0445\u043D\u0438\u0439 \u0442\u04AF\u0432\u0448\u043D\u044D\u044D\u0441 \u044D\u0445\u043B\u044D\u0445</button>
      <button class="btn alt small install">\u{1F4F2} \u0423\u0442\u0441\u0430\u043D \u0434\u044D\u044D\u0440 \u0445\u0430\u0434\u0433\u0430\u043B\u0430\u0445</button>
    </div>
    <p class="note">\u041C\u044D\u0434\u044D\u0445\u0433\u04AF\u0439 \u0430\u0441\u0443\u0443\u043B\u0442 \u0433\u0430\u0440\u0432\u0430\u043B \u0437\u04AF\u0433\u044D\u044D\u0440. \u0410\u0441\u0443\u0443\u043B\u0442 \u0445\u044D\u0446\u04AF\u04AF \u0431\u043E\u043B \u0438\u043B\u04AF\u04AF \u0430\u043C\u0430\u0440\u0445\u0430\u043D \u0430\u0441\u0443\u0443\u043B\u0442 \u0433\u0430\u0440\u043D\u0430.</p>
  </main>
</section>

<section id="map" hidden>
  <div class="band">
    <button class="pill home" aria-label="\u041D\u04AF\u04AF\u0440">${ICONS.home}</button>
    <div class="bandrow">
      <h1>\u0417\u04E9\u0432 \u0431\u0438\u0447\u044C\u0435!</h1>
      <span>
        <button class="pill install" aria-label="\u0423\u0442\u0441\u0430\u043D \u0434\u044D\u044D\u0440 \u0445\u0430\u0434\u0433\u0430\u043B\u0430\u0445">\u{1F4F2}</button>
        <button class="pill" id="mute" aria-label="\u0414\u0443\u0443 \u0445\u0430\u0430\u0445">\u{1F50A}</button>
      </span>
    </div>
    <div class="bandrow">
      <p>\u0422\u04AF\u0432\u0448\u043D\u044D\u044D \u0441\u043E\u043D\u0433\u043E\u043E\u0434 \u0442\u043E\u0433\u043B\u043E\u043E\u0440\u043E\u0439.</p>
      <span class="pill" id="total">\u2B50 0</span>
    </div>
  </div>
  <main>
    <div class="sticker-box">\u041C\u0438\u043D\u0438\u0439 \u043D\u0430\u0430\u043B\u0442<div id="stickers">\u2014</div></div>
    <p id="load-error" hidden>\u0422\u043E\u0433\u043B\u043E\u043E\u043C\u044B\u0433 \u0430\u0447\u0430\u0430\u043B\u0436 \u0447\u0430\u0434\u0441\u0430\u043D\u0433\u04AF\u0439. \u0425\u0443\u0443\u0434\u0441\u0430\u0430 \u0434\u0430\u0445\u0438\u043D \u0430\u0447\u0430\u0430\u043B\u043D\u0430 \u0443\u0443.</p>
    <div class="path" id="path"></div>

    <details class="parents">
      <summary>\u042D\u0446\u044D\u0433 \u044D\u0445, \u0431\u0430\u0433\u0448 \u043D\u0430\u0440\u0442</summary>
      <p>10 \u0442\u04AF\u0432\u0448\u0438\u043D: \u04AF\u0441\u044D\u0433 \u0442\u0430\u043D\u0438\u0445, \u04AF\u0433 \u0443\u0433\u0441\u0440\u0430\u0445, \u0434\u0443\u0442\u0443\u0443 \u04AF\u0441\u044D\u0433 \u043D\u04E9\u0445\u04E9\u0445, \u0443\u0440\u0442 \u044D\u0433\u0448\u0438\u0433, \u0437\u04E9\u0432 \u0431\u0438\u0447\u043B\u044D\u0433, \u0430\u0441\u0443\u0443\u0445 \u0441\u0443\u043B \u04AF\u0433, \u0442\u043E\u043C \u04AF\u0441\u044D\u0433. \u0425\u04AF\u04AF\u0445\u044D\u0434 5 \u0430\u0441\u0443\u0443\u043B\u0442\u0442\u0430\u0439 \u0442\u043E\u0439\u0440\u0433\u043E\u043E\u0440 \u0442\u043E\u0433\u043B\u043E\u043D\u043E. \u042D\u0445\u043D\u0438\u0439 \u043E\u0440\u043E\u043B\u0434\u043B\u043E\u0433\u043E\u043E\u0440 4 \u0431\u0443\u044E\u0443 5 \u0430\u0441\u0443\u0443\u043B\u0442\u0430\u0434 \u0437\u04E9\u0432 \u0445\u0430\u0440\u0438\u0443\u043B\u0431\u0430\u043B \u0434\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D \u0442\u04AF\u0432\u0448\u0438\u043D \u043D\u044D\u044D\u0433\u0434\u044D\u043D\u044D. \u0425\u043E\u0451\u0440 \u0442\u043E\u0439\u0440\u043E\u0433\u0442 \u0434\u0430\u0440\u0430\u0430\u043B\u0430\u043D 2 \u0431\u0430 \u0442\u04AF\u04AF\u043D\u044D\u044D\u0441 \u0446\u04E9\u04E9\u043D \u0437\u04E9\u0432 \u0445\u0430\u0440\u0438\u0443\u043B\u0431\u0430\u043B \u04E9\u043C\u043D\u04E9\u0445 \u0442\u04AF\u0432\u0448\u0438\u043D\u0434 \u0431\u0443\u0446\u0430\u0436 \u0431\u044D\u043B\u0434\u044D\u043D\u044D.</p>
      <p>\u0422\u04AF\u0432\u0448\u043D\u0438\u0439\u0433 \u043D\u0430\u0441\u0430\u0430\u0440 \u0431\u0438\u0448, \u0445\u0430\u0440\u0438\u0443\u043B\u0442\u0430\u0430\u0440 \u043D\u044C \u0442\u043E\u0433\u0442\u043E\u043E\u043D\u043E: \u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0442\u04AF\u0432\u0448\u043D\u044D\u044D\u0441 \u044D\u0445\u044D\u043B\u0436, \u0447\u0430\u0434\u0432\u0430\u043B \u0434\u044D\u044D\u0448\u0438\u043B\u0436, \u0447\u0430\u0434\u0430\u0445\u0433\u04AF\u0439 \u0431\u043E\u043B \u0434\u043E\u043E\u0448\u0438\u043B\u043D\u043E. \u0422\u0430\u0430\u043C\u0430\u0433\u043B\u0430\u0436 \u0437\u04E9\u0432 \u0445\u0430\u0440\u0438\u0443\u043B\u0430\u0445 \u043C\u0430\u0433\u0430\u0434\u043B\u0430\u043B\u044B\u0433 \u0442\u043E\u043E\u0446\u0434\u043E\u0433 \u0442\u0443\u043B \u0445\u04AF\u04AF\u0445\u044D\u0434 \u0441\u0430\u043D\u0430\u043C\u0441\u0430\u0440\u0433\u04AF\u0439 \u0437\u04E9\u0432 \u0434\u0430\u0440\u0441\u0430\u043D \u0447 \u0442\u04AF\u0432\u0448\u0438\u043D \u043D\u044C \u0445\u044D\u0442 \u04E9\u043D\u0434\u04E9\u0440 \u0433\u0430\u0440\u0430\u0445\u0433\u04AF\u0439.</p>
      <p>\u0425\u0430\u0440\u0438\u0443\u043B\u0442 \u0431\u04AF\u0440\u0438\u0439\u0433 \u041C\u043E\u043D\u0433\u043E\u043B \u04AF\u0433 \u0448\u0430\u043B\u0433\u0430\u0433\u0447\u0438\u0439\u043D \u0434\u04AF\u0440\u044D\u043C, 2018 \u043E\u043D\u044B \u0436\u0443\u0440\u0430\u043C\u043B\u0430\u0441\u0430\u043D \u0442\u043E\u043B\u0438\u043E\u0440 \u0448\u0430\u043B\u0433\u0430\u0441\u0430\u043D. \u0422\u043E\u0433\u043B\u043E\u043E\u043C\u044B\u043D \u0434\u04AF\u0440\u044D\u043C:</p>
      <ul>
        <li id="rule-particle"></li>
        <li id="rule-beve"></li>
        <li id="rule-capital"></li>
      </ul>
      <p>\u0418\u043D\u0442\u0435\u0440\u043D\u044D\u0442 \u0445\u044D\u0440\u044D\u0433\u0433\u04AF\u0439.${VOICE ? " \u0417\u0443\u0440\u0430\u0433 \u0434\u044D\u044D\u0440 \u0434\u0430\u0440\u0430\u0445\u0430\u0434 \u04AF\u0433\u0438\u0439\u0433 \u043D\u044C \u0443\u043D\u0448\u0438\u043D\u0430." : ""} \u041E\u043D\u043E\u043E \u0437\u04E9\u0432\u0445\u04E9\u043D \u044D\u043D\u044D \u0442\u04E9\u0445\u04E9\u04E9\u0440\u04E9\u043C\u0436 \u0434\u044D\u044D\u0440 \u0445\u0430\u0434\u0433\u0430\u043B\u0430\u0433\u0434\u0430\u043D\u0430.</p>
      <div class="actions">
        <button class="btn alt small" id="replace">\u0422\u04AF\u0432\u0448\u0438\u043D \u0434\u0430\u0445\u0438\u043D \u0442\u043E\u0433\u0442\u043E\u043E\u0445</button>
        <button class="btn alt small" id="reset">\u0411\u04AF\u0433\u0434\u0438\u0439\u0433 \u044D\u0445\u043D\u044D\u044D\u0441 \u043D\u044C</button>
      </div>
      <p lang="en">Spelling game for ages 3\u20138: 10 levels from letters to spelling rules, with a placement test. Every answer is checked by the Mongolian spellchecker. Works offline; progress is kept on this device only.</p>
      <footer>\u0422\u043E\u043B\u044C: dict-mn (MPL-2.0)-\u0438\u0439\u0433 2018 \u043E\u043D\u044B \u0436\u0443\u0440\u0430\u043C\u043B\u0430\u0441\u0430\u043D \u0442\u043E\u043B\u0438\u0439\u043D \u0434\u0430\u0433\u0443\u0443 \u0442\u043E\u0445\u0438\u0440\u0443\u0443\u043B\u0441\u0430\u043D. <a href="licenses/THIRD_PARTY_NOTICES.md">\u041B\u0438\u0446\u0435\u043D\u0437\u04AF\u04AF\u0434</a></footer>
    </details>
  </main>
</section>

<main id="intro" hidden>
  <div class="top"><button class="back" id="intro-back">\u2190 \u0411\u0443\u0446\u0430\u0445</button></div>
  <div class="big-icon" id="intro-icon" aria-hidden="true"></div>
  <p class="level-tag" id="intro-level"></p>
  <h2 class="level-name" id="intro-name"></h2>
  <div class="hintcard" id="intro-hint"></div>
  <button class="btn" id="start">\u042D\u0445\u043B\u044D\u0445 \u25B6</button>
</main>

<main id="play" hidden>
  <div class="top">
    <button class="back" id="quit">\u2190 \u0411\u0443\u0446\u0430\u0445</button>
    <span class="mode" id="mode"></span>
  </div>
  <div class="dots" id="dots" aria-hidden="true"></div>
  <button class="pic" id="pic" type="button"></button>
  <p class="q" id="q"></p>
  <div class="slots" id="slots" hidden></div>
  <div class="opts" id="opts"></div>
  <p class="say" id="say" aria-live="polite"></p>
  <p class="hint" id="hint" hidden></p>
</main>

<main id="done" hidden>
  <div class="stars" id="stars"></div>
  <p class="score" id="score"></p>
  <p class="msg" id="msg"></p>
  <div class="unlock" id="unlock" hidden>
    <div class="st" id="unlock-sticker" aria-hidden="true"></div>
    \u0428\u0438\u043D\u044D \u043D\u0430\u0430\u043B\u0442! \u0428\u0438\u043D\u044D \u0442\u04AF\u0432\u0448\u0438\u043D \u043D\u044D\u044D\u0433\u0434\u043B\u044D\u044D:
    <b id="unlock-name"></b>
  </div>
  <div class="unlock" id="down" hidden>
    <div class="st" aria-hidden="true">\u{1F917}</div>
    \u042D\u043D\u044D \u0442\u04AF\u0432\u0448\u0438\u043D \u043E\u0434\u043E\u043E\u0445\u043E\u043D\u0434\u043E\u043E \u0445\u044D\u0446\u04AF\u04AF \u0431\u0430\u0439\u043D\u0430. \u04E8\u043C\u043D\u04E9\u0445 \u0442\u04AF\u0432\u0448\u0438\u043D\u0434 \u0434\u0430\u0445\u0438\u0430\u0434 \u0442\u043E\u0433\u043B\u043E\u043E\u0434 \u0431\u044D\u043B\u0434\u044C\u0435:
    <b id="down-name"></b>
  </div>
  <div class="actions">
    <button class="btn" id="next">\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D \u0442\u04AF\u0432\u0448\u0438\u043D \u25B6</button>
    <button class="btn alt" id="again">\u0414\u0430\u0445\u0438\u043D \u0442\u043E\u0433\u043B\u043E\u0445</button>
    <button class="btn alt" id="menu">\u0422\u04AF\u0432\u0448\u043D\u04AF\u04AF\u0434</button>
  </div>
</main>

<main id="placed" hidden>
  <div class="mascot">${mascot()}</div>
  <div class="bubble">\u0413\u0430\u0439\u0445\u0430\u043B\u0442\u0430\u0439! \u0427\u0438\u043D\u0438\u0439 \u0442\u04AF\u0432\u0448\u0438\u043D:</div>
  <div class="big-icon" id="placed-icon" aria-hidden="true"></div>
  <h2 class="level-name" id="placed-level"></h2>
  <button class="btn" id="placed-go">\u0422\u043E\u0433\u043B\u043E\u0451! \u25B6</button>
</main>`;

  // src/kids/spelling/placement.ts
  var SPRT = { notYet: 0.3, mastered: 0.85, alpha: 0.1, beta: 0.2, minItems: 2, maxItems: 6 };
  function guessRate(game2, options) {
    if (game2 === "build" || game2 === "build2") return 0.02;
    return 1 / Math.max(2, options);
  }
  function decide(answers, s = SPRT) {
    const upper = Math.log((1 - s.beta) / s.alpha), lower = Math.log(s.beta / (1 - s.alpha));
    let llr = 0;
    for (const { right, g } of answers) {
      const p0 = g + (1 - g) * s.notYet, p1 = g + (1 - g) * s.mastered;
      llr += right ? Math.log(p1 / p0) : Math.log((1 - p1) / (1 - p0));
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
  function roundOutcome(right, weakBefore, level) {
    if (right >= PASS_RIGHT) return "up";
    if (right <= WEAK_RIGHT && level > 0 && weakBefore + 1 >= WEAK_ROUNDS) return "down";
    return "stay";
  }

  // src/kids/spelling/spelling.ts
  var STORE = "mn-spellcheck-kids-v2";
  var NEXT_DELAY = 1300;
  var $ = (id) => document.getElementById(id);
  var el = (tag, cls = "", text = "") => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var starsFor = (right) => right >= 5 ? 3 : right === 4 ? 2 : right === 3 ? 1 : 0;
  var isTiles = (g) => g === "build" || g === "build2";
  function readSpelling() {
    var _a;
    const empty = { unlocked: 0, best: {}, weak: {}, placed: false, muted: false };
    try {
      return { ...empty, ...JSON.parse((_a = localStorage.getItem(STORE)) != null ? _a : "{}") };
    } catch (e) {
      return empty;
    }
  }
  var progress = readSpelling();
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
  function confetti() {
    if (calm()) return;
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
  function mountSpelling(root, { onExit, onMute, muted: muted2 } = {}) {
    root.className = "spelling";
    root.innerHTML = template();
    const bank = window.MN_KIDS_BANK;
    let screen = "map";
    let mode = "level";
    let levelIndex = 0;
    let items = [];
    let index = 0;
    let right = 0;
    let missed = false;
    let locked = false;
    let timer = 0;
    let built = 0;
    let place = null;
    let guess = 0.5;
    const recent = {};
    function show(id) {
      clearTimeout(timer);
      hush();
      screen = id;
      for (const s of ["welcome", "map", "intro", "play", "done", "placed"]) $(s).hidden = s !== id;
      window.scrollTo(0, 0);
    }
    function drawItems(game2, n) {
      var _a;
      const seen = (_a = recent[game2]) != null ? _a : [];
      const pool = bank.games[game2];
      const fresh = shuffle(pool.filter((i) => !seen.includes(i.word)));
      const out = (fresh.length >= n ? fresh : [...fresh, ...shuffle(pool.filter((i) => seen.includes(i.word)))]).slice(0, n);
      recent[game2] = [...seen, ...out.map((i) => i.word)].slice(-Math.floor(pool.length / 2));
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
      sayQuestion();
      renderAsk(item, false);
      const say2 = $("say");
      say2.textContent = "";
      say2.className = "say";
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
        opts.replaceChildren(...shuffle(item.options).map((letter2) => {
          const b = el("button", "opt tile", letter2);
          b.addEventListener("click", () => tap(b, letter2));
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
    function sayQuestion() {
      var _a;
      const game2 = LEVELS[levelIndex].game, word = `word:${items[index].word}`;
      const ask = (_a = { letter: "ask-letter", match: "ask-what", missing: "ask-missing", build: "spell", build2: "spell" }[game2]) != null ? _a : "ask-right";
      void say(ask, ...game2 === "match" ? [] : [word]);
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
      const say2 = $("say");
      say2.textContent = `${TRY_AGAIN} \u{1F4AA}`;
      say2.className = "say no";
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
    function tap(button, letter2) {
      if (locked || button.disabled) return;
      const word = [...items[index].answer];
      if (letter2 !== word[built]) {
        wrong(button, false);
        return;
      }
      sfx.tap();
      button.disabled = true;
      button.classList.add("used");
      const slot = $("slots").children[built];
      slot.textContent = letter2;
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
      const say2 = $("say");
      say2.textContent = `${pick(PRAISE)} ${missed ? "\u{1F44D}" : "\u2B50"}`;
      say2.className = "say ok";
      void say(`word:${item.word}`);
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
    $("pic").addEventListener("click", () => {
      if (!locked) sayQuestion();
    });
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
      setMuted(progress.muted);
      onMute == null ? void 0 : onMute(progress.muted);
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
    const back = () => {
      if (screen === "map" || screen === "welcome" && !progress.placed) return false;
      if (screen === "play" && mode === "placement") skipPlacement();
      else renderMap();
      return true;
    };
    for (const b of root.querySelectorAll(".home")) {
      b.hidden = !onExit;
      b.addEventListener("click", () => {
        sfx.tap();
        onExit == null ? void 0 : onExit();
      });
    }
    if (muted2 !== void 0) progress.muted = muted2;
    setMuted(progress.muted);
    if (bank) {
      $("rule-particle").textContent = bank.rules.particle;
      $("rule-beve").textContent = bank.rules.beve;
      $("rule-capital").textContent = bank.rules.capital;
      if (progress.placed) renderMap();
      else renderWelcome();
    } else {
      $("load-error").hidden = false;
      show("map");
    }
    return { back, close() {
      clearTimeout(timer);
      hush();
    } };
  }

  // src/kids/spelling/standalone.ts
  setUpInstall();
  var game = mountSpelling(document.getElementById("app"));
  window.mnKidsBack = game.back;
})();
//# sourceMappingURL=spelling.js.map
