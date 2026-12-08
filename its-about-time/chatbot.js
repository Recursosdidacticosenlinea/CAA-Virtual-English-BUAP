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
  title: "Talk with Mia: complaints and wishes",
  greeting: "Hi {name}! I'm Mia. Let's talk about things that should change, using the unreal past. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What should change at your school? Start with: It's high time…",
      checks: [
        { label: "*It's (high / about) time* + past", pattern: "\\bit is (high |about )?time (we|they|the|you|i|people|\\w+) \\w+", hint: "Try: *It's high time the school fixed the Wi-Fi.*" }
      ]
    },
    {
      ask: "Your roommate plays loud music at 2 a.m. What do you wish?",
      checks: [
        { label: "*I wish (he / she / you) would…*", pattern: "\\bi wish (you|he|she|they|my \\w+) would\\b", hint: "Try: *I wish he would turn the music down.*" }
      ],
      react: ["That would drive me crazy too!"]
    },
    {
      ask: "Shall I cook tonight, or would you rather do it? Use: I'd rather you…",
      checks: [
        { label: "*I'd rather* + subject + past", pattern: "\\bi would rather (you|we|he|she|they)\\s+\\w+", hint: "Try: *I'd rather you cooked tonight.*" }
      ]
    },
    {
      ask: "Describe someone who acts like a boss but isn't. Use: as if…",
      checks: [
        { label: "*as if / as though*", pattern: "\\bas (if|though)\\b", hint: "Try: *He talks as if he were the boss.*" }
      ]
    },
    {
      ask: "What if we went to the beach this weekend?",
      checks: [
        { label: "A response or suggestion (*What if / Suppose / That would…*)", pattern: "\\b(what if|suppose|supposing|that would|i would|we could)\\b", hint: "Try: *That would be great! Suppose we left on Friday?*" }
      ]
    },
    {
      ask: "What do you wish people would stop doing?",
      checks: [
        { label: "*I wish people would…*", pattern: "\\bwish (people|they|everyone|\\w+) would\\b", hint: "Try: *I wish people would stop throwing trash on the street.*" }
      ]
    },
    {
      ask: "Is it time for you to start something new in your life?",
      checks: [
        { label: "*It's time to… / It's time I…*", pattern: "\\bit is (high |about )?time (to|i|for)\\b", hint: "Try: *Yes, it's about time I learned to drive.*" }
      ]
    }
  ],

  grammar: [
    { label: "*It's (high) time* + past", pattern: "\\bit is (high |about )?time\\b" },
    { label: "*I'd rather* + past", pattern: "\\bi would rather\\s+\\w+\\s+\\w+" },
    { label: "*as if / as though*", pattern: "\\bas (if|though)\\b" },
    { label: "*wish* + *would*", pattern: "\\bwish\\s+\\w+\\s+would\\b" },
    { label: "*Suppose / What if*", pattern: "\\b(suppose|supposing|what if)\\b" }
  ]
};
