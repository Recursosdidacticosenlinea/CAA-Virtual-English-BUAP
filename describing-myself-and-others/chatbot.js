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
  title: "Talk with Mia: describing people",
  greeting: "Hi {name}! I'm Mia. Today we're describing people: how they look and what they're like. Answer in complete sentences. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What do you look like? Are you tall or short?",
      checks: [
        { label: "Height with *I'm…*", words: ["tall", "short", "medium height", "average height"], hint: "Say: *I'm medium height.*" }
      ]
    },
    {
      ask: "What's your hair like?",
      checks: [
        { label: "Used *have / has* + hair", pattern: "\\b(have|has)\\b[^.]*\\bhair\\b|\\bmy hair is\\b", hint: "Say: *I have short black hair.*" },
        { label: "Described the hair", words: ["black", "brown", "blond", "blonde", "red", "gray", "grey", "white", "dark", "light", "blue", "green", "hazel", "long", "short", "curly", "straight", "wavy"], hint: "Add details: *long, short, curly, black…*" }
      ]
    },
    {
      ask: "What color are your eyes?",
      checks: [
        { label: "Said the color", words: ["black", "brown", "blond", "blonde", "red", "gray", "grey", "white", "dark", "light", "blue", "green", "hazel"], hint: "Say: *I have brown eyes.*" },
        { label: "Used *have* or *my eyes are*", pattern: "\\b(have|has)\\b[^.]*\\beyes\\b|\\beyes are\\b", hint: "Say: *I have brown eyes.*" }
      ]
    },
    {
      ask: "How would your friends describe your personality?",
      checks: [
        { label: "A personality adjective", words: ["friendly", "shy", "funny", "quiet", "hard-working", "hardworking", "creative", "kind", "nice", "serious", "smart", "intelligent", "patient", "generous", "outgoing", "lazy", "talkative", "calm", "happy", "honest", "polite", "sociable"], hint: "Use an adjective: *I'm friendly and funny.*" }
      ]
    },
    {
      ask: "Think of your best friend. What does he or she look like?",
      checks: [
        { label: "Used *he / she is* or *has*", pattern: "\\b(he|she|my \\w+)\\s+(is|has)\\b", hint: "Say: *She is tall. She has curly hair.*" }
      ]
    },
    {
      ask: "And what is your best friend like?",
      checks: [
        { label: "Personality adjectives", words: ["friendly", "shy", "funny", "quiet", "hard-working", "hardworking", "creative", "kind", "nice", "serious", "smart", "intelligent", "patient", "generous", "outgoing", "lazy", "talkative", "calm", "happy", "honest", "polite", "sociable"], hint: "Describe personality: *He's very funny and kind.*" }
      ],
      react: ["You have a great friend!"]
    },
    {
      ask: "Does anyone in your family have glasses or a beard?",
      checks: [
        { label: "Used *has / have / doesn't have*", pattern: "\\b(has|have|does not have|do not have)\\b", hint: "Say: *My dad has a beard. My mom doesn't have glasses.*" },
        { label: "Mentioned glasses or a beard", words: ["glasses", "beard", "moustache", "mustache"], hint: "Talk about *glasses* or a *beard*." }
      ]
    }
  ],

  grammar: [
    { label: "*be* + adjective (*I'm tall*)", pattern: "\\b(i am|is|are)\\s+(very\\s+|really\\s+|quite\\s+|a little\\s+)?(tall|short|thin|strong|friendly|shy|funny|quiet|kind|creative|smart)\\b" },
    { label: "*have / has* + noun", pattern: "\\b(have|has)\\s+(\\w+\\s+){0,3}(hair|eyes|glasses|beard)\\b" },
    { label: "Adjective before noun (*long hair*)", pattern: "\\b(long|short|curly|straight|black|brown|blond|blue|green|big)\\s+(hair|eyes)\\b" },
    { label: "*a little / very*", pattern: "\\b(a little|very|really)\\s+\\w+\\b" }
  ]
};
