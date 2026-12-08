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
  title: "Talk with Mia about your abilities",
  greeting: "Hi {name}! I'm Mia. Let's talk about the things you can and can't do. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Can you swim?",
      minWords: 2,
      checks: [
        { label: "Answered with *can / can't*", pattern: "\\b(i can|yes i can|no i can not|i can not)\\b", hint: "Answer: *Yes, I can.* or *No, I can't.*" }
      ]
    },
    {
      ask: "What sports can you play?",
      checks: [
        { label: "Used *can* + verb", pattern: "\\bcan\\s+(play|do|ride|swim|run)\\b", hint: "Say: *I can play soccer.*" }
      ]
    },
    {
      ask: "Can you play a musical instrument?",
      checks: [
        { label: "Used *can / can't*", pattern: "\\bcan\\b", hint: "Say: *I can play the guitar a little.*" },
        { label: "Mentioned an instrument or *not*", words: ["guitar", "piano", "drums", "violin", "flute", "ukulele", "instrument", "trumpet", "not"], hint: "Name an instrument: *the guitar, the piano…*" }
      ]
    },
    {
      ask: "Can you cook? What can you make?",
      checks: [
        { label: "Used *can* + verb", pattern: "\\bcan\\s+(cook|make|prepare|bake|not)\\b", hint: "Say: *I can make quesadillas.*" }
      ]
    },
    {
      ask: "How well can you speak English?",
      checks: [
        { label: "Said how well", words: ["very well", "a little", "well", "not very well", "not at all", "really well"], hint: "Say: *I can speak English a little.*" }
      ],
      react: ["You speak it well with me!"]
    },
    {
      ask: "What's something you can't do but want to learn?",
      checks: [
        { label: "Used *can't* + verb", pattern: "\\bcan not\\s+\\w+", hint: "Say: *I can't drive.*" },
        { label: "Said you want to learn", words: ["want to learn", "would like to learn", "learn"], hint: "Add: *…but I want to learn.*" }
      ]
    },
    {
      ask: "Can your best friend do something special?",
      checks: [
        { label: "Used *he / she can*", pattern: "\\b(he|she|my \\w+)\\s+can\\b", hint: "Say: *My friend can draw very well.*" }
      ]
    }
  ],

  grammar: [
    { label: "*can* + verb", pattern: "\\bcan\\s+(?!not)\\w+" },
    { label: "*can't* + verb", pattern: "\\bcan not\\s+\\w+" },
    { label: "How well (*very well, a little*)", pattern: "\\b(very well|a little|not at all|really well)\\b" },
    { label: "Short answers (*Yes, I can*)", pattern: "\\b(yes i can|no i can not)\\b" }
  ]
};
