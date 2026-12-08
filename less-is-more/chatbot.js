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
  title: "Talk with Mia: short and natural",
  greeting: "Hi {name}! I'm Mia. Let's chat the way people really talk: short answers, no repetition. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",
  reactions: ["Natural!", "Perfect.", "That's how people say it.", "Nice and short.", "Great.", "Exactly."],

  questions: [
    {
      ask: "Are you coming to the party tonight?",
      minWords: 2,
      checks: [
        { label: "A natural short answer (*I'd love to / I might / I think so…*)", pattern: "\\b(i would love to|i might|i think so|i hope so|i am afraid not|i do not think so|probably|i will|i can not)\\b", hint: "Try: *I'd love to, but I can't.* or *I think so.*" }
      ]
    },
    {
      ask: "I've never been to Europe.",
      minWords: 2,
      checks: [
        { label: "An echo response (*Neither have I / I have*)", pattern: "\\b(neither have i|nor have i|me neither|i have|really)\\b", hint: "Agree: *Neither have I.* or disagree: *I have!*" }
      ]
    },
    {
      ask: "I love Mexican food.",
      minWords: 2,
      checks: [
        { label: "An echo response (*So do I / I don't*)", pattern: "\\b(so do i|me too|i do too|i do not(?! know)|really|i do(?! not))\\b", hint: "Agree: *So do I!*" }
      ]
    },
    {
      ask: "Will it rain tomorrow?",
      minWords: 2,
      checks: [
        { label: "Substitution with *so / not*", pattern: "\\b(i hope not|i think so|i do not think so|i hope so|i am afraid so|i am afraid not|probably not|i suppose so)\\b", hint: "Try: *I hope not!* or *I don't think so.*" }
      ]
    },
    {
      ask: "Which phone do you want, the black one or the white one?",
      minWords: 2,
      checks: [
        { label: "Substitution with *one*", pattern: "\\b(the \\w+ one|this one|that one|either one|neither|both)\\b", hint: "Try: *The black one, please.*" }
      ]
    },
    {
      ask: "Did you finish the report?",
      minWords: 2,
      checks: [
        { label: "A short answer (*I did / not yet…*)", pattern: "\\b(yes i did|no i did not|i have|not yet|almost|i am about to|i did)\\b", hint: "Try: *Not yet, but I will.*" }
      ]
    },
    {
      ask: "Can you help me move house on Saturday?",
      minWords: 2,
      checks: [
        { label: "Ellipsis (*I'd love to / I'd rather not / Sure, I can*)", pattern: "\\b(i would love to|sure i can|i can|i can not|i would rather not|i will|of course)\\b", hint: "Try: *I'd love to, but I can't.*" }
      ],
      react: ["Thanks anyway!"]
    }
  ],

  grammar: [
    { label: "Ellipsis (*I'd love to, I might*)", pattern: "\\b(i would love to|i might|i would like to|i can|i will)\\b" },
    { label: "Substitution *so / not*", pattern: "\\b(i think so|i hope not|i hope so|i am afraid (so|not)|i do not think so)\\b" },
    { label: "Echo responses (*So do I, Neither have I*)", pattern: "\\b(so|neither|nor) (do|does|did|have|has|am|is|can|will) i\\b" },
    { label: "*one / ones*", pattern: "\\b(the \\w+ one|this one|that one|ones)\\b" }
  ]
};
