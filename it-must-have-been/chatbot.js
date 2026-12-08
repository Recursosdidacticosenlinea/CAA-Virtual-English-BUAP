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
  title: "Talk with Mia: solve the mysteries",
  greeting: "Hi {name}! I'm Mia. I have some little mysteries for you. Speculate with *must, might, can't*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Your friend didn't answer your messages all day. Why, do you think?",
      checks: [
        { label: "A modal of deduction (*must / might / could…*)", pattern: "\\b(must|might|may|could|can not)\\s+(have\\s+)?\\w+", hint: "Speculate: *She might have lost her phone.*" }
      ]
    },
    {
      ask: "The street is wet, but it isn't raining now. What happened?",
      checks: [
        { label: "Past deduction (*must have* + participle)", pattern: "\\b(must|might|may|could)\\s+have\\s+(\\w+ed|\\w+en|been|gone|done|seen|had|made|met|got|left|taken|eaten|found|lost|told|said|bought|thought|known|flown|won|sung|read|built|sent|spent|kept|felt|heard|paid|sold|taught|brought|become|begun|run|come|grown)", hint: "Say: *It must have rained earlier.*" }
      ]
    },
    {
      ask: "Someone ate the cake in your fridge! Who do you think it was?",
      checks: [
        { label: "*must have / might have / can't have*", pattern: "\\b(must|might|may|could|can not|could not)\\s+have\\s+(been|\\w+)", hint: "Say: *It must have been my brother. It can't have been my mom.*" }
      ],
      react: ["Ha ha, the cake thief!"]
    },
    {
      ask: "There are strange footprints in your kitchen. What could they be?",
      checks: [
        { label: "Present deduction (*could be, might be, must be*)", pattern: "\\b(could|might|may|must|can not)\\s+be\\b", hint: "Say: *They might be the cat's footprints.*" }
      ]
    },
    {
      ask: "Some people say aliens built the pyramids. What do you think?",
      checks: [
        { label: "*can't have / must have*", pattern: "\\b(can not|could not|must|might)\\s+have\\s+\\w+", hint: "Say: *Aliens can't have built them. People must have used ropes.*" }
      ]
    },
    {
      ask: "Your neighbor is carrying a huge box. What might be inside?",
      checks: [
        { label: "*might / could / must be*", pattern: "\\b(might|could|may|must)\\s+be\\b", hint: "Say: *It might be a new TV.*" }
      ]
    },
    {
      ask: "Tell me about a mystery you know. What must have happened?",
      checks: [
        { label: "A past modal of deduction", pattern: "\\b(must|might|may|could|can not)\\s+have\\s+\\w+", hint: "Say: *Someone must have taken it.*" }
      ]
    }
  ],

  grammar: [
    { label: "*must have* + participle", pattern: "\\bmust have\\s+\\w+" },
    { label: "*might / may / could have*", pattern: "\\b(might|may|could) have\\s+\\w+" },
    { label: "*can't have*", pattern: "\\b(can not|could not) have\\s+\\w+" },
    { label: "Present deduction (*must be, can't be*)", pattern: "\\b(must|might|could|can not)\\s+be\\b" }
  ]
};
