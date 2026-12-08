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
  title: "Talk with Mia at the Lost and Found",
  greeting: "Hi {name}! I'm Mia and I work at the Lost and Found today. Let's find out whose things these are. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "I found a black phone on the table. Is it yours?",
      minWords: 2,
      checks: [
        { label: "Answered with *mine / not mine*", pattern: "\\b(it is mine|it is not mine|yes it is|no it is not|mine|not mine)\\b", hint: "Answer: *Yes, it's mine!* or *No, it isn't mine.*" }
      ]
    },
    {
      ask: "And this bag here, whose is it, do you think?",
      checks: [
        { label: "A possessive (*'s, his, hers, theirs*)", pattern: "\\w+'s\\b|\\b(his|hers|theirs|mine|yours|ours)\\b", hint: "Say: *I think it's Laura's.* or *It's hers.*" }
      ]
    },
    {
      ask: "What's in your backpack today?",
      checks: [
        { label: "Used *my* + things", pattern: "\\bmy\\s+\\w+", hint: "Say: *My phone, my keys and my notebook.*" },
        { label: "Named at least two things", words: ["phone", "keys", "wallet", "notebook", "laptop", "charger", "headphones", "pencil case", "water bottle", "glasses", "book", "umbrella", "id card", "jacket", "pen"], min: 2, hint: "Name two things: *my phone and my keys…*" }
      ]
    },
    {
      ask: "Look at something near you. What is this?",
      checks: [
        { label: "*This is / These are…*", pattern: "\\b(this is|these are)\\b", hint: "Say: *This is my pencil case.*" }
      ]
    },
    {
      ask: "And something far from you? What's that?",
      checks: [
        { label: "*That is / Those are…*", pattern: "\\b(that is|those are)\\b", hint: "Say: *That is my brother's jacket.*" }
      ]
    },
    {
      ask: "Do you ever borrow your sister's or your friend's things?",
      checks: [
        { label: "A possessive (*'s, her, his*)", pattern: "\\w+'s\\b|\\b(her|his|their)\\s+\\w+", hint: "Say: *Yes, I borrow my sister's charger.*" }
      ]
    },
    {
      ask: "Whose phone is the newest in your family?",
      checks: [
        { label: "Answered with *'s* or a possessive pronoun", pattern: "\\w+'s\\b|\\b(mine|his|hers|theirs|ours)\\b", hint: "Say: *My dad's phone is the newest.* or *Mine!*" }
      ],
      react: ["Lucky you!"]
    }
  ],

  grammar: [
    { label: "*this / that / these / those*", pattern: "\\b(this|that|these|those)\\s+(is|are|\\w+)\\b" },
    { label: "Possessive *'s*", pattern: "\\w+'s\\s+\\w+" },
    { label: "Possessive pronouns (*mine, yours…*)", pattern: "\\b(mine|yours|his|hers|ours|theirs)\\b" },
    { label: "*Whose…?*", pattern: "\\bwhose\\b" }
  ]
};
