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
  title: "Debate with Mia",
  greeting: "Hi {name}! I'm Mia, your debate partner. Motion: Cars should be banned from historic city centers. Let's build your argument step by step. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",
  reactions: ["Strong point.", "Well argued.", "Interesting angle.", "That's persuasive.", "Good, keep going.", "Nicely put."],

  questions: [
    {
      ask: "What's your position on the motion?",
      checks: [
        { label: "A clear position (*I believe / In my view…*)", pattern: "\\b(i believe|in my view|i think|i would argue|i am in favou?r|i am against|i agree|i disagree|i support|i oppose)\\b", hint: "State your position: *In my view, cars should be banned because…*" }
      ]
    },
    {
      ask: "Give me your first argument.",
      checks: [
        { label: "*First and foremost / Firstly…*", pattern: "\\b(first and foremost|firstly|first of all|to begin with|my first argument)\\b", hint: "Start with *First and foremost,…*" }
      ]
    },
    {
      ask: "Add another argument.",
      checks: [
        { label: "*Moreover / Furthermore / What is more…*", pattern: "\\b(moreover|furthermore|in addition|what is more|besides|additionally)\\b", hint: "Use *Moreover,…* or *What is more,…*" }
      ]
    },
    {
      ask: "Now concede a point to the other side.",
      checks: [
        { label: "A concession (*Admittedly / Granted / While it is true…*)", pattern: "\\b(admittedly|granted|while it is true|although|it is true that|i admit)\\b", hint: "Try: *Admittedly, some businesses might lose customers.*" }
      ]
    },
    {
      ask: "And now counter-argue.",
      checks: [
        { label: "A counter-argument (*However / Nevertheless…*)", pattern: "\\b(however|nevertheless|nonetheless|on the other hand|even so|but)\\b", hint: "Try: *Nevertheless, the benefits are greater.*" }
      ]
    },
    {
      ask: "Make one of your claims more cautious.",
      checks: [
        { label: "Hedging (*may, tend to, arguably…*)", pattern: "\\b(may|might|could|tends? to|arguably|it could be argued|suggests?|likely|appears)\\b", hint: "Try: *This could arguably reduce pollution.*" }
      ]
    },
    {
      ask: "Conclude your argument.",
      checks: [
        { label: "A conclusion (*In conclusion / All things considered…*)", pattern: "\\b(in conclusion|to sum up|all things considered|overall|to conclude|in short)\\b", hint: "Start with *All things considered,…*" }
      ],
      react: ["Excellent debate!"]
    }
  ],

  grammar: [
    { label: "Adding (*moreover, furthermore*)", pattern: "\\b(moreover|furthermore|in addition|what is more)\\b" },
    { label: "Contrasting (*however, nevertheless*)", pattern: "\\b(however|nevertheless|nonetheless|on the other hand)\\b" },
    { label: "Conceding (*admittedly, granted*)", pattern: "\\b(admittedly|granted|while it is true)\\b" },
    { label: "Hedging (*arguably, tend to, may*)", pattern: "\\b(arguably|tends? to|it could be argued|may|might)\\b" },
    { label: "Concluding", pattern: "\\b(in conclusion|to sum up|all things considered)\\b" }
  ]
};
