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
  title: "Talk with Mia: give her directions",
  greeting: "Hi {name}! I'm Mia. I'm visiting your city and I always get lost. Can you help me with directions? Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Excuse me, how do I get to the bus station from here?",
      checks: [
        { label: "At least two instructions (*go, turn, take…*)", words: ["go straight", "turn left", "turn right", "take", "walk", "cross", "go", "follow", "continue"], min: 2, hint: "Say: *Go straight and turn left at the traffic lights.*" }
      ]
    },
    {
      ask: "Is it far?",
      checks: [
        { label: "Said the distance", words: ["minutes", "far", "near", "close", "blocks", "kilometers", "meters"], hint: "Say: *No, it's about ten minutes on foot.*" }
      ]
    },
    {
      ask: "Where is the nearest bank?",
      checks: [
        { label: "A preposition of place", words: ["next to", "opposite", "between", "on the corner", "in front of", "behind", "near", "across from", "on the left", "on the right", "on your left", "on your right", "at the end of"], hint: "Say: *It's next to the supermarket.*" }
      ]
    },
    {
      ask: "How do you get from your house to school?",
      checks: [
        { label: "Sequencers (*first, then…*)", words: ["first", "then", "after that", "finally", "next"], min: 2, hint: "Use sequencers: *First, I take the bus. Then, I walk for five minutes.*" }
      ]
    },
    {
      ask: "Should I turn left or right at the traffic lights?",
      checks: [
        { label: "Gave a direction", words: ["turn left", "turn right", "go straight", "left", "right"], hint: "Say: *Turn right at the traffic lights.*" }
      ],
      react: ["Thanks, that's clear!"]
    },
    {
      ask: "Is there anything I should NOT do on the way?",
      checks: [
        { label: "A warning with *Don't…*", pattern: "\\b(do not|never)\\s+(?!know\\b)\\w+", hint: "Say: *Don't cross the street here. It's dangerous.*" }
      ]
    },
    {
      ask: "Where is your favorite café or restaurant in the city?",
      checks: [
        { label: "Said where it is", words: ["next to", "opposite", "between", "on the corner", "in front of", "behind", "near", "across from", "on the left", "on the right", "on your left", "on your right", "at the end of", "on", "in", "street", "avenue"], hint: "Say: *It's on 5 de Mayo Street, opposite the park.*" }
      ]
    }
  ],

  grammar: [
    { label: "Imperatives (*go, turn, take*)", pattern: "\\b(go|turn|take|walk|cross|follow|continue)\\b" },
    { label: "*Don't* + verb", pattern: "\\bdo not\\s+\\w+" },
    { label: "Sequencers", pattern: "\\b(first|then|after that|finally|next)\\b" },
    { label: "Prepositions of place", pattern: "\\b(next to|opposite|between|on the corner|in front of|behind|near)\\b" }
  ]
};
