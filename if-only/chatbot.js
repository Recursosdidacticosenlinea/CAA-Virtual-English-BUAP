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
  title: "Talk with Mia about decisions and regrets",
  greeting: "Hi {name}! I'm Mia. Let's talk about decisions, turning points and regrets. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Is there something you regret not doing?",
      checks: [
        { label: "*I wish I had… / If only… / I should have…*", pattern: "\\b(i wish i (had|would)|if only i (had|would)|i should have)\\b", hint: "Say: *I wish I had studied more.* or *I should have traveled.*" }
      ]
    },
    {
      ask: "If you had studied more last year, what would have been different?",
      checks: [
        { label: "*would have* + participle", pattern: "\\bwould (not )?(have\\s+)?(\\w+ed|\\w+en|been|gone|done|seen|had|made|met|got|left|taken|eaten|found|lost|told|said|bought|thought|known|flown|won|sung|read|built|sent|spent|kept|felt|heard|paid|sold|taught|brought|become|begun|run|come|grown)", hint: "Say: *I would have passed my exam.*" }
      ]
    },
    {
      ask: "What should you have done differently last week?",
      checks: [
        { label: "*should have* + participle", pattern: "\\bshould (not )?have\\s+\\w+", hint: "Say: *I should have slept more.*" }
      ]
    },
    {
      ask: "If you hadn't come to this school, where would you have studied?",
      checks: [
        { label: "*would have* + participle", pattern: "\\bwould (not )?have\\s+\\w+", hint: "Say: *I would have studied in Mexico City.*" }
      ]
    },
    {
      ask: "What do you wish you had right now?",
      checks: [
        { label: "*I wish I had / could…*", pattern: "\\bi wish i (had|could|was|were|would)\\b", hint: "Say: *I wish I had more free time.*" }
      ]
    },
    {
      ask: "Tell me about a good decision. What would have happened if you hadn't made it?",
      checks: [
        { label: "A third conditional", pattern: "\\bif i (had|would|had not|would not)\\b|\\bwould (not )?have\\b", hint: "Say: *If I hadn't taken that job, I wouldn't have met my best friend.*" }
      ],
      react: ["That's a great story."]
    },
    {
      ask: "What advice would you give your younger self?",
      checks: [
        { label: "*should have / I wish / If only*", pattern: "\\b(should have|i wish|if only|do not (?!know\\b)\\w+|you should)\\b", hint: "Say: *I wish I had been braver.*" }
      ]
    }
  ],

  grammar: [
    { label: "Third conditional (*If I had…, I would have…*)", pattern: "\\bif\\s+\\w+\\s+(had|would)\\b.*\\bwould (not )?have\\b|\\bwould (not )?have\\s+\\w+" },
    { label: "*I wish / If only* + past perfect", pattern: "\\b(i wish|if only)\\s+\\w+\\s+(had|would)\\b" },
    { label: "*should have* + participle", pattern: "\\bshould (not )?have\\s+\\w+" },
    { label: "*I wish* + past (present wish)", pattern: "\\bi wish i (could|was|were|had)\\b" }
  ]
};
