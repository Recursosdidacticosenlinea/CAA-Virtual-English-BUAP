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
  title: "Talk with Mia about people and places",
  greeting: "Hi {name}! I'm Mia. Let's talk about people and places that matter to you. Use *who, which, where, whose*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Who is a person who has influenced you?",
      checks: [
        { label: "A relative clause with *who / that*", pattern: "\\b(who|that)\\b", hint: "Say: *My aunt is the person who inspired me.*" }
      ]
    },
    {
      ask: "Describe a place where you feel happy.",
      checks: [
        { label: "A relative clause with *where*", pattern: "\\bwhere\\b", hint: "Say: *It's the park where I play with my dog.*" }
      ]
    },
    {
      ask: "What's a book or a movie that changed your mind about something?",
      checks: [
        { label: "*that / which*", pattern: "\\b(that|which)\\b", hint: "Say: *It's a movie that made me think about the environment.*" }
      ]
    },
    {
      ask: "Do you know someone whose job is really interesting?",
      checks: [
        { label: "A relative clause with *whose*", pattern: "\\bwhose\\b", hint: "Say: *My cousin, whose job is in a zoo, takes care of lions.*" }
      ]
    },
    {
      ask: "Tell me about your favorite teacher.",
      checks: [
        { label: "At least one relative clause", pattern: "\\b(who|that|whose|where|which)\\b", hint: "Say: *She's the teacher who taught me to love English.*" }
      ],
      react: ["What a great teacher!"]
    },
    {
      ask: "What's a year that was important for you?",
      checks: [
        { label: "*when / that / which*", pattern: "\\b(when|that|which)\\b", hint: "Say: *2020 was the year when I started university.*" }
      ]
    },
    {
      ask: "Describe a famous person from Mexico.",
      checks: [
        { label: "*who / whose*", pattern: "\\b(who|whose|that)\\b", hint: "Say: *Frida Kahlo is a painter who painted many self-portraits.*" }
      ]
    }
  ],

  grammar: [
    { label: "*who* (people)", pattern: "\\bwho\\b" },
    { label: "*which / that* (things)", pattern: "\\b(which|that)\\b" },
    { label: "*where* (places)", pattern: "\\bwhere\\b" },
    { label: "*whose* (possession)", pattern: "\\bwhose\\b" }
  ]
};
