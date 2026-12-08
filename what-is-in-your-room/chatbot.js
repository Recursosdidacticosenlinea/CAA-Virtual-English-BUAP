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
  title: "Talk with Mia about your room",
  greeting: "Hi {name}! I'm Mia. Tell me about your room. Use *there is* and *there are*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What's in your bedroom?",
      checks: [
        { label: "Used *there is / there are*", pattern: "\\bthere (is|are)\\b", hint: "Say: *There's a bed and there are two shelves.*" }
      ]
    },
    {
      ask: "Is there a desk in your room?",
      minWords: 3,
      checks: [
        { label: "Short answer (*Yes, there is / No, there isn't*)", pattern: "\\b(yes there is|no there is not|there is a desk|there is not)\\b", hint: "Answer: *Yes, there is.* or *No, there isn't.*" }
      ]
    },
    {
      ask: "Are there any posters or pictures on the walls?",
      checks: [
        { label: "*there are (some) / there aren't any*", pattern: "\\b(yes there are|no there are not|there are (some|\\w+)|there are not any)\\b", hint: "Say: *Yes, there are some posters.* or *No, there aren't any.*" }
      ]
    },
    {
      ask: "Where is your bed?",
      checks: [
        { label: "A preposition of place", words: ["next to", "under", "between", "in front of", "behind", "near", "opposite", "on the left", "on the right", "in the corner"], hint: "Say: *My bed is next to the window.*" }
      ]
    },
    {
      ask: "How many windows are there in your room?",
      checks: [
        { label: "*There is / there are* + number", pattern: "\\bthere (is|are)\\s+(\\d+|one|two|three|four|five|a|no|only)\\b", hint: "Say: *There's one window.* or *There are two windows.*" }
      ]
    },
    {
      ask: "What's your favorite thing in your room?",
      checks: [
        { label: "Said your favorite thing", words: ["favorite", "favourite"], hint: "Say: *My favorite thing is my guitar.*" }
      ],
      react: ["That sounds nice!"]
    },
    {
      ask: "Is there anything you want for your room?",
      checks: [
        { label: "Said what you want", words: ["want", "would like", "need"], hint: "Say: *I want a big mirror.*" }
      ]
    }
  ],

  grammar: [
    { label: "*there is / there's*", pattern: "\\bthere is\\b" },
    { label: "*there are*", pattern: "\\bthere are\\b" },
    { label: "*some / any*", pattern: "\\b(some|any)\\b" },
    { label: "Prepositions of place", pattern: "\\b(next to|under|between|in front of|behind|near|opposite)\\b" }
  ]
};
