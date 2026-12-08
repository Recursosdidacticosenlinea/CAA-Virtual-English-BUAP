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
  title: "Talk with Mia at the clothes store",
  greeting: "Hi {name}! I'm Mia, and today I work at a clothes store. You're the customer. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Hi! Can I help you?",
      checks: [
        { label: "Said what you're looking for", words: ["i am looking for", "i would like", "i want", "just looking", "i need"], hint: "Say: *Yes, I'm looking for a jacket.*" }
      ]
    },
    {
      ask: "What size are you?",
      minWords: 2,
      checks: [
        { label: "Said a size", words: ["small", "medium", "large", "extra large", "size #", "i am a #"], hint: "Say: *I'm a medium.* or *Size 28.*" }
      ]
    },
    {
      ask: "Here you are. Do you want to try it on?",
      minWords: 2,
      checks: [
        { label: "Answered politely", pattern: "\\b(yes please|can i try (it|them) on|try (it|them) on|no thank you|no thanks|sure)\\b", hint: "Say: *Yes, please. Where are the fitting rooms?*" }
      ]
    },
    {
      ask: "How does it fit?",
      checks: [
        { label: "Used *too* or *enough*", pattern: "\\btoo\\s+\\w+|\\w+\\s+enough\\b|\\b(fits|perfect)\\b", hint: "Say: *It's too big.* or *It isn't long enough.*" }
      ]
    },
    {
      ask: "We have it in other colors too. Anything else?",
      checks: [
        { label: "Asked the price or answered", words: ["how much", "is it", "are they", "that is all", "no thanks", "i will take", "do you have"], hint: "Ask: *How much is it?*" }
      ]
    },
    {
      ask: "That's 650 pesos. How would you like to pay?",
      minWords: 2,
      checks: [
        { label: "Said how you pay", words: ["by card", "in cash", "with cash", "with my card", "card", "cash"], hint: "Say: *By card, please.*" }
      ],
      react: ["Perfect, thank you!"]
    },
    {
      ask: "What clothes do you usually wear on weekends?",
      checks: [
        { label: "Named clothes", words: ["jeans", "t-shirt", "shirt", "pants", "sweater", "hoodie", "jacket", "sneakers", "shoes", "boots", "dress", "skirt", "shorts", "cap", "socks", "blouse", "coat", "scarf", "uniform", "sweatshirt"], min: 2, hint: "Say: *I usually wear jeans and a hoodie.*" }
      ]
    }
  ],

  grammar: [
    { label: "*too* + adjective", pattern: "\\btoo\\s+(big|small|long|short|tight|expensive|loose|dark|bright)\\b" },
    { label: "adjective + *enough*", pattern: "\\b\\w+\\s+enough\\b" },
    { label: "*it / them*", pattern: "\\b(try it on|try them on|it|them)\\b" },
    { label: "Polite requests (*I'd like, Can I…?*)", pattern: "\\b(i would like|can i|could i)\\b" }
  ]
};
