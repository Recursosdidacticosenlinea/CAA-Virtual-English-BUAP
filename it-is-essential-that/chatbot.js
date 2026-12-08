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
  title: "Talk with Mia: rules and recommendations",
  greeting: "Good afternoon, {name}. I'm Mia, chair of the student committee. Let's write some new rules, using the subjunctive. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What is essential that every student do before an exam?",
      checks: [
        { label: "Subjunctive after *essential / vital / important that*", pattern: "\\b(essential|vital|important|crucial|imperative|necessary) that\\s+\\w+(\\s+\\w+)?\\s+\\w+", hint: "Try: *It is essential that every student get enough sleep.*" }
      ]
    },
    {
      ask: "What would you recommend that the university change?",
      checks: [
        { label: "*recommend that* + subject + base verb", pattern: "\\brecommend(s|ed)? that\\b", hint: "Try: *I recommend that the library be open on Sundays.*" }
      ]
    },
    {
      ask: "A doctor insists that you rest. What else might a doctor insist on?",
      checks: [
        { label: "*insist that* + base verb", pattern: "\\binsist(s|ed)? (that|on)\\b", hint: "Try: *The doctor insists that I drink more water.*" }
      ]
    },
    {
      ask: "Propose a new rule for your class.",
      checks: [
        { label: "*propose / suggest that…*", pattern: "\\b(propose|suggest|request|demand)(s|ed)? that\\b", hint: "Try: *I propose that phones be switched off during class.*" }
      ]
    },
    {
      ask: "Complete: 'It is important that no one ___ during the exam.'",
      minWords: 1,
      checks: [
        { label: "Base form after *that no one*", pattern: "\\bthat no one (be|talk|use|speak|leave|cheat|copy|eat|look)\\b|\\b(talk|use|speak|leave|cheat|copy)\\b", hint: "Try: *It is important that no one talk during the exam.*" }
      ]
    },
    {
      ask: "Some students think the rules are too strict. Respond with 'Be that as it may…'",
      checks: [
        { label: "*Be that as it may*", words: ["be that as it may"], hint: "Start with: *Be that as it may, rules are necessary.*" }
      ],
      react: ["A very formal response!"]
    },
    {
      ask: "What do you demand that politicians do?",
      checks: [
        { label: "*demand that* + subject + base verb", pattern: "\\bdemand(s|ed)? that\\b", hint: "Try: *I demand that politicians be honest.*" }
      ]
    }
  ],

  grammar: [
    { label: "Subjunctive after adjectives (*essential that he be*)", pattern: "\\b(essential|vital|important|crucial|imperative) that\\b" },
    { label: "Subjunctive after verbs (*recommend that*)", pattern: "\\b(recommend|insist|propose|suggest|demand|request)(s|ed)? that\\b" },
    { label: "Fixed expressions (*Be that as it may*)", pattern: "\\b(be that as it may|come what may|so be it)\\b" }
  ]
};
