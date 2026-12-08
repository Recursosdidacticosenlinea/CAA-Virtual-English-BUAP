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
  title: "Talk with Mia about services",
  greeting: "Hi {name}! I'm Mia. Let's talk about the things you do yourself and the things you have done for you. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Where do you usually have your hair cut?",
      checks: [
        { label: "*have / get my hair cut*", pattern: "\\b(have|has|get|gets|had|got)\\s+(my|his|her)\\s+hair\\s+cut\\b", hint: "Say: *I have my hair cut at a salon near my house.*" }
      ]
    },
    {
      ask: "When did you last have something repaired?",
      checks: [
        { label: "Causative (*had my … repaired*)", pattern: "\\b(have|has|had|get|got|having|getting)\\s+(my|his|her|our|the|a)\\s+(\\w+\\s+)?\\w+\\s+(repaired|fixed|done|changed|cleaned|checked|replaced|serviced|painted)\\b", hint: "Say: *I had my phone repaired last month.*" }
      ]
    },
    {
      ask: "What things do you do yourself, and what do you pay someone to do?",
      checks: [
        { label: "*myself*", words: ["myself"], hint: "Say: *I clean my room myself.*" },
        { label: "Causative", pattern: "\\b(have|get|had|got)\\s+(my|the|our)\\s+(\\w+\\s+)?\\w+\\s+\\w+(ed|en|ne|ut)\\b", hint: "Say: *…but I have my car washed.*" }
      ]
    },
    {
      ask: "Have you ever had something stolen?",
      checks: [
        { label: "*had my … stolen* or an answer", pattern: "\\b(had|got)\\s+(my|his|her)\\s+\\w+\\s+stolen\\b|\\b(no i have not|never|yes i have)\\b", hint: "Say: *Yes, I had my phone stolen on the bus.*" }
      ],
      react: ["Oh no, that's terrible!"]
    },
    {
      ask: "Who do you get to help you when you have a problem?",
      checks: [
        { label: "*get someone to do*", pattern: "\\b(get|got|ask)\\s+(\\w+\\s+){1,3}to\\s+\\w+", hint: "Say: *I get my brother to help me.*" }
      ]
    },
    {
      ask: "What are you going to have done before your next party or trip?",
      checks: [
        { label: "Causative in the future", pattern: "\\b(going to|will)\\s+(have|get)\\s+(my|the|our)\\s+\\w+", hint: "Say: *I'm going to have my nails done.*" }
      ]
    },
    {
      ask: "Would you rather cook or have your food delivered?",
      checks: [
        { label: "Answered with the causative or a preference", pattern: "\\b(have|get)\\s+(my|it|the)\\s+(\\w+\\s+)?delivered\\b|\\b(i would rather|i prefer)\\b", hint: "Say: *I'd rather have my food delivered.*" }
      ]
    }
  ],

  grammar: [
    { label: "*have something done*", pattern: "\\b(have|has|had|having)\\s+(my|his|her|our|the|a)\\s+(\\w+\\s+)?\\w+\\s+\\w+(ed|en|ne|ut)\\b" },
    { label: "*get something done*", pattern: "\\b(get|got|getting)\\s+(my|his|her|our|the|a)\\s+(\\w+\\s+)?\\w+\\s+\\w+(ed|en|ne|ut)\\b" },
    { label: "*get someone to do*", pattern: "\\b(get|got)\\s+(\\w+\\s+){1,3}to\\s+\\w+" }
  ]
};
