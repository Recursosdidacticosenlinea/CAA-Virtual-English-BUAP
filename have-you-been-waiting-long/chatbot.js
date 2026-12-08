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
  title: "Talk with Mia: catching up",
  greeting: "Hi {name}! It's Mia. We haven't talked for ages! Tell me what you've been doing. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "How long have you been studying English?",
      checks: [
        { label: "Present perfect continuous (*have been* + *-ing*)", pattern: "\\b(have|has) been\\s+\\w+ing\\b", hint: "Say: *I've been studying English for five years.*" },
        { label: "Used *for* or *since*", words: ["for", "since"], hint: "Add *for* or *since*: *for five years / since 2020*." }
      ]
    },
    {
      ask: "What have you been doing lately?",
      checks: [
        { label: "*I've been* + *-ing*", pattern: "\\b(have|has) been\\s+\\w+ing\\b", hint: "Say: *I've been working a lot lately.*" }
      ]
    },
    {
      ask: "How long have you lived in your current house?",
      checks: [
        { label: "Present perfect (*have lived / have been living*)", pattern: "\\bhave (been )?(lived|living)\\b", hint: "Say: *I've lived here since 2018.*" },
        { label: "*for* or *since*", words: ["for", "since"], hint: "Use *for* or *since*." }
      ]
    },
    {
      ask: "You look tired! What have you been doing?",
      checks: [
        { label: "*I've been* + *-ing*", pattern: "\\b(have|has) been\\s+\\w+ing\\b", hint: "Say: *I've been running!*" }
      ],
      react: ["Take a break, then!"]
    },
    {
      ask: "How many books or series have you finished this year?",
      checks: [
        { label: "Present perfect simple (*I've read / finished*)", pattern: "\\b(have|has) (already |just )?(read|finished|watched|seen|done|written)\\b", hint: "Say: *I've read three books this year.*" }
      ]
    },
    {
      ask: "How long have you known your best friend?",
      checks: [
        { label: "*have known* + *for / since*", pattern: "\\bhave known\\b", hint: "Say: *I've known her since primary school.*" }
      ]
    },
    {
      ask: "What have you achieved so far this semester?",
      checks: [
        { label: "Present perfect simple", pattern: "\\b(have|has) (already |just )?(\\w+ed|done|passed|learned|learnt|finished|made|won|written|read|got|gotten)\\b", hint: "Say: *I've passed all my exams so far.*" }
      ]
    }
  ],

  grammar: [
    { label: "Present perfect continuous", pattern: "\\b(have|has) been\\s+\\w+ing\\b" },
    { label: "Present perfect simple (results)", pattern: "\\b(have|has) (already |just )?(\\w+ed|read|done|written|known|seen|finished)\\b" },
    { label: "*for / since*", pattern: "\\b(for|since)\\b" }
  ]
};
