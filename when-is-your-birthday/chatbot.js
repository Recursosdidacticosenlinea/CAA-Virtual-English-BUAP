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
  title: "Talk with Mia about dates and special days",
  greeting: "Hi {name}! I'm Mia. Today we're talking about birthdays, dates and special days. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "When is your birthday?",
      minWords: 3,
      checks: [
        { label: "Said a month", words: ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], hint: "Say: *My birthday is on May fifth.*" },
        { label: "Used *on* with the date", pattern: "\\bon\\s+(the\\s+)?\\w+", hint: "Use *on*: *It's on May fifth.*" }
      ]
    },
    {
      ask: "What do you usually do on your birthday?",
      checks: [
        { label: "A birthday activity", words: ["party", "cake", "family", "friends", "dinner", "celebrate", "go out", "eat", "have lunch", "nothing", "stay home"], hint: "Say: *I usually have dinner with my family.*" }
      ]
    },
    {
      ask: "What's your favorite month of the year? Why?",
      checks: [
        { label: "Said a month", words: ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], hint: "Say: *My favorite month is December…*" },
        { label: "Gave a reason", words: ["because"], hint: "Add: *…because I have vacation.*" }
      ]
    },
    {
      ask: "What day is it today?",
      minWords: 2,
      checks: [
        { label: "Said a day of the week", words: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], hint: "Say: *Today is Monday.*" }
      ]
    },
    {
      ask: "What time does your English class start?",
      checks: [
        { label: "Said a time with *at*", words: ["at #", "# o'clock", "noon"], hint: "Say: *It starts at nine o'clock.*" }
      ]
    },
    {
      ask: "When is your mom's or your best friend's birthday?",
      checks: [
        { label: "Said a month", words: ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], hint: "Say: *Her birthday is on the twelfth of June.*" },
        { label: "Used *on* or *in*", pattern: "\\b(on|in)\\s+\\w+", hint: "Use *on* + date or *in* + month." }
      ]
    },
    {
      ask: "What's your favorite holiday? When is it?",
      checks: [
        { label: "Named a holiday", words: ["christmas", "new year", "day of the dead", "independence day", "valentine", "mother's day", "father's day", "children's day", "easter", "birthday", "holiday", "fifth of may", "may fifth"], hint: "Say: *My favorite holiday is Christmas.*" },
        { label: "Said when (*in / on*)", pattern: "\\b(in|on)\\s+(\\w+\\s+)?(january|february|march|april|may|june|july|august|september|october|november|december|the)\\b", hint: "Say when: *It's in December.*" }
      ]
    }
  ],

  grammar: [
    { label: "*in* + month", pattern: "\\bin\\s+(january|february|march|april|may|june|july|august|september|october|november|december)\\b" },
    { label: "*on* + date or day", pattern: "\\bon\\s+(the\\s+)?(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\w+th|first|second|third)\\b" },
    { label: "*at* + time", pattern: "\\bat\\s+(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty)" },
    { label: "Ordinal numbers (*fifth, 21st*)", pattern: "\\b(first|second|third|\\w+th|\\d+(st|nd|rd|th))\\b" }
  ]
};
