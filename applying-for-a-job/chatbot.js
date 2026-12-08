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
  title: "Job interview with Mia",
  greeting: "Good morning, {name}. I'm Mia, from Human Resources. Thank you for coming to the interview. Shall we begin?",
  goodbye: "Thank you, {name}. We'll be in touch soon. Good luck!",
  reactions: ["Excellent.", "That's very interesting.", "Good to know.", "Thank you.", "I see.", "Great answer."],

  questions: [
    {
      ask: "Why did you decide to apply for this position?",
      checks: [
        { label: "A verb pattern (*decided to, interested in -ing…*)", pattern: "\\b(decided to|want to|would like to|interested in \\w+ing|hope to|plan to)\\b", hint: "Say: *I decided to apply because I'm interested in working with people.*" }
      ]
    },
    {
      ask: "What do you enjoy doing in your free time?",
      checks: [
        { label: "*enjoy* + *-ing*", pattern: "\\benjoy\\s+\\w+ing\\b", hint: "Say: *I enjoy reading and playing tennis.*" }
      ]
    },
    {
      ask: "Tell me about a challenge. What did you manage to do?",
      checks: [
        { label: "*managed to* + verb", pattern: "\\bmanaged to\\s+\\w+", hint: "Say: *I managed to finish the project on time.*" }
      ]
    },
    {
      ask: "Would you consider working on weekends?",
      checks: [
        { label: "*consider / mind* + *-ing*", pattern: "\\b(consider|mind)\\s+\\w+ing\\b|\\bwould not mind\\b", hint: "Say: *I wouldn't mind working some weekends.*" }
      ]
    },
    {
      ask: "What are you good at?",
      checks: [
        { label: "*good at* + *-ing*", pattern: "\\bgood at\\s+\\w+ing\\b", hint: "Say: *I'm good at solving problems.*" }
      ]
    },
    {
      ask: "Are you used to working in a team?",
      checks: [
        { label: "*used to* + *-ing*", pattern: "\\bused to\\s+\\w+ing\\b", hint: "Say: *Yes, I'm used to working in a team.*" }
      ]
    },
    {
      ask: "Do you have any questions for us?",
      checks: [
        { label: "A polite question or closing", pattern: "\\b(i would like to (know|ask)|could you tell me|look forward to \\w+ing|what|how|when)\\b", hint: "Say: *Yes, I'd like to know about the training.*" }
      ]
    }
  ],

  grammar: [
    { label: "Verb + *-ing* (*enjoy, mind, consider*)", pattern: "\\b(enjoy|mind|consider|avoid|suggest)\\s+\\w+ing\\b" },
    { label: "Verb + *to* (*decide, manage, hope*)", pattern: "\\b(decided|managed|hope|plan|want|would like)\\s+to\\s+\\w+" },
    { label: "Preposition + *-ing*", pattern: "\\b(in|at|of|for|about|by|to)\\s+\\w+ing\\b" },
    { label: "*look forward to -ing*", pattern: "\\blook forward to\\s+\\w+ing\\b" }
  ]
};
