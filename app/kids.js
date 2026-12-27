"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/kids/content/voice.ts
  var VOICE = false ? true : false;

  // src/kids/art/scene.ts
  var INK = "#2b2350";
  var steppe = () => `<svg class="scene" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa9e6"/><stop offset="1" stop-color="#c9eefa"/></linearGradient></defs>
<rect width="1200" height="900" fill="url(#sky)"/>
<g class="s-sun"><circle cx="930" cy="150" r="92" fill="#ffe37a" opacity=".45"/><circle cx="930" cy="150" r="62" fill="#ffd23f"/></g>
<g class="s-cloud" fill="#fff"><path d="M210 190c-46 0-46-60-4-60 2-44 70-50 80-14 30-14 56 8 48 34 34 4 26 40-6 40z"/></g>
<g class="s-cloud two" fill="#fff" opacity=".9"><path d="M640 120c-34 0-34-44-3-44 2-32 52-36 60-10 22-10 42 6 36 25 25 3 19 29-4 29z"/></g>
<path d="M0 520L150 370l90 80 130-150 150 170 120-100 150 130 130-170 160 180 120-90v240H0z" fill="#8fb4dc"/>
<path d="M370 300l-52 60 26 10 24-16 28 24 30-10zM920 330l-46 60 26 6 22-14 26 18 24-4z" fill="#fff"/>
<path d="M0 560c160-90 330-60 480-10s320 50 440-20 200-50 280-30v400H0z" fill="#8ccf6d"/>
<path d="M0 650c200-70 380-30 560 0s420 40 640-50v300H0z" fill="#6dbb55"/>
<path d="M0 760c240-60 460-30 640 0s380 30 560-30v170H0z" fill="#57a645"/>
<g fill="#fff4dc">${[[120, 700], [330, 730], [860, 716], [1040, 690], [610, 850], [260, 850], [960, 850]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x + 11}" cy="${y + 4}" r="6"/><circle cx="${x + 3}" cy="${y + 11}" r="6"/><circle cx="${x + 6}" cy="${y + 5}" r="5" fill="#ffb921"/>`).join("")}</g>
</svg>`;
  var ger = (roof, icon) => `<svg viewBox="0 0 200 170" class="ger" aria-hidden="true">
<ellipse cx="100" cy="158" rx="94" ry="9" fill="${INK}" opacity=".16"/>
<rect x="92" y="4" width="10" height="26" rx="4" fill="#6d7489"/>
<path d="M12 84h176v66c-54 12-122 12-176 0z" fill="#fffaf0"/><path d="M150 84h38v66c-14 3-28 5-44 7 8-22 10-48 6-73z" fill="#e8dcc2"/>
<path d="M100 20c28 0 72 38 92 66-60 14-124 14-184 0 20-28 64-66 92-66z" fill="${roof}"/><path d="M114 22c26 6 60 38 78 64-20 5-40 8-60 9 4-28-2-56-18-73z" fill="${INK}" opacity=".14"/>
<path d="M82 22h36l7 14c-16 5-34 5-50 0z" fill="#8d5a34"/>
<path d="M8 86c60 14 124 14 184 0" fill="none" stroke="#fff4dc" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 13"/>
<rect x="58" y="78" width="84" height="80" rx="8" fill="#b93d1c"/><rect x="65" y="85" width="70" height="73" rx="5" fill="#f2672a"/>
<g transform="translate(70 92) scale(.6)">${icon}</g></svg>`;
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
    home: svg(`<path d="M50 14c14 0 34 18 42 32H8c8-14 28-32 42-32z" fill="${INK}"/><path d="M14 52h72v32H62V60H38v24H14z" fill="${INK}"/>`),
    back: svg(line("M62 18L30 50l32 32", 14, INK)),
    ear: svg(`<path d="M12 36h16l24-20v68L28 64H12z" fill="${INK}"/>` + line("M66 34c10 10 10 22 0 32M78 22c18 18 18 38 0 56", 8, INK)),
    mute: svg(`<path d="M12 36h16l24-20v68L28 64H12z" fill="${INK}"/>` + line("M66 38l24 24M90 38L66 62", 8, INK)),
    adults: svg(`<circle cx="36" cy="28" r="15" fill="${INK}"/><path d="M8 84c0-26 12-36 28-36s28 10 28 36z" fill="${INK}"/><circle cx="74" cy="46" r="10" fill="${INK}"/><path d="M68 84c2-10 0-16-4-22 14-6 28 2 28 22z" fill="${INK}"/>`),
    eye: svg(`<path d="M6 50c22-34 66-34 88 0-22 34-66 34-88 0z" fill="#fff"/><circle cx="50" cy="50" r="17" fill="#2f86d6"/><circle cx="50" cy="50" r="8" fill="${INK}"/><circle cx="45" cy="44" r="4" fill="#fff"/>`),
    pencil: svg(`<g transform="rotate(45 50 50)"><rect x="38" y="4" width="24" height="60" fill="#ffd23f"/><rect x="52" y="4" width="10" height="60" fill="#ffb921"/><rect x="38" y="2" width="24" height="11" rx="4" fill="#f0708a"/><path d="M38 64h24L50 94z" fill="#ffe3b5"/><path d="M45 81h10l-5 13z" fill="${INK}"/></g>`),
    lens: svg(line("M64 64l24 24", 13, "#8d5a34") + `<circle cx="42" cy="42" r="30" fill="#d7f1fd" stroke="#2f86d6" stroke-width="9"/><path d="M26 38c3-8 9-12 16-12" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`),
    listen: svg(`<path d="M18 62C10 28 32 10 50 10s40 18 32 52" fill="none" stroke="#2f86d6" stroke-width="9" stroke-linecap="round"/><rect x="8" y="50" width="22" height="36" rx="10" fill="#f2672a"/><rect x="70" y="50" width="22" height="36" rx="10" fill="#f2672a"/>`),
    blocks: svg(`<rect x="8" y="50" width="40" height="40" rx="7" fill="#d93a6a"/><rect x="52" y="50" width="40" height="40" rx="7" fill="#2f86d6"/><rect x="30" y="8" width="40" height="40" rx="7" fill="#ffb921"/>`),
    star: svg(`<path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="#ffc629"/><path d="M50 6l13 28 31 4-23 21 6 31-27-15z" fill="#ffae17"/>`),
    feed: svg(`<path d="M50 34C36 22 14 30 14 54c0 22 16 38 27 36 5-1 13-1 18 0 11 2 27-14 27-36 0-24-22-32-36-20z" fill="#e8412f"/><path d="M56 26c4-12 18-14 26-10-3 10-15 16-26 10z" fill="#5da336"/>` + line("M50 34c0-9 2-13 5-18", 5, "#6b4226")),
    pairs: svg(`<rect x="8" y="20" width="46" height="62" rx="8" fill="#2f86d6" transform="rotate(-10 31 51)"/><rect x="44" y="18" width="46" height="62" rx="8" fill="#fff4dc" stroke="#ffb921" stroke-width="6" transform="rotate(8 67 49)"/>`),
    hunt: svg(`<path d="M10 88c0-40 20-52 40-52s40 12 40 52z" fill="#5db56a"/><path d="M50 36c20 0 40 12 40 52H62c4-20 0-40-12-52z" fill="#37804a"/><circle cx="38" cy="62" r="7" fill="#fff"/><circle cx="62" cy="62" r="7" fill="#fff"/><circle cx="39" cy="63" r="3.500" fill="${INK}"/><circle cx="61" cy="63" r="3.500" fill="${INK}"/>`),
    strips: svg(`<rect x="6" y="14" width="26" height="72" rx="5" fill="#ffb921"/><rect x="37" y="22" width="26" height="72" rx="5" fill="#d93a6a"/><rect x="68" y="6" width="26" height="72" rx="5" fill="#2f86d6"/>`)
  };

  // src/kids/content/alphabet.ts
  var L = (id, name2, kind, words, inside) => ({ id, upper: id.toUpperCase(), name: name2, kind, words: words.split(" "), ...inside && { inside } });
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
  var hasCapital = (id) => letter(id).kind !== "sign" && id !== "\u044B";
  var LOOKALIKES = ["\u043E\u0435", "\u043E\u04E9", "\u0443\u04AF", "\u0443\u044E", "\u0448\u0449", "\u0448\u0446", "\u0446\u0449", "\u0438\u0439", "\u0438\u043D", "\u043D\u043F", "\u043F\u043B", "\u043B\u0434", "\u0437\u044D", "\u044C\u044A", "\u044A\u044B", "\u044C\u044B", "\u044C\u0432", "\u0435\u0451", "\u0432\u0431", "\u0440\u0444", "\u0433\u0442", "\u0445\u0436", "\u0436\u043A", "\u0447\u0443", "\u0430\u044F", "\u043E\u0433", "\u043C\u043B", "\u0441\u044D", "\u044E\u043E", "\u0431\u04E9"];
  var lookalikes = (id) => LOOKALIKES.filter((p2) => p2.includes(id)).map((p2) => p2[0] === id ? p2[1] : p2[0]);
  var SOUND_GROUPS = ["\u0448\u0449", "\u0438\u0439\u044B\u044C\u044A", "\u0435\u0451\u044E\u044F", "\u043A\u0445\u0433", "\u043F\u0444\u0431", "\u04E9\u04AF\u0443", "\u043E\u0433", "\u0436\u0437\u0446\u0447", "\u0434\u0442", "\u043C\u043D", "\u043B\u0440"];
  var soundsAlike = (a, b) => a !== b && SOUND_GROUPS.some((g) => g.includes(a) && g.includes(b));
  var hasSound = (id) => letter(id).kind !== "sign";
  var canHear = (id) => VOICE && hasSound(id);

  // src/kids/core/mastery.ts
  var SKILLS = ["see", "hear", "match", "trace"];
  var WAIT = [0, 0, 1, 3, 7, 14];
  var TOP = WAIT.length - 1;
  var KNOWN_BOX = 2;
  var MASTERED_BOX = 4;
  var dayOf = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  var skillsOf = (id) => SKILLS.filter((s) => s === "hear" ? canHear(id) : s === "match" ? hasCapital(id) : true);
  function record(all, id, skill, right, today2) {
    var _a, _b;
    const l = (_a = all[id]) != null ? _a : { met: today2, skills: {} };
    const s = (_b = l.skills[skill]) != null ? _b : { n: 0, ok: 0, box: 0, due: today2 };
    const box = right ? s.box < KNOWN_BOX || today2 >= s.due ? Math.min(TOP, s.box + 1) : s.box : Math.max(0, s.box - 2);
    const due = right && box === s.box ? s.due : today2 + WAIT[box];
    return { ...all, [id]: { ...l, skills: { ...l.skills, [skill]: { n: s.n + 1, ok: s.ok + (right ? 1 : 0), box, due } } } };
  }
  var meet = (all, id, today2) => all[id] ? all : { ...all, [id]: { met: today2, skills: {} } };
  function status(all, id) {
    const l = all[id];
    if (!l) return "new";
    const boxes = skillsOf(id).map((s) => {
      var _a, _b;
      return (_b = (_a = l.skills[s]) == null ? void 0 : _a.box) != null ? _b : 0;
    });
    const low = Math.min(...boxes);
    return low >= MASTERED_BOX ? "mastered" : low >= KNOWN_BOX ? "known" : "learning";
  }
  var metLetters = (all) => ORDER.filter((id) => all[id]);
  var strength = (all, id) => {
    const l = all[id];
    if (!l) return 0;
    const need = skillsOf(id);
    return need.reduce((t, s) => {
      var _a, _b;
      return t + Math.min((_b = (_a = l.skills[s]) == null ? void 0 : _a.box) != null ? _b : 0, MASTERED_BOX);
    }, 0) / (need.length * MASTERED_BOX);
  };
  function accuracy(all, ids, skill) {
    var _a, _b, _c, _d, _e, _f;
    let n = 0, ok = 0;
    for (const id of ids) for (const s of SKILLS) {
      if (skill && s !== skill) continue;
      n += (_c = (_b = (_a = all[id]) == null ? void 0 : _a.skills[s]) == null ? void 0 : _b.n) != null ? _c : 0;
      ok += (_f = (_e = (_d = all[id]) == null ? void 0 : _d.skills[s]) == null ? void 0 : _e.ok) != null ? _f : 0;
    }
    return n ? ok / n : null;
  }
  function dueLetters(all, today2) {
    const weakest = (id) => Math.min(...skillsOf(id).map((s) => {
      var _a, _b;
      return (_b = (_a = all[id].skills[s]) == null ? void 0 : _a.box) != null ? _b : 0;
    }));
    return metLetters(all).filter((id) => all[id].met < today2 && skillsOf(id).some((s) => {
      var _a, _b;
      return ((_b = (_a = all[id].skills[s]) == null ? void 0 : _a.due) != null ? _b : today2) <= today2;
    })).sort((a, b) => weakest(a) - weakest(b));
  }
  var needsPractice = (all) => metLetters(all).filter((id) => skillsOf(id).some((s) => {
    const x = all[id].skills[s];
    return !!x && x.n >= 3 && (x.ok / x.n < 0.6 || x.box === 0);
  }));
  var OPEN_AFTER = 3;
  var valleyOpen = (all, v, openAll = false) => openAll || v === 0 || VALLEYS[v].some((id) => all[id]) || VALLEYS[v - 1].filter((id) => all[id]).length >= OPEN_AFTER;
  var nextNew = (all) => {
    var _a;
    return (_a = ORDER.find((id) => !all[id])) != null ? _a : null;
  };
  var shuffle = (arr, rand = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  var choicesFor = (all, id, skill) => {
    var _a, _b, _c;
    const box = (_c = (_b = (_a = all[id]) == null ? void 0 : _a.skills[skill]) == null ? void 0 : _b.box) != null ? _c : 0;
    return box === 0 ? 2 : box < KNOWN_BOX + 1 ? 3 : 4;
  };
  function distractors(all, id, skill, n, rand = Math.random) {
    var _a, _b, _c;
    const alike = lookalikes(id);
    const ok = (x) => x !== id && (skill !== "hear" || canHear(x) && !soundsAlike(id, x));
    const met = shuffle(metLetters(all).filter(ok), rand);
    const rest = ORDER.filter((x) => !all[x] && ok(x) && letter(x).kind !== "sign");
    const known = ((_c = (_b = (_a = all[id]) == null ? void 0 : _a.skills[skill]) == null ? void 0 : _b.box) != null ? _c : 0) >= KNOWN_BOX;
    const near = met.filter((x) => alike.includes(x)), far = met.filter((x) => !alike.includes(x));
    const far2 = [...far, ...rest.filter((x) => !alike.includes(x))];
    return (known ? [...near.slice(0, 2), ...far2] : [...far2, ...near]).slice(0, n);
  }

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
  var step = (w) => Math.max(...[...w].map((c2) => ORDER.indexOf(c2)));
  var wordsFor = (known) => BUILD_WORDS.filter((w) => [...w].every((c2) => known.has(c2)));
  var readableFrom = (w) => step(w);
  var VOWELS = "\u0430\u043E\u0443\u044D\u0438\u04E9\u04AF";
  var SYLLABLES = "\u0430\u043D \u043D\u0430 \u0445\u0430 \u0445\u043E \u0445\u0443 \u0445\u044D \u0431\u0430 \u0431\u043E \u0431\u0443".split(" ");
  var syllablesFor = (known, focus) => SYLLABLES.filter((s) => [...s].every((c2) => known.has(c2)) && (!focus || s.includes(focus)));
  var isLongVowelAt = (w, i) => VOWELS.includes(w[i]) && (w[i] === w[i + 1] || w[i] === w[i - 1]);

  // src/kids/core/lesson.ts
  var GAMES = [
    { id: "feed", from: 1 },
    { id: "pairs", from: 3 },
    { id: "hunt", from: 5 },
    { id: "strips", from: 5 }
  ];
  var openGames = (met, openAll = false) => GAMES.filter((g) => openAll || met >= g.from).map((g) => g.id);
  var MAX_SHAKY = 4;
  function planLesson(all, today2, done, rand = Math.random) {
    const met = metLetters(all);
    const half = (id) => {
      const s = all[id].skills, missing = skillsOf(id).filter((x) => !s[x]);
      return missing.length > 0 && !(missing.join() === "hear" && skillsOf(id).every((x) => x === "hear" || s[x].box >= KNOWN_BOX));
    };
    const due = dueLetters(all, today2).filter((id) => !half(id));
    const shaky = met.filter((id) => status(all, id) === "learning" && all[id].met < today2);
    const open2 = met.find(half);
    const letter3 = open2 != null ? open2 : shaky.length >= MAX_SHAKY ? null : nextNew(all);
    const steps = [];
    if (due.length) steps.push({ kind: "review", letters: due.slice(0, 4) });
    else if (!letter3) steps.push({ kind: "review", letters: shuffle(met, rand).slice(0, 4) });
    if (letter3) {
      steps.push({ kind: "meet", letter: letter3 }, { kind: "trace", letter: letter3 }, { kind: "find", letter: letter3 });
      if (canHear(letter3)) steps.push({ kind: "listen", letter: letter3 });
    } else {
      const weak = (due.length ? due : met)[0];
      steps.push({ kind: "trace", letter: weak });
      steps.push({ kind: canHear(weak) ? "listen" : "find", letter: weak });
    }
    const known = new Set(letter3 ? [...met, letter3] : met);
    const words = wordsFor(known).sort((a, b) => readableFrom(b) - readableFrom(a));
    const syllables = shuffle(syllablesFor(known, letter3 != null ? letter3 : void 0), rand);
    const fresh = letter3 ? words.filter((w) => w.includes(letter3)) : shuffle(words, rand);
    if (fresh.length) steps.push({ kind: "word", words: fresh.slice(0, 2) });
    else if (syllables.length >= 2) steps.push({ kind: "syllable", syllables: syllables.slice(0, 2) });
    const pool = [...known].filter(hasCapital);
    const games2 = openGames(known.size).filter((g) => g !== "strips" || words.length);
    const game2 = games2[done % games2.length];
    const first = letter3 ? [letter3] : due.slice(0, 1);
    steps.push({ kind: game2, letters: [.../* @__PURE__ */ new Set([...first, ...shuffle(pool, rand)])] });
    return { letter: letter3, steps };
  }

  // src/kids/core/store.ts
  var STORE = "mn-kids-letters-v1";
  var empty = () => ({ v: 1, letters: {}, stars: 0, stickers: [], awards: [], words: [], lessons: 0, days: [], activity: {}, settings: { muted: false, openAll: false } });
  function load(storage2) {
    var _a;
    try {
      const saved = JSON.parse((_a = storage2 == null ? void 0 : storage2.getItem(STORE)) != null ? _a : "null");
      if (!saved || typeof saved !== "object" || saved.v !== 1) return empty();
      const base = empty();
      return { ...base, ...saved, settings: { ...base.settings, ...saved.settings } };
    } catch (e2) {
      return empty();
    }
  }
  function save(k, storage2) {
    try {
      storage2 == null ? void 0 : storage2.setItem(STORE, JSON.stringify(k));
    } catch (e2) {
    }
  }
  function addTime(k, day, seconds, lesson2 = 0) {
    const days = k.days.slice(-89);
    const last = days[days.length - 1];
    if ((last == null ? void 0 : last.day) === day) days[days.length - 1] = { day, seconds: last.seconds + seconds, lessons: last.lessons + lesson2 };
    else days.push({ day, seconds, lessons: lesson2 });
    return { ...k, days };
  }
  var AWARDS = [
    { id: "letter-1", test: (k) => k.stickers.length >= 1 },
    { id: "word-1", test: (k) => k.words.length >= 1 },
    { id: "valley-1", test: (k) => k.stickers.length >= 5 },
    { id: "days-5", test: (k) => k.days.filter((d) => d.lessons > 0).length >= 5 },
    { id: "words-10", test: (k) => k.words.length >= 10 },
    { id: "letters-15", test: (k) => k.stickers.length >= 15 },
    { id: "mastered-5", test: (k) => metLetters(k.letters).filter((id) => status(k.letters, id) === "mastered").length >= 5 },
    { id: "letters-35", test: (k) => k.stickers.length >= 35 }
  ];
  var newAwards = (k) => AWARDS.filter((a) => !k.awards.includes(a.id) && a.test(k)).map((a) => a.id);
  var gameOpenedAt = (met) => {
    var _a, _b;
    return (_b = (_a = GAMES.find((g) => g.from === met && g.from > 1)) == null ? void 0 : _a.id) != null ? _b : null;
  };
  var newStickers = (k) => metLetters(k.letters).filter((id) => !k.stickers.includes(id) && skillsOf(id).every((s) => k.letters[id].skills[s]));

  // src/kids/app/state.ts
  var storage = (() => {
    try {
      return window.localStorage;
    } catch (e2) {
      return null;
    }
  })();
  var kids = load(storage);
  var get = () => kids;
  var update = (f) => {
    kids = f(kids);
    save(kids, storage);
  };
  var reset = () => update((k) => ({ ...empty(), settings: k.settings }));
  var today = () => dayOf(/* @__PURE__ */ new Date());
  function answered(activity, id, skill, right) {
    update((k) => {
      var _a;
      const a = (_a = k.activity[activity]) != null ? _a : { n: 0, ok: 0 };
      return {
        ...k,
        letters: id && skill ? record(k.letters, id, skill, right, today()) : k.letters,
        activity: { ...k.activity, [activity]: { n: a.n + 1, ok: a.ok + (right ? 1 : 0) } }
      };
    });
  }
  var since = 0;
  var playing = false;
  var bank = () => {
    if (!since) return;
    const s = Math.min(Math.round((Date.now() - since) / 1e3), 1800);
    since = 0;
    if (s > 0) update((k) => addTime(k, today(), s));
  };
  var startClock = () => {
    playing = true;
    since = document.hidden ? 0 : Date.now();
  };
  var stopClock = () => {
    playing = false;
    bank();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) bank();
    else if (playing) since = Date.now();
  });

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

  // src/kids/ui/dom.ts
  var h = (tag, cls = "", html = "") => {
    const e2 = document.createElement(tag);
    if (cls) e2.className = cls;
    if (html) e2.innerHTML = html;
    return e2;
  };
  var handled = -1e4;
  addEventListener("click", (e2) => {
    if (!e2.detail || !e2.isTrusted || performance.now() - handled > 500) return;
    handled = -1e4;
    e2.stopPropagation();
    e2.preventDefault();
  }, true);
  var touched = () => {
    handled = performance.now();
  };
  var button = (cls, html, label, onClick) => {
    const b = h("button", cls, html);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.addEventListener("click", onClick);
    let down = -1;
    b.addEventListener("pointerdown", (e2) => {
      down = e2.pointerType === "mouse" ? -1 : e2.pointerId;
    });
    b.addEventListener("pointercancel", () => {
      down = -1;
    });
    b.addEventListener("pointerup", (e2) => {
      if (e2.pointerId !== down || b.disabled) return;
      down = -1;
      const r2 = b.getBoundingClientRect();
      if (e2.clientX < r2.left || e2.clientX > r2.right || e2.clientY < r2.top || e2.clientY > r2.bottom) return;
      touched();
      onClick();
    });
    return b;
  };
  var calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cap = (w) => w[0].toUpperCase() + w.slice(1);
  function replay(el2, cls) {
    el2.classList.remove(cls);
    void el2.offsetWidth;
    el2.classList.add(cls);
  }
  function draggable(el2, o) {
    let start2 = null, moved = false;
    const home2 = () => {
      el2.style.transition = "transform .25s";
      el2.style.transform = "";
      el2.classList.remove("dragging");
    };
    el2.style.touchAction = "none";
    el2.addEventListener("pointerdown", (e2) => {
      if (el2.disabled || start2) return;
      start2 = { x: e2.clientX, y: e2.clientY, id: e2.pointerId };
      moved = false;
      el2.setPointerCapture(e2.pointerId);
    });
    el2.addEventListener("pointermove", (e2) => {
      if (!start2 || e2.pointerId !== start2.id) return;
      const dx = e2.clientX - start2.x, dy = e2.clientY - start2.y;
      if (!moved && Math.hypot(dx, dy) < 10) return;
      moved = true;
      el2.classList.add("dragging");
      el2.style.transition = "none";
      el2.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    });
    const end = (e2) => {
      if (!start2 || e2.pointerId !== start2.id) return;
      start2 = null;
      if (!moved) {
        if (e2.type === "pointerup") {
          touched();
          o.tap();
        }
        return;
      }
      const near = o.targets().map((t) => {
        const b = t.getBoundingClientRect();
        return { t, d: Math.hypot(e2.clientX - (b.x + b.width / 2), e2.clientY - (b.y + b.height / 2)), r: Math.max(b.width, b.height) * 0.95 };
      }).filter((x) => x.d < x.r).sort((a, b) => a.d - b.d)[0];
      if (near && e2.type === "pointerup" && o.drop(near.t)) {
        el2.classList.remove("dragging");
        el2.style.transition = "";
        el2.style.transform = "";
      } else home2();
    };
    el2.addEventListener("pointerup", end);
    el2.addEventListener("pointercancel", end);
    el2.addEventListener("click", (e2) => {
      if (!e2.detail) o.tap();
    });
  }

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
    const [word2, emoji] = s.split(" ");
    return { word: word2, emoji };
  });

  // src/kids/content/speech.ts
  var LINES = {
    hello: "\u0421\u0430\u0439\u043D \u0443\u0443! \u0411\u0438 \u0411\u043E\u0442\u0433\u043E. \u0425\u0430\u043C\u0442 \u0442\u043E\u0433\u043B\u043E\u0451!",
    start: "\u0422\u043E\u043C \u0442\u043E\u0432\u0447\u0438\u0439\u0433 \u0434\u0430\u0440\u0430\u0430\u0440\u0430\u0439.",
    meet: "\u0428\u0438\u043D\u044D \u04AF\u0441\u044D\u0433\u0442\u044D\u0439 \u0442\u0430\u043D\u0438\u043B\u0446\u044A\u044F!",
    tap: "\u04AE\u0441\u0433\u044D\u044D \u0434\u0430\u0440\u0430\u0430\u0440\u0430\u0439.",
    pictures: "\u0417\u0443\u0440\u0430\u0433 \u0434\u044D\u044D\u0440 \u0434\u0430\u0440\u0430\u0430\u0434 \u0441\u043E\u043D\u0441\u043E\u043E\u0440\u043E\u0439.",
    watch: "\u0421\u0430\u0439\u043D \u0445\u0430\u0440\u0430\u0430\u0440\u0430\u0439. \u0418\u043D\u0433\u044D\u0436 \u0431\u0438\u0447\u043D\u044D.",
    trace: "\u041E\u0434\u043E\u043E \u0447\u0438 \u0431\u0438\u0447\u044D\u044D\u0440\u044D\u0439.",
    alone: "\u041E\u0434\u043E\u043E \u04E9\u04E9\u0440\u04E9\u04E9 \u0431\u0438\u0447\u044D\u044D\u0440\u044D\u0439.",
    find: "\u042D\u043D\u044D \u04AF\u0441\u0433\u0438\u0439\u0433 \u043E\u043B\u043E\u043E\u0440\u043E\u0439.",
    match: "\u0416\u0438\u0436\u0438\u0433 \u04AF\u0441\u0433\u0438\u0439\u0433 \u043D\u044C \u043E\u043B\u043E\u043E\u0440\u043E\u0439.",
    sound: "\u042D\u043D\u044D \u0430\u0432\u0438\u0430\u0433 \u0441\u043E\u043D\u0441\u043E\u043E\u0434 \u04AF\u0441\u0433\u0438\u0439\u0433 \u043D\u044C \u043E\u043B\u043E\u043E\u0440\u043E\u0439.",
    first: "\u0410\u043B\u044C \u0437\u0443\u0440\u0430\u0433 \u044D\u043D\u044D \u0430\u0432\u0438\u0430\u0433\u0430\u0430\u0440 \u044D\u0445\u044D\u043B\u0434\u044D\u0433 \u0432\u044D?",
    inside: "\u042D\u043D\u044D \u04AF\u0441\u044D\u0433 \u04AF\u0433\u0438\u0439\u043D \u0434\u043E\u0442\u043E\u0440 \u0431\u0430\u0439\u0434\u0430\u0433.",
    syllable: "\u0425\u043E\u0451\u0440 \u04AF\u0441\u0433\u0438\u0439\u0433 \u043D\u0438\u0439\u043B\u04AF\u04AF\u043B\u044D\u044D\u0440\u044D\u0439.",
    word: "\u04AE\u0433\u044D\u044D \u0443\u0433\u0441\u0440\u0430\u0430\u0440\u0430\u0439.",
    spell: "\u0421\u043E\u043D\u0441\u043E\u043E\u0434 \u04AF\u0433\u044D\u044D \u04E9\u04E9\u0440\u04E9\u04E9 \u0443\u0433\u0441\u0440\u0430\u0430\u0440\u0430\u0439.",
    review: "\u04E8\u043C\u043D\u04E9\u0445 \u04AF\u0441\u0433\u04AF\u04AF\u0434\u044D\u044D \u0441\u0430\u043D\u0430\u0446\u0433\u0430\u0430\u044F!",
    feed: "\u0411\u0438 \u04E9\u043B\u0441\u04E9\u0436 \u0431\u0430\u0439\u043D\u0430. \u042D\u043D\u044D \u04AF\u0441\u044D\u0433\u0442\u044D\u0439 \u0430\u043B\u0438\u043C\u044B\u0433 \u043D\u0430\u0434\u0430\u0434 \u04E9\u0433\u04E9\u04E9\u0440\u044D\u0439.",
    pairs: "\u0422\u043E\u043C, \u0436\u0438\u0436\u0438\u0433 \u0445\u043E\u0451\u0440 \u04AF\u0441\u0433\u0438\u0439\u0433 \u0445\u043E\u0441\u043B\u0443\u0443\u043B\u0430\u0430\u0440\u0430\u0439.",
    hunt: "\u042D\u043D\u044D \u04AF\u0441\u044D\u0433 \u043D\u0443\u0443\u0433\u0434\u0441\u0430\u043D \u0431\u0430\u0439\u043D\u0430. \u0411\u04AF\u0433\u0434\u0438\u0439\u0433 \u043D\u044C \u043E\u043B\u043E\u043E\u0440\u043E\u0439.",
    strips: "\u0417\u0443\u0440\u0433\u0438\u0439\u0433 \u0437\u04E9\u0432 \u0434\u0430\u0440\u0430\u0430\u043B\u043B\u0430\u0430\u0440 \u043D\u044C \u044D\u0432\u043B\u04AF\u04AF\u043B\u044D\u044D\u0440\u044D\u0439.",
    good1: "\u0413\u0430\u0439\u0445\u0430\u043B\u0442\u0430\u0439!",
    good2: "\u0421\u0430\u0439\u043D \u0431\u0430\u0439\u043D\u0430!",
    good3: "\u042F\u0433 \u0437\u04E9\u0432!",
    good4: "\u0401\u0441\u0442\u043E\u0439 \u043C\u0443\u043D\u0434\u0430\u0433!",
    again: "\u0414\u0430\u0445\u0438\u0430\u0434 \u043E\u0440\u043E\u043B\u0434\u043E\u043E\u0440\u043E\u0439!",
    look: "\u0411\u0438 \u0442\u0443\u0441\u0430\u043B\u044A\u044F. \u042D\u043D\u0434 \u0431\u0430\u0439\u043D\u0430.",
    sticker: "\u0428\u0438\u043D\u044D \u043D\u0430\u0430\u043B\u0442 \u0430\u0432\u043B\u0430\u0430!",
    award: "\u0411\u0430\u044F\u0440 \u0445\u04AF\u0440\u0433\u044D\u0435!",
    game: "\u0428\u0438\u043D\u044D \u0442\u043E\u0433\u043B\u043E\u043E\u043C \u043D\u044D\u044D\u0433\u0434\u043B\u044D\u044D!",
    bye: "\u04E8\u043D\u04E9\u04E9\u0434\u04E9\u0440 \u0441\u0430\u0439\u043D \u0441\u0443\u0440\u043B\u0430\u0430. \u041C\u0430\u0440\u0433\u0430\u0430\u0448 \u0434\u0430\u0445\u0438\u0430\u0434 \u0442\u043E\u0433\u043B\u043E\u0451!",
    rest: "\u041D\u04AF\u0434\u044D\u044D \u0430\u043C\u0440\u0430\u0430\u0433\u0430\u0430\u0440\u0430\u0439. \u0413\u0430\u0434\u0430\u0430 \u0442\u043E\u0433\u043B\u043E\u043E\u0440\u043E\u0439.",
    closed: "\u042D\u043D\u044D \u0443\u0434\u0430\u0445\u0433\u04AF\u0439 \u043D\u044D\u044D\u0433\u0434\u044D\u043D\u044D.",
    letters: "\u04AE\u0441\u0433\u04AF\u04AF\u0434.",
    games: "\u0422\u043E\u0433\u043B\u043E\u043E\u043C\u0443\u0443\u0434.",
    stickers: "\u041C\u0438\u043D\u0438\u0439 \u043D\u0430\u0430\u043B\u0442\u0443\u0443\u0434.",
    spelling: "\u0417\u04E9\u0432 \u0431\u0438\u0447\u044C\u0435!",
    "ask-letter": "\u042F\u043C\u0430\u0440 \u04AF\u0441\u0433\u044D\u044D\u0440 \u044D\u0445\u044D\u043B\u0434\u044D\u0433 \u0432\u044D?",
    "ask-what": "\u042D\u043D\u044D \u044E\u0443 \u0432\u044D?",
    "ask-missing": "\u0410\u043B\u044C \u04AF\u0441\u044D\u0433 \u0434\u0443\u0442\u0443\u0443 \u0431\u0430\u0439\u043D\u0430?",
    "ask-right": "\u0410\u043B\u044C \u043D\u044C \u0437\u04E9\u0432 \u0431\u044D?"
  };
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
  var setTalker = (f) => {
    onTalk = f;
  };
  function hush() {
    turn++;
    player == null ? void 0 : player.pause();
    finish();
    onTalk(false);
  }
  var source = (id) => `audio/${fileOf(id)}.mp3`;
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
      await playOne(source(id));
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
    } catch (e2) {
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

  // src/kids/art/mascot.ts
  var INK2 = "#2b2350";
  var mascot = (cls = "idle") => `<svg viewBox="0 0 200 210" class="botgo ${cls}" aria-hidden="true">
<ellipse cx="104" cy="200" rx="66" ry="7" fill="${INK2}" opacity=".14"/>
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
 <g class="b-eyes"><ellipse cx="35" cy="54" rx="6" ry="8" fill="${INK2}"/><ellipse cx="67" cy="54" rx="6" ry="8" fill="${INK2}"/><circle cx="33" cy="50" r="2.400" fill="#fff"/><circle cx="65" cy="50" r="2.400" fill="#fff"/></g>
 <g class="b-lids" fill="none" stroke="${INK2}" stroke-width="4" stroke-linecap="round"><path d="M28 55q7 6 14 0M60 55q7 6 14 0"/></g>
 <path d="M28 41q6-6 13-3M61 38q7-3 13 3" stroke="#8a5530" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <circle cx="26" cy="70" r="5.500" fill="#ff9f7a" opacity=".8"/><circle cx="72" cy="70" r="5.500" fill="#ff9f7a" opacity=".8"/>
 <path d="M41 74q2-3 4 0M53 74q2-3 4 0" stroke="#8a5530" stroke-width="3" stroke-linecap="round" fill="none"/>
 <path class="b-smile" d="M36 85q12 11 25 0" stroke="${INK2}" stroke-width="3.500" stroke-linecap="round" fill="none"/>
 <path class="b-mouth" d="M37 84q12 3 23 0c0 12-6 16-12 16s-11-5-11-16z" fill="${INK2}"/><path class="b-mouth" d="M42 95c3-4 9-4 12-1-2 4-10 5-12 1z" fill="#f0708a"/>
</g></svg>`;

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
  var startPlacement = (levels, start2 = PLACEMENT_START) => ({ start: Math.min(start2, levels - 1), level: Math.min(start2, levels - 1), answers: [], results: {}, streak: 0, asked: 0 });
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
      let step2 = failedAbove ? 1 : Math.min(Math.max(s.streak, 1), 2);
      while (step2 > 1 && (H + step2 > last || R[H + step2] !== void 0)) step2--;
      return { level: H + step2 };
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
  var STORE2 = "mn-spellcheck-kids-v2";
  var NEXT_DELAY = 1300;
  var $ = (id) => document.getElementById(id);
  var el = (tag, cls = "", text2 = "") => {
    const e2 = document.createElement(tag);
    if (cls) e2.className = cls;
    if (text2) e2.textContent = text2;
    return e2;
  };
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var starsFor = (right) => right >= 5 ? 3 : right === 4 ? 2 : right === 3 ? 1 : 0;
  var isTiles = (g) => g === "build" || g === "build2";
  function readSpelling() {
    var _a;
    const empty2 = { unlocked: 0, best: {}, weak: {}, placed: false, muted: false };
    try {
      return { ...empty2, ...JSON.parse((_a = localStorage.getItem(STORE2)) != null ? _a : "{}") };
    } catch (e2) {
      return empty2;
    }
  }
  var progress = readSpelling();
  var save2 = () => {
    try {
      localStorage.setItem(STORE2, JSON.stringify(progress));
    } catch (e2) {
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
  function mountSpelling(root2, { onExit, onMute, muted: muted2 } = {}) {
    root2.className = "spelling";
    root2.innerHTML = template();
    const bank2 = window.MN_KIDS_BANK;
    let screen2 = "map";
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
      screen2 = id;
      for (const s of ["welcome", "map", "intro", "play", "done", "placed"]) $(s).hidden = s !== id;
      window.scrollTo(0, 0);
    }
    function drawItems(game2, n) {
      var _a;
      const seen = (_a = recent[game2]) != null ? _a : [];
      const pool = bank2.games[game2];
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
      const stickers2 = LEVELS.filter((_, i) => {
        var _a2;
        return i < progress.unlocked || ((_a2 = progress.best[i]) != null ? _a2 : 0) >= 2;
      }).map((l) => l.sticker);
      $("stickers").textContent = stickers2.join(" ") || "\u2014";
      $("path").replaceChildren(...LEVELS.map((l, i) => {
        const open2 = i <= progress.unlocked;
        const b = el("button", `node${open2 ? "" : " locked"}${i === currentLevel() ? " now" : ""}`);
        b.disabled = !open2;
        const num = el("span", "num", open2 ? l.icon : "\u{1F512}");
        num.setAttribute("aria-hidden", "true");
        const text2 = el("span", "txt");
        text2.append(el("small", "", `\u0422\u04AF\u0432\u0448\u0438\u043D ${i + 1}`), el("b", "", l.name));
        const best = progress.best[i];
        const stars = el("span", "best", best !== void 0 ? "\u2B50".repeat(best) + "\u2606".repeat(3 - best) : i < progress.unlocked ? "\u2713" : "");
        b.append(num, text2, stars);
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
      save2();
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
      save2();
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
        opts.replaceChildren(...shuffle(item.options).map((letter3) => {
          const b = el("button", "opt tile", letter3);
          b.addEventListener("click", () => tap(b, letter3));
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
        b.addEventListener("click", () => choose2(b, o));
        return b;
      }));
    }
    function sayQuestion() {
      var _a;
      const game2 = LEVELS[levelIndex].game, word2 = `word:${items[index].word}`;
      const ask = (_a = { letter: "ask-letter", match: "ask-what", missing: "ask-missing", build: "spell", build2: "spell" }[game2]) != null ? _a : "ask-right";
      void say(ask, ...game2 === "match" ? [] : [word2]);
    }
    function wrong(button2, disable) {
      missed = true;
      sfx.no();
      if (disable) {
        button2.disabled = true;
        button2.classList.add("no");
      } else {
        button2.classList.remove("shake");
        void button2.offsetWidth;
        button2.classList.add("shake");
      }
      const say2 = $("say");
      say2.textContent = `${TRY_AGAIN} \u{1F4AA}`;
      say2.className = "say no";
      if (LEVELS[levelIndex].game !== "letter" && LEVELS[levelIndex].game !== "match") $("hint").hidden = false;
    }
    function choose2(button2, value) {
      if (locked) return;
      if (value !== items[index].answer) {
        wrong(button2, true);
        return;
      }
      button2.classList.add("ok");
      correct();
    }
    function tap(button2, letter3) {
      if (locked || button2.disabled) return;
      const word2 = [...items[index].answer];
      if (letter3 !== word2[built]) {
        wrong(button2, false);
        return;
      }
      sfx.tap();
      button2.disabled = true;
      button2.classList.add("used");
      const slot = $("slots").children[built];
      slot.textContent = letter3;
      slot.classList.add("filled");
      if (++built === word2.length) correct();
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
      save2();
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
    function armed(button2, action) {
      const label = button2.textContent;
      button2.addEventListener("click", () => {
        if (button2.dataset.armed) {
          delete button2.dataset.armed;
          button2.textContent = label;
          action();
          return;
        }
        button2.dataset.armed = "1";
        button2.textContent = "\u0418\u0442\u0433\u044D\u043B\u0442\u044D\u0439 \u0431\u0430\u0439\u043D\u0430 \u0443\u0443? \u0414\u0430\u0445\u0438\u043D \u0434\u0430\u0440";
        setTimeout(() => {
          delete button2.dataset.armed;
          button2.textContent = label;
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
      save2();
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
      save2();
      renderWelcome();
    });
    const back2 = () => {
      if (screen2 === "map" || screen2 === "welcome" && !progress.placed) return false;
      if (screen2 === "play" && mode === "placement") skipPlacement();
      else renderMap();
      return true;
    };
    for (const b of root2.querySelectorAll(".home")) {
      b.hidden = !onExit;
      b.addEventListener("click", () => {
        sfx.tap();
        onExit == null ? void 0 : onExit();
      });
    }
    if (muted2 !== void 0) progress.muted = muted2;
    setMuted(progress.muted);
    if (bank2) {
      $("rule-particle").textContent = bank2.rules.particle;
      $("rule-beve").textContent = bank2.rules.beve;
      $("rule-capital").textContent = bank2.rules.capital;
      if (progress.placed) renderMap();
      else renderWelcome();
    } else {
      $("load-error").hidden = false;
      show("map");
    }
    return { back: back2, close() {
      clearTimeout(timer);
      hush();
    } };
  }

  // src/kids/adults/dashboard.ts
  var percent = (x) => x === null ? "\u2013" : `${Math.round(x * 100)}%`;
  var names = (ids) => ids.map((id) => letter(id).upper).join(", ");
  var bar = (label, value, note = "") => `<div class="meter"><span>${label}</span><div><i style="width:${Math.round((value != null ? value : 0) * 100)}%"></i></div><b>${percent(value)}</b>${note ? `<small>${note}</small>` : ""}</div>`;
  function mountDashboard(root2, back2) {
    const page = h("section", "adults");
    root2.append(page);
    const top = () => {
      const t = h("header", "bar");
      t.append(button("round", ICONS.home, "\u041D\u04AF\u04AF\u0440", back2), h("h1", "", "\u042D\u0446\u044D\u0433 \u044D\u0445, \u0431\u0430\u0433\u0448 \u043D\u0430\u0440\u0442"));
      return t;
    };
    const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    const gate = h("form", "gate", `<label for="sum">\u041D\u0430\u0441\u0430\u043D\u0434 \u0445\u04AF\u0440\u044D\u0433\u0447\u0438\u0434 \u0437\u043E\u0440\u0438\u0443\u043B\u0441\u0430\u043D \u0445\u044D\u0441\u044D\u0433. \u0425\u0430\u0440\u0438\u0443\u0433 \u0431\u0438\u0447\u043D\u044D \u04AF\u04AF.</label><p class="sum">${a} \xD7 ${b} =</p><input id="sum" inputmode="numeric" autocomplete="off" maxlength="3"><button class="btn">\u041D\u044D\u044D\u0445</button>`);
    gate.addEventListener("submit", (e2) => {
      e2.preventDefault();
      const input = gate.querySelector("input");
      if (Number(input.value) === a * b) draw();
      else {
        input.value = "";
        input.focus();
      }
    });
    page.append(top(), gate);
    function draw() {
      var _a, _b;
      const k = get(), all = k.letters, met = metLetters(all);
      const by = (s) => ORDER.filter((id) => status(all, id) === s);
      const learned = [...by("known"), ...by("mastered")];
      const weak = needsPractice(all), due = dueLetters(all, today()), next2 = nextNew(all);
      const shaky = by("learning").filter((id) => all[id].met < today());
      const week = Array.from({ length: 7 }, (_, i) => k.days.find((d) => d.day === today() - 6 + i));
      const minutes = week.map((d) => {
        var _a2;
        return Math.round(((_a2 = d == null ? void 0 : d.seconds) != null ? _a2 : 0) / 60);
      });
      const most = Math.max(10, ...minutes);
      const weekday = (i) => ["\u041D\u044F", "\u0414\u0430", "\u041C\u044F", "\u041B\u0445", "\u041F\u04AF", "\u0411\u0430", "\u0411\u044F"][new Date((today() - 6 + i) * 864e5).getUTCDay()];
      const act = (x) => {
        const v = k.activity[x];
        return (v == null ? void 0 : v.n) ? v.ok / v.n : null;
      };
      const tries = (s) => met.reduce((t, id) => {
        var _a2, _b2;
        return t + ((_b2 = (_a2 = all[id].skills[s]) == null ? void 0 : _a2.n) != null ? _b2 : 0);
      }, 0);
      const wrote = met.filter((id) => {
        var _a2, _b2;
        return ((_b2 = (_a2 = all[id].skills.trace) == null ? void 0 : _a2.box) != null ? _b2 : 0) >= 2;
      });
      const write2 = met.filter((id) => {
        const t = all[id].skills.trace;
        return t && t.box < 2 && t.n >= 2;
      });
      const sp = readSpelling();
      const advice = !met.length ? "\u0425\u0438\u0447\u044D\u044D\u043B \u0445\u0430\u0440\u0430\u0430\u0445\u0430\u043D \u044D\u0445\u043B\u044D\u044D\u0433\u04AF\u0439 \u0431\u0430\u0439\u043D\u0430. \u041D\u04AF\u04AF\u0440 \u0445\u0443\u0443\u0434\u0430\u0441\u043D\u044B \u0442\u043E\u043C \u0443\u043B\u0431\u0430\u0440 \u0448\u0430\u0440 \u0442\u043E\u0432\u0447\u0438\u0439\u0433 \u0434\u0430\u0440\u0436 \u044D\u0445\u043B\u04AF\u04AF\u043B\u043D\u044D \u04AF\u04AF." : weak.length ? `\u042D\u0445\u043B\u044D\u044D\u0434 ${names(weak.slice(0, 4))} \u04AF\u0441\u0433\u0438\u0439\u0433 \u0434\u0430\u0432\u0442\u0430\u0430\u0440\u0430\u0439. ${weak.length > 1 ? "\u042D\u0434\u0433\u044D\u044D\u0440\u0438\u0439\u0433" : "\u04AE\u04AF\u043D\u0438\u0439\u0433"} \u0445\u04AF\u04AF\u0445\u044D\u0434 \u043E\u043B\u043E\u043D \u0443\u0434\u0430\u0430 \u0430\u043D\u0434\u0443\u0443\u0440\u0441\u0430\u043D \u0431\u0430\u0439\u043D\u0430.` : shaky.length >= MAX_SHAKY ? `\u0428\u0438\u043D\u044D \u04AF\u0441\u044D\u0433 \u0442\u04AF\u0440 \u0445\u04AF\u043B\u044D\u044D\u043D\u044D. \u042D\u0445\u043B\u044D\u044D\u0434 ${names(shaky.slice(0, 5))} \u04AF\u0441\u0433\u0438\u0439\u0433 \u0431\u0430\u0442\u0430\u0442\u0433\u0430\u043D\u0430.` : `${due.length ? `\u04E8\u043D\u04E9\u04E9\u0434\u04E9\u0440 \u0434\u0430\u0432\u0442\u0430\u0445 \u04AF\u0441\u044D\u0433: ${names(due.slice(0, 5))}. ` : ""}${next2 ? `\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D \u0448\u0438\u043D\u044D \u04AF\u0441\u044D\u0433: ${letter(next2).upper}.` : "\u0411\u04AF\u0445 \u04AF\u0441\u044D\u0433\u0442\u044D\u0439 \u0442\u0430\u043D\u0438\u043B\u0446\u0441\u0430\u043D \u0431\u0430\u0439\u043D\u0430. \u041E\u0434\u043E\u043E \u04AF\u0433 \u0443\u0433\u0441\u0440\u0430\u0445, \u0434\u0430\u0432\u0442\u0430\u0445 \u0434\u0430\u0441\u0433\u0430\u043B \u0447\u0443\u0445\u0430\u043B."}`;
      const main = h("main", "", `
<section class="lead"><h2>\u041E\u0434\u043E\u043E \u044E\u0443 \u0445\u0438\u0439\u0445 \u0432\u044D?</h2><p>${advice}</p></section>
<dl class="facts"><div><dt>\u0421\u0443\u0440\u0441\u0430\u043D \u04AF\u0441\u044D\u0433</dt><dd>${learned.length} / 35</dd></div><div><dt>\u0422\u0430\u043D\u0438\u043B\u0446\u0441\u0430\u043D \u04AF\u0441\u044D\u0433</dt><dd>${met.length}</dd></div><div><dt>\u0423\u0433\u0441\u0430\u0440\u0441\u0430\u043D \u04AF\u0433</dt><dd>${k.words.length}</dd></div><div><dt>\u0414\u0443\u0443\u0441\u0441\u0430\u043D \u0445\u0438\u0447\u044D\u044D\u043B</dt><dd>${k.lessons}</dd></div></dl>
<section><h2>35 \u04AF\u0441\u044D\u0433</h2><div class="abc">${VALLEYS.map((v) => v.map((id) => `<span class="${status(all, id)}${weak.includes(id) ? " weak" : ""}">${letter(id).upper}</span>`).join("")).join("")}</div>
<p class="key"><span class="new">\u0410</span> \u0448\u0438\u043D\u044D <span class="learning">\u0410</span> \u0441\u0443\u0440\u0447 \u0431\u0430\u0439\u0433\u0430\u0430 <span class="known">\u0410</span> \u0441\u0443\u0440\u0441\u0430\u043D <span class="mastered">\u0410</span> \u0431\u0430\u0442\u0430\u0442\u0433\u0430\u0441\u0430\u043D <span class="learning weak">\u0410</span> \u0434\u0430\u0432\u0442\u0430\u0445 \u0445\u044D\u0440\u044D\u0433\u0442\u044D\u0439</p>
<p>\xAB\u0421\u0443\u0440\u0441\u0430\u043D\xBB \u0433\u044D\u0434\u044D\u0433 \u043D\u044C \u0434\u04AF\u0440\u0441\u044D\u044D\u0440 \u043D\u044C \u0442\u0430\u043D\u0438\u0445, ${VOICE ? "\u0441\u043E\u043D\u0441\u043E\u0436 \u0442\u0430\u043D\u0438\u0445, " : ""}\u0442\u043E\u043C \u0436\u0438\u0436\u0433\u0438\u0439\u0433 \u043D\u044C \u0442\u0430\u0430\u0440\u0443\u0443\u043B\u0430\u0445, \u0431\u0438\u0447\u0438\u0445 \u0431\u04AF\u0445 \u0434\u0430\u0441\u0433\u0430\u043B\u0434 \u044D\u0445\u043D\u0438\u0439 \u043E\u0440\u043E\u043B\u0434\u043B\u043E\u0433\u043E\u043E\u0440\u043E\u043E \u0445\u043E\u0451\u0440 \u0443\u0434\u0430\u0430 \u0437\u04E9\u0432 \u0445\u0438\u0439\u0441\u043D\u0438\u0439\u0433 \u0445\u044D\u043B\u043D\u044D. \xAB\u0411\u0430\u0442\u0430\u0442\u0433\u0430\u0441\u0430\u043D\xBB \u04AF\u0441\u0433\u0438\u0439\u0433 \u0445\u04AF\u04AF\u0445\u044D\u0434 \u0445\u044D\u0434 \u0445\u043E\u043D\u043E\u0433\u0438\u0439\u043D \u0434\u0430\u0440\u0430\u0430 \u0447 \u043C\u0430\u0440\u0442\u0430\u0430\u0433\u04AF\u0439 \u0431\u0430\u0439\u043D\u0430.</p></section>
<section><h2>\u0417\u04E9\u0432 \u0445\u0430\u0440\u0438\u0443\u043B\u0442, \u044D\u0445\u043D\u0438\u0439 \u043E\u0440\u043E\u043B\u0434\u043B\u043E\u0433\u043E\u043E\u0440</h2>${bar("\u0414\u04AF\u0440\u0441\u044D\u044D\u0440 \u0442\u0430\u043D\u0438\u0445", accuracy(all, met, "see"), `${tries("see")} \u0443\u0434\u0430\u0430`)}${VOICE ? bar("\u0421\u043E\u043D\u0441\u043E\u0436 \u0442\u0430\u043D\u0438\u0445", accuracy(all, met, "hear"), `${tries("hear")} \u0443\u0434\u0430\u0430`) : ""}${bar("\u0422\u043E\u043C, \u0436\u0438\u0436\u0438\u0433 \u04AF\u0441\u044D\u0433", accuracy(all, met, "match"), `${tries("match")} \u0443\u0434\u0430\u0430`)}</section>
<section><h2>\u0411\u0438\u0447\u0433\u0438\u0439\u043D \u0434\u0430\u0441\u0433\u0430\u043B</h2>${bar("\u0417\u0443\u0440\u0430\u0430\u0441\u0430\u0430 \u0434\u0430\u0433\u0430\u0436 \u0431\u0438\u0447\u0441\u044D\u043D", accuracy(all, met, "trace"), `${tries("trace")} \u0443\u0434\u0430\u0430`)}
<p>\u0421\u0430\u0439\u043D \u0431\u0438\u0447\u0434\u044D\u0433: ${names(wrote) || "\u2013"}<br>\u0414\u0430\u0445\u0438\u043D \u0431\u0438\u0447\u04AF\u04AF\u043B\u044D\u0445: ${names(write2) || "\u2013"}</p><p>\u0414\u044D\u043B\u0433\u044D\u0446 \u0434\u044D\u044D\u0440 \u0431\u0438\u0447\u0438\u0445 \u043D\u044C \u0445\u0430\u0440\u0430\u043D\u0434\u0430\u0430\u0433\u0430\u0430\u0440 \u0431\u0438\u0447\u0438\u0445\u0438\u0439\u0433 \u043E\u0440\u043B\u043E\u0445\u0433\u04AF\u0439. \u0428\u0438\u043D\u044D \u04AF\u0441\u0433\u044D\u044D \u0446\u0430\u0430\u0441\u0430\u043D \u0434\u044D\u044D\u0440 \u0431\u0430\u0441 \u0431\u0438\u0447\u04AF\u04AF\u043B\u044D\u044D\u0440\u044D\u0439.</p></section>
<section><h2>\u0414\u0430\u0441\u0433\u0430\u043B \u0431\u04AF\u0440\u044D\u044D\u0440</h2>${bar("\u0414\u0430\u0432\u0442\u0430\u043B\u0442", act("review"))}${bar("\u04AE\u0435 \u0443\u0433\u0441\u0440\u0430\u0445", act("syllable"))}${bar("\u04AE\u0433 \u0443\u0433\u0441\u0440\u0430\u0445", act("word"))}${bar("\u0411\u043E\u0442\u0433\u043E\u0434 \u0430\u043B\u0438\u043C \u04E9\u0433\u04E9\u0445", act("feed"))}${bar("\u0417\u0443\u0440\u0430\u0433 \u044D\u0432\u043B\u04AF\u04AF\u043B\u044D\u0445", act("strips"))}</section>
<section><h2>\u0421\u04AF\u04AF\u043B\u0438\u0439\u043D 7 \u0445\u043E\u043D\u043E\u0433, \u043C\u0438\u043D\u0443\u0442\u0430\u0430\u0440</h2><div class="week">${minutes.map((m, i) => `<div><b>${m || ""}</b><i style="height:${Math.round(m / most * 100)}%"></i><span>${weekday(i)}</span></div>`).join("")}</div><p>\u04E8\u0434\u04E9\u0440\u0442 \u043D\u044D\u0433 \u0445\u0438\u0447\u044D\u044D\u043B, 5\u201310 \u043C\u0438\u043D\u0443\u0442 \u0445\u0430\u043D\u0433\u0430\u043B\u0442\u0442\u0430\u0439.</p></section>
<section><h2>\u0417\u04E9\u0432 \u0431\u0438\u0447\u044C\u0435</h2><p>\u0422\u04AF\u0432\u0448\u0438\u043D ${Math.min((_a = sp.current) != null ? _a : sp.unlocked, sp.unlocked) + 1}: ${LEVELS[Math.min((_b = sp.current) != null ? _b : sp.unlocked, sp.unlocked)].name}. \u041E\u0434: ${Object.values(sp.best).reduce((x, y) => x + y, 0)}</p></section>
<section class="settings"><h2>\u0422\u043E\u0445\u0438\u0440\u0433\u043E\u043E</h2><label><input type="checkbox" id="open-all"${k.settings.openAll ? " checked" : ""}> \u0411\u04AF\u0445 \u04AF\u0441\u044D\u0433, \u0442\u043E\u0433\u043B\u043E\u043E\u043C\u044B\u0433 \u043D\u044D\u044D\u0445</label></section>
<section><h2>\u041C\u044D\u0434\u044D\u0445 \u0437\u04AF\u0439\u043B</h2><p>\u0425\u04AF\u04AF\u0445\u0434\u0438\u0439\u043D \u043D\u044D\u0440, \u043D\u0430\u0441, \u0437\u0443\u0440\u0433\u0438\u0439\u0433 \u0430\u0441\u0443\u0443\u0445\u0433\u04AF\u0439. \u0411\u04AF\u0445 \u0430\u0445\u0438\u0446 \u0437\u04E9\u0432\u0445\u04E9\u043D \u044D\u043D\u044D \u0442\u04E9\u0445\u04E9\u04E9\u0440\u04E9\u043C\u0436 \u0434\u044D\u044D\u0440 \u0445\u0430\u0434\u0433\u0430\u043B\u0430\u0433\u0434\u0430\u043D\u0430, \u0445\u0430\u0430\u0448\u0430\u0430 \u0447 \u0438\u043B\u0433\u044D\u044D\u0445\u0433\u04AF\u0439.</p><p>${VOICE ? `\u0414\u0443\u0443 \u0445\u043E\u043E\u043B\u043E\u0439\u0433 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u0443\u043D\u0448\u0441\u0430\u043D \u0442\u0443\u043B \u0437\u0430\u0440\u0438\u043C \u0430\u0432\u0438\u0430 \u0430\u043B\u0434\u0430\u0430\u0442\u0430\u0439 \u0431\u0430\u0439\u0436 \u0431\u043E\u043B\u043D\u043E. \u0428\u0438\u043D\u044D \u0430\u0432\u0438\u0430\u0433 \u0445\u04AF\u04AF\u0445\u044D\u0434\u0442\u044D\u0439\u0433\u044D\u044D \u0445\u0430\u043C\u0442 \u0445\u044D\u043B\u0436 \u04E9\u0433\u04E9\u04E9\u0440\u044D\u0439. <a href="review.html">\u0414\u0443\u0443 \u0448\u0430\u043B\u0433\u0430\u0445</a>` : "\u042D\u043D\u044D \u0445\u0443\u0432\u0438\u043B\u0431\u0430\u0440\u0442 \u0434\u0443\u0443 \u0445\u043E\u043E\u043B\u043E\u0439 \u0445\u0430\u0440\u0430\u0430\u0445\u0430\u043D \u0430\u043B\u0433\u0430. \u0428\u0438\u043D\u044D \u04AF\u0441\u044D\u0433 \u0431\u04AF\u0440\u0438\u0439\u043D \u0430\u0432\u0438\u0430\u0433 \u0445\u04AF\u04AF\u0445\u0434\u044D\u0434\u044D\u044D \u0445\u044D\u043B\u0436 \u04E9\u0433\u04E9\u04E9\u0434, \u0445\u0430\u043C\u0442 \u0434\u0430\u0432\u0442\u0430\u0430\u0440\u0430\u0439."}</p><p><a href="licenses/THIRD_PARTY_NOTICES.md">\u041B\u0438\u0446\u0435\u043D\u0437</a></p></section>`);
      main.querySelector("#open-all").addEventListener("change", (e2) => {
        const openAll = e2.target.checked;
        update((x) => ({ ...x, settings: { ...x.settings, openAll } }));
      });
      const wipe = button("btn alt", "\u04AE\u0441\u0433\u0438\u0439\u043D \u0430\u0445\u0438\u0446\u044B\u0433 \u0443\u0441\u0442\u0433\u0430\u0445", "\u04AE\u0441\u0433\u0438\u0439\u043D \u0430\u0445\u0438\u0446\u044B\u0433 \u0443\u0441\u0442\u0433\u0430\u0445", () => {
        if (!wipe.dataset.sure) {
          wipe.dataset.sure = "1";
          wipe.textContent = "\u0418\u0442\u0433\u044D\u043B\u0442\u044D\u0439 \u0431\u0430\u0439\u043D\u0430 \u0443\u0443? \u0414\u0430\u0445\u0438\u043D \u0434\u0430\u0440\u043D\u0430 \u0443\u0443";
          setTimeout(() => {
            delete wipe.dataset.sure;
            wipe.textContent = "\u04AE\u0441\u0433\u0438\u0439\u043D \u0430\u0445\u0438\u0446\u044B\u0433 \u0443\u0441\u0442\u0433\u0430\u0445";
          }, 4e3);
          return;
        }
        reset();
        draw();
      });
      main.querySelector(".settings").append(wipe);
      page.replaceChildren(top(), main);
      window.scrollTo(0, 0);
    }
  }

  // src/kids/art/pictures.ts
  var INK3 = "#2b2350";
  var eye = (x, y, r2 = 2.6) => `<circle cx="${x}" cy="${y}" r="${r2}" fill="${INK3}"/><circle cx="${x - r2 * 0.3}" cy="${y - r2 * 0.35}" r="${r2 * 0.35}" fill="#fff"/>`;
  var smile = (x, y, w = 6) => `<path d="M${x - w / 2} ${y}q${w / 2} ${w * 0.6} ${w} 0" fill="none" stroke="${INK3}" stroke-width="2" stroke-linecap="round"/>`;
  var p = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
  var c = (x, y, r2, fill) => `<circle cx="${x}" cy="${y}" r="${r2}" fill="${fill}"/>`;
  var e = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  var r = (x, y, w, h2, rx, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h2}" rx="${rx}" fill="${fill}" ${extra}/>`;
  var line2 = (d, stroke, w) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  var ground = (y = 91, rx = 34) => e(50, y, rx, 4, "#2b2350", 'opacity=".12"');
  var petals = (x, y, n, d, rx, ry, fill) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - d}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${360 / n * i} ${x} ${y})"/>`).join("");
  var woolly = (body, shade) => [[30, 50], [42, 42], [56, 41], [69, 47], [73, 59], [64, 68], [50, 70], [36, 67], [27, 60]].map(([x, y]) => c(x, y, 13, shade)).join("") + [[32, 48], [44, 41], [57, 41], [67, 48], [68, 58], [55, 62], [42, 62], [32, 57]].map(([x, y]) => c(x, y, 12, body)).join("");
  var PICTURES = {
    \u0430\u043B\u0438\u043C: ground() + p("M50 34C36 22 14 30 14 54c0 22 16 38 27 36 5-1 13-1 18 0 11 2 27-14 27-36 0-24-22-32-36-20z", "#e8412f") + p("M72 32c8 14 2 44-22 57 4-.6 7 0 9 .6 11 2 27-14 27-36 0-11-6-19-14-21.600z", "#bf2a24") + e(29, 48, 6, 10, "#ff8b73", 'transform="rotate(20 29 48)"') + line2("M50 35c0-9 2-15 7-20", "#6b4226", 5) + p("M56 24c4-12 18-14 26-10-3 10-15 16-26 10z", "#5da336"),
    \u0430\u044F\u0433\u0430: ground() + line2("M70 46c20-4 20 26-4 26", "#1f7fc4", 7) + p("M18 38h56c0 32-8 48-20 50H38C26 86 18 70 18 38z", "#38a3e8") + p("M58 38h16c0 32-8 48-20 50h-8c10-8 13-30 12-50z", "#1f7fc4") + e(46, 38, 28, 7, "#fff4dc") + e(46, 39, 22, 4.5, "#a8683a") + line2("M30 60l8 8 8-8 8 8", "#ffd23f", 4) + line2("M38 24c-4-5 4-8 0-14M54 24c-4-5 4-8 0-14", "#b9d8ea", 4),
    \u0431\u04E9\u043C\u0431\u04E9\u0433: ground() + c(50, 52, 38, "#f2672a") + p("M74 22a38 38 0 0 1-46 61c22 4 50-14 46-61z", "#cf4a17") + p("M50 14c-14 20-14 54 0 76 14-22 14-56 0-76z", "#fff4dc") + p("M13 44c24 8 50 8 74 0l1 12c-26 9-50 9-76 0z", "#38a3e8") + c(50, 52, 8, "#ffd23f"),
    \u0431\u0430\u0430\u0432\u0433\u0430\u0439: ground() + c(25, 28, 12, "#8a5530") + c(75, 28, 12, "#8a5530") + c(25, 28, 6, "#e9b98a") + c(75, 28, 6, "#e9b98a") + p("M50 18c-24 0-36 18-36 38s16 33 36 33 36-13 36-33-12-38-36-38z", "#a5683c") + p("M68 24c10 24 2 52-26 64 24 4 44-10 44-32 0-14-6-26-18-32z", "#8a5530") + e(50, 66, 18, 14, "#f1cda3") + e(50, 59, 7, 5, INK3) + line2("M50 63v6", INK3, 2.5) + smile(50, 69, 12) + eye(36, 46, 3.6) + eye(64, 46, 3.6),
    \u0432\u0430\u0433\u043E\u043D: ground(90, 42) + r(8, 26, 84, 46, 8, "#d93a4e") + r(8, 56, 84, 16, 5, "#b02a3f") + r(4, 20, 92, 9, 4, "#2b6cb0") + r(16, 34, 17, 17, 3, "#cdeffb") + r(41, 34, 17, 17, 3, "#cdeffb") + r(66, 34, 17, 17, 3, "#cdeffb") + p("M16 46l12-12h5L16 51zM41 46l12-12h5L41 51zM66 46l12-12h5L66 51z", "#fff") + r(8, 60, 84, 4, 0, "#ffd23f") + [26, 74].map((x) => c(x, 78, 11, INK3) + c(x, 78, 5, "#aab4cf")).join("") + line2("M37 78h26", INK3, 4),
    \u0432\u0430\u0430\u0440: ground() + p("M38 14h24l-3 16c18 8 24 20 22 34-2 14-12 24-20 25H39c-8-1-18-11-20-25-2-14 4-26 22-34z", "#2f9c95") + p("M59 30c18 8 24 20 22 34-2 14-12 24-20 25H50c14-10 22-34 9-59z", "#1d7a77") + r(34, 10, 32, 8, 4, "#ffd23f") + line2("M24 56l9-9 9 9 9-9 9 9 9-9 8 8", "#fff4dc", 5) + line2("M28 72h46", "#ffd23f", 5),
    \u0433\u044D\u0440: ground(88, 46) + p("M8 50h84v34c-28 6-56 6-84 0z", "#fffaf0") + p("M66 50h26v34c-9 2-18 3.500-27 4z", "#e6dcc8") + p("M50 14c14 0 38 20 46 36-30 8-62 8-92 0 8-16 32-36 46-36z", "#fff4dc") + p("M58 15c14 4 31 20 38 35-10 3-20 4.500-30 5.500 2-14-1-29-8-40.500z", "#e6dcc8") + p("M40 16h20l4 8H36z", "#8d5a34") + r(46, 6, 5, 12, 2, "#6d7489") + line2("M6 54c30 7 58 7 88 0M8 68c10 2 18 3 28 3.500M66 71c9-.5 17-1.500 26-3", "#c2914f", 2.5) + r(37, 54, 26, 33, 3, "#e2552a") + r(41, 58, 18, 25, 2, "#f98a3c") + line2("M50 60v21M45 65l5 5 5-5M45 77l5-5 5 5", "#ffd23f", 2.5),
    \u0433\u0443\u0442\u0430\u043B: ground(90, 40) + p("M28 10h32c0 18 0 30 2 40 6 8 26 12 28 26 0 6-2 10-6 10H30c-6 0-8-4-8-10 2-22 8-40 6-66z", "#b3402b") + p("M48 10h12c0 18 0 30 2 40 6 8 26 12 28 26 0 6-2 10-6 10H60c-14-18-14-50-12-76z", "#8f2f21") + r(20, 82, 70, 8, 4, INK3) + r(25, 8, 38, 10, 4, "#ffd23f") + line2("M36 34c6-6 12 6 18 0M36 46c6-6 12 6 18 0M52 74c6-10 16-8 24-4", "#ffd23f", 3.5),
    \u0434\u044D\u044D\u043B: ground() + p("M34 14h32l24 40-12 8-10-16 6 42H26l6-42-10 16-12-8z", "#2f77d0") + p("M60 14h6l24 40-12 8-10-16 6 42H56z", "#2159a6") + p("M40 12h20l-4 10H44z", "#ffd23f") + line2("M50 20c8 4 14 6 16 14M66 34l2 52", "#ffd23f", 4) + r(29, 48, 42, 9, 3, "#f2672a") + c(58, 24, 2.6, "#e8412f") + c(66, 34, 2.6, "#e8412f"),
    \u0434\u0443\u0433\u0443\u0439: ground(90, 42) + [25, 75].map((x) => `<circle cx="${x}" cy="66" r="19" fill="none" stroke="${INK3}" stroke-width="5"/>` + line2(`M${x} 48v36M${x - 18} 66h36`, "#b8c3dc", 1.8) + c(x, 66, 4, INK3)).join("") + line2("M25 66l15-28h28L51 66H25M40 38l11 28M68 38l7 28M68 38l-3-12h10", "#e2412f", 5) + line2("M36 28h10M40 38l-2-10", INK3, 5) + c(51, 66, 5, "#ffd23f"),
    \u0435\u0441: [0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => e(22 + x * 28, 90 - 28 * (2 - y) - 7, 9, 2, "#2b2350", 'opacity=".12"') + c(22 + x * 28, 20 + y * 28, 11, ["#e8412f", "#ffb921", "#2f9c95"][(x + y) % 3]) + c(18 + x * 28, 16 + y * 28, 3, "#fff"))).join(""),
    \u0435\u044D\u0432\u044D\u043D: ground() + c(50, 52, 38, "#d58a35") + c(48, 49, 36, "#eeb052") + `<circle cx="48" cy="49" r="28" fill="none" stroke="#c9792a" stroke-width="3.500"/>` + petals(48, 49, 8, 15, 4, 8, "#c9792a") + c(48, 49, 6, "#c9792a"),
    \u0451\u043E\u0442\u043E\u043D: ground(90, 40) + p("M12 52l22-9 20 9v24l-21 10-21-10z", "#fff") + p("M33 62l21-10v24L33 86z", "#cfdcec") + p("M12 52l21 10v24L12 76z", "#ecf3fb") + p("M46 50l20-9 22 9v24l-21 10-21-9z", "#fff") + p("M67 60l21-10v24L67 84z", "#cfdcec") + p("M46 50l21 10v24l-21-9z", "#ecf3fb") + p("M29 24l21-9 21 9v24L50 58 29 48z", "#fff") + p("M50 34l21-10v24L50 58z", "#cfdcec") + p("M29 24l21 10v24L29 48z", "#ecf3fb") + line2("M80 18v10M75 23h10M16 26v8M12 30h8", "#ffb921", 3),
    \u0436\u04AF\u0440\u0436: ground() + c(50, 54, 36, "#ff9326") + p("M74 27a36 36 0 0 1-44 57c26 2 46-20 44-57z", "#e57310") + e(34, 40, 7, 10, "#ffc27a", 'transform="rotate(30 34 40)"') + p("M50 22c2-12 18-16 28-10-4 12-18 16-28 10z", "#5da336") + line2("M50 26c0-6-1-9-3-12", "#6b4226", 4) + [[44, 60], [56, 68], [60, 48], [40, 74]].map(([x, y]) => c(x, y, 1.5, "#e57310")).join(""),
    \u0437\u0430\u0433\u0430\u0441: p("M66 50l26-20c-4 14-4 26 0 40z", "#e57310") + p("M10 50c12-24 46-30 64 0-18 30-52 24-64 0z", "#ff9326") + p("M20 62c14 14 40 12 54-12-12 6-34 14-54 12z", "#e57310") + p("M36 29c6-12 18-14 26-10-2 6-4 12-6 16z", "#e2552a") + line2("M48 36c6 8 6 20 0 28", "#fff4dc", 5) + line2("M62 42c3 5 3 11 0 16", "#fff4dc", 4) + c(26, 46, 6, "#fff") + eye(25, 46, 3.4) + smile(17, 55, 6) + `<circle cx="14" cy="26" r="4" fill="none" stroke="#7cc6ee" stroke-width="2.500"/><circle cx="22" cy="14" r="3" fill="none" stroke="#7cc6ee" stroke-width="2.500"/>`,
    \u0437\u0430\u0430\u043D: ground(92, 38) + r(30, 66, 13, 25, 5, "#7288a8") + r(68, 66, 13, 25, 5, "#7288a8") + p("M28 44c4-22 58-26 62 12v24H76v-8H50v8H34z", "#8ea4c2") + p("M70 30c14 6 20 14 20 26v24H76v-8H62c14-10 16-28 8-42z", "#7288a8") + p("M20 34c14-10 32-4 32 14 0 12-8 18-16 18 0 12-2 20-10 22-8 2-12-4-12-10 6 4 8-2 6-12-6-12-8-24 0-32z", "#8ea4c2") + p("M42 26c16-6 22 10 18 22-3 10-12 12-18 6z", "#b8c7dd") + eye(28, 44, 3) + p("M28 62c-2 8 2 12 8 10-3-2-3-6-2-10z", "#fff"),
    \u0438\u043D\u0434\u04AF\u04AF: ground(88, 44) + p("M8 82c2-24 20-36 50-36h26l8 36z", "#38a3e8") + p("M62 46h22l8 36H70c2-12-2-26-8-36z", "#1f7fc4") + r(6, 78, 88, 9, 4, "#aab4cf") + line2("M34 48c4-24 36-24 46-20l3 16", INK3, 8) + c(56, 62, 6, "#ffd23f") + c(56, 62, 2.5, "#e2552a") + line2("M12 60c-4-4 2-8-2-13", "#b9d8ea", 3.5),
    \u043D\u043E\u0445\u043E\u0439: ground() + p("M26 88c-4-24 8-36 24-36s28 12 24 36z", "#c98544") + p("M56 53c14 4 21 16 18 35H58c4-10 4-24-2-35z", "#a86b31") + e(38, 87, 7, 5, "#fff4dc") + e(62, 87, 7, 5, "#fff4dc") + p("M50 12c-20 0-26 14-26 27s12 23 26 23 26-10 26-23-6-27-26-27z", "#e0a05c") + p("M28 18c-14 0-18 16-14 32 8 2 14-6 16-16zM72 18c14 0 18 16 14 32-8 2-14-6-16-16z", "#a86b31") + e(50, 49, 13, 10, "#fff4dc") + e(50, 43, 6, 4.5, INK3) + p("M46 55h8v5c0 5-8 5-8 0z", "#f0708a") + eye(39, 34, 3.4) + eye(61, 34, 3.4),
    \u043A\u0430\u043A\u0442\u0443\u0441: ground() + p("M32 68h36l-5 22H37z", "#e2552a") + p("M54 68h14l-5 22H50z", "#b93d1c") + r(28, 62, 44, 9, 4, "#f98a3c") + r(38, 14, 24, 50, 12, "#4ea05a") + p("M54 15c5 2 8 6 8 11v37H52c4-14 5-32 2-48z", "#37804a") + line2("M38 46H25c-4 0-5-3-5-6v-7", "#4ea05a", 11) + line2("M62 38h11c4 0 6-2 6-6v-4", "#37804a", 11) + line2("M46 24v6M46 38v6M46 52v5M55 30v6M55 45v6", "#d6f0c4", 2.5) + petals(50, 13, 5, 5, 3.5, 5, "#f0708a") + c(50, 13, 3, "#ffd23f"),
    \u043B\u0430\u0430: ground() + e(50, 84, 28, 7, "#c2914f") + e(50, 81, 28, 7, "#ffd23f") + r(37, 40, 26, 42, 4, "#fff4dc") + p("M52 40h7a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4H52z", "#ecd9b3") + p("M37 44c0 12 8 10 8 2 0 14 9 12 9 0 0 8 9 8 9-2v-3H37z", "#fff") + line2("M50 40v-7", INK3, 3) + p("M50 6c10 12 12 18 8 25-4 6-12 6-16 0-4-7-2-13 8-25z", "#ff9326") + p("M50 17c5 7 6 11 4 14-2 3-6 3-8 0-2-3-1-7 4-14z", "#ffe37a"),
    \u043B\u0443\u0443\u0432\u0430\u043D: ground(92, 24) + p("M28 34c8-12 36-12 44 0 4 14-12 46-22 56-10-10-26-42-22-56z", "#ff8126") + p("M62 28c4 1.500 8 3 10 6 4 14-12 46-22 56 8-18 16-42 12-62z", "#e0600f") + line2("M34 46h12M38 58h9M54 50h10M50 68h8", "#ffb377", 3) + p("M48 28C34 24 30 12 34 6c8 2 13 8 15 16 0-9 3-15 7-18 4 6 3 13-1 20 5-7 12-9 18-8-2 9-12 14-22 13z", "#4ea05a"),
    \u043C\u043E\u0434: ground(92, 30) + p("M44 92c3-14 3-28 1-40h11c-2 14-1 28 3 40z", "#8d5a34") + c(32, 46, 19, "#4ea05a") + c(68, 46, 19, "#37804a") + c(50, 30, 23, "#5db56a") + c(50, 50, 18, "#4ea05a") + p("M60 9c14 6 18 22 8 32-4 14-12 22-20 27 16 2 26-6 28-8 14-6 14-24 4-30C80 20 70 10 60 9z", "#37804a") + [[36, 34], [52, 22], [28, 50], [50, 46]].map(([x, y]) => c(x, y, 3.4, "#e8412f")).join(""),
    \u043C\u0443\u0443\u0440: ground() + line2("M74 82c16 0 16-16 10-24", "#e57310", 8) + p("M28 88c-4-22 8-34 22-34s26 12 22 34z", "#ff9f3d") + p("M22 14l16 10h24l16-10c4 14 4 22 1 30-2 14-14 20-29 20s-27-6-29-20c-3-8-3-16 1-30z", "#ffb55e") + p("M62 24l16-10c4 14 4 22 1 30-2 14-14 20-29 20 14-6 20-22 12-40z", "#ff9f3d") + line2("M50 22v8M42 23l1 6M58 23l-1 6", "#e0600f", 3.5) + p("M46 46h8l-4 5z", "#f0708a") + smile(47, 52, 6) + smile(53, 52, 6) + line2("M30 48l-12-2M30 53l-11 3M70 48l12-2M70 53l11 3", INK3, 1.8) + eye(38, 40, 4) + eye(62, 40, 4),
    \u043D\u0430\u0440: Array.from({ length: 12 }, (_, i) => `<path d="M46 14l4-12 4 12z" fill="${i % 2 ? "#ff9326" : "#ffb921"}" transform="rotate(${i * 30} 50 50)"/>`).join("") + c(50, 50, 31, "#ffd23f") + p("M69 26a31 31 0 0 1-37 49c20 0 38-18 37-49z", "#ffb921") + eye(40, 46, 3.6) + eye(60, 46, 3.6) + smile(50, 56, 16) + c(33, 55, 4, "#ff9f6b") + c(67, 55, 4, "#ff9f6b"),
    \u043D\u043E\u043C: ground(88, 42) + p("M50 26C38 16 20 16 8 20v58c14-4 30-4 42 6 12-10 28-10 42-6V20c-12-4-30-4-42 6z", "#2f77d0") + p("M50 28C40 20 26 19 14 22v50c12-3 26-2 36 6z", "#fff") + p("M50 28c10-8 24-9 36-6v50c-12-3-26-2-36 6z", "#e6edf7") + line2("M22 34c7-1 14 0 20 3M22 46c7-1 14 0 20 3", "#b8c3dc", 3) + c(68, 42, 8, "#ffd23f") + p("M56 64c4-10 9-10 13-3 3-6 8-5 11 1z", "#5db56a"),
    \u043E\u0434: p("M50 8l13 27 30 4-22 21 6 30-27-15-27 15 6-30L7 39l30-4z", "#ffd23f") + p("M50 8l13 27 30 4-22 21 6 30-27-15z", "#ffb921") + p("M50 8l13 27-13 9z", "#ffd23f") + eye(41, 49, 3.3) + eye(59, 49, 3.3) + smile(50, 57, 12),
    \u043E\u0439\u043C\u0441: ground(91, 40) + p("M24 12h26v36c0 8 22 14 24 26 0 8-6 12-14 12-20 0-36-8-36-24z", "#d93a6a") + p("M40 12h10v36c0 8 22 14 24 26 0 8-6 12-14 12C40 76 38 40 40 12z", "#b0264f") + r(21, 8, 32, 12, 5, "#fff4dc") + line2("M24 30h26M24 42h26", "#ffd23f", 6) + p("M60 86c8 0 14-4 14-12 0-4-3-8-7-11-8 4-12 13-7 23z", "#ffd23f") + p("M24 62c0 10 5 16 12 20 2-8-2-18-12-20z", "#ffd23f"),
    \u04E9\u043D\u0434\u04E9\u0433: ground(91, 30) + p("M50 10c18 0 30 28 30 48S66 90 50 90 20 78 20 58 32 10 50 10z", "#fff4dc") + p("M60 13c12 8 20 29 20 45 0 20-14 32-30 32-5 0-9-1-13-3 24-4 34-40 23-74z", "#ecd9b3") + line2("M22 48l9-7 9 7 10-7 10 7 9-7 8 6", "#38a3e8", 5) + [[34, 64], [50, 68], [65, 63]].map(([x, y]) => c(x, y, 5, "#f2672a")).join("") + e(38, 26, 4, 8, "#fff", 'transform="rotate(20 38 26)"'),
    \u043F\u0438\u043D\u0433\u0432\u0438\u043D: ground() + e(38, 89, 11, 5, "#ff9326") + e(62, 89, 11, 5, "#ff9326") + p("M50 8c22 0 30 22 30 46 0 22-12 34-30 34S20 76 20 54C20 30 28 8 50 8z", "#34406e") + p("M20 44C10 54 8 66 12 72c6-2 10-8 11-14zM80 44c10 10 12 22 8 28-6-2-10-8-11-14z", "#27305a") + p("M50 30c18-10 24 8 21 26-2 18-10 28-21 28s-19-10-21-28c-3-18 3-36 21-26z", "#fff") + p("M42 40h16l-8 10z", "#ff9326") + eye(39, 34, 3.6) + eye(61, 34, 3.6) + c(34, 43, 3.5, "#ffb0b0") + c(66, 43, 3.5, "#ffb0b0"),
    \u0440\u043E\u0431\u043E\u0442: ground() + line2("M50 20V9", "#6d7489", 4) + c(50, 8, 5, "#e8412f") + r(24, 18, 52, 34, 9, "#58b7ec") + p("M58 18h9a9 9 0 0 1 9 9v16a9 9 0 0 1-9 9H56c6-10 6-24 2-34z", "#38a3e8") + r(31, 26, 38, 16, 6, INK3) + c(41, 34, 5, "#ffe37a") + c(59, 34, 5, "#ffe37a") + r(28, 56, 44, 28, 7, "#ffd23f") + p("M58 56h7a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H56c5-9 5-19 2-28z", "#ffb921") + c(42, 66, 3.5, "#e8412f") + c(52, 66, 3.5, "#2f9c95") + r(38, 74, 24, 4, 2, "#c2914f") + line2("M28 62L15 72M72 62l13 10", "#6d7489", 6) + r(33, 84, 11, 7, 3, "#6d7489") + r(56, 84, 11, 7, 3, "#6d7489"),
    \u0441\u0430\u0440: c(50, 50, 44, "#34406e") + p("M60 14a37 37 0 1 0 20 56C54 74 40 40 60 14z", "#ffe37a") + p("M22 50a37 37 0 0 0 58 20c-20 3-34-14-32-34-6 14-14 20-26 14z", "#ffc93f") + eye(36, 50, 3) + smile(40, 60, 8) + p("M72 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM78 48l1.500 3.500L83 53l-3.500 1.500L78 58l-1.500-3.500L73 53l3.500-1.500z", "#fff"),
    \u0441\u04AF\u04AF: ground(91, 30) + p("M28 34l10-18h24l10 18v52c0 3-2 4-4 4H32c-2 0-4-1-4-4z", "#fff") + p("M62 16l10 18v52c0 3-2 4-4 4H54V34z", "#d8e4f2") + r(36, 8, 28, 9, 3, "#38a3e8") + p("M28 50c10-6 14 6 24 0 8-5 12 3 20-1v22c-10 4-14-5-22 0-9 5-13-4-22 1z", "#38a3e8") + p("M54 50c7-3 11 2 18-1v22c-8 3-12-2-18-1z", "#1f7fc4") + p("M40 54c5 6 6 9 0 11-6-2-5-5 0-11z", "#fff"),
    \u0442\u044D\u043C\u044D\u044D: ground(92, 38) + [30, 41, 62, 72].map((x, i) => r(x, 64, 7, 27, 3, i % 2 ? "#c98544" : "#a86b31")).join("") + p("M22 60c0-14 6-22 12-32 6 2 8 10 12 14 4 2 8 0 10-6 2-6 4-10 8-10 6 6 14 20 14 34 0 10-10 14-28 14S22 70 22 60z", "#e0a05c") + p("M64 26c6 6 14 20 14 34 0 10-10 14-28 14 14-8 20-28 14-48z", "#c98544") + p("M28 38c2-4 4-7 6-10 4 1.500 6 6 8.500 10-4 4-10 4-14.500 0zM57 34c2-4 4-8 7-8 3 3 6 7 8.500 12-5 3-12 1-15.500-4z", "#8a5530") + p("M26 66C12 66 8 50 12 34c-6 2-10-2-8-8 4-8 16-8 20-2 2 4 0 8-2 12-2 10 2 14 8 16z", "#e0a05c") + p("M20 20c0-6 4-8 7-7 0 5-2 8-5 9z", "#8a5530") + eye(14, 25, 2.3) + line2("M5 30q3 2 6 1", INK3, 1.8),
    \u0442\u0430\u043B\u0445: ground(88, 42) + p("M12 46c-8-12 4-26 18-24h40c14-2 26 12 18 24v32c0 5-3 8-8 8H20c-5 0-8-3-8-8z", "#c9792a") + p("M18 46c-6-9 2-18 12-17h32c10-1 18 8 12 17v28c0 4-2 6-6 6H24c-4 0-6-2-6-6z", "#ffd99a") + p("M62 29c10-1 18 8 12 17v28c0 4-2 6-6 6H52c14-12 16-34 10-51z", "#f3bf74") + line2("M32 44l8 8M46 40l8 8M34 60l8 8", "#d58a35", 4),
    \u0443\u0441: p("M50 6c16 24 28 38 28 54 0 18-12 30-28 30S22 78 22 60C22 44 34 30 50 6z", "#38a3e8") + p("M50 6c16 24 28 38 28 54 0 18-12 30-28 30-4 0-7-.5-10-2 22-8 26-46 10-82z", "#1f7fc4") + p("M32 58c0 10 4 16 11 19-1-7-5-11-11-19z", "#c5ebfb") + eye(42, 58, 3) + eye(58, 58, 3) + smile(50, 65, 10),
    \u0443\u0443\u043B: p("M2 86l30-58 14 24 14-34 38 68z", "#6b7fb4") + p("M60 18l38 68H70c4-24 0-46-10-68z", "#4f6197") + p("M32 28l14 24-8 14-2 20H46z", "#4f6197") + p("M60 18l13 23-6 4-6-5-6 6-5-5zM32 28l9 15-5 3-5-4-6 5-3-1z", "#fff") + p("M0 82c20-10 34-4 50 0s34-6 50-1v11H0z", "#5db56a"),
    \u04AF\u04AF\u043B: p("M24 76c-22 0-22-30-2-30 0-22 30-26 36-8 14-6 26 4 22 16 16 2 12 22-4 22z", "#fff") + p("M80 54c16 2 12 22-4 22H24c-6 0-10-2-13-6 24 6 58 4 69-16z", "#cfe3f3") + eye(42, 56, 3) + eye(58, 56, 3) + smile(50, 62, 9) + c(36, 62, 3, "#ffb9c4") + c(64, 62, 3, "#ffb9c4"),
    \u04AF\u0437\u044D\u0433: ground(92, 26) + `<g transform="rotate(35 50 50)">` + r(42, 4, 16, 62, 5, "#2f77d0") + r(51, 4, 7, 62, 3, "#2159a6") + r(40, 24, 20, 6, 2, "#ffd23f") + p("M42 66h16l-6 20h-4z", "#ecd9b3") + p("M47 81h6l-3 10z", INK3) + r(56, 6, 4, 24, 2, "#ffd23f") + "</g>" + line2("M10 90c8-8 10 4 18-2", "#e2412f", 3.5),
    \u0444\u043B\u0430\u043C\u0438\u043D\u0433\u043E: e(52, 92, 26, 4, "#7cc6ee") + line2("M54 62v29M60 62l-4 12 6 4", "#d93a6a", 3.5) + p("M34 54c4-14 40-18 50-2-6 14-20 18-32 16S34 62 34 54z", "#ff8fab") + p("M84 52c-6 14-20 18-32 16 10-4 16-10 18-24 6 1 11 4 14 8z", "#f0708a") + line2("M38 54c-14-8 6-20-4-32-6-7-15-2-14 5", "#ff8fab", 8) + p("M24 22c-10 0-14 6-12 16 6 0 10-6 13-8z", "#fff4dc") + p("M13 32c-1 2-1 4-1 6 4 0 6-2 8-4z", INK3) + eye(27, 22, 2.4),
    \u0445\u043E\u043D\u044C: ground(92, 32) + [34, 44, 58, 67].map((x) => r(x, 70, 6, 21, 3, "#4a4260")).join("") + woolly("#fffaf0", "#e0d4bf") + p("M12 40c0-10 20-12 24-2 2 12-4 24-12 24S12 52 12 40z", "#4a4260") + c(24, 32, 8, "#fffaf0") + p("M12 40c-6-2-8 2-6 6 4 1 7 0 8-2zM35 38c6-3 9 0 8 5-4 2-7 1-9-2z", "#4a4260") + c(19, 44, 3, "#fff") + c(29, 44, 3, "#fff") + c(19.5, 44.5, 1.6, INK3) + c(28.5, 44.5, 1.6, INK3),
    \u0445\u0430\u0439\u0447: line2("M34 66L72 12", "#aab4cf", 9) + line2("M66 66L28 12", "#d5dcec", 9) + c(50, 42, 3.5, INK3) + `<circle cx="27" cy="76" r="12" fill="none" stroke="#e2412f" stroke-width="8"/><circle cx="73" cy="76" r="12" fill="none" stroke="#e2412f" stroke-width="8"/>`,
    \u0446\u0430\u0441: c(50, 50, 44, "#58b7ec") + Array.from({ length: 6 }, (_, i) => `<path d="M50 50V16M50 28l-8-8M50 28l8-8M50 38l-6-6M50 38l6-6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 60} 50 50)"/>`).join("") + c(50, 50, 6, "#fff"),
    \u0446\u044D\u0446\u044D\u0433: ground(93, 22) + line2("M50 52v38", "#37804a", 6) + p("M50 82c-4-14-18-16-26-12 4 12 16 16 26 12zM50 76c4-12 16-14 24-10-4 11-14 14-24 10z", "#5db56a") + petals(50, 34, 6, 17, 10, 14, "#d93a6a") + petals(50, 34, 6, 12, 5, 8, "#f58bab") + c(50, 34, 10, "#ffd23f"),
    \u0447\u0438\u0445\u044D\u0440: p("M30 50L8 32c-2 12-2 24 0 36zM70 50l22-18c2 12 2 24 0 36z", "#ff8fab") + c(50, 50, 26, "#d93a6a") + p("M50 24c-12 10-12 42 0 52 6-14 6-38 0-52z", "#fff4dc") + p("M66 30c12 14 10 38-10 45-6 1-12 1-16-1 18-4 28-20 26-44z", "#b0264f") + e(36, 40, 4, 8, "#ff8fab", 'transform="rotate(25 36 40)"'),
    \u0447\u0438\u0445: p("M34 92c-4-14-16-26-16-46C18 22 34 8 52 8s32 14 32 34c0 24-20 24-24 40-3 10-20 18-26 10z", "#f7c39a") + p("M66 12c12 5 18 17 18 30 0 24-20 24-24 40-3 8-14 14-22 12 18-10 12-26 24-40 8-10 10-28 4-42z", "#e8a273") + line2("M32 44c0-14 10-22 20-22s19 8 18 20-14 12-18 24M42 48c2-10 16-10 16 0", "#c97f52", 5),
    \u0448\u0443\u0432\u0443\u0443: p("M70 56l24-10-6 20z", "#1f7fc4") + p("M24 40c4-20 34-22 40-4 6 6 16 8 20 14 0 20-16 30-34 30-22 0-30-20-26-40z", "#58b7ec") + p("M40 48c14-6 30 0 34 10-8 12-28 12-34-10z", "#1f7fc4") + p("M28 60c2 12 12 20 26 20-12-4-18-12-18-22z", "#fff4dc") + p("M25 34L8 42l17 5z", "#ff9326") + eye(36, 36, 3.6) + line2("M46 80v10M58 79v11M40 91h12M52 91h12", "#e57310", 3.5),
    \u0448\u04AF\u0434: p("M50 22c-12-10-34-8-34 16 0 20 8 24 10 40 1 10 10 14 13 2 2-10 4-18 11-18s9 8 11 18c3 12 12 8 13-2 2-16 10-20 10-40 0-24-22-26-34-16z", "#fff") + p("M66 14c10 1 18 8 18 24 0 20-8 24-10 40-1 10-10 14-13 2-1-6-2-11-4-14 14-8 18-32 9-52z", "#d3e1ef") + p("M50 22c5 4 10 5 15 4", "none", 'stroke="#d3e1ef" stroke-width="3"') + eye(40, 42, 3.2) + eye(60, 42, 3.2) + smile(50, 49, 11) + c(33, 49, 3.5, "#ffb9c4") + c(67, 49, 3.5, "#ffb9c4"),
    \u0449\u0438\u0442: ground(93, 20) + p("M50 8c12 7 24 9 36 9 2 36-8 60-36 74C22 77 12 53 14 17c12 0 24-2 36-9z", "#ffd23f") + p("M50 17c10 5 19 7 28 7 1 28-7 46-28 57C29 70 21 52 22 24c9 0 18-2 28-7z", "#e2412f") + p("M50 17c10 5 19 7 28 7 1 28-7 46-28 57z", "#b02a3f") + p("M50 30l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z", "#ffd23f"),
    \u044F\u0432\u044A\u044F: p("M0 78c24-8 70-8 100 0v14H0z", "#5db56a") + line2("M44 62l-12 22M52 62l14 20", "#2f77d0", 8) + p("M24 84h13v6H22zM62 80l11-2 3 7H63z", "#e2412f") + r(36, 36, 26, 30, 9, "#ffb921") + line2("M40 42L24 54M58 42l18-10", "#f7c39a", 7) + r(28, 38, 12, 20, 5, "#2f9c95") + c(50, 22, 15, "#f7c39a") + p("M34 22c-2-18 30-22 32-2-10-2-14-4-18-8-2 6-8 8-14 10z", INK3) + eye(50, 24, 2.3) + eye(60, 24, 2.3) + smile(56, 29, 6),
    \u0430\u0430\u0432\u044B\u043D: ground(93, 32) + p("M18 92c2-18 14-24 32-24s30 6 32 24z", "#2f77d0") + p("M44 70h12l-6 16z", "#ffd23f") + r(43, 58, 14, 14, 5, "#e8a273") + c(50, 44, 22, "#f7c39a") + p("M26 34c4-6 44-6 48 0-2-22-14-26-24-26s-22 4-24 26z", "#b3402b") + e(50, 34, 32, 5.5, "#6b2a1c") + p("M50 8l-4-5h8z", "#ffd23f") + eye(42, 45, 2.6) + eye(58, 45, 2.6) + p("M50 53c-4-3-10-2-13 2 5 3 10 2 13 0 3 2 8 3 13 0-3-4-9-5-13-2z", INK3) + smile(50, 58, 7),
    \u043C\u043E\u0440\u044C: ground(92, 36) + p("M80 44c14 0 14 22 8 32-6-6-4-16-10-20z", "#4a2d1a") + [34, 44, 64, 73].map((x, i) => r(x, 60, 8, 31, 3, i % 2 ? "#a5532c" : "#8a4322") + r(x, 85, 8, 6, 2, INK3)).join("") + p("M30 44c10-4 42-6 50 2 6 8 4 24-2 26H36c-8-4-10-16-6-28z", "#c26a3a") + p("M72 43c14 4 12 26 6 29H52c14-4 22-16 20-29z", "#a5532c") + p("M30 66C24 54 26 44 22 36c-6 4-12 6-16 2-4-6 6-14 12-20 4-6 10-8 14-6 12 6 14 24 16 34z", "#c26a3a") + p("M26 8c14 0 22 16 24 36-8-2-12-8-14-14-4-8-8-14-12-16z", "#4a2d1a") + p("M22 14l-1-9 8 7z", "#a5532c") + eye(20, 24, 2.5) + e(9, 35, 1.5, 1.5, INK3),
    \u044D\u0440\u0432\u044D\u044D\u0445\u044D\u0439: p("M50 42C40 14 10 10 8 28c-2 16 14 26 40 26zM50 42c10-28 40-32 42-14 2 16-14 26-40 26z", "#f2672a") + p("M48 54c-22 0-32 12-26 24 8 12 24 0 28-20zM52 54c22 0 32 12 26 24-8 12-24 0-28-20z", "#ffb921") + c(24, 30, 7, "#ffe37a") + c(76, 30, 7, "#ffe37a") + c(32, 70, 5, "#f2672a") + c(68, 70, 5, "#f2672a") + r(46, 32, 8, 46, 4, INK3) + line2("M49 32C46 20 40 16 36 16M51 32c3-12 9-16 13-16", INK3, 2.5) + c(36, 16, 2.5, INK3) + c(64, 16, 2.5, INK3),
    \u044E\u04AF\u0434\u044D\u043D: ground(93, 32) + p("M16 92c0-18 12-26 34-26s34 8 34 26z", "#d93a6a") + p("M50 6c24 0 36 20 34 42-1 16-12 28-34 28S17 64 16 48C14 26 26 6 50 6z", "#d93a6a") + p("M66 10c14 8 19 24 18 38-1 16-12 28-34 28 22-12 28-42 16-66z", "#b0264f") + `<ellipse cx="50" cy="46" rx="23" ry="23" fill="#fff4dc" stroke="#fff" stroke-width="7" stroke-dasharray="1 8" stroke-linecap="round"/>` + e(50, 47, 19, 19, "#f7c39a") + p("M32 42c4-14 30-16 36-2-10 2-26 0-36 2z", INK3) + eye(43, 48, 2.6) + eye(57, 48, 2.6) + smile(50, 55, 8) + c(38, 54, 3, "#ff9f8a") + c(62, 54, 3, "#ff9f8a"),
    \u044F\u043C\u0430\u0430: ground(92, 32) + [36, 46, 62, 71].map((x, i) => r(x, 66, 7, 25, 3, i % 2 ? "#ded3c0" : "#c2b49b")).join("") + p("M32 46c10-6 40-6 48 2 4 10 2 22-4 26H40c-8-4-12-18-8-28z", "#fffaf0") + p("M72 45c12 4 10 24 4 29H54c12-4 20-16 18-29zM80 48l9-8-4 14z", "#ded3c0") + p("M12 34c2-10 22-14 28-2 4 12 2 24-4 32-6-4-8-8-12-12-8-2-14-8-12-18z", "#fffaf0") + p("M20 24C14 14 18 6 26 4c-4 8 0 12 4 18zM30 22c0-10 6-16 14-16-6 6-6 12-6 20z", "#a5835a") + p("M22 54c-2 8 0 12 4 16 2-6 3-10 2-14z", "#ded3c0") + p("M36 34c8-2 12 2 12 6-6 2-10 0-13-2z", "#ded3c0") + eye(24, 36, 2.8) + smile(17, 45, 5)
  };
  var picture = (word2) => {
    const body = PICTURES[word2];
    if (!body) throw new Error(`no drawing for ${word2}`);
    return `<svg viewBox="0 0 100 100" class="art" aria-hidden="true">${body}</svg>`;
  };

  // src/kids/content/strokes.ts
  var CAPITALS = {
    \u0430: ["M50 10 L16 110", "M50 10 L84 110", "M29 74 L71 74"],
    \u0431: ["M26 10 L26 110", "M26 10 L74 10", "M26 54 L50 54 C86 54 86 110 50 110 L26 110"],
    \u0432: ["M26 10 L26 110", "M26 10 L46 10 C76 10 76 56 46 56 L26 56", "M26 56 L50 56 C86 56 86 110 50 110 L26 110"],
    \u0433: ["M28 10 L28 110", "M28 10 L78 10"],
    \u0434: ["M37 10 C37 58 34 92 22 110", "M37 10 L74 10 L74 110", "M12 134 L12 110 L88 110 L88 134"],
    \u0435: ["M28 10 L28 110", "M28 10 L76 10", "M28 58 L68 58", "M28 110 L76 110"],
    \u0451: ["M28 10 L28 110", "M28 10 L76 10", "M28 58 L68 58", "M28 110 L76 110", "M38 -15 L38 -14", "M64 -15 L64 -14"],
    \u0436: ["M5 10 L46 58 L3 110", "M95 10 L54 58 L97 110", "M50 10 L50 110"],
    \u0437: ["M22 26 C28 15 37 10 48 10 C64 10 75 19 75 33 C75 47 64 56 46 56 C66 56 81 65 81 83 C81 99 67 110 48 110 C34 110 24 104 18 92"],
    \u0438: ["M20 10 L20 110 L80 10 L80 110"],
    \u0439: ["M20 10 L20 110 L80 10 L80 110", "M32 -23 C37 -7 63 -7 68 -23"],
    \u043A: ["M26 10 L26 110", "M78 10 L28 62", "M44 47 L80 110"],
    \u043B: ["M36 10 C36 70 34 110 10 110", "M36 10 L80 10 L80 110"],
    \u043C: ["M12 10 L12 110", "M12 10 L50 98 L88 10 L88 110"],
    \u043D: ["M22 10 L22 110", "M78 10 L78 110", "M22 58 L78 58"],
    \u043E: ["M50 10 C30.7 10 15 32.4 15 60 C15 87.6 30.7 110 50 110 C69.3 110 85 87.6 85 60 C85 32.4 69.3 10 50 10"],
    \u043F: ["M22 10 L22 110", "M22 10 L78 10 L78 110"],
    \u0440: ["M26 10 L26 110", "M26 10 L50 10 C86 10 86 64 50 64 L26 64"],
    \u0441: ["M82 29 C75 17 64 10 52 10 C30 10 14 32 14 60 C14 88 30 110 52 110 C64 110 75 103 82 91"],
    \u0442: ["M12 10 L88 10", "M50 10 L50 110"],
    \u0443: ["M18 10 L52 74", "M82 10 L51 76 C42 95 36 110 20 110"],
    \u04AF: ["M16 10 L50 60 L50 110", "M84 10 L50 60"],
    \u0444: ["M50 10 L50 110", "M50 25 C29.6 25 13 39.8 13 58 C13 76.2 29.6 91 50 91 C70.4 91 87 76.2 87 58 C87 39.8 70.4 25 50 25"],
    \u0445: ["M18 10 L82 110", "M82 10 L18 110"],
    \u0446: ["M18 10 L18 110 L92 110 L92 134", "M74 10 L74 110"],
    \u0447: ["M20 10 L20 40 C20 67 50 68 76 60", "M76 10 L76 110"],
    \u0448: ["M8 10 L8 110 L92 110", "M50 10 L50 110", "M92 10 L92 110"],
    \u0449: ["M4 10 L4 110 L95 110 L95 134", "M41 10 L41 110", "M78 10 L78 110"],
    \u044D: ["M18 29 C25 17 36 10 48 10 C70 10 86 32 86 60 C86 88 70 110 48 110 C36 110 25 103 18 91", "M42 60 L86 60"],
    \u044E: ["M8 10 L8 110", "M8 60 L35 60", "M66 10 C48.9 10 35 32.4 35 60 C35 87.6 48.9 110 66 110 C83.1 110 97 87.6 97 60 C97 32.4 83.1 10 66 10"],
    \u044F: ["M76 10 L50 10 C14 10 14 62 50 62 L76 62", "M76 10 L76 110", "M50 62 L20 110"],
    \u044A: ["M8 10 L34 10 L34 110 L56 110 C92 110 92 56 56 56 L34 56"],
    \u044B: ["M14 10 L14 110 L32 110 C64 110 64 56 32 56 L14 56", "M86 10 L86 110"],
    \u044C: ["M28 10 L28 110 L52 110 C88 110 88 56 52 56 L28 56"]
  };
  CAPITALS["\u04E9"] = [...CAPITALS["\u043E"], "M15 60 L85 60"];
  var mapPath = (d, f) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => {
    const p2 = f({ x: +x, y: +y });
    return `${+p2.x.toFixed(1)} ${+p2.y.toFixed(1)}`;
  });
  var shrink = ({ x, y }) => ({ x: 50 + (x - 50) * 0.8, y: y > 110 ? 110 + (y - 110) * 0.9 : 45 + (y - 10) * 0.65 });
  var SMALL = {
    \u0430: ["M76 62 C70 51 61 45 50 45 C35 45 24 59 24 77.5 C24 96 35 110 50 110 C61 110 70 104 76 93", "M76 45 L76 110"],
    \u0431: ["M76 10 C44 14 24 32 24 76 C24 98 34 110 50 110 C67 110 77 98 77 80 C77 62 67 52 50 52 C36 52 25 62 24 76"],
    \u0435: ["M25 78 L77 78 C77 56 67 45 51 45 C33 45 24 60 24 78 C24 98 35 110 53 110 C63 110 71 106 76 98"],
    \u0440: ["M26 45 L26 140", "M26 62 C32 51 41 45 52 45 C67 45 78 59 78 77.5 C78 96 67 110 52 110 C41 110 32 104 26 93"],
    \u0443: ["M24 45 L51 106", "M76 45 L50 109 C43 126 36 139 22 139"],
    \u04AF: ["M22 45 L50 100 L50 140", "M78 45 L50 100"],
    \u0444: ["M50 10 L50 140", "M50 45 C31.8 45 17 59.6 17 77.5 C17 95.4 31.8 110 50 110 C68.2 110 83 95.4 83 77.5 C83 59.6 68.2 45 50 45"]
  };
  SMALL["\u0451"] = [...SMALL["\u0435"], "M38 20 L38 21", "M64 20 L64 21"];
  SMALL["\u0439"] = [...CAPITALS["\u0438"].map((d) => mapPath(d, shrink)), "M34 13 C39 27 61 27 66 13"];
  function strokesOf(id, kase) {
    var _a;
    if (kase === "upper") return CAPITALS[id];
    return (_a = SMALL[id]) != null ? _a : CAPITALS[id].map((d) => mapPath(d, shrink));
  }
  function samples(d, gap = 3) {
    const dense = [];
    let at = { x: 0, y: 0 };
    for (const [, cmd, args] of d.matchAll(/([MLC])([^MLC]*)/g)) {
      const n = args.trim().split(/[\s,]+/).map(Number);
      if (cmd === "M") {
        at = { x: n[0], y: n[1] };
        dense.push(at);
        continue;
      }
      const from = at, end = { x: n[n.length - 2], y: n[n.length - 1] };
      for (let i = 1; i <= 60; i++) {
        const t = i / 60, u = 1 - t;
        dense.push(cmd === "L" ? { x: from.x * u + end.x * t, y: from.y * u + end.y * t } : { x: u ** 3 * from.x + 3 * u * u * t * n[0] + 3 * u * t * t * n[2] + t ** 3 * end.x, y: u ** 3 * from.y + 3 * u * u * t * n[1] + 3 * u * t * t * n[3] + t ** 3 * end.y });
      }
      at = end;
    }
    const out = [dense[0]];
    let left = gap;
    for (let i = 1; i < dense.length; i++) {
      left -= Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y);
      if (left <= 0) {
        out.push(dense[i]);
        left = gap;
      }
    }
    const last = dense[dense.length - 1];
    if (out[out.length - 1] !== last) out.push(last);
    return out;
  }
  var VIEW = "-8 -34 116 184";

  // src/kids/ui/glyph.ts
  var glyph = (id, kase, cls = "") => `<svg viewBox="${VIEW}" class="glyph ${cls}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${strokesOf(id, kase).map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;
  var wordWith = (word2, id) => {
    const shown = word2[0].toUpperCase() + word2.slice(1);
    const at = word2.indexOf(id);
    return at < 0 ? shown : `${shown.slice(0, at)}<em>${shown[at]}</em>${shown.slice(at + 1)}`;
  };

  // src/kids/letters/build.ts
  function assemble(st, box, word2, o) {
    return new Promise((done) => {
      const letters2 = [...o.capital ? cap(word2) : word2];
      const row = h("div", "places"), tray = h("div", "tray");
      const places = letters2.map((ch) => h("div", "place", o.ghost ? `<span>${ch}</span>` : ""));
      row.append(...places);
      let at = 0, clean = true, misses = 0;
      const mark = () => places.forEach((p2, i) => p2.classList.toggle("next", i === at));
      const put = (tile, ch) => {
        var _a;
        if (at >= letters2.length) return false;
        if (ch !== letters2[at]) {
          clean = false;
          st.no(tile);
          if (++misses >= 2) (_a = [...tray.children].find((t) => t.dataset.ch === letters2[at] && !t.disabled)) == null ? void 0 : _a.classList.add("glow");
          return false;
        }
        misses = 0;
        for (const t of Array.from(tray.children)) t.classList.remove("glow");
        const p2 = places[at];
        p2.textContent = ch;
        p2.classList.add("full");
        replay(p2, "bounce");
        tile.disabled = true;
        tile.classList.add("used");
        sfx.pop();
        const low = ch.toLowerCase();
        if (canHear(low) && !(at > 0 && isLongVowelAt(word2, at) && word2[at - 1] === low)) void st.say(`sound:${low}`);
        at++;
        mark();
        if (at === letters2.length) {
          row.classList.add("joined");
          done(clean);
        }
        return true;
      };
      tray.append(...shuffle([...letters2, ...o.extra]).map((ch) => {
        const b = button("tile", ch, ch, () => {
        });
        b.dataset.ch = ch;
        draggable(b, { targets: () => places.slice(at, at + 1), drop: () => put(b, ch), tap: () => put(b, ch) });
        return b;
      }));
      box.append(row, tray);
      mark();
    });
  }
  async function syllable(st, list) {
    for (const s of list) {
      const box = st.clear("build");
      void st.ask("syllable", `syl:${s}`);
      const clean = await assemble(st, box, s, { ghost: true, extra: [], capital: false });
      st.count("syllable", null, null, clean);
      await st.wait(500);
      await st.yes(`sound:${s[0]}`, `sound:${s[1]}`, `syl:${s}`);
    }
  }
  async function word(st, list) {
    for (const w of list) {
      const k = get();
      const again = k.words.includes(w);
      const inWord = new Set(w);
      const extra = again ? shuffle(metLetters(k.letters).filter((x) => !inWord.has(x))).slice(0, w.length > 4 ? 1 : 2) : [];
      const box = st.clear("build");
      const pic = button("pic", picture(w), cap(w), () => {
        sfx.tap();
        void st.say(`word:${w}`);
      });
      box.append(pic);
      void st.ask(again ? "spell" : "word", `word:${w}`);
      const clean = await assemble(st, box, w, { ghost: !again, extra, capital: true });
      st.count("word", null, null, clean);
      update((x) => x.words.includes(w) ? x : { ...x, words: [...x.words, w] });
      replay(pic, "dance");
      await st.wait(450);
      await st.yes(`word:${w}`);
    }
  }

  // src/kids/letters/games.ts
  var someCase = (id) => hasCapital(id) && Math.random() < 0.5 ? "upper" : "lower";
  var BUSH = ICONS.hunt.replace(/<circle.*?\/>/g, "").replace('viewBox="0 0 100 100"', 'viewBox="10 36 80 52" preserveAspectRatio="none"');
  var name = (id, c2) => c2 === "upper" ? letter(id).upper : id;
  async function feed(st, ids) {
    for (const id of ids.slice(0, 2)) {
      const box = st.clear("feed");
      const wrong = distractors(get().letters, id, "see", 4);
      const apples = shuffle([...Array(4).fill(id), ...[0, 1, 2, 3].map((i) => wrong[i % wrong.length])]);
      let left = 4, clean = true;
      void st.ask("feed", `name:${id}`);
      await new Promise((done) => {
        const tree = h("div", "tree");
        tree.append(...apples.map((x) => {
          const c2 = someCase(x);
          const give = () => {
            if (x !== id) {
              clean = false;
              b.classList.add("rest");
              st.no(b, `name:${x}`);
              return false;
            }
            b.disabled = true;
            const a = b.getBoundingClientRect(), p2 = st.el.querySelector(".pal").getBoundingClientRect();
            b.style.transition = "transform .55s ease-in, opacity .2s .45s";
            b.style.transform = `translate(${p2.x + p2.width * 0.3 - a.x - a.width / 2}px, ${p2.y + p2.height * 0.45 - a.y - a.height / 2}px) scale(.3)`;
            b.style.opacity = "0";
            setTimeout(() => {
              sfx.pop();
              st.mood("cheer");
              void say(`name:${id}`);
              if (--left === 0) done();
            }, 560);
            return true;
          };
          const b = button("apple", ICONS.feed + glyph(x, c2), name(x, c2), () => {
          });
          draggable(b, { targets: () => [st.el.querySelector(".pal")], drop: give, tap: give });
          return b;
        }));
        box.append(tree);
      });
      st.count("feed", id, "see", clean);
      await st.yes(`name:${id}`);
    }
  }
  async function pairs(st, ids) {
    const set = ids.filter(hasCapital).slice(0, ids.length >= 10 ? 6 : ids.length >= 6 && innerWidth > innerHeight ? 4 : 3);
    const box = st.clear("pairs");
    void st.ask("pairs");
    await new Promise((done) => {
      let open2 = null, busy = false, left = set.length;
      const grid = h("div", `cards n${set.length * 2}`);
      grid.append(...shuffle(set.flatMap((id) => [{ id, c: "upper" }, { id, c: "lower" }])).map(({ id, c: c2 }) => {
        const b = button("card", `<span class="face">${glyph(id, c2)}</span><span class="back"></span>`, "\u041A\u0430\u0440\u0442", () => {
          if (busy || b.classList.contains("up")) return;
          b.classList.add("up");
          b.setAttribute("aria-label", name(id, c2));
          sfx.tap();
          void say(`name:${id}`);
          if (!open2) {
            open2 = { b, id };
            return;
          }
          const other = open2;
          open2 = null;
          if (other.id === id) {
            setTimeout(() => {
              b.classList.add("won");
              other.b.classList.add("won");
              sfx.ok();
              st.mood("cheer");
              if (--left === 0) done();
            }, 450);
          } else {
            busy = true;
            setTimeout(() => {
              for (const x of [b, other.b]) {
                x.classList.remove("up");
                x.setAttribute("aria-label", "\u041A\u0430\u0440\u0442");
              }
              busy = false;
            }, 1300);
          }
        });
        return b;
      }));
      box.append(grid);
    });
    st.count("pairs", null, null, true);
    await st.wait(500);
    await st.yes();
  }
  async function hunt(st, ids) {
    const id = ids[0];
    const box = st.clear("hunt");
    const wrong = distractors(get().letters, id, "see", 5);
    const hidden = shuffle([id, id, id, id, ...wrong]);
    void st.ask("hunt", `name:${id}`);
    await new Promise((done) => {
      let left = 4;
      const basket = h("div", "basket");
      basket.append(...Array.from({ length: 4 }, () => h("i")));
      const field = h("div", "field");
      field.append(...hidden.map((x, i) => {
        const c2 = someCase(x);
        const b = button(`bush b${i % 3}`, `<span class="who">${glyph(x, c2)}</span>${BUSH}`, "\u0411\u0443\u0442", () => {
          if (b.classList.contains("found")) return;
          b.setAttribute("aria-label", name(x, c2));
          sfx.tap();
          if (x === id) {
            b.classList.add("found", "up");
            const spot = basket.children[4 - left];
            left--;
            spot.innerHTML = glyph(x, c2);
            spot.classList.add("full");
            sfx.ok();
            void say(`name:${x}`);
            if (left === 0) setTimeout(done, 700);
          } else {
            replay(b, "peek");
            void say(`name:${x}`);
          }
        });
        return b;
      }));
      box.append(basket, field);
    });
    st.count("hunt", null, null, true);
    await st.yes(`name:${id}`);
  }
  async function strips(st) {
    const k = get();
    const known = new Set(metLetters(k.letters));
    let words = wordsFor(known);
    if (!words.length) words = wordsFor(/* @__PURE__ */ new Set([...VALLEYS[0]]));
    const w = shuffle(words.filter((x) => k.words.includes(x)).length ? words.filter((x) => k.words.includes(x)) : words)[0];
    const letters2 = [...cap(w)];
    const n = letters2.length;
    const box = st.clear("strips");
    void st.ask("strips", `word:${w}`);
    const piece = (i) => `<svg viewBox="${100 / n * i} 0 ${100 / n} 100" preserveAspectRatio="none">${PICTURES[w]}</svg><b>${letters2[i]}</b>`;
    const clean = await new Promise((done) => {
      let at = 0, ok = true, misses = 0;
      const frame = h("div", "frame"), tray = h("div", "tray");
      frame.style.setProperty("--n", String(n));
      tray.style.setProperty("--n", String(n));
      const slots = letters2.map(() => h("div", "slot"));
      frame.append(...slots);
      const mark = () => slots.forEach((s, i) => s.classList.toggle("next", i === at));
      let order = shuffle(letters2.map((_, i) => i));
      if (order.every((x, i) => x === i)) order = order.reverse();
      tray.append(...order.map((i) => {
        const put = () => {
          var _a;
          if (i !== at) {
            ok = false;
            st.no(b);
            if (++misses >= 2) (_a = tray.querySelector(`[data-i="${at}"]`)) == null ? void 0 : _a.classList.add("glow");
            return false;
          }
          misses = 0;
          tray.querySelectorAll(".glow").forEach((x) => x.classList.remove("glow"));
          slots[at].innerHTML = piece(i);
          slots[at].classList.add("full");
          b.disabled = true;
          b.classList.add("used");
          sfx.pop();
          at++;
          mark();
          if (at === n) {
            frame.classList.add("whole");
            done(ok);
          }
          return true;
        };
        const b = button("strip", piece(i), letters2[i], () => {
        });
        b.dataset.i = String(i);
        draggable(b, { targets: () => slots.slice(at, at + 1), drop: put, tap: put });
        return b;
      }));
      box.append(frame, tray);
      mark();
    });
    st.count("strips", null, null, clean);
    await st.wait(400);
    await st.yes(`word:${w}`);
  }

  // src/kids/letters/meet.ts
  async function meet2(st, id) {
    const l = letter(id);
    const box = st.clear("meet");
    const voice = [`name:${id}`, ...canHear(id) ? [`sound:${id}`] : []];
    update((k) => ({ ...k, letters: meet(k.letters, id, today()) }));
    await new Promise((done) => {
      let heard = false;
      const seen = /* @__PURE__ */ new Set();
      const next2 = button("go", ICONS.play, "\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D\u0445", () => {
        sfx.tap();
        done();
      });
      next2.hidden = true;
      const check = () => {
        if (heard && seen.size === l.words.length) {
          next2.hidden = false;
          st.quiet();
        }
      };
      const big = button("big-letter", (hasCapital(id) ? glyph(id, "upper") : "") + glyph(id, "lower"), `${l.upper} ${id}`, () => {
        sfx.pop();
        replay(big, "bounce");
        void st.say(...voice);
        heard = true;
        check();
      });
      const pics = h("div", "pics");
      pics.append(...l.words.map((w) => {
        const b = button("pic", `${picture(w)}<span>${wordWith(w, id)}</span>`, cap(w), () => {
          sfx.pop();
          replay(b, "dance");
          void st.say(...canHear(id) && !l.inside ? [`sound:${id}`] : [], `word:${w}`);
          seen.add(w);
          b.classList.add("seen");
          check();
        });
        return b;
      }));
      box.append(big, pics, next2);
      void st.ask("meet", ...voice, ...l.inside ? ["inside"] : [], "tap", "pictures");
      setTimeout(() => {
        if (box.contains(next2)) {
          next2.hidden = false;
          st.quiet();
        }
      }, 15e3);
    });
  }

  // src/kids/ui/bubble.ts
  var WRITTEN = {
    meet: "",
    sound: "",
    pictures: "\u0417\u0443\u0440\u0430\u0433 \u0434\u044D\u044D\u0440 \u0434\u0430\u0440\u0430\u0430\u0440\u0430\u0439.",
    first: "\u0410\u043B\u044C \u0437\u0443\u0440\u0430\u0433 \u044D\u043D\u044D \u04AF\u0441\u0433\u044D\u044D\u0440 \u044D\u0445\u044D\u043B\u0434\u044D\u0433 \u0432\u044D?",
    spell: "\u04AE\u0433\u044D\u044D \u04E9\u04E9\u0440\u04E9\u04E9 \u0443\u0433\u0441\u0440\u0430\u0430\u0440\u0430\u0439.",
    feed: "\u042D\u043D\u044D \u04AF\u0441\u044D\u0433\u0442\u044D\u0439 \u0430\u043B\u0438\u043C\u044B\u0433 \u04E9\u0433\u04E9\u04E9\u0440\u044D\u0439.",
    hunt: "\u042D\u043D\u044D \u04AF\u0441\u0433\u0438\u0439\u0433 \u043E\u043B\u043E\u043E\u0440\u043E\u0439.",
    strips: "\u0417\u0443\u0440\u0433\u0438\u0439\u0433 \u044D\u0432\u043B\u04AF\u04AF\u043B\u044D\u044D\u0440\u044D\u0439."
  };
  var text = (ids) => ids.map((id) => {
    var _a, _b;
    return (_b = (_a = WRITTEN[id]) != null ? _a : LINES[id]) != null ? _b : "";
  }).filter(Boolean).join(" ");
  function asked(ids) {
    const of = (kind) => {
      var _a;
      return (_a = ids.find((x) => x.startsWith(`${kind}:`))) == null ? void 0 : _a.split(":")[1];
    };
    const id = of("name"), word2 = of("word");
    if (id && (ids[0] === "feed" || ids[0] === "hunt")) return { text: text(ids), art: (hasCapital(id) ? glyph(id, "upper") : "") + glyph(id, "lower") };
    return { text: text(ids), art: word2 && ids[0] === "strips" ? picture(word2) : "" };
  }
  var praised = (ids) => {
    const said = ids.filter((x) => /^(word|syl):/.test(x)).pop();
    const what = said ? said.startsWith("word:") ? cap(said.slice(5)) : said.slice(4) : "";
    return [text(ids), what && `<b>${what}</b>`].filter(Boolean).join(" ");
  };

  // src/kids/ui/stage.ts
  var forever = new Promise(() => {
  });
  var praise = 0;
  var Stage = class {
    constructor(root2, onLeave) {
      __publicField(this, "el", h("section", "stage"));
      __publicField(this, "body", h("div", "play"));
      __publicField(this, "stones", h("div", "stones"));
      __publicField(this, "pal", button("pal", mascot(), "\u0411\u043E\u0442\u0433\u043E", () => {
        this.mood("cheer");
        this.repeat();
      }));
      __publicField(this, "words", h("p"));
      __publicField(this, "art", h("div", "art"));
      __publicField(this, "bubble", h("div", "says"));
      __publicField(this, "prompt", []);
      __publicField(this, "open", true);
      __publicField(this, "idle", 0);
      __publicField(this, "back", 0);
      __publicField(this, "done", false);
      const top = h("header", "bar");
      top.append(button("round", ICONS.home, "\u041D\u04AF\u04AF\u0440", onLeave), this.stones, VOICE ? button("round", ICONS.ear, "\u0414\u0430\u0445\u0438\u043D \u0441\u043E\u043D\u0441\u043E\u0445", () => {
        sfx.tap();
        this.repeat();
      }) : h("i", "gap"));
      this.el.addEventListener("pointerdown", () => clearTimeout(this.idle), true);
      this.bubble.append(this.art, this.words);
      this.bubble.setAttribute("aria-live", "polite");
      this.bubble.hidden = true;
      this.el.append(top, this.body, h("div", "hill"), this.pal, this.bubble);
      root2.replaceChildren(this.el);
      setTalker((on) => this.pal.classList.toggle("talking", on));
      startClock();
    }
    close() {
      this.open = false;
      clearTimeout(this.idle);
      hush();
      stopClock();
    }
    progress(done, all) {
      this.stones.replaceChildren(...Array.from({ length: all }, (_, i) => h("i", i < done ? "done" : i === done ? "now" : "")));
    }
    /** Clears the board for the next question. */
    clear(cls = "") {
      this.body.className = `play ${cls}`;
      this.body.replaceChildren();
      return this.body;
    }
    /** Sets the spoken instruction (the ear button repeats it) and says it. */
    async ask(...ids) {
      this.prompt = ids;
      this.done = false;
      clearTimeout(this.idle);
      this.show();
      await this.say(...ids);
      if (this.prompt === ids) this.idle = window.setTimeout(() => {
        if (this.open && this.prompt === ids) {
          this.mood("think");
          this.repeat();
        }
      }, 15e3);
    }
    repeat() {
      this.show();
      replay(this.bubble, "bounce");
      void say(...this.prompt);
    }
    /** The instruction in the mascot's speech bubble, when it cannot be heard. */
    show() {
      if (!isSilent()) return;
      const { text: text2, art } = asked(this.prompt);
      this.write(text2);
      this.art.innerHTML = art;
      this.bubble.hidden = !text2;
    }
    write(text2) {
      this.words.innerHTML = text2;
      this.bubble.classList.toggle("long", text2.length > 48);
      if (text2) this.bubble.hidden = false;
    }
    /** Nothing more to ask: the go-on button needs the room. */
    quiet() {
      this.bubble.hidden = true;
    }
    say(...ids) {
      return this.wait(say(...ids));
    }
    /** Waits, unless the child has left. */
    async wait(p2) {
      const v = await (typeof p2 === "number" ? new Promise((r2) => setTimeout(r2, p2)) : p2);
      return this.open ? v : forever;
    }
    mood(m) {
      replay(this.pal, m);
      setTimeout(() => this.pal.classList.remove(m), 1100);
    }
    /** Right: a jump, a bright sound, and the thing learnt said once more. */
    async yes(...ids) {
      this.done = true;
      sfx.ok();
      this.mood("cheer");
      const p2 = praise++ % 2 === 0 ? [`good${(praise >> 1) % 4 + 1}`] : [];
      const written = isSilent() ? praised([...p2, ...ids]) : "";
      if (written) {
        this.art.innerHTML = "";
        this.write(written);
      }
      await this.wait(!isSilent() ? 350 : written ? 1500 : 800);
      await this.say(...p2, ...ids);
      await this.wait(250);
    }
    /** Not yet: no buzzer, no red cross, no lost star. What was picked is named, then try again. */
    no(el2, ...ids) {
      sfx.no();
      this.mood("think");
      if (el2) replay(el2, "nudge");
      void say(...ids, "again", ...this.prompt.slice(-1));
      if (!isSilent()) return;
      const now = this.prompt;
      this.write(praised(["again"]));
      clearTimeout(this.back);
      this.back = window.setTimeout(() => {
        if (this.prompt === now && !this.done) this.show();
      }, 1800);
    }
    count(activity, id, skill, right) {
      answered(activity, id, skill, right);
    }
  };
  function choose(st, box, choices, answer, cls = "") {
    return new Promise((done) => {
      const row = h("div", `choices n${choices.length} ${cls}`);
      let misses = 0, over = false;
      row.append(...choices.map((c2) => {
        const b = button("choice", c2.html, c2.label, () => {
          var _a;
          if (over) return;
          if (c2.key === answer) {
            over = true;
            b.classList.add("right");
            row.classList.add("over");
            done(misses === 0);
            return;
          }
          misses++;
          b.classList.add("rest");
          st.no(b, ...c2.say ? [c2.say] : []);
          if (misses >= 2) (_a = row.querySelector(`[data-key="${answer}"]`)) == null ? void 0 : _a.classList.add("glow");
        });
        b.dataset.key = c2.key;
        return b;
      }));
      box.append(row);
    });
  }

  // src/kids/letters/trace.ts
  var REACH = [20, 16, 17];
  var reachAfter = (stage, slips) => REACH[stage] * (1 + Math.min(0.7, slips / 500));
  async function trace(st, id, cases) {
    var _a, _b, _c;
    const box = (_c = (_b = (_a = get().letters[id]) == null ? void 0 : _a.skills.trace) == null ? void 0 : _b.box) != null ? _c : 0;
    const stage = box >= MASTERED_BOX ? 2 : box >= KNOWN_BOX ? 1 : 0;
    const todo = cases != null ? cases : hasCapital(id) ? ["upper", "lower"] : ["lower", "lower"];
    for (const [i, k] of todo.entries()) {
      const right = await write(st, id, k, stage, i === 0);
      st.count("trace", id, "trace", right);
      await st.yes(`name:${id}`);
    }
  }
  async function write(st, id, kase, stage, teach) {
    const box = st.clear(`trace s${stage}`);
    const ds = strokesOf(id, kase);
    const paths = (cls) => ds.map((d) => `<path class="${cls}" d="${d}" pathLength="1"/>`).join("");
    const board = h("div", "board", `<svg viewBox="${VIEW}" class="pad"><path class="rule" d="M-8 10H108M-8 110H108"/><path class="rule mid" d="M-8 45H108"/>
    <g class="ghost">${paths("")}</g><g class="ink">${paths("")}</g><path class="way"/><circle class="hand" r="6"/><g class="start"><circle r="9"/><text dy="4.5" text-anchor="middle"></text></g></svg>`);
    const svg2 = board.querySelector("svg");
    const ink = [...svg2.querySelectorAll(".ink path")];
    const start2 = svg2.querySelector(".start"), hand = svg2.querySelector(".hand"), way = svg2.querySelector(".way");
    const pts = ds.map((d) => samples(d));
    const fill = (s, part) => {
      ink[s].style.strokeDashoffset = String(1 - part);
      ink[s].style.opacity = part > 0 ? "1" : "0";
    };
    const wipe = () => ds.forEach((_, s) => fill(s, 0));
    wipe();
    box.append(board);
    let showing = false;
    const show = async () => {
      if (showing) return;
      showing = true;
      svg2.classList.add("showing");
      for (const [s, line3] of pts.entries()) {
        const ms = calm() ? 250 : 350 + line3.length * 22;
        await new Promise((done) => {
          const t0 = performance.now();
          const step2 = (t) => {
            const f = Math.max(0, Math.min(1, (t - t0) / ms)), p2 = line3[Math.round(f * (line3.length - 1))];
            fill(s, Math.max(f, 0.01));
            hand.setAttribute("cx", String(p2.x));
            hand.setAttribute("cy", String(p2.y));
            if (f < 1 && svg2.isConnected) requestAnimationFrame(step2);
            else done();
          };
          requestAnimationFrame(step2);
        });
        await st.wait(180);
      }
      await st.wait(350);
      wipe();
      svg2.classList.remove("showing");
      showing = false;
    };
    if (stage === 0 && teach) {
      void st.ask("watch");
      await st.wait(500);
      await show();
    } else if (stage === 0) await show();
    return new Promise((done) => {
      let s = 0, at = 0, on = false, near = 0, off = 0, slips = 0, last = null;
      const reach = () => reachAfter(stage, slips);
      const place = () => {
        const p2 = pts[s][at];
        start2.setAttribute("transform", `translate(${p2.x} ${p2.y})`);
        start2.querySelector("text").textContent = String(s + 1);
        const q = pts[s][Math.min(at + 7, pts[s].length - 1)];
        const a = Math.atan2(q.y - p2.y, q.x - p2.x), tip = { x: p2.x + Math.cos(a) * 25, y: p2.y + Math.sin(a) * 25 };
        const wing = (t) => `${tip.x + Math.cos(a + t) * 7} ${tip.y + Math.sin(a + t) * 7}`;
        way.setAttribute("d", pts[s].length > 4 && at < pts[s].length - 5 ? `M${p2.x + Math.cos(a) * 13} ${p2.y + Math.sin(a) * 13}L${tip.x} ${tip.y}M${wing(2.5)}L${tip.x} ${tip.y}L${wing(-2.5)}` : "");
      };
      const where = (e2) => {
        const m = svg2.getScreenCTM().inverse();
        return { x: e2.clientX * m.a + m.e, y: e2.clientY * m.d + m.f };
      };
      const finishStroke = () => {
        fill(s, 1);
        sfx.pop();
        on = false;
        at = 0;
        if (++s < pts.length) {
          place();
          return;
        }
        svg2.classList.add("done");
        cleanup();
        done(near / Math.max(1, near + off) >= 0.75);
      };
      const follow = (p2) => {
        const line3 = pts[s];
        let best = -1, d = reach();
        for (let i = at; i <= Math.min(at + 7, line3.length - 1); i++) {
          const x = Math.hypot(line3[i].x - p2.x, line3[i].y - p2.y);
          if (x < d) {
            d = x;
            best = i;
          }
        }
        if (best < 0) {
          off++;
          slips++;
          return;
        }
        near++;
        at = Math.max(at, best);
        fill(s, Math.max(0.01, at / (line3.length - 1)));
        if (at >= line3.length - 2) finishStroke();
      };
      const down = (e2) => {
        if (showing) return;
        e2.preventDefault();
        const p2 = where(e2), q = pts[s][at];
        if (Math.hypot(p2.x - q.x, p2.y - q.y) > reach() * 1.5) {
          slips += 10;
          replay(start2, "nudge");
          return;
        }
        on = true;
        last = p2;
        try {
          svg2.setPointerCapture(e2.pointerId);
        } catch (e3) {
        }
        svg2.classList.add("writing");
        follow(p2);
      };
      const move = (e2) => {
        if (!on || !last) return;
        const p2 = where(e2), n = Math.max(1, Math.ceil(Math.hypot(p2.x - last.x, p2.y - last.y) / 3)), from = last;
        for (let i = 1; i <= n && on; i++) follow({ x: from.x + (p2.x - from.x) * i / n, y: from.y + (p2.y - from.y) * i / n });
        last = p2;
      };
      const up = () => {
        on = false;
        svg2.classList.remove("writing");
        if (s < pts.length) place();
      };
      const cleanup = () => {
        again.remove();
        svg2.classList.remove("writing");
      };
      svg2.addEventListener("pointerdown", down);
      svg2.addEventListener("pointermove", move);
      svg2.addEventListener("pointerup", up);
      svg2.addEventListener("pointercancel", up);
      const again = button("round show", ICONS.eye, "\u0425\u044D\u0440\u0445\u044D\u043D \u0431\u0438\u0447\u0438\u0445\u0438\u0439\u0433 \u04AF\u0437\u044D\u0445", () => {
        if (s === 0 && at === 0) {
          void st.say("watch");
          void show();
        } else {
          s = 0;
          at = 0;
          wipe();
          place();
          void show();
        }
      });
      box.append(again);
      place();
      void st.ask(stage === 2 ? "alone" : "trace", `name:${id}`);
    });
  }

  // src/kids/letters/quiz.ts
  var letterChoice = (id, kase, voice) => ({ key: id, html: glyph(id, kase), label: kase === "upper" ? letter(id).upper : id, say: `${voice}:${id}` });
  async function question(st, activity, id, skill, kase) {
    var _a, _b, _c;
    const k = get().letters;
    const n = choicesFor(k, id, skill);
    const others = distractors(k, id, skill, 12).filter((x) => skill !== "match" && kase === "lower" || hasCapital(x)).slice(0, n - 1);
    const box = st.clear("quiz");
    const shown = skill === "match" ? "lower" : hasCapital(id) ? kase : "lower";
    if (skill === "hear") {
      const b = button("speaker", ICONS.listen, "\u0421\u043E\u043D\u0441\u043E\u0445", () => {
        sfx.tap();
        void say(`sound:${id}`);
      });
      box.append(b);
      void st.ask("sound", `sound:${id}`);
    } else if (skill === "match") {
      box.append(h("div", "model", glyph(id, "upper")));
      void st.ask("match", `name:${id}`);
    } else {
      const fresh = ((_c = (_b = (_a = k[id]) == null ? void 0 : _a.skills.see) == null ? void 0 : _b.box) != null ? _c : 0) < 1, picked = !fresh && !VOICE && !letter(id).inside;
      if (picked) box.append(h("div", "model", picture(shuffle(letter(id).words)[0])));
      else if (fresh || !VOICE) box.append(h("div", "model", glyph(id, shown)));
      else box.append(button("speaker", ICONS.ear, "\u0421\u043E\u043D\u0441\u043E\u0445", () => void say(`name:${id}`)));
      void st.ask(picked ? "ask-letter" : "find", `name:${id}`);
    }
    const voice = skill === "hear" ? "sound" : "name";
    const first = await choose(st, box, shuffle([id, ...others]).map((x) => letterChoice(x, shown, voice)), id);
    st.count(activity, id, skill, first);
    await st.yes(`${voice}:${id}`);
  }
  async function pictureQuestion(st, activity, id, skill) {
    const l = letter(id);
    const met = get().letters;
    const word2 = shuffle(l.words)[0];
    const fair = shuffle(ALPHABET.filter((x) => !x.inside && x.id !== id && !soundsAlike(x.id, id) && hasSound(x.id)));
    const others = [...fair.filter((x) => met[x.id]), ...fair.filter((x) => !met[x.id])].slice(0, choicesFor(met, id, skill) > 2 ? 2 : 1).map((x) => shuffle(x.words)[0]);
    const box = st.clear("quiz");
    box.append(h("div", "model", hasCapital(id) ? glyph(id, "upper") : glyph(id, "lower")));
    void st.ask("first", `sound:${id}`);
    const first = await choose(st, box, shuffle([word2, ...others]).map((w) => ({ key: w, html: picture(w), label: cap(w), say: `word:${w}` })), word2, "pictures");
    st.count(activity, id, skill, first);
    await st.yes(`sound:${id}`, `word:${word2}`);
  }
  async function find(st, id) {
    await question(st, "find", id, "see", "upper");
    if (hasCapital(id)) await question(st, "find", id, "match", "upper");
    if (VOICE || letter(id).inside) await question(st, "find", id, "see", "lower");
    else await pictureQuestion(st, "find", id, "see");
  }
  async function listen(st, id) {
    await question(st, "listen", id, "hear", "lower");
    if (!letter(id).inside) await pictureQuestion(st, "listen", id, "hear");
    else await question(st, "listen", id, "hear", "lower");
  }
  async function review(st, ids) {
    var _a, _b;
    void st.ask("review");
    for (const id of ids) {
      const s = (_b = (_a = get().letters[id]) == null ? void 0 : _a.skills) != null ? _b : {};
      const rank = (x) => {
        var _a2, _b2, _c, _d;
        return ((_b2 = (_a2 = s[x]) == null ? void 0 : _a2.box) != null ? _b2 : 0) * 100 + Math.max(0, ((_d = (_c = s[x]) == null ? void 0 : _c.due) != null ? _d : today()) - today());
      };
      const weak = skillsOf(id).sort((a, b) => rank(a) - rank(b))[0];
      if (weak === "trace") await trace(st, id, ["lower"]);
      else await question(st, "review", id, weak, Math.random() < 0.5 ? "upper" : "lower");
    }
  }

  // src/kids/app/lesson.ts
  var MEDALS = {
    "letter-1": "\u043E\u0434",
    "word-1": "\u043D\u043E\u043C",
    "valley-1": "\u0446\u044D\u0446\u044D\u0433",
    "days-5": "\u043D\u0430\u0440",
    "words-10": "\u04AF\u0437\u044D\u0433",
    "letters-15": "\u043C\u043E\u0434",
    "mastered-5": "\u0443\u0443\u043B",
    "letters-35": "\u044D\u0440\u0432\u044D\u044D\u0445\u044D\u0439"
  };
  var medal = (id) => `<svg viewBox="0 0 100 120" class="medal" aria-hidden="true"><path d="M28 78l-8 38 18-9 12 11 12-11 18 9-8-38z" fill="#d93a6a"/><circle cx="50" cy="48" r="46" fill="#ffc629"/><circle cx="50" cy="48" r="37" fill="#fff7e6"/><svg x="22" y="20" width="56" height="56" viewBox="0 0 100 100">${PICTURES[MEDALS[id]]}</svg></svg>`;
  async function run(st, step2) {
    const met = metLetters(get().letters);
    const own = (ids) => ids.length ? ids : shuffle(met.length >= 3 ? met : VALLEYS[0]).filter(hasCapital);
    switch (step2.kind) {
      case "review":
        return review(st, step2.letters);
      case "meet":
        return meet2(st, step2.letter);
      case "trace":
        return trace(st, step2.letter);
      case "find":
        return find(st, step2.letter);
      case "listen":
        return listen(st, step2.letter);
      case "syllable":
        return syllable(st, step2.syllables);
      case "word": {
        const words = step2.words.length ? step2.words : shuffle(wordsFor(new Set(met.length ? met : VALLEYS[0])));
        return word(st, (words.length ? words : wordsFor(new Set(VALLEYS[0]))).slice(0, 2));
      }
      case "feed":
        return feed(st, own(step2.letters));
      case "pairs":
        return pairs(st, own(step2.letters));
      case "hunt":
        return hunt(st, own(step2.letters));
      case "strips":
        return strips(st);
    }
  }
  function confetti2(on) {
    if (calm()) return;
    const box = h("div", "petals");
    const colours = ["#ffc629", "#d93a6a", "#58b7ec", "#5db56a", "#f2672a"];
    for (let i = 0; i < 26; i++) {
      const p2 = h("i");
      p2.style.cssText = `left:${Math.random() * 100}%;background:${colours[i % 5]};animation-delay:${Math.random() * 0.7}s;animation-duration:${2.2 + Math.random()}s`;
      box.append(p2);
    }
    on.append(box);
    setTimeout(() => box.remove(), 4200);
  }
  var go = (st, box) => st.wait(new Promise((done) => {
    box.append(button("go", ICONS.play, "\u0414\u0430\u0440\u0430\u0430\u0433\u0438\u0439\u043D\u0445", () => {
      sfx.tap();
      done();
    }));
  }));
  async function celebrate(st, metBefore) {
    for (const id of newStickers(get())) {
      update((k) => ({ ...k, stickers: [...k.stickers, id] }));
      const box = st.clear("prize");
      const w = letter(id).words[0];
      box.append(h("div", "sticker big", picture(w) + (hasCapital(id) ? glyph(id, "upper") : glyph(id, "lower"))));
      confetti2(st.el);
      sfx.win();
      st.mood("cheer");
      void st.ask("sticker", `word:${w}`);
      await go(st, box);
    }
    for (const id of newAwards(get())) {
      update((k) => ({ ...k, awards: [...k.awards, id] }));
      const box = st.clear("prize");
      box.append(h("div", "award", medal(id)));
      confetti2(st.el);
      sfx.win();
      void st.ask("award");
      await go(st, box);
    }
    const met = metLetters(get().letters).length;
    for (let n = metBefore + 1; n <= met; n++) {
      const g = gameOpenedAt(n);
      if (!g) continue;
      const box = st.clear("prize");
      box.append(h("div", "award", ICONS[g]));
      sfx.win();
      void st.ask("game");
      await go(st, box);
    }
  }
  function playSteps(root2, steps, _letter, leave, done) {
    const st = new Stage(root2, leave);
    void (async () => {
      const before = metLetters(get().letters).length;
      for (const step2 of steps) {
        await run(st, step2);
        update((k) => ({ ...k, stars: k.stars + 1 }));
      }
      await celebrate(st, before);
      done();
    })();
    return () => st.close();
  }
  function playLesson(root2, leave, home2, again) {
    const st = new Stage(root2, leave);
    const plan = planLesson(get().letters, today(), get().lessons);
    void (async () => {
      var _a, _b;
      const before = metLetters(get().letters).length;
      for (const [i, step2] of plan.steps.entries()) {
        st.progress(i, plan.steps.length);
        await run(st, step2);
        update((k) => ({ ...k, stars: k.stars + 1 }));
      }
      st.progress(plan.steps.length, plan.steps.length);
      update((k) => addTime({ ...k, lessons: k.lessons + 1 }, today(), 0, 1));
      await celebrate(st, before);
      const doneToday = (_b = (_a = get().days.find((d) => d.day === today())) == null ? void 0 : _a.lessons) != null ? _b : 1;
      const box = st.clear("bye");
      box.append(h("div", "sleeper", mascot("sleepy")), h("div", "earned", ICONS.star.repeat(plan.steps.length)));
      const row = h("div", "row");
      row.append(button("go home", ICONS.home, "\u041D\u04AF\u04AF\u0440", () => {
        sfx.tap();
        home2();
      }));
      if (doneToday < 3) row.append(button("go small", ICONS.play, "\u0414\u0430\u0445\u0438\u043D \u0442\u043E\u0433\u043B\u043E\u0445", () => {
        sfx.tap();
        again();
      }));
      box.append(row);
      st.el.classList.add("evening");
      void st.ask("bye", ...doneToday >= 2 ? ["rest"] : []);
    })();
    return () => st.close();
  }

  // src/kids/app/home.ts
  function homeScreen(go2) {
    const k = get();
    const page = h("section", "home-screen", steppe());
    const top = h("header", "bar");
    top.append(
      button("round", ICONS.adults, "\u042D\u0446\u044D\u0433 \u044D\u0445, \u0431\u0430\u0433\u0448", go2.adults),
      h("div", "purse", `${ICONS.star}<b>${k.stars}</b>`),
      button("round", k.settings.muted ? ICONS.mute : ICONS.ear, k.settings.muted ? "\u0414\u0443\u0443 \u0430\u0441\u0430\u0430\u0445" : "\u0414\u0443\u0443 \u0445\u0430\u0430\u0445", go2.mute)
    );
    const pal = button("pal hello", mascot(), "\u0411\u043E\u0442\u0433\u043E", () => {
      replay(pal, "cheer");
      void say("hello", "start");
    });
    setTalker((on) => pal.classList.toggle("talking", on));
    const play = button("start", ICONS.play, "\u0422\u043E\u0433\u043B\u043E\u0445", () => {
      sfx.tap();
      go2.play();
    });
    const hero = h("div", "hero");
    hero.append(pal, play);
    const camp = h("nav", "camp");
    const door = (roof, icon, label, f) => camp.append(button("door", `${ger(roof, icon)}<span>${label}</span>`, label, () => {
      sfx.tap();
      f();
    }));
    door("#58b7ec", DOORS.letters, "\u04AE\u0441\u044D\u0433", go2.letters);
    door("#d93a6a", DOORS.games, "\u0422\u043E\u0433\u043B\u043E\u043E\u043C", go2.games);
    door("#ffc629", DOORS.stickers, "\u041D\u0430\u0430\u043B\u0442", go2.stickers);
    door("#2f9c95", DOORS.spelling, "\u0417\u04E9\u0432 \u0431\u0438\u0447\u044C\u0435", go2.spelling);
    page.append(top, hero, camp);
    return page;
  }
  var screen = (cls, title, voice, back2) => {
    const page = h("section", `screen ${cls}`);
    const top = h("header", "bar");
    top.append(button("round", ICONS.home, "\u041D\u04AF\u04AF\u0440", () => {
      sfx.tap();
      back2();
    }), h("h1", "", title), VOICE ? button("round", ICONS.ear, "\u0414\u0430\u0445\u0438\u043D \u0441\u043E\u043D\u0441\u043E\u0445", () => void say(voice)) : h("i", "gap"));
    page.append(top);
    return page;
  };
  function lettersScreen(back2, open2) {
    const { letters: letters2, settings } = get();
    const page = screen("letters", "\u04AE\u0441\u044D\u0433", "letters", back2);
    const next2 = nextNew(letters2);
    const trail = h("div", "trail");
    VALLEYS.forEach((v, i) => {
      const can = valleyOpen(letters2, i, settings.openAll);
      const row = h("div", `valley v${i}${can ? "" : " far"}`);
      row.append(...v.map((id) => {
        const s = status(letters2, id);
        const b = button(`stone ${s}${id === next2 && can ? " now" : ""}`, `<i style="height:${Math.round(strength(letters2, id) * 100)}%"></i>${glyph(id, hasCapital(id) ? "upper" : "lower")}`, letter(id).upper, () => {
          if (can) {
            sfx.tap();
            open2(id);
            return;
          }
          replay(b, "nudge");
          void say(`name:${id}`, "closed");
        });
        return b;
      }));
      trail.append(row);
    });
    page.append(trail);
    return page;
  }
  function letterScreen(id, back2, start2) {
    const page = screen("letter", letter(id).name, `name:${id}`, back2);
    const met = get().letters;
    const big = button("big-letter", (hasCapital(id) ? glyph(id, "upper") : "") + glyph(id, "lower"), letter(id).upper, () => {
      sfx.pop();
      replay(big, "bounce");
      void say(`name:${id}`, ...canHear(id) ? [`sound:${id}`] : []);
    });
    const row = h("div", "doors");
    const add = (a, icon, label) => row.append(button(`act ${a}`, icon, label, () => {
      sfx.tap();
      start2(a);
    }));
    add("meet", ICONS.eye, "\u04AE\u0441\u044D\u0433\u0442\u044D\u0439 \u0442\u0430\u043D\u0438\u043B\u0446\u0430\u0445");
    add("trace", ICONS.pencil, "\u04AE\u0441\u044D\u0433 \u0431\u0438\u0447\u0438\u0445");
    add("find", ICONS.lens, "\u04AE\u0441\u044D\u0433 \u043E\u043B\u043E\u0445");
    if (canHear(id)) add("listen", ICONS.listen, "\u0421\u043E\u043D\u0441\u043E\u0445");
    if (wordsFor(/* @__PURE__ */ new Set([...metLetters(met), id])).length) add("word", ICONS.blocks, "\u04AE\u0433 \u0443\u0433\u0441\u0440\u0430\u0445");
    page.append(big, row);
    void say(`name:${id}`);
    return page;
  }
  function gamesScreen(back2, start2) {
    const k = get();
    const page = screen("games", "\u0422\u043E\u0433\u043B\u043E\u043E\u043C", "games", back2);
    const open2 = openGames(metLetters(k.letters).length, k.settings.openAll);
    const names2 = { feed: "\u0411\u043E\u0442\u0433\u043E\u0434 \u0430\u043B\u0438\u043C \u04E9\u0433\u04E9\u0445", pairs: "\u0425\u043E\u0441 \u043E\u043B\u043E\u0445", hunt: "\u04AE\u0441\u044D\u0433 \u0445\u0430\u0439\u0445", strips: "\u0417\u0443\u0440\u0430\u0433 \u044D\u0432\u043B\u04AF\u04AF\u043B\u044D\u0445" };
    const row = h("div", "doors");
    row.append(...GAMES.map((g) => {
      const can = open2.includes(g.id);
      const b = button(`act${can ? "" : " closed"}`, ICONS[g.id], names2[g.id], () => {
        if (can) {
          sfx.tap();
          start2(g.id);
        } else {
          replay(b, "nudge");
          void say("closed");
        }
      });
      return b;
    }));
    page.append(row);
    return page;
  }
  function stickersScreen(back2) {
    const k = get();
    const page = screen("stickers", "\u041D\u0430\u0430\u043B\u0442", "stickers", back2);
    const medals = h("div", "medals");
    medals.append(...AWARDS.map((a) => {
      const got = k.awards.includes(a.id);
      const b = button(got ? "got" : "wait", medal(a.id), got ? MEDALS[a.id] : "\u0423\u0434\u0430\u0445\u0433\u04AF\u0439 \u043D\u044D\u044D\u0433\u0434\u044D\u043D\u044D", () => {
        replay(b, got ? "dance" : "nudge");
        if (got) sfx.win();
        else void say("closed");
      });
      return b;
    }));
    const book = h("div", "book");
    book.append(...ALPHABET.map((l) => {
      const got = k.stickers.includes(l.id), w = l.words[0];
      const b = button(`sticker ${got ? "got" : "wait"}`, picture(w) + glyph(l.id, hasCapital(l.id) ? "upper" : "lower"), got ? w : "\u0423\u0434\u0430\u0445\u0433\u04AF\u0439 \u043D\u044D\u044D\u0433\u0434\u044D\u043D\u044D", () => {
        replay(b, got ? "dance" : "nudge");
        if (got) {
          sfx.pop();
          void say(`name:${l.id}`, `word:${w}`);
        } else void say("closed");
      });
      return b;
    }));
    page.append(medals, book);
    return page;
  }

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
    addEventListener("beforeinstallprompt", (e2) => {
      e2.preventDefault();
      waiting = e2;
      show(true);
    });
    addEventListener("appinstalled", () => {
      waiting = null;
      show(false);
    });
    document.addEventListener("click", (e2) => {
      if (!waiting || !e2.target.closest(".install")) return;
      void waiting.prompt();
      waiting = null;
      show(false);
    });
  }

  // src/kids/app/main.ts
  var root = document.getElementById("app");
  var back = () => false;
  var close = () => {
  };
  function open(draw, goBack) {
    close();
    close = () => {
    };
    hush();
    root.className = "";
    back = goBack;
    draw();
    window.scrollTo(0, 0);
  }
  var to = (f) => () => {
    f();
    return true;
  };
  var home = () => open(() => root.replaceChildren(homeScreen({
    play: lesson,
    letters,
    games,
    stickers,
    spelling,
    adults,
    mute: () => {
      update((k) => ({ ...k, settings: { ...k.settings, muted: !k.settings.muted } }));
      setMuted(get().settings.muted);
      home();
      if (!get().settings.muted) void say("hello");
    }
  })), () => false);
  var letters = () => {
    open(() => root.replaceChildren(lettersScreen(home, letter2)), to(home));
    void say("letters");
  };
  var letter2 = (id) => {
    open(() => root.replaceChildren(letterScreen(id, letters, (kind) => {
      const step2 = kind === "word" ? { kind, words: [] } : { kind, letter: id };
      start((s) => playSteps(root, [step2], id, s, () => letter2(id)), () => letter2(id));
    })), to(letters));
  };
  var games = () => {
    open(() => root.replaceChildren(gamesScreen(home, game)), to(home));
    void say("games");
  };
  var game = (kind) => start((s) => playSteps(root, [{ kind, letters: [] }], null, s, games), games);
  var stickers = () => {
    open(() => root.replaceChildren(stickersScreen(home)), to(home));
    void say("stickers");
  };
  var adults = () => open(() => {
    root.replaceChildren();
    mountDashboard(root, home);
  }, to(home));
  function spelling() {
    open(() => {
      const box = document.createElement("div");
      root.replaceChildren(box);
      const g = mountSpelling(box, {
        onExit: home,
        muted: get().settings.muted,
        onMute: (muted2) => update((k) => ({ ...k, settings: { ...k.settings, muted: muted2 } }))
      });
      close = g.close;
      back = () => {
        if (!g.back()) home();
        return true;
      };
    }, () => false);
  }
  function start(begin, after) {
    let shut = () => {
    };
    open(() => {
      shut = begin(() => {
        sfx.tap();
        after();
      });
    }, to(after));
    close = shut;
  }
  var lesson = () => start((s) => playLesson(root, s, home, lesson), home);
  setUpInstall();
  setMuted(get().settings.muted);
  window.mnKidsBack = () => back();
  home();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hush();
  });
  addEventListener("pointerdown", (e2) => {
    if (!e2.target.closest("button")) void say("hello", "start");
  }, { once: true });
})();
//# sourceMappingURL=kids.js.map
