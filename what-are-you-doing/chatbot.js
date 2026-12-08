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
  title: "Talk with Mia: what's happening now?",
  greeting: "Hi {name}! I'm Mia. Let's talk about what's happening right now. Use *am, is, are* + *-ing*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What are you doing right now?",
      checks: [
        { label: "*I'm* + *-ing*", pattern: "\\bi am\\s+(not\\s+)?\\w+ing\\b", hint: "Say: *I'm practicing English with you!*" }
      ],
      react: ["Ha ha, of course!"]
    },
    {
      ask: "Where are you right now?",
      checks: [
        { label: "Said where (*I'm at / in…*)", pattern: "\\b(i am)\\s+(at|in|on)\\b|\\bat home\\b", hint: "Say: *I'm at home, in my room.*" }
      ]
    },
    {
      ask: "What is someone in your house doing right now?",
      checks: [
        { label: "*He / she is* + *-ing*", pattern: "\\b(he|she|my \\w+|they)\\s+(is|are)\\s+(probably\\s+)?\\w+ing\\b", hint: "Say: *My mom is cooking.*" }
      ]
    },
    {
      ask: "Are you listening to music right now?",
      minWords: 2,
      checks: [
        { label: "Short answer (*Yes, I am / No, I'm not*)", pattern: "\\b(yes i am|no i am not)\\b|\\bi am (not )?listening\\b", hint: "Answer: *Yes, I am.* or *No, I'm not.*" }
      ]
    },
    {
      ask: "What are your friends doing at the moment, do you think?",
      checks: [
        { label: "*They are* + *-ing*", pattern: "\\b(they|my friends|friends)\\s+(are|is)\\s+(probably\\s+)?\\w+ing\\b", hint: "Say: *They're probably studying.*" }
      ]
    },
    {
      ask: "Imagine you look out the window. What are people doing?",
      checks: [
        { label: "*is / are* + *-ing*", pattern: "\\b(is|are)\\s+\\w+ing\\b", hint: "Say: *A man is walking his dog.*" }
      ]
    },
    {
      ask: "What are you NOT doing right now?",
      checks: [
        { label: "Negative (*I'm not* + *-ing*)", pattern: "\\b(am not|is not|are not)\\s+\\w+ing\\b", hint: "Say: *I'm not sleeping!*" }
      ],
      react: ["Good, because we're talking!"]
    }
  ],

  grammar: [
    { label: "*I'm* + *-ing*", pattern: "\\bi am\\s+\\w+ing\\b" },
    { label: "*he / she is* + *-ing*", pattern: "\\b(he|she|my \\w+)\\s+is\\s+\\w+ing\\b" },
    { label: "*they are* + *-ing*", pattern: "\\b(they|we)\\s+are\\s+\\w+ing\\b" },
    { label: "Negative (*'m not, isn't, aren't*)", pattern: "\\b(am not|is not|are not)\\s+\\w+ing\\b" }
  ]
};
