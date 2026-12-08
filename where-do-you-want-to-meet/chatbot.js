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
  title: "Talk with Mia: making plans to meet",
  greeting: "Hi {name}! I'm Mia. Let's make plans to meet this week. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What are you going to do this weekend?",
      checks: [
        { label: "Used *going to* + verb", pattern: "\\bgoing to\\s+\\w+", hint: "Say: *I'm going to visit my cousins.*" }
      ]
    },
    {
      ask: "Do you want to meet for coffee? Where?",
      checks: [
        { label: "Suggested a place", words: ["cafe", "café", "coffee shop", "park", "mall", "plaza", "zócalo", "zocalo", "library", "entrance", "station", "restaurant", "university", "school"], hint: "Say: *Let's meet at the café near the park.*" },
        { label: "Made a suggestion (*Let's… / Shall we…? / How about…?*)", pattern: "\\b(let us|let's|shall we|how about|we could|why do not we|what about)\\b|\\bat the\\b", hint: "Suggest: *Let's meet at…* or *How about…?*" }
      ]
    },
    {
      ask: "What time shall we meet?",
      minWords: 2,
      checks: [
        { label: "Said a time", words: ["at #", "# o'clock", "noon", "in the morning", "in the afternoon"], hint: "Say: *At four o'clock?*" }
      ]
    },
    {
      ask: "Oh no, I don't have money for the bus!",
      checks: [
        { label: "Offer with *I'll*", pattern: "\\bi will\\s+\\w+", hint: "Offer: *Don't worry, I'll pay for you.*" }
      ],
      react: ["Thank you, you're the best!"]
    },
    {
      ask: "Do you think it will rain tomorrow?",
      checks: [
        { label: "A prediction with *will / won't*", pattern: "\\b(it will|it will not|will rain|i think it|probably)\\b", hint: "Say: *I don't think it will rain.*" }
      ]
    },
    {
      ask: "What are you going to study next year?",
      checks: [
        { label: "Used *going to*", pattern: "\\bgoing to\\s+\\w+", hint: "Say: *I'm going to study architecture.*" }
      ]
    },
    {
      ask: "Where will you live in ten years, do you think?",
      checks: [
        { label: "Used *will*", pattern: "\\b(will|will not|will probably)\\b", hint: "Say: *I think I'll live in Monterrey.*" }
      ]
    }
  ],

  grammar: [
    { label: "*going to* for plans", pattern: "\\bgoing to\\s+\\w+" },
    { label: "*will* for offers and decisions", pattern: "\\bi will\\s+\\w+" },
    { label: "*will* for predictions", pattern: "\\b(it|you|they|he|she) will\\b|\\bi think\\b.*\\bwill\\b" },
    { label: "Suggestions (*Let's, Shall we…?*)", pattern: "\\b(let us|let's|shall we|how about)\\b" }
  ]
};
