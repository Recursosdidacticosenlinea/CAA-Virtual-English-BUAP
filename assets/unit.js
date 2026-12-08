/* CAA English Practice — shared unit engine.
   Each unit page defines window.UNIT (its content) and loads this file.
   Site settings live in assets/config.js (window.CAA_CONFIG).
   Section IDs follow the series convention: mainsec-0…4 for steps,
   actsec-list / actsec-read / actsec-writ / actsec-spea for the skills. */
(function () {
  "use strict";
  const U = window.UNIT;
  const C = window.CAA_CONFIG || {};
  if (!U) { document.body.textContent = "Unit data is missing."; return; }
  /* Units with a chatbot.js (window.CHATBOT) replace the recorded speaking task with a guided conversation. */
  if (window.CHATBOT && window.CAA_CHAT && U.skills && U.skills.speaking) {
    const B = window.CHATBOT, botName = (B.bot && B.bot.name) || "Mia";
    const acts = U.skills.speaking.activities, k = acts.findIndex(x => x.type === "speak");
    const chat = { type: "chat", title: B.title || "Talk with " + botName, prompt: B.prompt || "Have a conversation with " + botName + ". Answer each question in a complete sentence. Press 🎤 to speak, or type your answer." };
    if (k >= 0) acts[k] = chat; else acts.push(chat);
    U.skills.speaking.intro = B.speakingIntro || "First listen and repeat sentences from the unit. Then have a conversation with " + botName + " and download it for your adviser.";
  }

  /* ---------- helpers ---------- */
  function h(tag, props) {
    const e = document.createElement(tag);
    if (props) for (const k in props) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (let i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(x => add(e, x)); return; }
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = s => esc(s).replace(/&lt;br&gt;/g, "<br>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"')
    .replace(/\s+/g, " ").replace(/\s+([?.!,])/g, "$1").trim().replace(/[.!]+$/, "").trim();
  const strip = s => s.replace(/\*/g, "");
  /* What the voices read: symbols that separate words (/, →, ↔, -, –, …) become a short pause instead of being read aloud,
     and accents from Spanish or French spellings are removed so English voices don't switch language (résumé → resume). */
  const speakable = s => strip(String(s))
    .replace(/\s*(\/|→|↔|⟷|⇄|=|≈|\s-\s|–|—)\s*/g, ", ")
    .replace(/…|\.\.\./g, " ")
    .replace(/[“”"]/g, "")
    .replace(/[éèêë]/g, "e").replace(/[áàâä]/g, "a").replace(/[íìîï]/g, "i").replace(/[óòôö]/g, "o").replace(/[úùûü]/g, "u").replace(/ñ/g, "n")
    .replace(/(,\s*)+/g, ", ").replace(/^\s*,\s*|\s*,\s*$/g, "").trim();
  /* Answers are compared after expanding contractions, so "isn't" = "is not", "I'm" = "I am", "he's" = "he is" or "he has",
     "I'd" = "I would" or "I had". The full forms stay different from each other ("he is" is not "he has").
     Possessive 's (Ana's) is left alone. Unless the activity is strict, commas and the final . ? ! don't count. */
  const PRON = "i|you|he|she|it|we|they|that|this|what|where|who|how|there|here|when|why";
  const AMBIGUOUS = [[new RegExp("\\b(" + PRON + ")'s\\b"), ["is", "has"]], [new RegExp("\\b(" + PRON + ")'d\\b"), ["would", "had"]]];
  const ONES_W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen",
    "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS_W = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numbersToDigits(s) {
    return s.replace(new RegExp("\\b(" + TENS_W.slice(2).join("|") + ")(?: (" + ONES_W.slice(1, 10).join("|") + "))?\\b", "g"),
      (m, t, o) => String(TENS_W.indexOf(t) * 10 + (o ? ONES_W.indexOf(o) : 0)))
      .replace(new RegExp("\\b(" + ONES_W.join("|") + ")\\b", "g"), m => String(ONES_W.indexOf(m)));
  }
  function variants(s, strict) {
    let base = norm(s).replace(/[?.!]+$/, "").trim();
    if (!strict) base = base.replace(/,/g, " ");
    base = numbersToDigits(base.replace(/([a-z])-(?=[a-z])/g, "$1 ")); /* twenty-eight = twenty eight = 28 */
    base = base.replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not")
      .replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will")
      .replace(/\blet's\b/g, "let us");
    let out = [base];
    AMBIGUOUS.forEach(([re, opts]) => {
      for (let guard = 0; guard < 4 && out.some(x => re.test(x)); guard++)
        out = [].concat.apply([], out.map(x => re.test(x) ? opts.map(o => x.replace(re, "$1 " + o)) : [x]));
    });
    return out.map(x => x.replace(/\s+/g, " ").trim());
  }
  const same = (a, b, strict) => { const va = variants(a, strict); return variants(b, strict).some(x => va.indexOf(x) >= 0); };
  /* In rewrite answers the subject can be a pronoun or a name: "He is swimming" = "Beto is swimming",
     "She takes the metro" = "My sister takes the metro". Only one subject may change, it must be at the start of a clause
     (or after a question auxiliary), the other side must be a short noun phrase (1-4 words, no possessive 's, no pronoun),
     and everything else must be identical. */
  const SUBJ = ["i", "you", "he", "she", "it", "we", "they"];
  const AUXQ = ["do", "does", "did", "is", "are", "was", "were", "am", "has", "have", "had", "can", "could", "will", "would", "should", "may", "might", "must", "shall"];
  const WH = ["what", "where", "when", "why", "how", "who", "which", "whose"];
  const CLAUSE = ["and", "but", "when", "while", "if", "that", "because", "so", "or", "then", "although", "until", "before", "after", "as", "unless", "yes", "no", "said", "says", "think", "thinks", "believe", "know", "hope"];
  const NOT_NP = SUBJ.concat(["me", "him", "us", "them"]); /* "my sister", "her cousins" are fine as subjects */
  function subjectSwap(k, t) {
    let i = 0;
    while (i < k.length && i < t.length && k[i] === t[i]) i++;
    let e = 0;
    while (e < k.length - i && e < t.length - i && k[k.length - 1 - e] === t[t.length - 1 - e]) e++;
    const a = k.slice(i, k.length - e), b = t.slice(i, t.length - e);
    if (!a.length || !b.length) return false;
    const p1 = a.length === 1 && SUBJ.indexOf(a[0]) >= 0 ? a[0] : b.length === 1 && SUBJ.indexOf(b[0]) >= 0 ? b[0] : null;
    const pron = p1 === null ? null : (p1 === a[0] && a.length === 1 ? b : a);
    if (!pron || pron.length > 4 || pron.some(w => NOT_NP.indexOf(w) >= 0 || /'s$|s'$/.test(w))) return false;
    /* keep the verb agreement right: he / she / it = one person or thing; they = a plural or "X and Y"; I / you / we never change */
    const plural = pron.indexOf("and") >= 0 || /s$/.test(pron[pron.length - 1]);
    if (p1 === "they" ? !plural : (p1 === "he" || p1 === "she" || p1 === "it") ? pron.indexOf("and") >= 0 : true) return false;
    const before = k.slice(0, i);
    const start = before.length === 0 || CLAUSE.indexOf(before[before.length - 1]) >= 0
      || (before.length === 1 && AUXQ.indexOf(before[0]) >= 0)
      || (before.length >= 2 && WH.indexOf(before[0]) >= 0 && AUXQ.indexOf(before[before.length - 1]) >= 0 && before.length <= 3);
    return start;
  }
  function sameAnswer(key, answer, strict) {
    if (same(key, answer, strict)) return true;
    const vk = variants(key, strict).map(x => x.split(" ")), va = [];
    variants(answer, strict).forEach(x => { /* "Beto's swimming" = "Beto is swimming" (only for the first word) */
      const w = x.split(" "); va.push(w);
      if (/^[a-z\u00e0-\u00ff]+'s$/.test(w[0])) ["is", "has"].forEach(v => va.push([w[0].slice(0, -2), v].concat(w.slice(1))));
    });
    return vk.some(k => va.some(t => subjectSwap(k, t)));
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function shuffleNotSame(arr) {
    if (arr.length < 2) return arr.slice();
    let a; let tries = 0;
    do { a = shuffle(arr); tries++; } while (tries < 10 && a.join("\u0000") === arr.join("\u0000"));
    return a;
  }

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = "caa:" + U.slug;
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  state.visited = state.visited || {}; state.done = state.done || {}; state.self = state.self || {};
  state.drafts = state.drafts || {}; state.warm = state.warm || [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } }

  /* ---------- read aloud ----------
     Each speaker gets a woman's or a man's voice. Gender comes from U.speakers ({ "Name": "f" | "m" }),
     then from the SPEAKERS list below, then from titles (Mr., Mrs., Aunt…). The best-sounding
     voice of that gender on the device is used (natural / neural / Google voices first). */
  const SPEAKERS = {
    f: ["Sofía", "Valeria", "Jimena", "Valentina", "Dr. Ana", "Aunt Rosa", "Mariana", "Sara", "Host", "Andrea", "Claire", "Lucía",
      "Girl", "Woman", "Mia", "Carla", "Fernanda", "Majo", "Brenda", "Rocío", "Interviewer", "Mónica", "Iris", "Lupita", "Tania",
      "Brisa", "Lin", "Paulina", "Teacher", "Grandma", "Camila", "Daniela", "Agent", "Renata", "Ximena"],
    m: ["Daniel", "Iván", "Luis", "Omar", "Rafa", "Javier", "Pablo", "Kenji", "Marcos", "Leo", "Chef Leo", "Man", "Beto", "Rodrigo",
      "Óscar", "Ale", "Andrés", "Grandpa", "Joel", "Mateo", "Nico", "Alan", "Ernesto", "Kevin", "Dani", "Pedro", "Toño", "Gabriel",
      "Hugo", "Cook", "Dad", "Iker", "Diego", "Emilio", "Paco", "Tomás", "Student"]
  };
  function genderOf(who, i) {
    const own = U.speakers && U.speakers[who];
    if (own) return own;
    if (SPEAKERS.f.indexOf(who) >= 0) return "f";
    if (SPEAKERS.m.indexOf(who) >= 0) return "m";
    if (/^(Mrs|Ms|Miss|Aunt|Grandma|Mom|Mother|Doña)\b/i.test(who)) return "f";
    if (/^(Mr|Uncle|Grandpa|Dad|Father|Don)\b/i.test(who)) return "m";
    return i % 2 ? "m" : "f"; /* A / B and unknown names alternate */
  }
  /* Voices that sound strange in a dialogue: sound effects, old robotic voices and child voices (Edge "Ana", "Maisie"). */
  const NOVELTY = /bad news|bahh|bells|boing|bubbles|cellos|wobble|good news|jester|junior|organ|superstar|trinoids|whisper|zarvox|grandma|grandpa|albert|fred|ralph|kathy|hysterical|deranged|pipe organ|princess|\bana\b|maisie|child|kid/i;
  /* macOS "Eloquence" voices work but sound robotic: only used when nothing better exists. */
  const ROBOTIC = /\b(eddy|flo|reed|rocko|sandy|shelley)\b|microsoft (david|zira|mark|hazel|george|susan)\b(?!.*natural)/i;
  const FEMALE = /female|samantha|\bava\b|allison|susan|zo[eë]|karen|moira|tessa|serena|victoria|\bflo\b|sandy|shelley|aria|jenny|michelle|emma|sonia|libby|natasha|clara|nicole|joanna|salli|kimberly|\bivy\b|kendra|catherine|nancy|\bjane\b|ashley|amber|\bcora\b|elizabeth|heather|hazel|zira|linda|fiona|veena|tara|isha|martha|emily|olivia|\bruth\b|google us english/i;
  const MALE = /\bmale\b|\balex\b|daniel|\btom\b|aaron|arthur|\bguy\b|davis|andrew|brian|christopher|\beric\b|roger|ryan|thomas|eddy|reed|rocko|david|\bmark\b|george|james|oliver|rishi|\baman\b|\blee\b|gordon|evan|nathan|jason|tony|william|liam|matthew|justin|joey|kevin|steffan|brandon|christopher/i;
  function quality(v) {
    let s = 0;
    if (/natural|neural|online|premium|enhanced|siri/i.test(v.name)) s += 100;
    if (/google/i.test(v.name)) s += 50;
    if (/en[-_]US/i.test(v.lang)) s += 20; else if (/en[-_](GB|CA|AU|IE)/i.test(v.lang)) s += 10;
    if (ROBOTIC.test(v.name)) s -= 60;
    return s;
  }
  const TTS = {
    ok: "speechSynthesis" in window,
    voices: { f: [], m: [], any: [] }, rate: 0.95,
    init() {
      if (!this.ok) return;
      const load = () => {
        const en = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name))
          .sort((a, b) => quality(b) - quality(a));
        this.voices = {
          f: en.filter(v => FEMALE.test(v.name)),
          m: en.filter(v => !FEMALE.test(v.name) && MALE.test(v.name)),
          any: en
        };
      };
      load(); speechSynthesis.addEventListener("voiceschanged", load);
    },
    /* k = how many speakers of this gender came before, so two women get two different voices when possible */
    /* Every speaker in a dialogue gets a different voice: first unused voices of their gender, then unused voices
       whose gender is unknown (Android names voices only by country), and only if the device has nothing left,
       a voice already used with a slightly different pitch. */
    pick(g, k, used) {
      const own = this.voices[g];
      const neutral = this.voices.any.filter(v => this.voices.f.indexOf(v) < 0 && this.voices.m.indexOf(v) < 0);
      const fresh = own.concat(neutral).find(v => !used.has(v.name));
      if (fresh) { used.add(fresh.name); return { voice: fresh, pitch: own.indexOf(fresh) >= 0 ? 1 : (g === "m" ? 0.95 : 1.05) }; }
      const pool = own.length ? own : this.voices.any;
      if (!pool.length) return { voice: null, pitch: g === "m" ? 0.92 : 1.08 };
      const round = Math.floor(k / pool.length) + 1;
      return { voice: pool[k % pool.length], pitch: g === "m" ? 1 - 0.08 * round : 1 + 0.08 * round };
    },
    /* cast is built from castLines (the whole dialogue) so a speaker keeps the same voice when one line is played alone */
    play(lines, onEnd, castLines) {
      if (!this.ok) { if (onEnd) onEnd(); return; }
      speechSynthesis.cancel();
      const cast = {}, count = { f: 0, m: 0 }, used = new Set();
      (castLines || lines).forEach(l => {
        const w = l.who || "";
        if (cast[w]) return;
        const g = w ? genderOf(w, Object.keys(cast).length) : "f";
        cast[w] = this.pick(g, count[g]++, used);
      });
      this.queue = lines.map((l, i) => {
        const u = new SpeechSynthesisUtterance(speakable(l.line));
        const c = cast[l.who || ""] || this.pick("f", 0, new Set());
        u.lang = c.voice ? c.voice.lang : "en-US"; u.rate = this.rate; u.pitch = c.pitch;
        if (c.voice) u.voice = c.voice;
        if (i === lines.length - 1 && onEnd) { let done = false; u.onend = u.onerror = () => { if (!done) { done = true; onEnd(); } }; }
        speechSynthesis.speak(u);
        return u; /* kept in this.queue: Chrome may skip onend if the utterance is garbage-collected */
      });
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  };
  TTS.init();

  /* ---------- browser detection (for the advice banner) ---------- */
  const UA = navigator.userAgent;
  const IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  const BROWSER = /Edg(e|A|iOS)?\//.test(UA) ? "edge" : /OPR\/|Opera/.test(UA) ? "opera" : /Firefox\/|FxiOS/.test(UA) ? "firefox"
    : /SamsungBrowser/.test(UA) ? "samsung" : /CriOS/.test(UA) ? "chrome" : /Chrome\//.test(UA) ? "chrome" : /Safari\//.test(UA) ? "safari" : "other";
  const GOOD_BROWSER = (BROWSER === "chrome" || BROWSER === "edge") && !IOS;

  function player(lines, audioSrc) {
    if (audioSrc) return h("div", { class: "player" }, h("audio", { controls: true, preload: "none", src: audioSrc }));
    if (!TTS.ok) return h("p", { class: "note" }, "Your browser can't read aloud. Open the transcript below and read it.");
    let slow = false;
    const status = h("span", { class: "note", "aria-live": "polite" });
    const play = h("button", { class: "btn primary", type: "button", onclick() {
      TTS.rate = slow ? 0.75 : 0.95; status.textContent = "Playing…";
      TTS.play(lines, () => { status.textContent = ""; });
    } }, "▶ Play");
    const speed = h("button", { class: "btn", type: "button", "aria-pressed": "false", onclick() {
      slow = !slow; speed.setAttribute("aria-pressed", String(slow)); speed.textContent = slow ? "Speed: slow" : "Speed: normal";
    } }, "Speed: normal");
    const stop = h("button", { class: "btn", type: "button", onclick() { TTS.stop(); status.textContent = ""; } }, "■ Stop");
    return h("div", { class: "stack", style: "gap:6px" }, h("div", { class: "player" }, play, speed, stop, status),
      h("p", { class: "note" }, "Tip: the voices sound most natural in Google Chrome or Microsoft Edge."));
  }
  function dialogue(lines) {
    return h("div", { class: "dialogue" }, lines.map(l => h("div", { class: "line" },
      l.who ? h("span", { class: "who" }, l.who) : h("span"), h("span", { html: md(l.line) }))));
  }

  /* ---------- progress ---------- */
  const STEPS = ["Presentation", "Objectives", "Explanation", "Practice", "Self-assessment"];
  const SKILLS = [
    { key: "listening", id: "actsec-list", name: "Listening" },
    { key: "reading", id: "actsec-read", name: "Reading" },
    { key: "writing", id: "actsec-writ", name: "Writing" },
    { key: "speaking", id: "actsec-spea", name: "Speaking" }
  ];
  const allActs = [];
  SKILLS.forEach(s => ((U.skills[s.key] || {}).activities || []).forEach((a, i) => allActs.push(s.key + "-" + i)));
  let refreshSkillCounts = () => {};
  function markDone(id, score, total) {
    state.done[id] = { score: score, total: total }; save(); updateProgress(); refreshSkillCounts();
  }
  function updateProgress() {
    const totalUnits = STEPS.length + allActs.length + 1;
    let got = STEPS.filter((s, i) => state.visited[i]).length;
    got += allActs.filter(id => state.done[id]).length;
    if (U.selfAssessment.every((x, i) => state.self[i])) got += 1;
    const pct = Math.round(got / totalUnits * 100);
    barFill.style.width = pct + "%"; barText.textContent = pct + "% complete";
    stepBtns.forEach((b, i) => b.classList.toggle("done", !!state.visited[i] && i !== current));
  }

  /* ---------- layout ---------- */
  const barFill = h("span");
  const barText = h("span");
  const top = h("header", { class: "topbar" }, h("div", { class: "wrap" },
    h("a", { class: "back", href: C.homeUrl || "../" }, "← All units"),
    h("span", { class: "unit-name" }, U.title),
    h("span", { class: "lvl" }, U.level),
    h("div", { class: "progress" }, h("div", { class: "bar", role: "presentation" }, barFill), barText)
  ));
  const stepNav = h("nav", { class: "steps", role: "tablist", "aria-label": "Unit steps" });
  const stepBtns = STEPS.map((name, i) => {
    const b = h("button", { class: "step-btn", type: "button", role: "tab", id: "mainbtn-" + i, "aria-controls": "mainsec-" + i, "aria-selected": "false", onclick: () => show(i) },
      h("span", { class: "n" }, i + 1), name);
    stepNav.append(b); return b;
  });
  const main = h("main", { class: "wrap" });
  const panels = STEPS.map((name, i) => h("section", { class: "panel", id: "mainsec-" + i, role: "tabpanel", "aria-labelledby": "mainbtn-" + i, hidden: true }));
  /* Students work alone, so tell them early if their browser will cause problems with audio or the microphone. */
  let browserNote = null;
  if (!GOOD_BROWSER) {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem("caa:browserNote") === "1"; } catch (e) { /* ignore */ }
    if (!dismissed) browserNote = h("div", { class: "wrap" }, h("div", { class: "browser-note", role: "note" },
      h("div", null,
        h("strong", null, "For the best experience, open this site in Google Chrome or Microsoft Edge."),
        h("p", null, IOS ? "On iPhone and iPad, the audio works, but speaking practice may not. Use a computer or an Android phone with Chrome if you can."
          : "In this browser, the voices may sound strange and speaking practice may not work."),
        h("p", { class: "es" }, "Para escuchar bien los audios y practicar con el micrófono, abre este sitio en Google Chrome o Microsoft Edge.")),
      h("button", { class: "btn", type: "button", "aria-label": "Close", onclick() {
        try { sessionStorage.setItem("caa:browserNote", "1"); } catch (e) { /* ignore */ }
        browserNote.remove();
      } }, "✕")));
  }
  document.body.append(top);
  if (browserNote) document.body.append(browserNote);
  document.body.append(h("div", { class: "wrap" }, stepNav), main);
  panels.forEach(p => main.append(p));

  let current = 0;
  function show(i) {
    current = i; TTS.stop();
    panels.forEach((p, j) => { p.hidden = j !== i; stepBtns[j].setAttribute("aria-selected", String(j === i)); });
    state.visited[i] = true; state.step = i; save(); updateProgress();
    stepBtns[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function nextBtn(i) {
    if (i >= STEPS.length - 1) return null;
    return h("div", { class: "next-row" }, h("button", { class: "btn primary", type: "button", onclick: () => show(i + 1) }, "Next: " + STEPS[i + 1] + " →"));
  }

  /* ---------- activities ---------- */
  const TYPE_LABEL = { match: "Match", sort: "Sort", gap: "Complete", tiles: "Put in order", rewrite: "Rewrite", tf: "True or false", write: "Write", speak: "Speak", repeat: "Listen and repeat", chat: "Conversation" };
  function activity(a, id, label) {
    const card = h("article", { class: "card activity", id: "act-" + id });
    card.append(h("div", { class: "activity-head" }, h("h3", { html: md(a.title) }), h("span", { class: "tag" }, label + " · " + (TYPE_LABEL[a.type] || ""))));
    if (a.prompt) card.append(h("p", { class: "muted", html: md(a.prompt) }));
    const fmt = formatHint(a);
    if (fmt) card.append(h("p", { class: "format-hint", html: md(fmt) }));
    const fb = h("div", { class: "feedback", "aria-live": "polite" });
    const ctx = { id: id, fb: fb, result(score, total) {
      fb.className = "feedback " + (score === total ? "ok" : "part");
      fb.textContent = score === total ? "Excellent! " + score + "/" + total + " correct." : score + "/" + total + " correct. Check the red answers and try again.";
      if (id !== "check") markDone(id, score, total);
    } };
    const body = (BUILD[a.type] || (() => h("p", null, "Unknown activity type: " + a.type)))(a, ctx);
    card.append(body, fb);
    return card;
  }
  /* Exact answer format, worked out from the answer key so the instructions always match the checking. */
  function formatHint(a) {
    const contr = /'|\bnot\b|\b(am|is|are|was|were|will|would|have|has|had|do|does|did)\b/i;
    const tail = a.strict ? " Punctuation counts here: use commas where needed." : " Capital letters and the final punctuation don't matter.";
    if (a.type === "gap") {
      const blanks = a.items.join(" ").match(/\[\[(.+?)\]\]/g) || [];
      const answers = blanks.map(b => b.slice(2, -2).split("|"));
      const words = answers.map(alts => Math.min.apply(null, alts.map(x => x.trim().split(/\s+/).length)));
      const max = Math.max.apply(null, words.concat([1]));
      const anyContr = answers.some(alts => alts.some(x => contr.test(x)));
      let t = max === 1 ? "✍️ Write **one word** in each blank." : "✍️ Write **up to " + max + " words** in each blank.";
      if (anyContr) t += " Short forms (*isn't, I'll*) and full forms (*is not, I will*) are both correct.";
      if (answers.some(alts => alts.some(x => /\d/.test(x)))) t += " Write numbers in digits (*28*) or in words (*twenty-eight*).";
      return t + tail;
    }
    if (a.type === "rewrite") {
      const first = a.items.map(it => it.a[0]);
      const long = first.filter(x => x.trim().split(/\s+/).length > 3).length > first.length / 2;
      let t = long ? "✍️ Write the **complete sentence**." : "✍️ Write a **short answer**.";
      t += " Short forms (*isn't, I'm*) and full forms (*is not, I am*) are both correct.";
      return t + tail;
    }
    return "";
  }
  function controls(onCheck, onReset, extra) {
    return h("div", { class: "row" },
      h("button", { class: "btn primary", type: "button", onclick: onCheck }, "Check answers"),
      h("button", { class: "btn", type: "button", onclick: onReset }, "Try again"), extra || null);
  }

  const BUILD = {
    match(a, ctx) {
      const lefts = a.pairs.map((p, i) => ({ t: p[0], i: i }));
      const rights = shuffleNotSame(a.pairs.map((p, i) => ({ t: p[1], i: i })));
      const map = {}; let sel = null;
      const wrap = h("div", { class: "match" });
      const L = h("div", { class: "col" }), R = h("div", { class: "col" });
      const lb = lefts.map(l => h("button", { type: "button", onclick: () => clickL(l.i) }));
      const rb = rights.map(r => h("button", { type: "button", "data-i": r.i, onclick: () => clickR(r.i) }));
      function draw() {
        const order = Object.keys(map).map(Number);
        lefts.forEach((l, k) => { const b = lb[k]; b.className = (sel === l.i ? "sel" : "") + (l.i in map ? " paired" : "");
          b.innerHTML = (l.i in map ? '<span class="pairno">' + (order.indexOf(l.i) + 1) + "</span>" : "") + md(l.t); });
        rights.forEach((r, k) => { const b = rb[k]; const owner = order.find(x => map[x] === r.i);
          b.className = owner != null ? "paired" : "";
          b.innerHTML = (owner != null ? '<span class="pairno">' + (order.indexOf(owner) + 1) + "</span>" : "") + md(r.t); });
      }
      function clickL(i) { if (i in map) { delete map[i]; sel = null; } else sel = sel === i ? null : i; draw(); }
      function clickR(i) {
        const owner = Object.keys(map).map(Number).find(x => map[x] === i);
        if (owner != null) { delete map[owner]; draw(); return; }
        if (sel == null) { ctx.fb.className = "feedback part"; ctx.fb.textContent = "First choose an item on the left."; return; }
        map[sel] = i; sel = null; ctx.fb.textContent = ""; draw();
      }
      lb.forEach(b => L.append(b)); rb.forEach(b => R.append(b)); wrap.append(L, R); draw();
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Choose an item on the left, then its match on the right. Choose a pair again to undo."), wrap,
        controls(() => {
          let s = 0; lefts.forEach((l, k) => { const ok = map[l.i] === l.i; if (ok) s++; lb[k].classList.toggle("is-right", ok); lb[k].classList.toggle("is-wrong", !ok); });
          ctx.result(s, lefts.length);
        }, () => { for (const k in map) delete map[k]; sel = null; lb.forEach(b => b.classList.remove("is-right", "is-wrong")); draw(); ctx.fb.textContent = ""; }));
    },

    sort(a, ctx) {
      let sel = null;
      const pool = h("div", { class: "pool", "aria-label": "Items to sort" });
      const chips = a.items.map((it, i) => {
        const c = h("span", { class: "chipitem", draggable: "true", tabindex: "0", role: "button", "data-i": i, html: md(it.text) });
        c.addEventListener("click", e => { e.stopPropagation(); select(c); });
        c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c); } });
        c.addEventListener("dragstart", e => { sel = c; e.dataTransfer.setData("text/plain", String(i)); });
        return c;
      });
      function select(c) { if (sel) sel.classList.remove("sel"); sel = sel === c ? null : c; if (sel) sel.classList.add("sel"); }
      function drop(target) { if (!sel) return; sel.classList.remove("sel", "is-right", "is-wrong"); target.append(sel); sel = null; }
      function zone(el, target) {
        el.addEventListener("click", () => drop(target));
        el.addEventListener("dragover", e => { e.preventDefault(); el.classList.add("over"); });
        el.addEventListener("dragleave", () => el.classList.remove("over"));
        el.addEventListener("drop", e => { e.preventDefault(); el.classList.remove("over"); drop(target); });
      }
      zone(pool, pool);
      const bins = a.bins.map((name, b) => { const items = h("div", { class: "items" }); const el = h("div", { class: "bin", "data-b": b, tabindex: "0" }, h("h4", { html: md(name) }), items);
        el.addEventListener("keydown", e => { if (e.key === "Enter") drop(items); }); zone(el, items); el._items = items; return el; });
      function reset() { shuffle(chips).forEach(c => { c.classList.remove("sel", "is-right", "is-wrong"); pool.append(c); }); sel = null; ctx.fb.textContent = ""; }
      reset();
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Drag each card to a box, or tap a card and then tap the box."), pool, h("div", { class: "bins" }, bins),
        controls(() => {
          let s = 0; chips.forEach(c => { const binEl = c.closest(".bin"); const ok = binEl && Number(binEl.dataset.b) === a.items[c.dataset.i].bin;
            if (ok) s++; c.classList.toggle("is-right", !!ok); c.classList.toggle("is-wrong", !ok); });
          ctx.result(s, chips.length);
        }, reset));
    },

    gap(a, ctx) {
      const inputs = [];
      const ol = h("ol", { class: "gaps" }, a.items.map(line => {
        const li = h("li");
        line.split(/\[\[(.+?)\]\]/).forEach((part, k) => {
          if (k % 2 === 0) { if (part) li.append(h("span", { html: md(part) })); return; }
          const ans = part.split("|");
          const inp = h("input", { class: "gap", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Answer " + (inputs.length + 1) });
          inp.style.width = Math.max(5, Math.max.apply(null, ans.map(x => x.length)) + 2) + "ch";
          inp._ans = ans; inputs.push(inp); li.append(inp);
        });
        return li;
      }));
      const bank = a.bank ? h("div", { class: "bank", "aria-label": "Word bank" }, shuffle(a.bank === true ? inputs.map(i => i._ans[0]) : a.bank).map(w => h("span", null, w))) : null;
      const show = h("button", { class: "btn", type: "button", hidden: true, onclick() { inputs.forEach(i => { if (!i.classList.contains("is-right")) { i.value = i._ans[0]; i.classList.remove("is-wrong"); } }); } }, "Show answers");
      return h("div", { class: "stack" }, bank, ol, controls(() => {
        let s = 0; inputs.forEach(i => { const ok = i._ans.some(x => same(x, i.value, a.strict)); if (ok) s++; i.classList.toggle("is-right", ok); i.classList.toggle("is-wrong", !ok); });
        show.hidden = false; ctx.result(s, inputs.length);
      }, () => { inputs.forEach(i => { i.value = ""; i.classList.remove("is-right", "is-wrong"); }); show.hidden = true; ctx.fb.textContent = ""; }, show));
    },

    tiles(a, ctx) {
      const rows = a.items.map(it => {
        const words = it.a.split(" ");
        const line = h("div", { class: "answer-line", "aria-label": "Your sentence" });
        const bank = h("div", { class: "tile-bank" });
        const sol = h("div", { class: "solution", hidden: true });
        const tiles = shuffleNotSame(words).map(w => h("button", { class: "tile", type: "button", onclick(e) {
          const t = e.currentTarget; (t.parentNode === bank ? line : bank).append(t); row.classList.remove("is-right", "is-wrong"); sol.hidden = true;
        } }, w));
        tiles.forEach(t => bank.append(t));
        const row = h("div", { class: "tiles-item" }, it.hint ? h("span", { class: "hint", html: md(it.hint) }) : null, line, bank, sol);
        return { row: row, line: line, bank: bank, tiles: tiles, it: it, sol: sol };
      });
      return h("div", { class: "stack" }, h("p", { class: "hint" }, "Tap the words in the right order. Tap a word again to send it back."), rows.map(r => r.row), controls(() => {
        let s = 0; rows.forEach(r => {
          const got = [...r.line.children].map(t => t.textContent).join(" ");
          const ok = [r.it.a].concat(r.it.alt || []).some(x => same(x, got)) && r.bank.children.length === 0;
          if (ok) s++; r.row.classList.toggle("is-right", ok); r.row.classList.toggle("is-wrong", !ok);
          r.sol.hidden = ok; r.sol.textContent = ok ? "" : "Answer: " + r.it.a;
        });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { shuffleNotSame(r.tiles).forEach(t => r.bank.append(t)); r.row.classList.remove("is-right", "is-wrong"); r.sol.hidden = true; }); ctx.fb.textContent = ""; }));
    },

    rewrite(a, ctx) {
      const rows = a.items.map((it, i) => {
        const inp = h("input", { type: "text", autocomplete: "off", spellcheck: "false", "aria-label": "Your answer for sentence " + (i + 1) });
        const sol = h("div", { class: "solution", hidden: true });
        return { el: h("div", { class: "rw" }, h("span", { class: "q", html: (i + 1) + ". " + md(it.q) }), it.hint ? h("span", { class: "hint", html: md(it.hint) }) : null, inp, sol), inp: inp, sol: sol, it: it };
      });
      return h("div", { class: "stack" }, rows.map(r => r.el), controls(() => {
        let s = 0; rows.forEach(r => { const ok = r.it.a.some(x => sameAnswer(x, r.inp.value, a.strict)); if (ok) s++;
          r.inp.classList.toggle("is-right", ok); r.inp.classList.toggle("is-wrong", !ok); r.sol.hidden = ok; r.sol.textContent = "Answer: " + r.it.a[0]; });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { r.inp.value = ""; r.inp.classList.remove("is-right", "is-wrong"); r.sol.hidden = true; }); ctx.fb.textContent = ""; }));
    },

    tf(a, ctx) {
      const rows = a.items.map(it => {
        let val = null;
        const opts = [true, false].map(v => h("button", { type: "button", "aria-pressed": "false", onclick() { val = v; opts.forEach(o => o.setAttribute("aria-pressed", String(o === this))); row.classList.remove("is-right", "is-wrong"); } }, v ? "True" : "False"));
        const row = h("div", { class: "tf" }, h("span", { html: md(it.s) }), h("div", { class: "opts" }, opts));
        return { row: row, get: () => val, it: it, opts: opts };
      });
      return h("div", { class: "stack" }, h("div", null, rows.map(r => r.row)), controls(() => {
        let s = 0; rows.forEach(r => { const ok = r.get() === r.it.a; if (ok) s++; r.row.classList.toggle("is-right", ok); r.row.classList.toggle("is-wrong", !ok); });
        ctx.result(s, rows.length);
      }, () => { rows.forEach(r => { r.opts.forEach(o => o.setAttribute("aria-pressed", "false")); r.row.classList.remove("is-right", "is-wrong"); }); ctx.fb.textContent = ""; }));
    },

    write(a, ctx) {
      const ta = h("textarea", { class: "write", id: "write-" + ctx.id, "aria-label": "Your text", placeholder: "Write your text here…" });
      ta.value = state.drafts[ctx.id] || "";
      const counter = h("span", { class: "counter" });
      const words = () => (ta.value.trim().match(/\S+/g) || []).length;
      function count() { const n = words(); counter.textContent = n + " words" + (a.minWords ? " · aim for " + a.minWords + "–" + (a.maxWords || a.minWords + 30) : ""); }
      ta.addEventListener("input", () => { state.drafts[ctx.id] = ta.value; save(); count(); }); count();
      const bank = a.bank ? h("div", { class: "stack" }, h("span", { class: "hint" }, "Useful language (tap to add):"),
        h("div", { class: "pick" }, a.bank.map(w => h("button", { type: "button", onclick() {
          const s = ta.selectionStart || ta.value.length; const pre = ta.value.slice(0, s); const sep = pre && !/\s$/.test(pre) ? " " : "";
          ta.value = pre + sep + w + " " + ta.value.slice(s); ta.focus(); ta.dispatchEvent(new Event("input"));
        } }, w)))) : null;
      const checklist = a.checklist ? h("div", { class: "stack" }, h("strong", null, "Before you send, check:"),
        h("ul", { class: "checklist" }, a.checklist.map((c, i) => h("li", null, h("label", null, h("input", { type: "checkbox", id: "chk-" + ctx.id + "-" + i }), h("span", { html: md(c) })))))) : null;
      const grader = autoGrader(a, ctx, () => ta.value);
      const name = h("input", { type: "text", id: "name-" + ctx.id, autocomplete: "name" });
      const group = h("input", { type: "text", id: "group-" + ctx.id, placeholder: "e.g. 412" });
      try { name.value = localStorage.getItem("caa:name") || ""; group.value = localStorage.getItem("caa:group") || ""; } catch (e) { /* ignore */ }
      const msg = h("span", { class: "note", "aria-live": "polite" });
      const endpoint = C.writingEndpoint;
      function text() { return "Name: " + name.value + "\nGroup: " + group.value + "\nUnit: " + U.title + "\nTask: " + strip(a.title) + (grader && grader.score() != null ? "\nAutomatic check: " + grader.score() + "/100" : "") + "\n\n" + ta.value.trim(); }
      function ready() {
        if (!name.value.trim() || !group.value.trim()) { msg.textContent = "Write your name and group first."; return false; }
        if (a.minWords && words() < a.minWords) { msg.textContent = "Your text has " + words() + " words. Write at least " + a.minWords + "."; return false; }
        try { localStorage.setItem("caa:name", name.value.trim()); localStorage.setItem("caa:group", group.value.trim()); } catch (e) { /* ignore */ }
        return true;
      }
      const send = endpoint ? h("button", { class: "btn primary", type: "button", onclick() {
        if (!ready()) return;
        send.disabled = true; msg.textContent = "Sending…";
        fetch(endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ date: new Date().toISOString(), name: name.value.trim(), group: group.value.trim(), unit: U.title, level: U.level, task: strip(a.title), words: words(), score: grader ? grader.score() : null, text: ta.value.trim() }) })
          .then(() => { msg.textContent = "Sent! Your adviser will receive your text."; markDone(ctx.id, 1, 1); })
          .catch(() => { msg.textContent = "Your text was not sent. Check your internet connection and try again, or download it."; })
          .finally(() => { send.disabled = false; });
      } }, "Send to my adviser") : null;
      return h("div", { class: "stack" },
        a.model ? h("div", { class: "model" }, h("div", { class: "eyebrow" }, "Model text"), h("p", { html: md(a.model) })) : null,
        bank, ta, counter, grader ? grader.el : null, checklist,
        h("div", { class: "fields" }, h("label", { class: "field", for: name.id }, "Your name", name), h("label", { class: "field", for: group.id }, "Group", group)),
        h("div", { class: "row" }, send,
          h("button", { class: endpoint ? "btn" : "btn primary", type: "button", onclick() { if (!ready()) return; download(text(), U.slug + "-writing.txt"); msg.textContent = endpoint ? "Downloaded." : "Downloaded. Give this file to your adviser."; if (!endpoint) markDone(ctx.id, 1, 1); } }, "Download my text"),
          h("button", { class: "btn", type: "button", onclick() { copyText(text(), msg); } }, "Copy"), msg),
        endpoint ? null : h("p", { class: "note" }, "Online sending is not set up yet. Download your text and give it to your adviser."));
    },

    /* Listen to a sentence, say it, and get a score from the browser's speech recognition.
       The score is the share of the sentence's words the browser understood, in order. */
    repeat(a, ctx) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      state.rep = state.rep || {};
      const best = state.rep[ctx.id] = state.rep[ctx.id] || {};
      const PASS = 70;
      let busy = null;
      const rows = a.items.map((text, i) => {
        const words = text.split(/\s+/).map(w => h("span", { class: "rp-w" }, w));
        const heard = h("p", { class: "note", "aria-live": "polite" });
        const badge = h("span", { class: "rp-score", hidden: true });
        const listen = (rate) => { TTS.rate = rate; TTS.play([{ line: text }]); TTS.rate = 0.95; };
        const say = SR ? h("button", { class: "btn primary", type: "button", onclick() { start(i); } }, "🎤 Say it") : null;
        const el = h("li", { class: "rp-item" },
          h("div", { class: "rp-text" }, words, badge),
          h("div", { class: "row" },
            TTS.ok ? h("button", { class: "btn", type: "button", onclick: () => listen(0.9) }, "🔊 Listen") : null,
            TTS.ok ? h("button", { class: "btn", type: "button", onclick: () => listen(0.6) }, "🐢 Slow") : null, say),
          heard);
        return { text: text, words: words, heard: heard, badge: badge, say: say, el: el };
      });
      function show(r, pct, marks) {
        r.badge.hidden = false;
        r.badge.textContent = pct + "%";
        r.badge.className = "rp-score " + (pct >= 90 ? "top" : pct >= PASS ? "ok" : "low");
        if (marks) r.words.forEach((w, k) => { w.className = "rp-w " + (marks[k] ? "hit" : "miss"); });
      }
      function finish() {
        const done = rows.filter((r, i) => best[i] != null).length;
        if (done < rows.length) return;
        const passed = rows.filter((r, i) => best[i] >= PASS).length;
        ctx.fb.className = "feedback " + (passed === rows.length ? "ok" : "part");
        ctx.fb.textContent = passed === rows.length
          ? "Excellent! You said all " + rows.length + " sentences clearly."
          : "You passed " + passed + " of " + rows.length + " sentences (" + PASS + "% or more). Listen again and repeat the red words.";
        markDone(ctx.id, passed, rows.length);
      }
      function start(i) {
        const r = rows[i];
        if (busy) { busy.abort(); return; }
        TTS.stop();
        const rec = new SR();
        rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
        busy = rec; r.say.textContent = "■ Listening… (tap to stop)"; r.el.classList.add("rp-live"); r.heard.textContent = "Speak now.";
        let got = false;
        rec.onresult = e => {
          got = true;
          const alts = [...e.results[0]].map(x => x.transcript);
          let top = { pct: -1 };
          alts.forEach(t => { const s = scoreSpeech(r.text, t); if (s.pct > top.pct) top = Object.assign(s, { said: t }); });
          show(r, top.pct, top.marks);
          r.heard.textContent = "We heard: “" + top.said + "”. " + (top.pct >= 90 ? "Excellent!" : top.pct >= PASS ? "Good! Try again for a better score." : "Listen again and repeat the red words.");
          if (best[i] == null || top.pct > best[i]) { best[i] = top.pct; save(); }
          finish();
        };
        rec.onerror = e => {
          got = true;
          r.heard.textContent = e.error === "not-allowed" || e.error === "service-not-allowed"
            ? "The microphone is blocked. Allow it in your browser settings and try again."
            : e.error === "no-speech" ? "We didn't hear you. Tap 🎤 and speak a little louder."
            : e.error === "network" ? "Pronunciation check needs an internet connection."
            : e.error === "aborted" ? "" : "Something went wrong. Try again.";
        };
        rec.onend = () => {
          busy = null; r.say.textContent = "🎤 Say it"; r.el.classList.remove("rp-live");
          if (!got) r.heard.textContent = "We didn't hear you. Tap 🎤 and try again.";
        };
        try { rec.start(); } catch (err) { busy = null; r.say.textContent = "🎤 Say it"; r.el.classList.remove("rp-live"); }
      }
      rows.forEach((r, i) => { if (best[i] != null) show(r, best[i], null); });
      const parts = [];
      if (SR) parts.push(h("p", { class: "hint" }, "Tap 🔊 to listen, then tap 🎤 and say the sentence. Green words were clear; red words need more practice. You need " + PASS + "% to pass each sentence."));
      else parts.push(h("p", { class: "note rp-warn" }, "Your browser can't check pronunciation. Open this page in Google Chrome, Microsoft Edge or Safari to get a score. You can still listen and repeat here, and record yourself below."));
      parts.push(h("ol", { class: "rp-list" }, rows.map(r => r.el)));
      if (!SR) {
        parts.push(recorder({ seconds: 90 }, ctx));
        const chk = h("input", { type: "checkbox", id: "rp-done-" + ctx.id });
        chk.checked = !!state.done[ctx.id];
        chk.addEventListener("change", () => { if (chk.checked) markDone(ctx.id, 1, 1); });
        parts.push(h("label", { class: "row", for: chk.id, style: "cursor:pointer" }, chk, "I practiced all the sentences"));
      }
      parts.push(h("p", { class: "note" }, "This is practice, not an exam: the score shows how well the browser understood you. Chrome and Edge use an online service to recognize your voice."));
      setTimeout(finish, 0);
      return h("div", { class: "stack" }, parts);
    },

    chat(a, ctx) {
      return window.CAA_CHAT.build({ h: h, md: md, strip: strip, TTS: TTS, markDone: markDone, state: state, save: save, download: download, U: U, ctx: ctx });
    },

    speak(a, ctx) {
      const parts = [];
      if (a.cards) parts.push(h("div", { class: "cards" }, a.cards.map(c => h("div", { class: "role" }, h("span", { class: "role-name" }, c.name),
        c.situation ? h("p", { html: md(c.situation) }) : null, c.tasks ? h("ul", null, c.tasks.map(t => h("li", { html: md(t) }))) : null))));
      if (a.language) parts.push(h("div", { class: "stack" }, h("strong", null, "Useful language"), h("div", { class: "bank" }, a.language.map(l => h("span", { html: md(l) })))));
      if (a.model) parts.push(h("details", null, h("summary", null, "Listen to a model"), h("div", { class: "stack", style: "margin-top:12px" }, player(a.model), dialogue(a.model))));
      parts.push(recorder(a, ctx));
      if (a.checklist) parts.push(h("div", { class: "stack" }, h("strong", null, "Listen to your recording. Did you…"),
        h("ul", { class: "checklist" }, a.checklist.map((c, i) => h("li", null, h("label", null, h("input", { type: "checkbox", id: "sp-" + ctx.id + "-" + i }), h("span", { html: md(c) })))))));
      const upId = "up-" + ctx.id;
      const up = h("input", { type: "checkbox", id: upId });
      up.checked = !!state.done[ctx.id];
      up.addEventListener("change", () => { if (up.checked) markDone(ctx.id, 1, 1); else { delete state.done[ctx.id]; save(); updateProgress(); refreshSkillCounts(); } });
      const platform = C.speakingPlatformUrl
        ? h("a", { href: C.speakingPlatformUrl, target: "_blank", rel: "noopener" }, C.speakingPlatformName || "your course platform")
        : (C.speakingPlatformName || "your course platform");
      parts.push(h("div", { class: "card sunk stack" }, h("strong", null, "Send your evidence"),
        h("p", null, "Download your recording and upload it to ", platform, ". Name the file with your name and the unit."),
        h("label", { class: "row", for: upId, style: "cursor:pointer" }, up, "I uploaded my recording")));
      return h("div", { class: "stack" }, parts);
    }
  };


  /* ---------- automatic check of the writing evidence ----------
     a.autoCheck: [label, regex, min, flag]. min > 0: the pattern must appear at least min times (task requirement).
     A regex starting with "!" must NOT appear (a typical mistake). flag "distinct" counts different matches; "case" is case-sensitive.
     Score /100: task 55, length 15, accuracy 20 (capitals, punctuation, typical mistakes), useful language 10. */
  const COMMON_ERRORS = [
    ["*I* is always a capital letter", /(^|[^A-Za-z'’-])i(?=[\s,.!?'’]|$)/g, "case"],
    ["Repeated word (e.g. *the the*)", /\b(\w+)\s+\1\b/gi],
    ["*I have … years* → *I'm … years old*", /\bi have \d+ years\b/gi],
    ["*he / she / it don't* → *doesn't*", /\b(he|she|it) don't\b/gi],
    ["*more* + *-er* (e.g. *more cheaper*)", /\bmore (better|worse|[a-z]+er) than\b/gi],
    ["*didn't* + past form (e.g. *didn't went*)", /\bdidn't (went|saw|ate|bought|took|had|was|were|got|made|came|did)\b/gi],
    ["*can / should / must* + *to* (e.g. *can to swim*)", /\b(can|should|must|could|might) to\b/gi],
    ["Space before punctuation", / [,.!?;:]/g]
  ];
  function autoGrader(a, ctx, getText) {
    if (!a.autoCheck) return null;
    state.auto = state.auto || {};
    const out = h("div", { class: "auto-result", "aria-live": "polite" });
    const btn = h("button", { class: "btn primary", type: "button", onclick: run }, "✅ Check my text");
    function count(re, flag, text) {
      const m = text.match(re) || [];
      return flag === "distinct" ? new Set(m.map(x => x.toLowerCase().trim())).size : m.length;
    }
    function run() {
      const text = getText().trim();
      out.innerHTML = "";
      const words = (text.match(/\S+/g) || []).length;
      if (words < 10) { out.append(h("p", { class: "note" }, "Write your text first, then check it.")); return; }
      const low = text.toLowerCase();
      const task = [], mistakes = [];
      a.autoCheck.forEach(([label, src, min, flag]) => {
        const neg = src[0] === "!";
        const re = new RegExp(neg ? src.slice(1) : src, flag === "case" ? "gm" : "gim");
        const n = count(re, flag, flag === "case" ? text : low);
        if (neg) { if (n) mistakes.push(label); }
        else task.push({ label: label, ok: n >= min, part: Math.min(1, n / min), n: n, min: min });
      });
      const taskPts = task.length ? Math.round(55 * task.reduce((s, t) => s + t.part, 0) / task.length) : 55;
      const min = a.minWords || 30, max = a.maxWords || min + 40;
      const lenPts = words >= min && words <= max * 1.25 ? 15 : words >= min * 0.75 ? 8 : 3;
      const sentences = text.split(/(?<=[.!?])\s+/).filter(x => x.trim());
      const noCap = sentences.filter(x => /^[a-z]/.test(x.replace(/^["“(\-–\s\d.]+/, ""))).length;
      const lines = text.split(/\n+/).map(x => x.trim()).filter(Boolean);
      while (lines.length > 1 && (lines[lines.length - 1].match(/\S+/g) || []).length <= 4) lines.pop(); /* ignore a signature such as "Best, Carla" */
      const body = lines.join(" ");
      const noEnd = /[.!?"”)\]]$/.test(body) || /\b(regards|wishes|best|love|sincerely|faithfully|hugs|cheers),?\s+[A-Z][^.!?]{0,30}$/.test(body) ? 0 : 1;
      COMMON_ERRORS.forEach(([label, re, flag]) => { const n = (text.match(re) || []).length; if (n) mistakes.push(label + (n > 1 ? " (" + n + " times)" : "")); });
      let accPts = 20 - Math.min(6, noCap * 2) - noEnd * 3 - Math.min(12, mistakes.length * 4);
      if (noCap) mistakes.unshift("Start every sentence with a capital letter (" + noCap + (noCap > 1 ? " sentences" : " sentence") + ")");
      if (noEnd) mistakes.unshift("End your text with a full stop, question mark or exclamation mark");
      accPts = Math.max(0, accPts);
      const used = (a.bank || []).filter(p => { const core = strip(p).split(/…|\.\.\.|\//)[0].trim().toLowerCase(); return core.length > 2 && low.indexOf(core) >= 0; }).length;
      const bankPts = !(a.bank || []).length ? 10 : used >= 3 ? 10 : used === 2 ? 7 : used === 1 ? 4 : 0;
      const score = Math.min(100, taskPts + lenPts + accPts + bankPts);
      state.auto[ctx.id] = score; save();
      const band = score >= 90 ? "Excellent!" : score >= 75 ? "Very good." : score >= 60 ? "Good, but improve the points in red." : "Keep working: check the points in red and try again.";
      out.append(
        h("div", { class: "auto-score " + (score >= 75 ? "ok" : score >= 60 ? "mid" : "low") }, h("strong", null, score + "/100"), h("span", null, band)),
        h("ul", { class: "auto-list" },
          h("li", { class: lenPts === 15 ? "ok" : "no" }, (lenPts === 15 ? "✓ " : "✗ ") + "Length: " + words + " words (aim for " + min + "–" + max + ")."),
          task.map(t => h("li", { class: t.ok ? "ok" : "no", html: (t.ok ? "✓ " : "✗ ") + md(t.label) + (t.ok || t.min <= 1 ? "" : " (" + t.n + " of " + t.min + ")") })),
          (a.bank || []).length ? h("li", { class: used >= 3 ? "ok" : "no" }, (used >= 3 ? "✓ " : "✗ ") + "Useful language: you used " + used + " expression" + (used === 1 ? "" : "s") + " from the list (aim for 3).") : null,
          mistakes.map(m => h("li", { class: "no", html: "⚠️ " + md(m) }))),
        h("p", { class: "note" }, "This is an automatic check: it looks for the language of the task and common mistakes, but it can't understand meaning. Your adviser gives the final grade."));
    }
    const prev = state.auto[ctx.id];
    return { el: h("div", { class: "stack" }, h("div", { class: "row" }, btn, prev != null ? h("span", { class: "note" }, "Last check: " + prev + "/100") : null), out),
      score: () => state.auto[ctx.id] != null ? state.auto[ctx.id] : null };
  }
  function recorder(a, ctx) {
    const max = a.seconds || 90;
    const box = h("div", { class: "recorder" });
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    if (!can) { box.append(h("p", { class: "note" }, "Recording is not available in this browser. Use the voice recorder on your phone instead.")); return box; }
    let rec = null, chunks = [], t0 = 0, tick = null, stream = null;
    const timer = h("span", { class: "timer" }, "0:00 / " + fmt(max));
    const dot = h("span", { class: "rec-dot", hidden: true });
    const out = h("div", { class: "row" });
    const btn = h("button", { class: "btn primary", type: "button", onclick: toggle }, "● Record");
    function fmt(s) { return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"); }
    function toggle() {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(s => {
        stream = s; chunks = []; rec = new MediaRecorder(s);
        rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = () => {
          clearInterval(tick); dot.hidden = true; btn.textContent = "● Record again"; stream.getTracks().forEach(t => t.stop());
          const type = rec.mimeType || "audio/webm"; const ext = /mp4|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : "webm";
          const url = URL.createObjectURL(new Blob(chunks, { type: type }));
          out.innerHTML = ""; out.append(h("audio", { controls: true, src: url }), h("a", { class: "btn", href: url, download: U.slug + "-speaking-" + ctx.id + "." + ext }, "Download recording"));
        };
        rec.start(); t0 = Date.now(); dot.hidden = false; btn.textContent = "■ Stop";
        tick = setInterval(() => { const s = (Date.now() - t0) / 1000; timer.textContent = fmt(s) + " / " + fmt(max); if (s >= max) rec.stop(); }, 250);
      }).catch(() => { out.innerHTML = ""; out.append(h("p", { class: "note" }, "The microphone is blocked. Allow it in your browser settings, or record with your phone.")); });
    }
    box.append(btn, dot, timer, out);
    return box;
  }

  /* ---------- pronunciation score ----------
     Both the sentence and what the browser heard are normalized (contractions, numbers, homophones),
     then matched word by word in order (longest common subsequence). marks[k] says if word k of the sentence was heard. */
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
    "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
    if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : "");
    if (n < 1000000) return numWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + numWords(n % 1000) : "");
    return String(n);
  }
  const SAME = { too: "to", two: "to", four: "for", ate: "eight", won: "one", their: "there", write: "right", here: "hear",
    know: "no", buy: "by", bye: "by", wear: "where", whether: "weather", meat: "meet", sea: "see", sun: "son", weak: "week",
    our: "hour", okay: "ok", mr: "mister", mrs: "missus", ms: "miss", dr: "doctor", st: "street", oh: "o", zero: "o" };
  function speechTokens(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\*/g, "")
      .replace(/(\d),(\d{3})/g, "$1$2").replace(/(\d)([a-z])/g, "$1 $2").replace(/([a-z])(\d)/g, "$1 $2")
      .replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'d\b/g, " would")
      .replace(/\blet's\b/g, "let us")
      .replace(/\b(he|she|it|that|what|where|who|how|there|here|this)'s\b/g, "$1 is")
      .replace(/[^a-z0-9' ]+/g, " ");
    const out = [];
    s.split(/\s+/).forEach(t => {
      t = t.replace(/^'+|'+$/g, "");
      if (!t) return;
      if (/^\d+$/.test(t)) { numWords(parseInt(t, 10)).split(" ").forEach(x => out.push(SAME[x] || x)); return; }
      t = t.replace(/'s$/, "s").replace(/'/g, "");
      out.push(SAME[t] || t);
    });
    return out;
  }
  function scoreSpeech(target, said) {
    const shown = target.split(/\s+/);
    /* tokens of each shown word, so we can color the words the student sees */
    const owner = [], T = [];
    shown.forEach((w, k) => speechTokens(w).forEach(t => { T.push(t); owner.push(k); }));
    const S = speechTokens(said);
    const L = Array.from({ length: T.length + 1 }, () => new Array(S.length + 1).fill(0));
    for (let i = T.length - 1; i >= 0; i--) for (let j = S.length - 1; j >= 0; j--)
      L[i][j] = T[i] === S[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const hit = new Array(T.length).fill(false);
    for (let i = 0, j = 0; i < T.length && j < S.length;) {
      if (T[i] === S[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
    }
    const matched = hit.filter(Boolean).length;
    /* extra words the student added lower the score a little */
    const extra = Math.max(0, S.length - matched - 1);
    const pct = T.length ? Math.max(0, Math.round((matched - extra * 0.5) / T.length * 100)) : 0;
    const marks = shown.map((w, k) => { const mine = hit.filter((x, i) => owner[i] === k); return mine.length ? mine.every(Boolean) : true; });
    return { pct: Math.min(100, pct), marks: marks };
  }

  /* ---------- 1. Presentation ---------- */
  (function () {
    const P = U.presentation, p = panels[0];
    p.append(h("div", { class: "hero" },
      h("div", null,
        h("div", { class: "eyebrow" }, "Unit · " + U.level + " · about " + U.minutes + " minutes"),
        h("h1", null, U.title),
        h("p", { class: "muted", html: md(P.situation) }),
        h("div", { class: "facts" }, (U.focus || []).map(f => h("span", null, f)))
      ),
      h("div", { class: "scene", "aria-hidden": "true" }, P.scene)
    ));
    if (P.warmup) {
      const msg = h("p", { class: "note", "aria-live": "polite" });
      const btns = P.warmup.options.map(o => h("button", { type: "button", "aria-pressed": String(state.warm.indexOf(o) >= 0), onclick(ev) {
        const b = ev.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on));
        state.warm = on ? state.warm.concat(o) : state.warm.filter(x => x !== o); save(); say();
      } }, o));
      function say() { msg.textContent = state.warm.length ? (P.warmup.response || "Great!") + " (" + state.warm.length + " selected)" : ""; }
      say();
      p.append(h("div", { class: "card stack" }, h("div", { class: "eyebrow" }, "Warm-up"), h("h3", { html: md(P.warmup.prompt) }), h("div", { class: "pick" }, btns), msg));
    }
    if (P.dialogue) {
      p.append(h("div", { class: "card stack" }, h("div", { class: "eyebrow" }, "Listen and read"),
        h("h3", null, P.dialogueTitle || "In context"), player(P.dialogue, P.audio), dialogue(P.dialogue)));
    }
    p.append(nextBtn(0));
  })();

  /* ---------- 2. Objectives ---------- */
  panels[1].append(
    h("div", { class: "stack" }, h("h2", null, "By the end of this unit…"),
      h("ol", { class: "objectives" }, U.objectives.map((o, i) => h("li", null, h("b", null, i + 1), h("span", { html: md(o) }))))),
    h("p", { class: "note" }, "You will rate these same skills in the self-assessment at the end."),
    nextBtn(1));

  /* ---------- 3. Explanation ---------- */
  (function () {
    const E = U.explanation, p = panels[2];
    p.append(h("h2", null, "Explanation"));
    if (E.vocab) p.append(h("div", { class: "card stack" }, h("h3", null, E.vocabTitle || "Vocabulary"),
      h("p", { class: "note" }, TTS.ok ? "Tap a word to hear it." : ""),
      h("div", { class: "vocab" }, E.vocab.map(v => h("button", { type: "button", onclick: () => TTS.play([{ line: v.say || v.word }]) },
        h("span", { class: "ico", "aria-hidden": "true" }, v.icon || ""), h("span", { class: "w" }, v.word), TTS.ok ? h("span", { class: "say" }, "🔊 listen") : null)))));
    (E.grammar || []).forEach(g => p.append(h("div", { class: "card stack" }, h("h3", null, g.title),
      g.intro ? h("p", { html: md(g.intro) }) : null,
      h("div", { class: "table-wrap" }, h("table", null,
        h("thead", null, h("tr", null, (g.head || ["Form", "Example"]).map(x => h("th", null, x)))),
        h("tbody", null, g.rows.map(r => h("tr", null, r.map(c => h("td", { html: md(c) }))))))),
      g.note ? h("p", { class: "note", html: md(g.note) }) : null)));
    if (E.watchOut) p.append(h("div", { class: "card stack" }, h("h3", null, "Watch out!"),
      h("div", { class: "watch" }, E.watchOut.map(w => h("div", null, h("span", { class: "wrong", html: md(w[0]) }), h("span", { class: "right", html: md(w[1]) }))))));
    if (E.check) p.append(activity(E.check, "check", "Quick check"));
    p.append(nextBtn(2));
  })();

  /* ---------- 4. Practice ---------- */
  (function () {
    const p = panels[3];
    p.append(h("div", { class: "stack" }, h("h2", null, "Practice"), h("p", { class: "muted" }, "Do the four skills in any order. Your progress is saved on this device.")));
    const bar = h("div", { class: "skills", role: "tablist", "aria-label": "Skills" });
    const counts = {};
    const subpanels = SKILLS.map((s, i) => {
      const S = U.skills[s.key] || { activities: [] };
      const small = h("small"); counts[s.key] = small;
      const b = h("button", { class: "skill-btn", type: "button", role: "tab", id: s.id + "-btn", "aria-controls": s.id, "aria-selected": String(i === 0), onclick: () => pick(i) }, s.name, small);
      bar.append(b);
      const sec = h("section", { class: "stack", id: s.id, role: "tabpanel", "aria-labelledby": s.id + "-btn", hidden: i !== 0 });
      if (S.intro) sec.append(h("p", { class: "muted", html: md(S.intro) }));
      if (S.script) sec.append(h("div", { class: "card source" }, h("div", { class: "eyebrow" }, "Audio"),
        h("h3", null, S.title || "Listen"), player(S.script, S.audio),
        h("details", null, h("summary", null, "Read the transcript (after you finish the activities)"), h("div", { style: "margin-top:12px" }, dialogue(S.script)))));
      if (S.text) sec.append(h("div", { class: "card source" }, h("div", { class: "eyebrow" }, "Read"), h("h3", null, S.title || "Reading"),
        h("div", { class: "reading-text" }, S.text.map(t => t.author
          ? h("div", { class: "post" }, h("div", { class: "author" }, t.author), h("p", { html: md(t.body) }))
          : h("p", { html: md(t.body || t) })))));
      S.activities.forEach((a, j) => sec.append(activity(a, s.key + "-" + j, s.name + " · Activity " + (j + 1))));
      return { btn: b, sec: sec };
    });
    function pick(i) {
      TTS.stop();
      subpanels.forEach((x, j) => { x.sec.hidden = j !== i; x.btn.setAttribute("aria-selected", String(j === i)); });
    }
    refreshSkillCounts = () => SKILLS.forEach(s => {
      const acts = (U.skills[s.key] || { activities: [] }).activities;
      const d = acts.filter((a, j) => state.done[s.key + "-" + j]).length;
      counts[s.key].textContent = d + " of " + acts.length + " done";
    });
    refreshSkillCounts();
    p.append(bar); subpanels.forEach(x => p.append(x.sec)); p.append(nextBtn(3));
  })();

  /* ---------- 5. Self-assessment ---------- */
  (function () {
    const p = panels[4], S = U.selfAssessment;
    p.append(h("div", { class: "stack" }, h("h2", null, "How well can you do it?"),
      h("p", { class: "muted" }, "Rate each statement. Be honest: this is for you, not for a grade.")));
    const list = h("div", { class: "card" }, h("div", { class: "legend" }, h("span", null, "1 = not yet"), h("span", null, "5 = I can do it well")));
    S.forEach((item, i) => {
      const scale = h("div", { class: "scale", role: "group", "aria-label": "Rating for: " + strip(item.can) });
      for (let n = 1; n <= 5; n++) scale.append(h("button", { type: "button", "aria-pressed": String(state.self[i] === n), onclick() {
        state.self[i] = n; save();
        [...scale.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k + 1 === n)));
        summarize(); updateProgress();
      } }, n));
      list.append(h("div", { class: "can" }, h("span", { html: md(item.can) }), scale));
    });
    const avg = h("div", { class: "big" }, "–");
    const msg = h("div", { class: "stack" });
    const summaryCard = h("div", { class: "card summary" }, h("div", null, avg, h("div", { class: "note" }, "average out of 5")), msg);
    function summarize() {
      const vals = S.map((x, i) => state.self[i]).filter(Boolean);
      msg.innerHTML = "";
      if (!vals.length) { avg.textContent = "–"; msg.append(h("p", { class: "muted" }, "Your summary appears here when you rate the statements.")); return; }
      const a = vals.reduce((x, y) => x + y, 0) / vals.length;
      avg.textContent = a.toFixed(1);
      const low = S.filter((x, i) => state.self[i] && state.self[i] <= 2);
      const high = S.filter((x, i) => state.self[i] >= 4);
      const practiced = allActs.filter(id => state.done[id]).length;
      msg.append(h("p", null, "Activities completed: ", h("strong", null, practiced + " of " + allActs.length)));
      if (vals.length < S.length) msg.append(h("p", { class: "muted" }, "Rate all " + S.length + " statements to finish the unit."));
      if (high.length) msg.append(h("p", null, h("strong", null, "Strong: "), high.map(x => strip(x.can).replace(/^I can /, "")).join("; ") + "."));
      if (low.length) msg.append(h("div", null, h("strong", null, "Review next: "), h("ul", null, low.map(x => h("li", null, x.review || strip(x.can))))));
      else if (vals.length === S.length) msg.append(h("p", null, "Well done! You are ready for the next unit."));
    }
    summarize();
    const copyMsg = h("span", { class: "note", "aria-live": "polite" });
    function resultText() {
      const lines = ["CAA English Practice — " + U.title + " (" + U.level + ")", new Date().toLocaleDateString("en-GB"), ""];
      S.forEach((x, i) => lines.push((state.self[i] || "-") + "/5  " + strip(x.can)));
      lines.push("", "Activities completed: " + allActs.filter(id => state.done[id]).length + " of " + allActs.length);
      return lines.join("\n");
    }
    p.append(list, summaryCard, h("div", { class: "row" },
      h("button", { class: "btn", type: "button", onclick() { copyText(resultText(), copyMsg); } }, "Copy my results"),
      h("button", { class: "btn", type: "button", onclick() { download(resultText(), U.slug + "-self-assessment.txt"); } }, "Download my results"),
      h("a", { class: "btn primary", href: C.homeUrl || "../" }, "Back to all units"), copyMsg));
  })();

  function copyText(text, msgEl) {
    const done = () => { msgEl.textContent = "Copied."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => { msgEl.textContent = "Copy didn't work. Use Download instead."; });
    else msgEl.textContent = "Copy isn't available here. Use Download instead.";
  }
  function download(text, name) {
    const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "text/plain" })), download: name });
    document.body.append(a); a.click(); a.remove();
  }

  /* ---------- start ---------- */
  document.title = U.title + " · CAA English Practice";
  show(typeof state.step === "number" ? state.step : 0);
})();
