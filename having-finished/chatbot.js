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
  title: "Talk with Mia: concise and elegant",
  greeting: "Hi {name}! I'm Mia. Let's practice participle clauses to sound concise and elegant. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What did you do after class yesterday? Start with: Having finished…",
      checks: [
        { label: "Perfect participle (*Having* + participle)", pattern: "\\bhaving\\s+\\w+(ed|en|wn|ne|ung|ut|ought|id)\\b", hint: "Start with: *Having finished my classes, I went home.*" }
      ]
    },
    {
      ask: "Describe a building in your city. Start with: Built in…",
      checks: [
        { label: "Past participle clause (*Built in… / Founded in…*)", pattern: "\\b(built|founded|designed|painted|made|constructed|completed) (in|by)\\b", hint: "Try: *Built in 1649, the cathedral is beautiful.*" }
      ]
    },
    {
      ask: "Walking home today, what did you see?",
      checks: [
        { label: "Present participle clause (*Walking home, I saw…*)", pattern: "\\b\\w+ing\\s+\\w+.*\\b(i|we)\\s+(saw|noticed|found|met|heard)\\b|^\\w+ing\\b", hint: "Try: *Walking home, I saw a beautiful sunset.*" }
      ]
    },
    {
      ask: "Describe someone in a photo with: The man wearing… / The girl sitting…",
      checks: [
        { label: "Reduced relative clause (*The man wearing…*)", pattern: "\\b(man|woman|girl|boy|person|people|lady|guy|child|student)\\s+(wearing|sitting|standing|holding|talking|working|walking|reading)\\b", hint: "Try: *The girl wearing a red dress is my cousin.*" }
      ]
    },
    {
      ask: "Not knowing an answer in class, what do you usually do?",
      checks: [
        { label: "*Not knowing / Not having…*", pattern: "\\bnot (knowing|having|understanding|being)\\b", hint: "Try: *Not knowing the answer, I usually ask a classmate.*" }
      ]
    },
    {
      ask: "Describe a famous artwork. Start with: Painted in… or Created by…",
      checks: [
        { label: "Past participle clause", pattern: "\\b(painted|created|made|written|designed|sculpted) (in|by)\\b", hint: "Try: *Painted by Diego Rivera, the mural shows Mexican history.*" }
      ],
      react: ["Beautiful description."]
    },
    {
      ask: "Having lived in your city for years, what would you recommend to visitors?",
      checks: [
        { label: "A participle clause", pattern: "\\bhaving\\s+\\w+|\\b\\w+ing\\s+(the|my|in|around|downtown)\\b", hint: "Try: *Having lived here all my life, I'd recommend the old town.*" }
      ]
    }
  ],

  grammar: [
    { label: "Perfect participle (*Having finished…*)", pattern: "\\bhaving\\s+\\w+(ed|en|wn|ne)\\b" },
    { label: "Past participle clauses (*Built in…*)", pattern: "\\b(built|founded|painted|designed|made|written|created) (in|by)\\b" },
    { label: "Present participle clauses / reduced relatives", pattern: "\\b\\w+ (wearing|sitting|standing|holding|walking)\\b|\\bnot knowing\\b" }
  ]
};
