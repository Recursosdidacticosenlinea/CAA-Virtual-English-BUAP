/* CAA English Practice — guided conversation ("chatbot") for the Speaking section.
   No AI and no server: the questions, key words, hints and reactions come from each unit's chatbot.js
   (window.CHATBOT). The browser reads the questions aloud (speechSynthesis) and turns the student's voice
   into text (Web Speech API). Students can always type instead.
   unit.js calls CAA_CHAT.build(api) for the activity of type "chat". */
(function () {
  "use strict";

  /* ---------- flexible matching of key words ----------
     A key word like "get up" also matches "gets up", "got up", "getting up".
     "my" inside a phrase also matches his / her / their / our / your / the.
     "#" means any number, in digits or in words (6, six, 6:30, six thirty). */
  const IRREGULAR = {
    be: "am is are was were been being", have: "has had having", do: "does did done doing", go: "goes went gone going",
    get: "gets got gotten getting", take: "takes took taken taking", wake: "wakes woke woken waking", make: "makes made making",
    eat: "eats ate eaten eating", drink: "drinks drank drunk drinking", see: "sees saw seen seeing", buy: "buys bought buying",
    come: "comes came coming", meet: "meets met meeting", swim: "swims swam swum swimming", run: "runs ran running",
    sit: "sits sat sitting", write: "writes wrote written writing", ride: "rides rode ridden riding", fly: "flies flew flown flying",
    sleep: "sleeps slept sleeping", leave: "leaves left leaving", feel: "feels felt feeling", find: "finds found finding",
    give: "gives gave given giving", know: "knows knew known knowing", think: "thinks thought thinking", tell: "tells told telling",
    say: "says said saying", read: "reads reading", speak: "speaks spoke spoken speaking", break: "breaks broke broken breaking",
    lose: "loses lost losing", win: "wins won winning", sing: "sings sang sung singing", bring: "brings brought bringing",
    teach: "teaches taught teaching", spend: "spends spent spending", put: "puts putting", cut: "cuts cutting", hit: "hits hitting",
    set: "sets setting", let: "lets letting", become: "becomes became becoming", begin: "begins began begun beginning",
    choose: "chooses chose chosen choosing", wear: "wears wore worn wearing", stand: "stands stood standing",
    understand: "understands understood understanding", send: "sends sent sending", build: "builds built building",
    sell: "sells sold selling", grow: "grows grew grown growing", steal: "steals stole stolen stealing",
    forget: "forgets forgot forgotten forgetting", keep: "keeps kept keeping", hold: "holds held holding",
    drive: "drives drove driven driving", fall: "falls fell fallen falling", hear: "hears heard hearing", pay: "pays paid paying",
    mean: "means meant meaning", lend: "lends lent lending", catch: "catches caught catching", draw: "draws drew drawn drawing",
    throw: "throws threw thrown throwing", shut: "shuts shutting", hurt: "hurts hurting", cost: "costs costing",
    can: "can could", will: "will would", may: "may might", shall: "shall should"
  };
  const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen",
    "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const NUMBER = "(?:\\d+(?::\\d\\d)?(?:\\s?(?:am|pm|a\\.m\\.|p\\.m\\.))?|(?:" + TENS.slice(2).concat(ONES).join("|") +
    ")(?:[\\s-](?:" + ONES.slice(1, 10).concat(["o'clock", "thirty", "fifteen", "forty-five", "forty five", "twenty", "ten", "oh five"]).join("|") + "))*|half past \\w+|quarter (?:past|to) \\w+|noon|midnight)";
  const POSS = "(?:my|your|his|her|its|our|their|the|a|an)";
  /* Small words that are never conjugated or pluralized. */
  const STOP = ["at", "in", "on", "by", "to", "the", "a", "an", "of", "for", "with", "and", "or", "but", "so", "my", "your", "his", "her",
    "our", "their", "its", "this", "that", "these", "those", "very", "too", "not", "no", "yes", "then", "after", "before", "later",
    "usually", "always", "often", "sometimes", "never", "because", "if", "when", "while", "what", "who", "where", "how", "why", "which", "there", "here"];
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function verbForms(v) {
    if (IRREGULAR[v]) return [v].concat(IRREGULAR[v].split(" "));
    const out = [v];
    const cvc = /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(v) && v.length <= 4;
    out.push(/(s|sh|ch|x|z|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s");
    out.push(/e$/.test(v) ? v + "d" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ied" : cvc ? v + v.slice(-1) + "ed" : v + "ed");
    out.push(/ie$/.test(v) ? v.slice(0, -2) + "ying" : /[^e]e$/.test(v) ? v.slice(0, -1) + "ing" : cvc ? v + v.slice(-1) + "ing" : v + "ing");
    if (/l$/.test(v)) out.push(v + "led", v + "ling"); /* traveled / travelled */
    return out;
  }
  /* Turns one key word (as the teacher writes it in chatbot.js) into a regular expression source. */
  function keySource(key) {
    if (key.indexOf("re:") === 0) return key.slice(3); /* advanced: a regular expression written by hand */
    const words = deaccent(key).toLowerCase().trim().split(/\s+/);
    return "\\b" + words.map((w, i) => {
      if (w === "#") return NUMBER;
      if (w === "my" && i > 0) return POSS;
      if (w === "…" || w === "...") return "(?:\\w+\\s?){1,4}";
      const plain = w.replace(/[()]/g, "");
      if (i === 0 && /^[a-z]+$/.test(plain) && plain.length > 1 && STOP.indexOf(plain) < 0) return "(?:" + verbForms(plain).map(esc).join("|") + ")";
      if (/^[a-z]+$/.test(plain) && plain.length > 2 && !/s$/.test(plain) && STOP.indexOf(plain) < 0) return esc(plain) + "(?:s|es)?"; /* plural */
      return esc(plain);
    }).join("\\s+(?:\\w+\\s+)?") + "(?![a-z])";
  }
  function deaccent(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  const cache = {};
  function keyRegex(key, flags) { const k = key + "|" + (flags || ""); return cache[k] || (cache[k] = new RegExp(keySource(key), flags || "i")); }

  /* The student's text, ready for matching: lower case, contractions expanded, numbers in words kept. */
  function normalize(t) {
    return deaccent(String(t)).toLowerCase().replace(/[’‘`´]/g, "'")
      .replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not")
      .replace(/n't\b/g, " not").replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will")
      .replace(/\b(he|she|it|that|what|where|who|there|here)'s\b/g, "$1 is").replace(/'d\b/g, " would")
      .replace(/\btelevision\b/g, "tv").replace(/\bt\.v\.?/g, "tv")
      .replace(/[^a-z0-9':\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function count(key, text, distinct) {
    const re = new RegExp(keySource(key), "gi");
    const m = text.match(re) || [];
    return distinct ? new Set(m.map(x => x.trim())).size : m.length;
  }
  /* One check of a question: { label, words: [...], min, pattern } — true if the answer meets it. */
  function meets(check, text) {
    const min = check.min || 1;
    if (check.pattern) return (text.match(new RegExp(check.pattern, "gi")) || []).length >= min;
    let found = 0;
    (check.words || []).forEach(w => { if (keyRegex(w).test(text)) found++; });
    return found >= min;
  }

  /* ---------- the conversation ---------- */
  function build(api) {
    const { h, md, strip, TTS, markDone, state, save, download, U, ctx } = api;
    const B = window.CHATBOT;
    const bot = Object.assign({ name: "Mia", initial: "M", voice: "f" }, B.bot || {});
    U.speakers = U.speakers || {};
    U.speakers[bot.name] = bot.voice;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    const MAX_RETRIES = B.maxRetries != null ? B.maxRetries : 2;
    const MIN_WORDS = B.minWords || 3;
    const reactions = (B.reactions || ["Nice!", "Great answer!", "Good job!", "Thanks for telling me.", "Interesting!", "Cool!"]).slice();
    const vocab = (B.vocab || ((U.explanation || {}).vocab || []).map(v => v.word))
      .reduce((all, w) => {
        w = strip(String(w)).replace(/\(.*?\)/g, "");
        if (w.indexOf("→") >= 0) w = w.split("→").pop();
        return all.concat(w.split(/\s*(?:\/|↔|=)\s*/));
      }, []).map(w => w.trim()).filter((w, i, a) => w && a.indexOf(w) === i);

    let name = "", qi = -1, tries = 0, busy = false, rec = null, lastReact = -1, finished = false;
    const log = [];                /* transcript lines: { who, text } */
    const results = [];            /* per question: { asked, checks: [{label, ok}], best } */
    const allAnswers = [];

    /* layout */
    const thread = h("div", { class: "chat-thread", "aria-live": "polite" });
    const status = h("p", { class: "chat-status", "aria-live": "polite" });
    const mic = h("button", { class: "chat-mic", type: "button", "aria-label": "Press and speak" }, h("span", { class: "chat-mic-ico", "aria-hidden": "true" }, "🎤"), h("span", { class: "chat-mic-txt" }, "Speak"));
    const input = h("input", { class: "chat-input", type: "text", placeholder: SR ? "…or type your answer" : "Type your answer", autocomplete: "off", "aria-label": "Your answer" });
    const send = h("button", { class: "btn", type: "button" }, "Send");
    const replay = h("button", { class: "btn", type: "button", title: "Listen to the question again" }, "🔊 Repeat question");
    const controls = h("div", { class: "chat-controls", hidden: true },
      SR ? mic : null, h("div", { class: "chat-type" }, input, send), h("div", { class: "row" }, replay, status));
    const summary = h("div", { class: "chat-summary", hidden: true });

    const nameInput = h("input", { class: "chat-input", type: "text", placeholder: "Your name", autocomplete: "name", "aria-label": "Your name" });
    try { nameInput.value = localStorage.getItem("caa:name") || ""; } catch (e) { /* ignore */ }
    const startBtn = h("button", { class: "btn primary", type: "button" }, "▶ Start the conversation");
    const startMsg = h("p", { class: "note", "aria-live": "polite" });
    const start = h("div", { class: "chat-start stack" },
      h("label", { class: "field" }, "Write your name to start", nameInput), h("div", { class: "row" }, startBtn), startMsg);

    const help = h("details", { class: "chat-help" }, h("summary", null, "Help: the microphone doesn't work"),
      h("ul", null,
        h("li", null, "Use Google Chrome on a computer or Android phone, or Safari on iPhone."),
        h("li", null, "When the browser asks, click Allow to use the microphone. If you clicked Block, click the 🔒 next to the web address, allow the microphone and reload the page."),
        h("li", null, "On iPhone, turn on Siri and Dictation: Settings → General → Keyboard → Enable Dictation."),
        h("li", null, "Speech recognition needs an internet connection."),
        h("li", null, "You can always type your answer instead.")),
      h("p", { class: "es" }, "Usa Chrome (computadora o Android) o Safari en iPhone. Permite el micrófono. En iPhone activa Siri y Dictado (Configuración → General → Teclado). También puedes escribir tu respuesta."));

    const warn = SR ? null : h("p", { class: "chat-warn" },
      "Para hablar con el chatbot usa Google Chrome (computadora o Android) o Safari en iPhone. In this browser you can type your answers.");

    /* ---------- messages ---------- */
    function bubble(who, text, cls) {
      const mine = who !== bot.name;
      const b = h("div", { class: "chat-msg " + (mine ? "me" : "bot") + (cls ? " " + cls : "") },
        mine ? null : h("span", { class: "chat-avatar", "aria-hidden": "true" }, bot.initial),
        h("div", { class: "chat-bubble" }, h("span", { class: "chat-who" }, mine ? (name || "You") : bot.name), h("p", { html: md(text) })));
      thread.append(b);
      b.scrollIntoView({ block: "nearest", behavior: "smooth" });
      log.push({ who: mine ? (name || "Student") : bot.name, text: strip(text) });
      return b;
    }
    function say(text, then) {
      bubble(bot.name, text);
      TTS.rate = 0.95;
      let done = false;
      const go = () => { if (!done) { done = true; if (then) then(); } };
      TTS.play([{ who: bot.name, line: text }], go, [{ who: bot.name, line: "" }]);
      setTimeout(go, 1500 + strip(text).split(/\s+/).length * 450); /* if the browser never reports the end */
    }
    function first() { return name.split(/\s+/)[0] || name; }
    function setBusy(on) { busy = on; mic.disabled = on && !rec; send.disabled = on; input.disabled = on; }

    /* ---------- flow ---------- */
    function begin() {
      name = nameInput.value.trim();
      if (!name) { startMsg.textContent = "Please write your name first."; nameInput.focus(); return; }
      try { localStorage.setItem("caa:name", name); } catch (e) { /* ignore */ }
      start.hidden = true; controls.hidden = false; summary.hidden = true; thread.innerHTML = "";
      log.length = 0; results.length = 0; allAnswers.length = 0; qi = -1; finished = false;
      setBusy(true);
      say((B.greeting || "Hi! I'm " + bot.name + ".").replace(/\{name\}/g, first()), () => setTimeout(next, 400));
    }
    function next() {
      qi++; tries = 0;
      if (qi >= B.questions.length) return finish();
      const q = B.questions[qi];
      results[qi] = { asked: q.ask, checks: (q.checks || []).map(c => ({ label: c.label, ok: false })), short: false };
      setBusy(true);
      say(q.ask);
      setBusy(false); /* the student can answer as soon as the question is on screen; pressing 🎤 stops the voice */
      status.textContent = SR ? "Press 🎤 and answer, or type." : "Type your answer.";
    }
    function react(q) {
      const pool = (q.react || []).concat(reactions);
      let i; do { i = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && i === lastReact);
      lastReact = i;
      return pool[i].replace(/\{name\}/g, first());
    }
    function answer(raw) {
      const text = String(raw || "").trim();
      if (!text || busy || finished) return;
      TTS.stop();
      bubble(name, text);
      allAnswers.push(text);
      const q = B.questions[qi], r = results[qi], norm = normalize(text);
      const words = (text.match(/[A-Za-zÀ-ÿ']+|\d+/g) || []).length;
      const checks = (q.checks || []).map(c => meets(c, norm));
      checks.forEach((ok, k) => { if (ok) r.checks[k].ok = true; });   /* keep the best of all attempts */
      const tooShort = words < (q.minWords || MIN_WORDS);
      const allOk = checks.every(Boolean) && !tooShort;
      setBusy(true);
      if (allOk) { say(react(q), () => setTimeout(next, 300)); return; }
      tries++;
      if (tries > MAX_RETRIES) { say(B.moveOn || "OK, let's keep going!", () => setTimeout(next, 300)); return; }
      const missing = (q.checks || []).filter((c, k) => !checks[k]);
      let hint;
      if (tooShort && !missing.length) hint = B.shortHint || "Can you say a complete sentence? Try to develop your idea a bit more.";
      else hint = missing.map(c => c.hint).filter(Boolean)[0] || q.hint || "Can you use one of these expressions: " + ((missing[0] && missing[0].words) || []).slice(0, 3).join(", ") + "?";
      say(hint);
      setBusy(false);
      status.textContent = "Try again (" + (MAX_RETRIES - tries + 1) + " more " + (MAX_RETRIES - tries + 1 === 1 ? "try" : "tries") + ").";
    }
    function finish() {
      finished = true; controls.hidden = true;
      const total = results.reduce((s, r) => s + r.checks.length, 0);
      const met = results.reduce((s, r) => s + r.checks.filter(c => c.ok).length, 0);
      const pct = total ? Math.round(met / total * 100) : 0;
      const all = normalize(allAnswers.join(" . "));
      const usedV = vocab.filter(v => keyRegex(v).test(all)), missV = vocab.filter(v => usedV.indexOf(v) < 0);
      const grammar = (B.grammar || []).filter(g => (all.match(new RegExp(g.pattern, "gi")) || []).length >= (g.min || 1)).map(g => g.label);
      state.chat = state.chat || {}; state.chat[ctx.id] = pct; save();
      markDone(ctx.id, met, total || 1);
      say((B.goodbye || "Great talking to you, {name}! See you next time.").replace(/\{name\}/g, first()));
      summary.innerHTML = "";
      summary.append(
        h("div", { class: "auto-score " + (pct >= 75 ? "ok" : pct >= 50 ? "mid" : "low") }, h("strong", null, pct + "%"),
          h("span", null, met + " of " + total + " goals reached. " + (pct >= 90 ? "Excellent!" : pct >= 75 ? "Very good!" : pct >= 50 ? "Good. Practice again to improve." : "Keep practicing: try the conversation again."))),
        h("div", { class: "chat-sum-grid" },
          h("div", null, h("strong", null, "Vocabulary you used"),
            usedV.length ? h("div", { class: "bank" }, usedV.map(v => h("span", { class: "used" }, "✓ " + v))) : h("p", { class: "note" }, "None yet.")),
          h("div", null, h("strong", null, "Vocabulary to practice"),
            missV.length ? h("div", { class: "bank" }, missV.map(v => h("span", null, v))) : h("p", { class: "note" }, "You used all of it!")),
          h("div", null, h("strong", null, "Grammar you used"),
            grammar.length ? h("ul", { class: "auto-list" }, grammar.map(g => h("li", { class: "ok", html: "✓ " + md(g) }))) : h("p", { class: "note" }, "Not detected this time."))),
        h("details", null, h("summary", null, "See each question"),
          h("ol", { class: "chat-q-list" }, results.map(r => h("li", null, h("span", { html: md(r.asked) }),
            h("ul", { class: "auto-list" }, r.checks.map(c => h("li", { class: c.ok ? "ok" : "no", html: (c.ok ? "✓ " : "✗ ") + md(c.label) }))))))),
        h("div", { class: "row" },
          h("button", { class: "btn primary", type: "button", onclick: () => download(transcript(pct, met, total, usedV, missV, grammar), fileName()) }, "⬇ Download my conversation"),
          h("button", { class: "btn", type: "button", onclick() { start.hidden = false; summary.hidden = true; startBtn.textContent = "↺ Start again"; } }, "↺ Practice again")),
        h("p", { class: "note" }, "Send the downloaded file to your adviser. This is an automatic check: it looks for the vocabulary and grammar of the unit, but it can't understand everything you say."));
      summary.hidden = false;
      setTimeout(() => summary.scrollIntoView({ block: "start", behavior: "smooth" }), 600);
    }
    function fileName() {
      const safe = name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "student";
      return U.slug + "-chat-" + safe + "-" + new Date().toISOString().slice(0, 10) + ".txt";
    }
    function transcript(pct, met, total, usedV, missV, grammar) {
      const lines = ["CAA English Practice — Speaking conversation", "Student: " + name, "Unit: " + U.title + " (" + U.level + ")",
        "Date: " + new Date().toLocaleString("en-GB"), "Score: " + pct + "% (" + met + " of " + total + " goals)", "",
        "CONVERSATION", "------------"];
      log.forEach(l => lines.push(l.who + ": " + l.text));
      lines.push("", "Vocabulary used: " + (usedV.join(", ") || "-"), "Vocabulary to practice: " + (missV.join(", ") || "-"),
        "Grammar used: " + (grammar.map(strip).join("; ") || "-"), "", "GOALS BY QUESTION");
      results.forEach((r, i) => { lines.push((i + 1) + ". " + strip(r.asked)); r.checks.forEach(c => lines.push("   " + (c.ok ? "[x] " : "[ ] ") + strip(c.label))); });
      return lines.join("\n");
    }

    /* ---------- microphone ---------- */
    const ERR = {
      "not-allowed": "The microphone is blocked. Click the 🔒 next to the web address, allow the microphone and reload. You can also type your answer.",
      "service-not-allowed": "Speech recognition is blocked. On iPhone, turn on Siri and Dictation. You can also type your answer.",
      "no-speech": "I didn't hear anything. Press 🎤 and speak a little louder, or type your answer.",
      "audio-capture": "No microphone was found. You can type your answer.",
      "network": "Speech recognition needs internet. Check your connection, or type your answer."
    };
    function listen() {
      if (rec) { rec.stop(); return; }
      if (busy) return;
      TTS.stop();
      rec = new SR();
      rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
      let finalText = "", interim = "", error = null;
      mic.classList.add("listening"); mic.querySelector(".chat-mic-txt").textContent = "Listening… tap to stop";
      status.textContent = "Speak now.";
      rec.onresult = e => {
        interim = "";
        for (let k = e.resultIndex; k < e.results.length; k++) {
          const res = e.results[k];
          if (res.isFinal) finalText += " " + res[0].transcript; else interim += res[0].transcript;
        }
        status.textContent = "“" + (finalText + " " + interim).trim() + "”";
      };
      rec.onerror = e => { error = e.error; };
      rec.onend = () => {
        rec = null; mic.classList.remove("listening"); mic.querySelector(".chat-mic-txt").textContent = "Speak";
        const text = (finalText || interim).trim();
        if (text) { status.textContent = ""; answer(text); return; }
        status.textContent = error === "aborted" ? "" : (ERR[error] || ERR["no-speech"]);
        if (error === "not-allowed" || error === "service-not-allowed" || error === "audio-capture") input.focus();
      };
      try { rec.start(); } catch (e) { rec = null; mic.classList.remove("listening"); status.textContent = ERR["not-allowed"]; }
    }
    mic.addEventListener("click", listen);
    send.addEventListener("click", () => { const t = input.value; input.value = ""; answer(t); });
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); send.click(); } });
    replay.addEventListener("click", () => { if (qi >= 0 && qi < B.questions.length) { TTS.rate = 0.85; TTS.play([{ who: bot.name, line: B.questions[qi].ask }], null, [{ who: bot.name, line: "" }]); } });
    startBtn.addEventListener("click", begin);
    nameInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); begin(); } });

    const intro = h("div", { class: "chat-intro" }, h("span", { class: "chat-avatar big", "aria-hidden": "true" }, bot.initial),
      h("div", null, h("strong", null, bot.name), h("p", { class: "note" }, bot.role || "Your English buddy")));
    const prev = state.chat && state.chat[ctx.id];
    return h("div", { class: "chat stack" }, intro, warn, start,
      prev != null ? h("p", { class: "note" }, "Your last score: " + prev + "%") : null,
      thread, controls, summary, help);
  }

  window.CAA_CHAT = { build: build, normalize: normalize, meets: meets, keySource: keySource };
})();
