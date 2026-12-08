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
  title: "Talk with Mia about your experiences",
  greeting: "Hi {name}! I'm Mia. Let's talk about experiences: things you have and haven't done. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Have you ever been to the beach?",
      minWords: 2,
      checks: [
        { label: "Present perfect or short answer", pattern: "\\b(yes i have|no i have not|i have been|i have never been|i have never|never)\\b", hint: "Answer: *Yes, I have. I've been to Acapulco.*" }
      ]
    },
    {
      ask: "When did you go?",
      checks: [
        { label: "Past simple for details", pattern: "\\b(went|was|in \\d{4}|last|ago|when i was)\\b", hint: "Say: *I went last year.*" }
      ]
    },
    {
      ask: "Have you ever eaten something strange? What was it?",
      checks: [
        { label: "Present perfect (*I've eaten / tried*)", pattern: "\\bi have (never )?(eaten|tried|had)\\b|\\b(yes i have|no i have not)\\b", hint: "Say: *Yes, I have. I've eaten chapulines!*" }
      ],
      react: ["Wow, brave!"]
    },
    {
      ask: "Have you ever met a famous person?",
      checks: [
        { label: "Present perfect or *never*", pattern: "\\b(i have (never )?met|yes i have|no i have not|never)\\b", hint: "Say: *No, I've never met a famous person.*" }
      ]
    },
    {
      ask: "What's something you've never done but want to do?",
      checks: [
        { label: "*I've never* + participle", pattern: "\\bi have never\\s+\\w+", hint: "Say: *I've never flown on a plane.*" },
        { label: "Said you want to", words: ["want to", "would like to", "dream"], hint: "Add: *…but I want to.*" }
      ]
    },
    {
      ask: "Has your best friend ever traveled abroad?",
      checks: [
        { label: "*He / she has (never)…*", pattern: "\\b(he|she|my \\w+)\\s+(has|has not|has never)\\b|\\b(yes he has|yes she has|no he has not|no she has not)\\b", hint: "Say: *Yes, she has. She's been to Canada.*" }
      ]
    },
    {
      ask: "What's the most interesting thing you've ever done?",
      checks: [
        { label: "Present perfect or past", pattern: "\\b(i have|i went|i did|i was|i climbed|i visited|i met)\\b", hint: "Say: *The most interesting thing I've done is…*" }
      ]
    }
  ],

  grammar: [
    { label: "Present perfect (*I've been, I've eaten*)", pattern: "\\b(have|has)\\s+(never\\s+|ever\\s+)?(been|eaten|seen|done|met|tried|gone|had|flown|visited|traveled|climbed|won)\\b" },
    { label: "*ever / never*", pattern: "\\b(ever|never)\\b" },
    { label: "Past simple for details", pattern: "\\b(went|was|did|in \\d{4}|last year|ago)\\b" }
  ]
};
