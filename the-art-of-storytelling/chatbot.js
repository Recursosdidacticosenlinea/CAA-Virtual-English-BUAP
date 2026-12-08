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
  title: "Tell a story with Mia",
  greeting: "Hi {name}! I'm Mia. Let's build a spooky story together, one step at a time. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",
  reactions: ["Ooh, nice!", "I'm hooked!", "Very atmospheric.", "Keep going!", "Chilling!", "Great detail."],

  questions: [
    {
      ask: "Start the story: where were you and what was happening around you?",
      checks: [
        { label: "Past continuous for the scene", pattern: "\\b(was|were)\\s+\\w+ing\\b", hint: "Try: *It was midnight and the wind was howling.*" }
      ]
    },
    {
      ask: "What had happened earlier that day?",
      checks: [
        { label: "Past perfect (*had* + participle)", pattern: "\\bhad\\s+(been\\s+|already\\s+|just\\s+|never\\s+)?\\w+", hint: "Try: *Earlier, I had found an old letter.*" }
      ]
    },
    {
      ask: "Someone enters dramatically. Start with: Into the room…",
      checks: [
        { label: "Fronting (*Into the room walked…*)", pattern: "\\b(into|out of|in|on|at|through|down|up) (the|a) \\w+ (walked|came|ran|stepped|stood|lay|appeared|crept|burst|rushed)\\b", hint: "Try: *Into the room walked a tall man in a black coat.*" }
      ]
    },
    {
      ask: "Show, don't tell: describe fear without the word 'scared'.",
      checks: [
        { label: "Physical details (*trembling, heart pounding…*)", words: ["tremble", "trembling", "shake", "shaking", "heart", "pound", "pounding", "sweat", "breath", "freeze", "froze", "whisper", "goosebumps", "pale", "cold"], hint: "Show it: *My hands were trembling and my heart was pounding.*" }
      ]
    },
    {
      ask: "What did you do next? Use a vivid verb instead of 'walked'.",
      checks: [
        { label: "A vivid verb", words: ["crept", "creep", "strolled", "staggered", "dashed", "marched", "tiptoed", "wandered", "rushed", "stumbled", "sneaked", "snuck", "edged"], hint: "Try: *I crept towards the door.*" }
      ]
    },
    {
      ask: "Build suspense with a very short sentence.",
      minWords: 1,
      checks: [
        { label: "A very short sentence", pattern: "^(\\S+\\s?){1,6}$", hint: "Say just a few words: *Silence.* or *Then, nothing.*" }
      ]
    },
    {
      ask: "End your story with a twist!",
      checks: [
        { label: "A twist (*suddenly, it turned out…*)", pattern: "\\b(suddenly|it turned out|realized|realised|but|it was|then|in fact)\\b", hint: "Try: *Suddenly, I realized it was my own reflection.*" }
      ],
      react: ["What a twist! Brilliant."]
    }
  ],

  grammar: [
    { label: "Past continuous (scene)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
    { label: "Past perfect (earlier events)", pattern: "\\bhad\\s+\\w+" },
    { label: "Fronting (*Into the room walked…*)", pattern: "\\b(into|out of) the \\w+ (walked|came|ran|stepped)\\b" },
    { label: "Vivid verbs", pattern: "\\b(crept|staggered|dashed|tiptoed|whispered|trembled|glanced|stumbled)\\b" }
  ]
};
