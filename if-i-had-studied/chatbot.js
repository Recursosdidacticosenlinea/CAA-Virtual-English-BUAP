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
  title: "Talk with Mia: alternative pasts",
  greeting: "Hi {name}! I'm Mia. Let's imagine different pasts and presents with mixed conditionals. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "If you had chosen a different career, what would you be doing now?",
      checks: [
        { label: "Mixed conditional (*would* + verb … *now*)", pattern: "\\bwould (probably |still )?(be|have|live|work)\\b", hint: "Try: *If I had studied medicine, I would be a doctor now.*" }
      ]
    },
    {
      ask: "If you weren't so busy, what would you have done last weekend?",
      checks: [
        { label: "*would have* + participle", pattern: "\\bwould (not )?(probably )?have\\s+\\w+", hint: "Try: *I would have gone to the beach.*" }
      ]
    },
    {
      ask: "Complete this: I won't go out tonight unless…",
      checks: [
        { label: "Used *unless*", pattern: "\\bunless\\b", hint: "Try: *I won't go out unless my friends invite me.*" }
      ]
    },
    {
      ask: "Would you work abroad? Under what conditions? Use *provided that* or *as long as*.",
      checks: [
        { label: "*provided that / as long as / on condition that*", pattern: "\\b(provided|providing|as long as|on condition that)\\b", hint: "Try: *I would, provided that the salary was good.*" }
      ]
    },
    {
      ask: "Had you learned English as a child, how would your life be different?",
      checks: [
        { label: "Inverted conditional or *would*", pattern: "\\b(had i|were i|should i)\\b|\\bwould\\b", hint: "Try: *Had I learned English earlier, I would have more opportunities.*" }
      ]
    },
    {
      ask: "But for your family, where would you be today?",
      checks: [
        { label: "*But for… / would*", pattern: "\\b(but for|without)\\b|\\bwould\\b", hint: "Try: *But for my family, I wouldn't be at university.*" }
      ],
      react: ["Family is important."]
    },
    {
      ask: "Should you need help with English, who would you ask?",
      checks: [
        { label: "*would* or *Should I…*", pattern: "\\b(would|should i need)\\b", hint: "Try: *Should I need help, I would ask my teacher.*" }
      ]
    }
  ],

  grammar: [
    { label: "Mixed conditionals", pattern: "\\bif\\b.*\\b(had|were|was)\\b.*\\bwould\\b" },
    { label: "*unless / provided that / as long as*", pattern: "\\b(unless|provided|providing|as long as|on condition that)\\b" },
    { label: "Inverted conditionals (*Had I…, Were it not for…*)", pattern: "\\b(had i|were i|were it not|should you|should i)\\b" },
    { label: "*But for*", pattern: "\\bbut for\\b" }
  ]
};
