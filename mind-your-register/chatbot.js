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
  title: "Talk with Mia: formal or informal?",
  greeting: "Hello {name}. I'm Mia. Today we'll switch between formal and informal English. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Imagine I'm the dean. Ask me, formally, for an extension on your project.",
      checks: [
        { label: "Formal request (*I would be grateful… / Would it be possible…*)", pattern: "\\b(i would be (most )?grateful|would it be possible|i was wondering|could you possibly|i would like to request|i am writing to)\\b", hint: "Try: *I was wondering whether it might be possible to have a short extension.*" }
      ]
    },
    {
      ask: "Now tell a close friend the same thing, informally.",
      checks: [
        { label: "Informal language (*Hey, any chance…*)", pattern: "\\b(hey|hi|guys|dude|any chance|can i|could i|you think|mate|gonna|so)\\b", hint: "Try: *Hey, any chance I can hand it in on Friday?*" }
      ],
      react: ["Ha ha, much more relaxed!"]
    },
    {
      ask: "Say 'We need to find out what went wrong' in a formal way.",
      checks: [
        { label: "Formal verb (*ascertain, determine…*)", words: ["ascertain", "determine", "establish", "identify", "investigate"], hint: "Use *ascertain*: *We need to ascertain what went wrong.*" }
      ]
    },
    {
      ask: "Say 'Prices went up a lot' formally.",
      checks: [
        { label: "*increased / rose* + formal adverb", pattern: "\\b(increased|rose|have risen|have increased)\\s+(considerably|significantly|substantially|sharply|dramatically)\\b", hint: "Try: *Prices have increased considerably.*" }
      ]
    },
    {
      ask: "How would you start a formal email to a company?",
      checks: [
        { label: "A formal opening", pattern: "\\b(dear (sir|madam|mr|ms|mrs|dr|professor|hiring)|i am writing to|to whom it may concern)\\b", hint: "Try: *Dear Sir or Madam, I am writing to enquire about…*" }
      ]
    },
    {
      ask: "And how would you end it?",
      checks: [
        { label: "A formal closing", pattern: "\\b(yours sincerely|yours faithfully|kind regards|best regards|i look forward to|please do not hesitate)\\b", hint: "Try: *I look forward to your reply. Yours faithfully,…*" }
      ]
    },
    {
      ask: "Politely tell me I've made a mistake.",
      checks: [
        { label: "Softening (*It appears that… / I'm not entirely sure…*)", pattern: "\\b(it appears|it seems|i am not entirely sure|i wonder|might have|may have|there (may|might) be)\\b", hint: "Try: *It appears that there may be a small mistake in the figures.*" }
      ]
    }
  ],

  grammar: [
    { label: "Formal vocabulary", pattern: "\\b(ascertain|obtain|request|require|assist|commence|sufficient|numerous|regarding|enquire)\\b" },
    { label: "Polite distancing (*I was wondering, would it be possible*)", pattern: "\\b(i was wondering|would it be possible|i would be grateful)\\b" },
    { label: "Softeners (*it appears, might have*)", pattern: "\\b(it appears|it seems|not entirely|might have|may have)\\b" },
    { label: "Formal openings and closings", pattern: "\\b(dear|yours sincerely|yours faithfully|kind regards|i look forward)\\b" }
  ]
};
