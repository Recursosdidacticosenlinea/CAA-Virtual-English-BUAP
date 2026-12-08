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
  title: "Talk with Mia: rumors, facts and news",
  greeting: "Hi {name}! I'm Mia. Let's talk about facts, beliefs and rumors using impersonal structures. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What is said about your town or city?",
      checks: [
        { label: "*It is said that… / is said to…*", pattern: "\\b(it is said that|is said to|are said to|it is known|is known for)\\b", hint: "Try: *It is said that Puebla has a church for every day of the year.*" }
      ]
    },
    {
      ask: "What is believed about the pyramids of Teotihuacán?",
      checks: [
        { label: "*It is believed that… / are believed to…*", pattern: "\\b(it is believed that|is believed to|are believed to|it is thought)\\b", hint: "Try: *They are believed to have been built around 200 AD.*" }
      ]
    },
    {
      ask: "What is the population of your city estimated to be?",
      checks: [
        { label: "*is estimated (to be / that)*", pattern: "\\b(is estimated|it is estimated|are estimated)\\b", hint: "Try: *It is estimated to be about two million.*" }
      ]
    },
    {
      ask: "Who is thought to be the best Mexican artist or singer?",
      checks: [
        { label: "*is thought / considered to be*", pattern: "\\b(is thought to be|is considered (to be )?|it is thought)\\b", hint: "Try: *Frida Kahlo is considered to be one of the best painters.*" }
      ]
    },
    {
      ask: "Tell me a rumor about a celebrity, using: is said to have…",
      checks: [
        { label: "Perfect infinitive (*is said to have…*)", pattern: "\\b(is|are) (said|rumou?red|believed|thought|reported) to have\\b|\\ballegedly\\b", hint: "Try: *He is said to have bought an island.*" }
      ],
      react: ["Interesting, but is it true?"]
    },
    {
      ask: "What is expected to happen in your country next year?",
      checks: [
        { label: "*is / are expected to*", pattern: "\\b(is|are) expected to\\b|\\bit is expected\\b", hint: "Try: *Prices are expected to rise.*" }
      ]
    },
    {
      ask: "Do you believe everything that is reported online? Why not?",
      checks: [
        { label: "An impersonal passive (*it is reported / claimed…*)", pattern: "\\b(is reported|it is reported|is claimed|it is claimed|are reported)\\b|\\bnot everything\\b", hint: "Try: *No. Not everything that is reported online is true.*" }
      ]
    }
  ],

  grammar: [
    { label: "*It is said / believed that…*", pattern: "\\bit is (said|believed|thought|reported|estimated|expected|known) that\\b" },
    { label: "*X is said to…*", pattern: "\\b(is|are|was|were) (said|believed|thought|reported|expected|estimated|considered) to\\b" },
    { label: "Perfect infinitive (*to have been*)", pattern: "\\bto have\\s+\\w+" }
  ]
};
