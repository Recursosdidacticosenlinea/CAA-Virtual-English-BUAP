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
  title: "Talk with Mia: what did they say?",
  greeting: "Hi {name}! I'm Mia. Tell me what people said to you recently. Use reported speech. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What did your teacher say in your last class?",
      checks: [
        { label: "Reported statement (*said that / told us that*)", pattern: "\\b(said|told (me|us|the class))\\b", hint: "Say: *She said that the exam was on Friday.*" },
        { label: "Backshift (*was, had, would…*)", pattern: "\\b(was|were|had|would|could|did not)\\b", hint: "Change the tense: *is → was, will → would*." }
      ]
    },
    {
      ask: "What did your mom or dad tell you this morning?",
      checks: [
        { label: "*told me to… / told me that…*", pattern: "\\btold me (to|that|not to)\\b|\\b(said|told me)\\b", hint: "Say: *My mom told me to take an umbrella.*" }
      ]
    },
    {
      ask: "Did anyone ask you a question today? What did they ask?",
      checks: [
        { label: "Reported question (*asked me if / where…*)", pattern: "\\basked (me |us )?(if|whether|where|what|when|why|how|who)\\b", hint: "Say: *My friend asked me where I lived.*" }
      ]
    },
    {
      ask: "What did your best friend promise you?",
      checks: [
        { label: "*promised to* + verb", pattern: "\\bpromised (to|that)\\s+\\w+", hint: "Say: *She promised to call me.*" }
      ]
    },
    {
      ask: "Has anyone given you advice recently? What did they suggest?",
      checks: [
        { label: "A reporting verb (*suggested, advised, recommended…*)", pattern: "\\b(suggested|advised|recommended|told me to|warned)\\b", hint: "Say: *My coach advised me to rest.*" }
      ]
    },
    {
      ask: "What was in the news yesterday?",
      checks: [
        { label: "Reported speech (*reported that, said that…*)", pattern: "\\b(said that|reported that|according to|announced that|explained that|said)\\b", hint: "Say: *They said that prices had gone up.*" }
      ]
    },
    {
      ask: "Did anyone apologize, admit or refuse something recently?",
      checks: [
        { label: "A reporting verb", pattern: "\\b(apologized|apologised|admitted|denied|refused|explained|complained|insisted|agreed)\\b", hint: "Say: *My brother admitted eating my chocolate.*" }
      ],
      react: ["Ha ha, typical!"]
    }
  ],

  grammar: [
    { label: "*said that / told me that*", pattern: "\\b(said that|told (me|us|him|her) that)\\b" },
    { label: "Reported questions (*asked if / where*)", pattern: "\\basked (\\w+ )?(if|whether|where|what|when|why|how)\\b" },
    { label: "Reporting verbs (*promised, suggested, admitted…*)", pattern: "\\b(promised|suggested|advised|admitted|denied|refused|warned|apologized|explained)\\b" },
    { label: "Backshift (*was, had, would*)", pattern: "\\b(said|told)\\b.*\\b(was|were|had|would|could)\\b" }
  ]
};
