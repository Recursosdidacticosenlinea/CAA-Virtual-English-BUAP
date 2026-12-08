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
  title: "Talk with Mia in the kitchen",
  greeting: "Hi {name}! I'm Mia and I want to learn to cook. Can you give me instructions? Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What's your favorite dish to cook or eat?",
      checks: [
        { label: "Said your favorite dish", words: ["favorite", "favourite"], hint: "Say: *My favorite dish is chilaquiles.*" }
      ]
    },
    {
      ask: "Tell me how to make a sandwich. What's the first step?",
      checks: [
        { label: "Used *First,…*", words: ["first"], hint: "Start with *First,…*: *First, take two slices of bread.*" },
        { label: "An instruction (imperative)", pattern: "\\b(take|put|cut|get|open|add|spread|slice|wash)\\b", hint: "Give an instruction: *Take two slices of bread.*" }
      ]
    },
    {
      ask: "OK! What's next?",
      checks: [
        { label: "A sequencer (*next, then, after that*)", words: ["next", "then", "after that"], hint: "Use *Next,* or *Then,*" },
        { label: "An instruction", pattern: "\\b(put|add|spread|cut|slice|close|mix|place|heat)\\b", hint: "Say: *Then, put cheese on the bread.*" }
      ]
    },
    {
      ask: "How do I boil an egg?",
      checks: [
        { label: "An instruction", pattern: "\\b(boil|put|heat|wait|cook|take)\\b", hint: "Say: *Put the egg in boiling water.*" },
        { label: "Said how long (*for … minutes*)", words: ["for # minutes", "minutes"], hint: "Say how long: *…for ten minutes.*" }
      ]
    },
    {
      ask: "What should I NOT do in the kitchen?",
      checks: [
        { label: "A warning with *Don't…*", pattern: "\\b(do not|never)\\s+(?!know\\b)\\w+", hint: "Say: *Don't touch the hot pan!*" }
      ],
      react: ["Good warning!"]
    },
    {
      ask: "How do you make your favorite drink?",
      checks: [
        { label: "At least two sequencers", words: ["first", "next", "then", "after that", "finally"], min: 2, hint: "Use *First, … Then, … Finally, …*" }
      ]
    },
    {
      ask: "What kitchen tools do you use most?",
      checks: [
        { label: "Named kitchen tools", words: ["pan", "frying pan", "pot", "knife", "spoon", "bowl", "oven", "microwave", "blender", "fork", "stove", "comal"], hint: "Say: *I use a frying pan and a knife.*" }
      ]
    }
  ],

  grammar: [
    { label: "Imperatives (*Add, Chop, Mix*)", pattern: "\\b(add|chop|cut|mix|boil|fry|heat|pour|put|wash|peel|slice|take|stir)\\b" },
    { label: "*Don't* + verb", pattern: "\\bdo not\\s+\\w+" },
    { label: "Sequencers (*first, then, finally*)", pattern: "\\b(first|next|then|after that|finally)\\b" },
    { label: "*for* + time", pattern: "\\bfor\\s+(\\d+|\\w+)\\s+minutes\\b" }
  ]
};
