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
  title: "Talk with Mia: choosing the right word",
  greeting: "Hi {name}! I'm Mia. Let's play with connotation, intensity and collocation. Choose your words carefully! Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Describe someone who is careful with money, in a positive way.",
      checks: [
        { label: "A positive word (*thrifty, frugal…*)", words: ["thrifty", "frugal", "careful with money", "economical", "sensible", "prudent"], hint: "Use a positive word: *She's very thrifty.*" }
      ]
    },
    {
      ask: "Now describe the same person negatively.",
      checks: [
        { label: "A negative word (*stingy, tight-fisted…*)", words: ["stingy", "tight-fisted", "mean", "cheap", "miserly"], hint: "Use a negative word: *He's a bit stingy.*" }
      ],
      react: ["Ouch!"]
    },
    {
      ask: "Describe a small apartment to an estate agent's client.",
      checks: [
        { label: "A positive word (*cozy, compact…*)", words: ["cozy", "cosy", "compact", "intimate", "charming", "snug"], hint: "Try: *It's a cozy, compact apartment.*" }
      ]
    },
    {
      ask: "How cold does it get in winter where you live? Use a strong word.",
      checks: [
        { label: "A strong or extreme word", words: ["freezing", "absolutely freezing", "bitterly cold", "icy", "arctic", "chilly"], hint: "Try: *It's absolutely freezing in January.*" }
      ]
    },
    {
      ask: "Complete with a natural collocation: 'There was ___ traffic this morning.'",
      minWords: 1,
      checks: [
        { label: "*heavy traffic*", words: ["heavy traffic", "heavy"], hint: "The natural collocation is *heavy traffic*." }
      ]
    },
    {
      ask: "How surprised were you by the last big news you heard?",
      checks: [
        { label: "An intensity word (*astonished, stunned…*)", words: ["astonished", "astounded", "amazed", "flabbergasted", "dumbfounded", "stunned", "shocked", "speechless"], hint: "Try: *I was absolutely astonished.*" }
      ]
    },
    {
      ask: "Describe a person who never changes their mind: first positively, then negatively.",
      checks: [
        { label: "A positive word (*determined, tenacious…*)", words: ["determined", "persistent", "tenacious", "resolute", "committed"], hint: "Positive: *She's determined…*" },
        { label: "A negative word (*stubborn, obstinate…*)", words: ["stubborn", "obstinate", "pig-headed", "inflexible"], hint: "Negative: *…or simply stubborn.*" }
      ]
    }
  ],

  grammar: [
    { label: "Positive connotation", pattern: "\\b(thrifty|frugal|cozy|cosy|determined|tenacious|slim|confident|curious|charming)\\b" },
    { label: "Negative connotation", pattern: "\\b(stingy|cramped|stubborn|skinny|arrogant|nosy|obstinate)\\b" },
    { label: "Intensity (*absolutely, utterly*)", pattern: "\\b(absolutely|utterly|completely|bitterly|deeply)\\b" },
    { label: "Collocations (*heavy traffic, highly unlikely*)", pattern: "\\b(heavy (traffic|rain)|highly (unlikely|likely)|deeply|strong coffee)\\b" }
  ]
};
