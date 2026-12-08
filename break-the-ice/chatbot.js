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
  title: "Talk with Mia at work",
  greeting: "Hi {name}! I'm Mia, your new colleague. Let's chat about work using idioms and phrasal verbs. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Welcome aboard! How are you settling in?",
      checks: [
        { label: "An idiom or phrasal verb (*learn the ropes, get the hang of…*)", pattern: "\\b(learn(ing)? the ropes|get(ting)? the hang of|settl(e|ing) in|fit(ting)? in|pick(ing)? (it |things )?up|find(ing)? my feet)\\b", hint: "Try: *I'm still learning the ropes, but I'm getting the hang of it.*" }
      ]
    },
    {
      ask: "Can you fill me in on your current project?",
      checks: [
        { label: "A phrasal verb (*work on, carry out, set up…*)", pattern: "\\b(working on|work on|carry(ing)? out|carried out|set(ting)? up|come up|came up|look(ing)? into|find(ing)? out|deal(ing)? with|sort(ing)? out)\\b", hint: "Try: *We're carrying out a survey and looking into the results.*" }
      ]
    },
    {
      ask: "Something came up and we can't meet today. What should we do?",
      checks: [
        { label: "*put it off / postpone / call it off…*", pattern: "\\b(put (it |the meeting )?off|postpone|call (it )?off|reschedule|move it)\\b", hint: "Try: *Let's put it off until Friday.*" }
      ]
    },
    {
      ask: "Can you give me a ballpark figure for the cost?",
      checks: [
        { label: "An approximate figure", pattern: "\\b(about|around|roughly|ballpark|approximately|more or less)\\b", hint: "Try: *Roughly ten thousand pesos.*" }
      ]
    },
    {
      ask: "Our idea didn't work. What now?",
      checks: [
        { label: "An idiom or phrasal verb (*back to the drawing board, come up with…*)", pattern: "\\b(back to the drawing board|come up with|think outside the box|start (again|over)|figure (it )?out|work (it )?out)\\b", hint: "Try: *It's back to the drawing board. Let's come up with a new idea.*" }
      ],
      react: ["Good attitude!"]
    },
    {
      ask: "Who's in charge of the new project? Are we all on the same page?",
      checks: [
        { label: "*in charge of / on the same page / touch base…*", pattern: "\\b(in charge|on the same page|touch base|follow up|keep (you|me) posted)\\b", hint: "Try: *Ana is in charge. Let's touch base tomorrow to make sure we're on the same page.*" }
      ]
    },
    {
      ask: "It's late. Shall we call it a day?",
      checks: [
        { label: "*call it a day / wrap up / follow up…*", pattern: "\\b(call it a day|wrap (it |things )?up|follow up|touch base|see you tomorrow)\\b", hint: "Try: *Yes, let's call it a day and follow up tomorrow.*" }
      ]
    }
  ],

  grammar: [
    { label: "Phrasal verbs (*put off, carry out, come up with*)", pattern: "\\b(put \\w* ?off|carry out|carried out|come up with|look into|set up|fill (me |you )?in|follow up|turn (it )?down)\\b" },
    { label: "Workplace idioms", pattern: "\\b(learn the ropes|on the same page|back to the drawing board|call it a day|touch base|ballpark|in charge)\\b" },
    { label: "Pronoun in the middle (*put it off*)", pattern: "\\b(put|set|turn|call|fill)\\s+(it|them|me|you)\\s+(off|up|down|in)\\b" }
  ]
};
