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
  title: "Talk with Mia: what really matters",
  greeting: "Hi {name}! I'm Mia. Let's practice emphasis with cleft sentences: *What I need is…, It was… who…*. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What do you really need right now? Start with: What I need is…",
      checks: [
        { label: "A wh-cleft (*What I need is…*)", pattern: "\\bwhat i (really )?(need|want) is\\b", hint: "Start with: *What I really need is a holiday.*" }
      ],
      react: ["I need that too!"]
    },
    {
      ask: "What annoys you most about public transport?",
      checks: [
        { label: "*What annoys me (most) is… / The thing that…*", pattern: "\\b(what (annoys|bothers|frustrates) me (most )?is|the thing that (annoys|bothers) me)\\b", hint: "Try: *What annoys me most is the traffic.*" }
      ]
    },
    {
      ask: "Who taught you the most in your life? Answer with: It was… who…",
      checks: [
        { label: "An it-cleft (*It was… who…*)", pattern: "\\bit (was|is) .* (who|that)\\b", hint: "Try: *It was my grandmother who taught me the most.*" }
      ]
    },
    {
      ask: "Why are you learning English? Use: The reason why… is that…",
      checks: [
        { label: "*The reason (why)… is that…*", pattern: "\\bthe reason (why )?.* is that\\b", hint: "Try: *The reason why I'm learning English is that I want to travel.*" }
      ]
    },
    {
      ask: "What would make your city better? Start with: What our city needs is…",
      checks: [
        { label: "A wh-cleft about the city", pattern: "\\bwhat (our|my|the) (city|town) (really )?needs is\\b|\\bwhat \\w+ needs is\\b", hint: "Try: *What our city needs is more parks.*" }
      ]
    },
    {
      ask: "What do you want for your birthday? Start with: All I want is…",
      checks: [
        { label: "*All I want is…*", pattern: "\\ball i (really )?(want|need) is\\b", hint: "Try: *All I want is a quiet day with my family.*" }
      ]
    },
    {
      ask: "Correct me: 'English is easy.' Use: It isn't… that…",
      checks: [
        { label: "Correction with an it-cleft", pattern: "\\bit is not .* that\\b|\\bit is .* that\\b", hint: "Try: *It isn't the grammar that's hard; it's the pronunciation.*" }
      ]
    }
  ],

  grammar: [
    { label: "Wh-clefts (*What I need is…*)", pattern: "\\bwhat\\s+\\w+(\\s+\\w+){0,3}\\s+(is|was)\\b" },
    { label: "It-clefts (*It was… who…*)", pattern: "\\bit (is|was|is not|was not) .* (who|that)\\b" },
    { label: "*All… is…*", pattern: "\\ball\\s+\\w+(\\s+\\w+){0,2}\\s+is\\b" },
    { label: "*The reason why… is that…*", pattern: "\\bthe reason .* is that\\b" }
  ]
};
