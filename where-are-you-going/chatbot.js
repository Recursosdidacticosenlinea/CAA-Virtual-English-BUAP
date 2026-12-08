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
  title: "Talk with Mia about places",
  greeting: "Hi {name}! I'm Mia. I want to travel around Mexico. Help me compare places! Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Which is better for a vacation, the beach or the mountains? Why?",
      checks: [
        { label: "A comparative (*better than, more relaxing than*)", pattern: "\\b(\\w+er than|more \\w+ than|less \\w+ than|better than|worse than)\\b", hint: "Say: *The beach is more relaxing than the mountains.*" },
        { label: "A reason", words: ["because"], hint: "Add a reason: *…because I love the sea.*" }
      ]
    },
    {
      ask: "What's the most beautiful place you know?",
      checks: [
        { label: "A superlative (*the most…, the …est*)", pattern: "\\b(the most \\w+|the \\w+est|the best|the worst|the least \\w+)\\b", hint: "Say: *The most beautiful place I know is Cuetzalan.*" }
      ]
    },
    {
      ask: "Is Puebla bigger or smaller than Mexico City?",
      checks: [
        { label: "A comparative", pattern: "\\b(\\w+er than|more \\w+ than|less \\w+ than|better than|worse than)\\b", hint: "Say: *Puebla is smaller than Mexico City.*" }
      ]
    },
    {
      ask: "What's the best way to travel in your city?",
      checks: [
        { label: "A superlative", pattern: "\\b(the most \\w+|the \\w+est|the best|the worst|the least \\w+)\\b", hint: "Say: *The best way is by bus.*" }
      ]
    },
    {
      ask: "Is the bus as fast as a car?",
      checks: [
        { label: "Used *as … as*", pattern: "\\b(as \\w+ as|not as \\w+ as)\\b", hint: "Say: *No, the bus isn't as fast as a car.*" }
      ]
    },
    {
      ask: "Which city in Mexico do you want to visit? Why?",
      checks: [
        { label: "Said the city and why", words: ["because", "want to", "would like to"], hint: "Say: *I want to visit Oaxaca because the food is the best.*" }
      ],
      react: ["Great choice!"]
    },
    {
      ask: "Describe your town in three adjectives.",
      minWords: 3,
      checks: [
        { label: "At least two adjectives", words: ["big", "small", "beautiful", "quiet", "noisy", "busy", "old", "modern", "colorful", "friendly", "safe", "dangerous", "expensive", "cheap", "clean", "dirty", "historic", "crowded", "green", "interesting"], min: 2, hint: "Say: *It's busy, colorful and friendly.*" }
      ]
    }
  ],

  grammar: [
    { label: "Comparatives (*bigger than, more … than*)", pattern: "\\b(\\w+er than|more \\w+ than|less \\w+ than|better than|worse than)\\b" },
    { label: "Superlatives (*the biggest, the most…*)", pattern: "\\b(the most \\w+|the \\w+est|the best|the worst|the least \\w+)\\b" },
    { label: "*as … as*", pattern: "\\bas \\w+ as\\b" },
    { label: "*better / the best*", pattern: "\\b(better|the best)\\b" }
  ]
};
