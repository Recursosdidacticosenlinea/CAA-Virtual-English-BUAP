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
  title: "Talk with Mia: add emphasis",
  greeting: "Hi {name}! I'm Mia. Let's practice emphatic English with inversion. I'll tell you how to start each answer. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Tell me about the most beautiful place you've seen. Start with: Never have I…",
      checks: [
        { label: "Negative inversion (*Never have I…*)", pattern: "\\b(never|rarely|seldom) (have|had|did) i\\b", hint: "Start like this: *Never have I seen such a beautiful place.*" }
      ]
    },
    {
      ask: "Describe a surprising day. Start with: Little did I know…",
      checks: [
        { label: "*Little did I know…*", pattern: "\\blittle did (i|we|he|she|they) know\\b", hint: "Start with: *Little did I know that…*" }
      ]
    },
    {
      ask: "What happened as soon as you got home yesterday? Start with: No sooner had I…",
      checks: [
        { label: "*No sooner had… than / Hardly had… when*", pattern: "\\b(no sooner|hardly|scarcely) had (i|we)\\b", hint: "Try: *No sooner had I arrived than my phone rang.*" }
      ]
    },
    {
      ask: "Tell me two good things about your city with: Not only… but also…",
      checks: [
        { label: "*Not only… but (also)*", pattern: "\\bnot only\\b.*\\bbut\\b", hint: "Try: *Not only is it beautiful, but it's also safe.*" }
      ]
    },
    {
      ask: "What should visitors never do in your town? Start with: Under no circumstances…",
      checks: [
        { label: "*Under no circumstances / On no account*", pattern: "\\b(under no circumstances|on no account) (should|must|can|do|will)\\b", hint: "Try: *Under no circumstances should you drive downtown at six.*" }
      ],
      react: ["Good warning!"]
    },
    {
      ask: "When did you realize English was important? Start with: Only when… or Not until…",
      checks: [
        { label: "*Only when / Not until… did…*", pattern: "\\b(only (when|after)|not until)\\b.*\\b(did|do|was|have|could)\\s+(i|we)\\b", hint: "Try: *Only when I traveled did I realize how important it was.*" }
      ]
    },
    {
      ask: "How often do you see a perfect sunset? Start with: Rarely… or Seldom…",
      checks: [
        { label: "*Rarely / Seldom* + auxiliary", pattern: "\\b(rarely|seldom) (do|does|did|have|has|can|is|am) \\w+", hint: "Try: *Rarely do I see a sunset like that.*" }
      ]
    }
  ],

  grammar: [
    { label: "Negative inversion (*Never have I…*)", pattern: "\\b(never|rarely|seldom|little) (have|has|had|did|do|does) (i|we|you|he|she|they)\\b" },
    { label: "*No sooner / Hardly*", pattern: "\\b(no sooner|hardly|scarcely) had\\b" },
    { label: "*Not only… but also*", pattern: "\\bnot only\\b" },
    { label: "*Only when / Not until*", pattern: "\\b(only when|only after|not until)\\b" }
  ]
};
