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
  title: "Talk with Mia: nice to meet you!",
  greeting: "Hi! I'm Mia, your English buddy. Let's get to know each other. Answer in complete sentences. Ready?",
  goodbye: "Nice to meet you, {name}! See you next time.",

  questions: [
    {
      ask: "What's your name?",
      minWords: 2,
      checks: [
        { label: "Said your name (*My name is… / I'm…*)", words: ["my name is", "i am", "call me"], hint: "Say: *My name is Ana.* or *I'm Ana.*" }
      ]
    },
    {
      ask: "How old are you?",
      minWords: 2,
      checks: [
        { label: "Said your age with *I'm…*", pattern: "\\b(i am|i'm)\\s+(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty)\\b|(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty) years old", hint: "Say: *I'm sixteen.* or *I'm 16 years old.*" }
      ],
      react: ["Cool!"]
    },
    {
      ask: "Where are you from?",
      checks: [
        { label: "Used *I'm from…*", words: ["i am from", "come from", "i live in"], hint: "Say: *I'm from Puebla.*" }
      ]
    },
    {
      ask: "Are you a student? What do you study?",
      checks: [
        { label: "Used *am / am not*", pattern: "\\b(i am|yes i am|no i am not|i am not)\\b", hint: "Answer: *Yes, I am. I'm a student at BUAP.*" },
        { label: "Said what you study or do", words: ["student", "study", "work", "school", "university", "teacher", "engineer"], hint: "Say what you do: *I'm a student. I study engineering.*" }
      ]
    },
    {
      ask: "Tell me about a person in your family. Who is he or she?",
      checks: [
        { label: "Used *he is / she is* or *my … is*", pattern: "\\b(he|she|my \\w+)\\s+is\\b", hint: "Use *is*: *My sister is twenty. She is a nurse.*" }
      ],
      react: ["That's nice!"]
    },
    {
      ask: "What's your best friend's name? Is he or she in your class?",
      checks: [
        { label: "Used *is* or *isn't*", pattern: "\\b(name is|he is|she is|he is not|she is not|is not in|is in)\\b", hint: "Use *is / isn't*: *Her name is Carla. She isn't in my class.*" }
      ]
    },
    {
      ask: "What are your parents' jobs?",
      checks: [
        { label: "Used *is* or *are* with jobs", pattern: "\\b(is|are|are not|is not)\\s+(a|an|teachers|doctors|engineers|nurses|retired|at|not)\\b|\\b(works|work)\\b", hint: "Say: *My mom is a nurse. My dad is an engineer.*" }
      ]
    },
    {
      ask: "Is English easy or difficult for you?",
      checks: [
        { label: "Answered with *It's… / English is…*", pattern: "\\b(it is|english is|it is not)\\b", hint: "Say: *It's a little difficult, but it's fun!*" }
      ],
      react: ["Don't worry, you're doing great!"]
    }
  ],

  grammar: [
    { label: "*I am* (*I'm*)", pattern: "\\bi am\\b" },
    { label: "*he / she / it is*", pattern: "\\b(he|she|it|my \\w+)\\s+is\\b" },
    { label: "*we / they / you are*", pattern: "\\b(we|they|you)\\s+are\\b" },
    { label: "Negative (*'m not, isn't, aren't*)", pattern: "\\b(am not|is not|are not)\\b" },
    { label: "*a / an* + job", pattern: "\\b(a|an)\\s+(student|teacher|nurse|doctor|engineer|lawyer|architect|artist)\\b" }
  ]
};
