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
  title: "Talk with Mia: say it tactfully",
  greeting: "Hi {name}! I'm Mia. Let's practice tact, irony and understatement. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "My presentation was a bit of a disaster. How would you respond tactfully?",
      checks: [
        { label: "A tactful response", pattern: "\\b(it was not that bad|not ideal|could have been better|i am sure|do not worry|next time|it happens|not bad)\\b", hint: "Try: *Don't worry, it wasn't that bad. Next time it'll be better.*" }
      ]
    },
    {
      ask: "Your friend shows you a very strange haircut. What do you say?",
      checks: [
        { label: "A diplomatic comment", pattern: "\\b(interesting|different|bold|brave|it suits|unique|i am not sure|very you)\\b", hint: "Try: *Wow, that's… very bold!*" }
      ],
      react: ["Ha ha, very diplomatic!"]
    },
    {
      ask: "What does 'That's an interesting idea' often mean in a meeting?",
      checks: [
        { label: "Explained the real meaning", pattern: "\\b(do not (really )?agree|not (really )?convinced|disagree|do not (really )?like|not (really )?sure|bad idea|no)\\b", hint: "It often means: *I don't really agree.*" }
      ]
    },
    {
      ask: "It's raining on your picnic day. Say something ironic.",
      checks: [
        { label: "Irony (*Perfect! / Lovely weather…*)", pattern: "\\b(perfect|great|lovely|wonderful|fantastic|brilliant|just what|beautiful)\\b", hint: "Try: *Oh, perfect weather for a picnic!*" }
      ]
    },
    {
      ask: "Disagree with your boss politely but firmly.",
      checks: [
        { label: "Polite disagreement", pattern: "\\b(with all due respect|i see it (slightly )?differently|i am not (entirely |completely )?sure|i am afraid|i would question|i understand but)\\b", hint: "Try: *With all due respect, I see it slightly differently.*" }
      ]
    },
    {
      ask: "Use understatement to describe a huge problem.",
      checks: [
        { label: "Understatement (*a bit of a… / not ideal*)", pattern: "\\b(a bit of a|slightly|not ideal|a little|somewhat|not great)\\b", hint: "Try: *We have a bit of a problem.*" }
      ]
    },
    {
      ask: "Someone says 'I'll bear it in mind.' What do they probably mean?",
      checks: [
        { label: "Explained the real meaning", pattern: "\\b(will not|probably not|not going to|forget|ignore|no|nothing)\\b", hint: "It probably means: *I won't do anything about it.*" }
      ]
    }
  ],

  grammar: [
    { label: "Understatement (*a bit of a, not ideal*)", pattern: "\\b(a bit of a|not ideal|slightly|somewhat)\\b" },
    { label: "Polite indirectness (*with all due respect*)", pattern: "\\b(with all due respect|i am not entirely sure|i see it differently)\\b" },
    { label: "Irony", pattern: "\\b(perfect|lovely|wonderful|brilliant)\\b" }
  ]
};
