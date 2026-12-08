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
  title: "Talk with Mia about your future",
  greeting: "Hi {name}! I'm Mia. Let's imagine your future. Use *will be* + *-ing* and *will have* + participle. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What will you be doing this time next year?",
      checks: [
        { label: "Future continuous (*will be* + *-ing*)", pattern: "\\bwill (probably |still )?be\\s+\\w+ing\\b", hint: "Say: *This time next year I'll be studying in Canada.*" }
      ]
    },
    {
      ask: "What will you have finished by the end of this year?",
      checks: [
        { label: "Future perfect (*will have* + participle)", pattern: "\\bwill (probably )?have\\s+(\\w+ed|\\w+en|been|gone|done|seen|had|made|met|got|left|taken|eaten|found|lost|told|said|bought|thought|known|flown|won|sung|read|built|sent|spent|kept|felt|heard|paid|sold|taught|brought|become|begun|run|come|grown)", hint: "Say: *I'll have finished my degree.*" }
      ]
    },
    {
      ask: "Where will you be living in five years?",
      checks: [
        { label: "*will be living*", pattern: "\\bwill (probably |still )?be\\s+(living|working|studying)\\b", hint: "Say: *I'll be living in Monterrey.*" }
      ]
    },
    {
      ask: "By the time you're thirty, what will you have achieved?",
      checks: [
        { label: "*will have* + participle", pattern: "\\bwill (probably )?have\\s+\\w+", hint: "Say: *I'll have started my own business.*" }
      ],
      react: ["Ambitious!"]
    },
    {
      ask: "What do you think people will be using in 2050?",
      checks: [
        { label: "*will be* + *-ing*", pattern: "\\bwill (probably )?be\\s+\\w+ing\\b", hint: "Say: *People will be using flying cars.*" }
      ]
    },
    {
      ask: "Will you have learned another language by 2030?",
      checks: [
        { label: "*will have / won't have*", pattern: "\\b(will|will not) (probably )?have\\s+\\w+|\\b(yes i will|no i will not)\\b", hint: "Say: *Yes, I'll have learned French.*" }
      ]
    },
    {
      ask: "This time tomorrow, what will you be doing?",
      checks: [
        { label: "*will be* + *-ing*", pattern: "\\bwill (probably )?be\\s+\\w+ing\\b", hint: "Say: *I'll be sitting in class.*" }
      ]
    }
  ],

  grammar: [
    { label: "Future continuous (*will be + -ing*)", pattern: "\\bwill (probably |still )?be\\s+\\w+ing\\b" },
    { label: "Future perfect (*will have + participle*)", pattern: "\\bwill (probably )?have\\s+\\w+" },
    { label: "*by / by the time*", pattern: "\\bby (the time|then|\\d{4}|the end)\\b" }
  ]
};
