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
  title: "Talk with Mia: give her advice",
  greeting: "Hi {name}, it's Mia. I don't feel very well this week… Can you give me some advice? Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "I have a terrible headache. What should I do?",
      checks: [
        { label: "Gave advice (*You should…*)", pattern: "\\b(you should|you could|why do not you|you would better|you had better|maybe you|try to|you need to)\\b", hint: "Use *should*: *You should take a rest.*" }
      ],
      react: ["Good idea, thanks!"]
    },
    {
      ask: "I'm always tired in the morning. Any advice?",
      checks: [
        { label: "Gave advice", pattern: "\\b(you should|you could|why do not you|you would better|you had better|maybe you|try to|you need to)\\b", hint: "Say: *You should go to bed earlier.*" }
      ]
    },
    {
      ask: "What shouldn't I do when I have a cold?",
      checks: [
        { label: "Used *shouldn't* + verb", pattern: "\\byou should not\\s+\\w+", hint: "Say: *You shouldn't go out in the rain.*" }
      ]
    },
    {
      ask: "My exam is tomorrow and I'm so stressed!",
      checks: [
        { label: "A soft suggestion (*Why don't you…? / Maybe you could…*)", pattern: "\\b(why do not you|maybe you could|you could|how about)\\b", hint: "Try: *Why don't you take a short walk?*" }
      ]
    },
    {
      ask: "Oh no, I have a toothache and my tooth is bleeding!",
      checks: [
        { label: "Strong advice with *You'd better*", pattern: "\\byou (would|had) better\\b", hint: "Strong advice: *You'd better see a dentist today!*" }
      ],
      react: ["You're right, I'll call the dentist now!"]
    },
    {
      ask: "What do you do when you feel sick?",
      checks: [
        { label: "Said what you do (*I take / I drink…*)", pattern: "\\bi\\s+(usually\\s+|always\\s+|sometimes\\s+)?(take|drink|go|sleep|rest|stay|eat|call|see)\\b", hint: "Say: *I usually drink tea and I rest.*" }
      ]
    },
    {
      ask: "What's your best advice for a healthy life?",
      checks: [
        { label: "Gave advice", pattern: "\\b(you should|you could|why do not you|you would better|you had better|maybe you|try to|you need to)\\b|\\b(should|should not)\\b", hint: "Say: *You should eat fruit and do exercise.*" }
      ]
    }
  ],

  grammar: [
    { label: "*should* + verb", pattern: "\\bshould\\s+(?!not)\\w+" },
    { label: "*shouldn't* + verb", pattern: "\\bshould not\\s+\\w+" },
    { label: "*Why don't you…? / Maybe you could…*", pattern: "\\b(why do not you|maybe you could)\\b" },
    { label: "*You'd better*", pattern: "\\byou (would|had) better\\b" }
  ]
};
