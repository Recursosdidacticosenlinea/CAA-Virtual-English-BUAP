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
  title: "Negotiate with Mia",
  greeting: "Good morning, {name}. I'm Mia, buyer for a hotel chain. I'm interested in your Talavera plates. Shall we negotiate?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",
  reactions: ["I see.", "That's fair.", "Interesting proposal.", "Understood.", "Let me think about that.", "Good point."],

  questions: [
    {
      ask: "Your price is 900 pesos per plate. That's quite high for us. What can you say?",
      checks: [
        { label: "Softening (*somewhat, I'm afraid, we were hoping…*)", pattern: "\\b(somewhat|a little|slightly|rather|i am afraid|we were hoping|i understand|i appreciate|bear in mind)\\b", hint: "Try: *I appreciate that, but bear in mind that every plate is handmade.*" }
      ]
    },
    {
      ask: "We can't pay more than 750. Make me a conditional offer.",
      checks: [
        { label: "A conditional offer (*provided that, as long as…*)", pattern: "\\b(provided that|providing|on condition that|as long as|if you)\\b", hint: "Try: *We could offer 800, provided that you order 500 plates.*" }
      ]
    },
    {
      ask: "We need delivery in four weeks. Acknowledge my position before you answer.",
      checks: [
        { label: "Acknowledging (*I see where you're coming from…*)", pattern: "\\b(i see where you are coming from|i understand|i appreciate|that is a valid point|i see your point|i hear you)\\b", hint: "Try: *I see where you're coming from, but…*" }
      ]
    },
    {
      ask: "Propose an alternative.",
      checks: [
        { label: "An alternative (*What if… / How about… / We could…*)", pattern: "\\b(what if|how about|how would you feel|we could|perhaps we could|would you consider)\\b", hint: "Try: *What if we delivered in two phases?*" }
      ]
    },
    {
      ask: "We also want our logo on every plate, for free.",
      checks: [
        { label: "Firm but polite (*I'm afraid that's not possible…*)", pattern: "\\b(non-negotiable|non negotiable|i am afraid|not possible|we can not|unfortunately|we would need)\\b", hint: "Try: *I'm afraid that's not possible, but we could…*" }
      ],
      react: ["Hmm, OK. Fair enough."]
    },
    {
      ask: "I think we're close to a deal. Can you summarize what we've agreed?",
      checks: [
        { label: "A summary (*So, to recap…*)", pattern: "\\b(to sum up|so to recap|let me recap|to recap|in summary|so we have agreed|to summari[sz]e|so)\\b", hint: "Try: *So, to recap: 500 plates at 800 pesos, delivered in two phases.*" }
      ]
    },
    {
      ask: "Great. How would you close the meeting?",
      checks: [
        { label: "A polite closing", pattern: "\\b(agreed in principle|i will send|look forward|pleasure|thank you|deal)\\b", hint: "Try: *Agreed in principle. I'll send you the contract by Friday.*" }
      ],
      react: ["Pleasure doing business with you!"]
    }
  ],

  grammar: [
    { label: "Softening (*somewhat, we were hoping*)", pattern: "\\b(somewhat|slightly|we were hoping|i am afraid|rather)\\b" },
    { label: "Conditional offers (*provided that, as long as*)", pattern: "\\b(provided that|as long as|on condition that)\\b" },
    { label: "Acknowledging (*I see where you're coming from*)", pattern: "\\b(i see where|i appreciate|i understand)\\b" },
    { label: "Summarizing (*to recap*)", pattern: "\\b(to recap|to sum up|let me recap)\\b" }
  ]
};
