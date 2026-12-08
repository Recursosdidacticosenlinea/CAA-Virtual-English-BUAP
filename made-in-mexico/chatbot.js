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
  title: "Talk with Mia about Mexican products",
  greeting: "Hi {name}! I'm Mia. I'm curious about Mexican products and how they are made. Use the passive. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What famous product is made in your city or state?",
      checks: [
        { label: "Present passive (*is made / are grown*)", pattern: "\\b(is|are)\\s+(made|grown|produced|built|sold|exported|cooked|painted|harvested)\\b", hint: "Say: *Talavera is made in Puebla.*" }
      ]
    },
    {
      ask: "How is it made? Tell me one step.",
      checks: [
        { label: "Passive (*is / are* + participle)", pattern: "\\b(is|are)\\s+(\\w+ly\\s+)?\\w+(ed|en|wn|ut|ld|ade|ound|ot)\\b", hint: "Say: *First, the clay is mixed.*" }
      ]
    },
    {
      ask: "Where is coffee grown in Mexico?",
      checks: [
        { label: "*is grown in…*", pattern: "\\b(is|are)\\s+grown\\b|\\bgrown in\\b", hint: "Say: *It's grown in Veracruz and Chiapas.*" }
      ]
    },
    {
      ask: "When was your school or university built or founded?",
      checks: [
        { label: "Past passive (*was built / founded*)", pattern: "\\b(was|were)\\s+(built|founded|opened|made|constructed|created|established)\\b", hint: "Say: *It was founded in 1578.*" }
      ]
    },
    {
      ask: "What do you know about Talavera pottery?",
      checks: [
        { label: "A passive sentence", pattern: "\\b(is|are|was|were)\\s+\\w+(ed|en|wn|ut|ld|ade)\\b|made of clay|by hand", hint: "Say: *It's made by hand and it's painted blue.*" }
      ],
      react: ["Beautiful, right?"]
    },
    {
      ask: "Who was the color TV system invented by?",
      checks: [
        { label: "*was invented by…*", pattern: "\\b(was invented|invented by|was created|by)\\b", hint: "Say: *It was invented by Guillermo González Camarena.*" }
      ]
    },
    {
      ask: "What Mexican products are exported to other countries?",
      checks: [
        { label: "Passive (*are exported / sold*)", pattern: "\\b(is|are)\\s+(exported|sold|sent)\\b", hint: "Say: *Avocados are exported to the United States.*" }
      ]
    }
  ],

  grammar: [
    { label: "Present passive", pattern: "\\b(is|are)\\s+\\w+(ed|en|wn|ut|ld|ade|ound)\\b" },
    { label: "Past passive", pattern: "\\b(was|were)\\s+\\w+(ed|en|wn|ut|ld|ade|ound)\\b" },
    { label: "*by* + who does it", pattern: "\\bby\\s+(\\w+\\s+){0,3}\\w+" },
    { label: "*made of / made in*", pattern: "\\bmade (of|in|by)\\b" }
  ]
};
