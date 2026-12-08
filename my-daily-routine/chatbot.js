/* CHATBOT — guided conversation for this unit (Speaking).
   HOW TO EDIT (cómo editar):
   - ask:    the question the chatbot says.
   - checks: what the answer needs. Each check has a label (shown in the summary), words (any of them counts),
             min (how many different words are needed, default 1) and hint (what the chatbot says if it's missing).
             A word like "get up" also accepts "gets up / got up / getting up"; "my" also accepts his / her / their…;
             "#" means any number (6, six, 6:30, six thirty).
   - react:  optional extra reactions for that question.
   - grammar: structures shown in the final summary (advanced: regular expressions).
   Keep the commas and quotation marks as they are. */
window.CHATBOT = {
  bot: { name: "Mia", initial: "M", voice: "f", role: "Your English buddy" },
  title: "Talk with Mia about your routine",
  greeting: "Hi {name}! I'm Mia, your English buddy. Today we're talking about daily routines. Answer in complete sentences. Ready? Let's start!",
  goodbye: "Thanks, {name}! I loved hearing about your day. See you next time!",
  reactions: ["Nice!", "Great answer!", "Cool, thanks for telling me.", "Interesting!", "Good job using the present simple!", "Sounds good!", "Wow, OK!", "I see!"],

  questions: [
    {
      ask: "What time do you usually get up on school days?",
      checks: [
        { label: "Used *get up* or *wake up*", words: ["get up", "wake up"], hint: "Use *get up* or *wake up*: *I get up at six thirty.*" },
        { label: "Said a time (*at six…*)", words: ["at #", "# o'clock"], hint: "Say the time: *I get up at six thirty.*" }
      ],
      react: ["That's early!", "Me too, more or less!"]
    },
    {
      ask: "What do you do in the morning before school?",
      checks: [
        { label: "Two morning activities", min: 2, words: ["take a shower", "brush my teeth", "get dressed", "have breakfast", "eat breakfast", "wash my face", "make my bed", "comb my hair", "drink coffee"],
          hint: "Try two actions: *I take a shower and I have breakfast.*" }
      ],
      react: ["That sounds like a busy morning!"]
    },
    {
      ask: "How do you go to school?",
      checks: [
        { label: "Said how you travel", words: ["take the bus", "take a bus", "take the metro", "take a taxi", "take the train", "walk", "by bus", "by car", "by bike", "by metro", "ride my bike", "drive", "go on foot"],
          hint: "For example: *I take the bus.* or *I walk to school.*" }
      ]
    },
    {
      ask: "What do you usually do in the afternoon?",
      checks: [
        { label: "An afternoon activity", words: ["have lunch", "eat lunch", "do my homework", "do homework", "watch tv", "do exercise", "play", "study", "work", "rest", "sleep", "go to the gym", "listen to music"],
          hint: "Say an activity: *I do my homework.*" },
        { label: "A frequency adverb (*usually, always…*)", words: ["usually", "always", "often", "sometimes", "never"], hint: "Use *usually* or *sometimes*: *I usually do my homework.*" }
      ]
    },
    {
      ask: "Tell me about someone in your family. What does he or she do in the morning?",
      checks: [
        { label: "Used *he / she* + verb with *-s* (*gets, takes, goes…*)", pattern: "\\b(he|she|my \\w+|mom|dad|mother|father|brother|sister|grandma|grandpa|aunt|uncle)\\s+(usually\\s+|always\\s+|often\\s+|sometimes\\s+|never\\s+)?(gets|wakes|takes|goes|has|eats|drinks|makes|works|drives|walks|cooks|leaves|brushes|watches|reads|studies|does|starts|runs|cleans|helps|prepares|feeds|walks|buys|sells|opens|listens)\\b",
          hint: "Remember the *-s*: *My mom gets up at five.*" }
      ],
      react: ["Your family sounds busy!"]
    },
    {
      ask: "Is there something you never do on weekdays?",
      checks: [
        { label: "Used *never* or *don't* + verb", pattern: "\\b(never|do not)\\s+(?!know\\b)\\w+", hint: "Try: *I never watch TV in the morning.*" }
      ]
    },
    {
      ask: "What do you do in the evening?",
      checks: [
        { label: "An evening activity", words: ["have dinner", "eat dinner", "watch tv", "do my homework", "do homework", "play", "read", "study", "take a shower", "talk", "listen to music", "chat", "rest"],
          hint: "Say an activity: *I have dinner with my family.*" },
        { label: "Connected ideas (*then, after that…*)", words: ["then", "after that", "later", "and then", "after dinner", "before"],
          hint: "Connect two ideas: *I have dinner. Then I watch TV.*" }
      ]
    },
    {
      ask: "And finally, what time do you go to bed?",
      checks: [
        { label: "Used *go to bed* or *sleep*", words: ["go to bed", "sleep", "go to sleep"], hint: "Use *go to bed*: *I go to bed at ten.*" },
        { label: "Said a time", words: ["at #", "# o'clock", "midnight"], hint: "Say the time: *I go to bed at ten thirty.*" }
      ],
      react: ["Early! Good for you.", "Wow, that's late!"]
    }
  ],

  grammar: [
    { label: "Present simple with *I* (*I get up, I take…*)", pattern: "\\bi\\s+(usually\\s+|always\\s+|often\\s+|sometimes\\s+|never\\s+)?(get|wake|take|go|have|eat|do|watch|walk|study|play|brush|read|work|drink|sleep|listen)\\b" },
    { label: "Present simple with *he / she* (*-s*)", pattern: "\\b(he|she|my \\w+)\\s+(usually\\s+|always\\s+|sometimes\\s+|never\\s+)?(gets|wakes|takes|goes|has|eats|does|watches|walks|studies|works|drives|cooks|leaves|brushes|reads|starts)\\b" },
    { label: "Frequency adverbs (*always, usually, never…*)", pattern: "\\b(always|usually|often|sometimes|never)\\b" },
    { label: "*at* + time", pattern: "\\bat\\s+(\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)" },
    { label: "Negative with *don't / doesn't*", pattern: "\\b(do not|does not)\\s+\\w+" },
    { label: "Sequencers (*then, after that*)", pattern: "\\b(then|after that|later)\\b" }
  ]
};
