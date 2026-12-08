/* CHATBOT — guided conversation for this unit (Speaking).
   HOW TO EDIT (cómo editar):
   - ask:    the question the chatbot says.
   - checks: what the answer needs. Each check has a label (shown in the summary), words (any of them counts),
             min (how many different words are needed, default 1) and hint (what the chatbot says if it's missing).
             A word like "get up" also accepts "gets up / got up / getting up"; "my" also accepts his / her / their…;
             "#" means any number (6, six, 6:30, six thirty).
             Instead of words, a check can have a pattern (advanced: a regular expression).
   - minWords: shortest answer accepted for that question (default 3).
   - react:  optional extra reactions for that question.
   - grammar: structures shown in the final summary (advanced: regular expressions).
   Keep the commas and quotation marks as they are. */
window.CHATBOT = {
  bot: { name: "Mia", initial: "M", voice: "f", role: "Your English buddy" },
  title: "Talk with Mia: what would you do?",
  greeting: "Hi {name}! I'm Mia. Let's imagine some crazy situations. Use *would*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What would you do if you won the lottery?",
      checks: [
        { label: "Used *I'd / I would* + verb", pattern: "\\bi would\\s+(not\\s+)?\\w+", hint: "Say: *I'd buy a house for my parents.*" }
      ],
      react: ["What a dream!"]
    },
    {
      ask: "If you could live anywhere, where would you live?",
      checks: [
        { label: "Used *would*", pattern: "\\b(i would|would)\\s+(live|move|go|stay)\\b|\\bi would\\b", hint: "Say: *I'd live in Japan.*" }
      ]
    },
    {
      ask: "What would you do if you found a wallet in the street?",
      checks: [
        { label: "Used *would*", pattern: "\\bi would\\s+(not\\s+)?\\w+", hint: "Say: *I'd take it to the police.*" }
      ]
    },
    {
      ask: "If you were the president, what would you change?",
      checks: [
        { label: "*If I were…* or *I would*", pattern: "\\b(if i were|i would)\\b", hint: "Say: *If I were the president, I'd improve schools.*" }
      ]
    },
    {
      ask: "If you were invisible for a day, where would you go?",
      checks: [
        { label: "Used *would*", pattern: "\\bi would\\s+\\w+", hint: "Say: *I'd go to a concert for free!*" }
      ]
    },
    {
      ask: "My friend always copies my homework. What would you do if you were me?",
      checks: [
        { label: "Gave advice with *If I were you…* or *I'd…*", pattern: "\\b(if i were you|i would)\\b", hint: "Say: *If I were you, I'd talk to him.*" }
      ]
    },
    {
      ask: "If you had more free time, what would you learn?",
      checks: [
        { label: "Used *would* or *could*", pattern: "\\b(i would|i could|i might)\\s+(learn|study|take|practice|try)\\b|\\bi would\\b", hint: "Say: *I'd learn to play the piano.*" }
      ]
    }
  ],

  grammar: [
    { label: "Second conditional (*If I had…, I would…*)", pattern: "\\bif i\\s+(had|was|were|won|found|could|lived|did)\\b" },
    { label: "*would* + verb", pattern: "\\bwould\\s+(?!not)\\w+" },
    { label: "*If I were you…*", pattern: "\\bif i were\\b" },
    { label: "*could / might*", pattern: "\\b(could|might)\\s+\\w+" }
  ]
};
