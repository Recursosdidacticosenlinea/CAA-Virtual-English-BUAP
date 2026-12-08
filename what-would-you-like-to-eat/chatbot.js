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
  title: "Talk with Mia at the restaurant",
  greeting: "Hi {name}! I'm Mia, your waitress today at La Cuchara restaurant. Ready to order?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Hello! What would you like to eat?",
      checks: [
        { label: "Ordered politely (*I'd like… / Can I have…*)", pattern: "\\b(i would like|can i have|could i have|i will have|i want)\\b", hint: "Say: *I'd like the chicken soup, please.*" }
      ]
    },
    {
      ask: "Would you like something to drink?",
      checks: [
        { label: "Ordered a drink", words: ["a glass of", "a bottle of", "a cup of", "some", "water", "juice", "coffee", "tea", "soda", "lemonade", "no thank"], hint: "Say: *Yes, a glass of orange juice, please.*" }
      ]
    },
    {
      ask: "How many tacos would you like?",
      minWords: 2,
      checks: [
        { label: "Said a number", words: ["#", "a few", "some"], hint: "Say: *Three tacos, please.*" }
      ]
    },
    {
      ask: "How much sugar do you want in your coffee?",
      minWords: 2,
      checks: [
        { label: "Said a quantity", words: ["a little", "a lot", "no sugar", "some", "one", "two", "not much", "none", "any", "spoon"], hint: "Say: *Just a little, please.*" }
      ]
    },
    {
      ask: "Is there any food you don't eat?",
      checks: [
        { label: "Used *don't / any*", pattern: "\\b(do not eat|do not like|any|never eat|can not eat)\\b", hint: "Say: *I don't eat any seafood.*" }
      ]
    },
    {
      ask: "What do you usually have for breakfast?",
      checks: [
        { label: "Countable / uncountable food", words: ["bread", "eggs", "fruit", "cereal", "milk", "coffee", "tea", "juice", "tortillas", "beans", "yogurt", "an apple", "a banana", "some"], min: 2, hint: "Say: *I have some bread and a glass of milk.*" }
      ]
    },
    {
      ask: "What's in your fridge right now?",
      checks: [
        { label: "Used *there is / there are*", pattern: "\\bthere (is|are)\\b", hint: "Say: *There's some cheese and there are three eggs.*" },
        { label: "Used *some / any*", pattern: "\\b(some|any)\\b", hint: "Use *some* or *any*." }
      ]
    }
  ],

  grammar: [
    { label: "*I'd like / Would you like…?*", pattern: "\\b(i would like|would you like)\\b" },
    { label: "*some / any*", pattern: "\\b(some|any)\\b" },
    { label: "Containers (*a glass of, a bottle of*)", pattern: "\\ba (glass|bottle|cup|bowl|piece|slice) of\\b" },
    { label: "*how much / how many*", pattern: "\\bhow (much|many)\\b" }
  ]
};
