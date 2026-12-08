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
  title: "Talk with Mia: what were you doing?",
  greeting: "Hi {name}! I'm Mia. Let's talk about the past: what you were doing and what happened. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "What were you doing yesterday at eight p.m.?",
      checks: [
        { label: "Past continuous (*I was* + *-ing*)", pattern: "\\b(i was|we were)\\s+\\w+ing\\b", hint: "Say: *I was having dinner with my family.*" }
      ]
    },
    {
      ask: "And what were you doing this morning at seven?",
      checks: [
        { label: "Past continuous", pattern: "\\b(i was|we were)\\s+\\w+ing\\b", hint: "Say: *I was taking a shower.*" }
      ]
    },
    {
      ask: "What was your family doing when you got home yesterday?",
      checks: [
        { label: "*was / were* + *-ing*", pattern: "\\b(was|were)\\s+\\w+ing\\b", hint: "Say: *My mom was cooking and my brother was watching TV.*" }
      ]
    },
    {
      ask: "Were you sleeping at midnight last night?",
      minWords: 2,
      checks: [
        { label: "Short answer (*Yes, I was / No, I wasn't*)", pattern: "\\b(yes i was|no i was not)\\b|\\bi was (not )?sleeping\\b", hint: "Answer: *Yes, I was.* or *No, I wasn't.*" }
      ]
    },
    {
      ask: "Tell me about a surprising moment. What were you doing when it happened?",
      checks: [
        { label: "Past continuous", pattern: "\\b(was|were)\\s+\\w+ing\\b", hint: "Say: *I was walking home when…*" },
        { label: "Used *when* or *while*", words: ["when", "while"], hint: "Use *when* or *while*." }
      ]
    },
    {
      ask: "What happened next?",
      checks: [
        { label: "Past simple for the event", pattern: "\\b(\\w+ed|went|saw|ate|swam|bought|took|had|met|got|came|made|drank|slept|found|gave|left|spent|wrote|ran|drove|rode|told|felt|lost|sat|stood|knew|thought|brought|began|flew|did|was|were)\\b", hint: "Say: *Suddenly, it started to rain.*" }
      ],
      react: ["Wow, what a story!"]
    },
    {
      ask: "Tell me about a funny moment with your friends. What were you doing?",
      checks: [
        { label: "Past continuous", pattern: "\\b(was|were)\\s+\\w+ing\\b", hint: "Say: *We were playing soccer when…*" }
      ]
    }
  ],

  grammar: [
    { label: "Past continuous (*was / were + -ing*)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
    { label: "Past simple", pattern: "\\b(\\w+ed|went|saw|ate|swam|bought|took|had|met|got|came|made|drank|slept|found|gave|left|spent|wrote|ran|drove|rode|told|felt|lost|sat|stood|knew|thought|brought|began|flew|did|was|were)\\b" },
    { label: "*when*", pattern: "\\bwhen\\b" },
    { label: "*while*", pattern: "\\bwhile\\b" }
  ]
};
