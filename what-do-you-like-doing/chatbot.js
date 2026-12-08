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
  title: "Talk with Mia about your free time",
  greeting: "Hi {name}! I'm Mia. Let's talk about free time: what you love, like and hate doing. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What do you like doing in your free time?",
      checks: [
        { label: "*like / love / enjoy* + *-ing*", pattern: "\\b(like|love|enjoy)s?\\s+\\w+ing\\b", hint: "Use *-ing*: *I like playing video games.*" }
      ]
    },
    {
      ask: "Is there anything you hate doing?",
      checks: [
        { label: "*hate / can't stand / don't like* + *-ing*", pattern: "\\b(hate|can not stand|do not like|do not enjoy)\\s+\\w+ing\\b", hint: "Say: *I hate cleaning.*" }
      ],
      react: ["Me too, honestly!"]
    },
    {
      ask: "Do you like cooking?",
      checks: [
        { label: "Answered *Yes, I do / No, I don't* or with *like…*", pattern: "\\b(yes i do|no i do not|i (really )?(like|love|hate|enjoy|do not mind|do not like) (it|cooking))\\b", hint: "Answer: *Yes, I do. I love cooking.* or *No, I don't.*" }
      ]
    },
    {
      ask: "What does your best friend like doing?",
      checks: [
        { label: "*He / she likes* + *-ing*", pattern: "\\b(he|she|my \\w+)\\s+(really\\s+)?(likes|loves|enjoys|hates)\\s+\\w+ing\\b", hint: "Remember the *-s*: *She likes dancing.*" }
      ]
    },
    {
      ask: "What do you like doing on weekends?",
      checks: [
        { label: "*like / love* + *-ing*", pattern: "\\b(like|love|enjoy)s?\\s+\\w+ing\\b", hint: "Say: *On weekends I love going out with friends.*" }
      ]
    },
    {
      ask: "I don't like getting up early. And you?",
      minWords: 2,
      checks: [
        { label: "Agreed or disagreed (*Me neither / I do*)", pattern: "\\b(me neither|neither do i|i do not either|really i do|i do(?! not)|me too)\\b", hint: "Agree: *Me neither!* or disagree: *Really? I do!*" }
      ]
    },
    {
      ask: "Do you prefer watching movies or reading books? Why?",
      checks: [
        { label: "Said what you prefer", words: ["prefer", "like", "love"], hint: "Say: *I prefer watching movies…*" },
        { label: "Gave a reason", words: ["because"], hint: "Add a reason: *…because it's relaxing.*" }
      ]
    }
  ],

  grammar: [
    { label: "*like / love / hate* + *-ing*", pattern: "\\b(like|love|hate|enjoy)s?\\s+\\w+ing\\b" },
    { label: "*he / she likes*", pattern: "\\b(he|she|my \\w+)\\s+(likes|loves|hates|enjoys)\\b" },
    { label: "*don't mind*", pattern: "\\bdo not mind\\b" },
    { label: "*Me too / Me neither*", pattern: "\\b(me too|me neither)\\b" }
  ]
};
