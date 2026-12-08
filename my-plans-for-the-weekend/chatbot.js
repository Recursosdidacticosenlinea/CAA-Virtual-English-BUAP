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
  title: "Talk with Mia about your plans",
  greeting: "Hi {name}! I'm Mia. Let's talk about your plans for the weekend. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What are you doing this weekend?",
      checks: [
        { label: "Present progressive for plans (*I'm visiting…*)", pattern: "\\b(am|is|are)\\s+\\w+ing\\b", hint: "Say: *I'm visiting my grandparents on Saturday.*" },
        { label: "Said when", pattern: "\\b(saturday|sunday|monday|tuesday|wednesday|thursday|friday|weekend|tomorrow|tonight|next week|this afternoon|this evening)\\b", hint: "Say when: *on Saturday, on Sunday afternoon…*" }
      ]
    },
    {
      ask: "Are you meeting any friends? When?",
      checks: [
        { label: "*I'm meeting / seeing…* or *I'm not…*", pattern: "\\b(am|are)\\s+(not\\s+)?(meeting|seeing|going|having|visiting|hanging)\\b", hint: "Say: *Yes, I'm meeting Carla on Sunday.*" }
      ]
    },
    {
      ask: "What are you doing on Sunday afternoon?",
      checks: [
        { label: "Present progressive", pattern: "\\b(am|are|is)\\s+(not\\s+)?\\w+ing\\b", hint: "Say: *I'm having lunch with my family.*" }
      ]
    },
    {
      ask: "I'm having a party on Saturday. Do you want to come?",
      checks: [
        { label: "Accepted or refused politely", words: ["i would love to", "sure", "of course", "sounds great", "sorry", "i can not", "i would love to but"], hint: "Say: *I'd love to!* or *Sorry, I can't. I'm working.*" }
      ],
      react: ["Great! See you there!", "No problem, maybe next time!"]
    },
    {
      ask: "Oh no, it's starting to rain! What will you do?",
      checks: [
        { label: "Quick decision with *I'll*", pattern: "\\bi will\\s+\\w+", hint: "Make a quick decision: *I'll take an umbrella.*" }
      ]
    },
    {
      ask: "I don't have a ride to the party. Can you help me?",
      checks: [
        { label: "Offer with *I'll*", pattern: "\\bi will\\s+(pick|give|take|drive|call|ask|lend|help|pay|send|tell|go)\\b", hint: "Offer help: *I'll pick you up at seven!*" }
      ],
      react: ["You're so kind, thanks!"]
    },
    {
      ask: "What are you doing next week?",
      checks: [
        { label: "Present progressive", pattern: "\\b(am|are|is)\\s+(not\\s+)?\\w+ing\\b", hint: "Say: *Next week I'm starting a new course.*" }
      ]
    }
  ],

  grammar: [
    { label: "Present progressive for arrangements", pattern: "\\b(am|is|are)\\s+\\w+ing\\b" },
    { label: "*will* for decisions and offers", pattern: "\\bi will\\s+\\w+" },
    { label: "Accepting or refusing (*I'd love to, Sorry, I can't*)", pattern: "\\b(i would love to|sorry i can not|sounds great)\\b" },
    { label: "Time expressions", pattern: "\\b(on saturday|on sunday|this weekend|next week|tomorrow|tonight)\\b" }
  ]
};
