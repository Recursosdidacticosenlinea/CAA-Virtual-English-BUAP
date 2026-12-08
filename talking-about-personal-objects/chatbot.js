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
  title: "Talk with Mia about your special objects",
  greeting: "Hi {name}! I'm Mia. Tell me about the objects that are special to you. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Tell me about a special object you have. What is it?",
      checks: [
        { label: "Used *my* + object", pattern: "\\bmy\\s+\\w+", hint: "Say: *My special object is my grandmother's ring.*" }
      ]
    },
    {
      ask: "What color is it? How big is it?",
      checks: [
        { label: "Color or size", words: ["black", "white", "red", "blue", "green", "brown", "yellow", "pink", "purple", "gray", "grey", "silver", "gold", "small", "big", "large", "little", "tiny", "old", "new"], hint: "Say: *It's small and silver.*" }
      ]
    },
    {
      ask: "What is it made of?",
      checks: [
        { label: "Material (*made of…*)", words: ["made of", "wooden", "metal", "plastic", "leather", "cotton", "glass", "silver", "gold", "wood", "paper", "clay"], hint: "Say: *It's made of wood.*" }
      ]
    },
    {
      ask: "Who gave it to you, or whose was it before?",
      checks: [
        { label: "A possessive (*his, her, my grandma's…*)", pattern: "\\b(his|her|their|our|my)\\b|\\w+'s\\b", hint: "Say: *It was my grandfather's. His name was Pedro.*" }
      ],
      react: ["That's a beautiful story."]
    },
    {
      ask: "What does your best friend always carry in his or her bag?",
      checks: [
        { label: "Used *his / her*", pattern: "\\b(his|her)\\s+\\w+", hint: "Say: *Her phone, her keys and her water bottle.*" }
      ]
    },
    {
      ask: "What is your family's most important object?",
      checks: [
        { label: "Used *our*", pattern: "\\bour\\s+\\w+", hint: "Use *our*: *Our family photo album.*" }
      ]
    },
    {
      ask: "Do you take good care of your things?",
      checks: [
        { label: "Possessive adjectives", pattern: "\\b(my|its|their|his|her)\\b", hint: "Say: *Yes, I keep my things in their place.*" }
      ]
    }
  ],

  grammar: [
    { label: "*my / your / his / her / our / their*", pattern: "\\b(my|your|his|her|our|their)\\s+\\w+" },
    { label: "*its*", pattern: "\\bits\\s+\\w+" },
    { label: "*made of*", pattern: "\\bmade of\\b" },
    { label: "Adjective before noun", pattern: "\\b(small|big|old|new|black|white|silver|wooden|leather)\\s+\\w+" }
  ]
};
