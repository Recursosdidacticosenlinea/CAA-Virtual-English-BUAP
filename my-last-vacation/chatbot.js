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
  title: "Talk with Mia about your last vacation",
  greeting: "Hi {name}! I'm Mia. Tell me about your last vacation. Use the past simple. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "Where did you go on your last vacation?",
      checks: [
        { label: "Past simple (*I went / visited…*)", pattern: "\\b(went|visited|stayed|traveled|travelled|was|were)\\b", hint: "Say: *I went to Veracruz.*" }
      ]
    },
    {
      ask: "Who did you go with?",
      checks: [
        { label: "Said who with", words: ["with my", "with", "alone"], hint: "Say: *I went with my cousins.*" }
      ]
    },
    {
      ask: "How did you travel?",
      checks: [
        { label: "Said how you traveled", words: ["by bus", "by car", "by plane", "flew", "drove", "traveled", "travelled", "took a bus", "took the bus", "by train"], hint: "Say: *We traveled by bus.*" }
      ]
    },
    {
      ask: "What did you do there?",
      checks: [
        { label: "At least two past verbs", pattern: "\\b(\\w+ed|went|saw|ate|swam|bought|took|had|met|got|came|made|drank|slept|found|gave|left|spent|wrote|ran|drove|rode|told|felt|lost|sat|stood|knew|thought|brought|began|flew|did|was|were)\\b", min: 2, hint: "Say two things: *We swam in the sea and we ate fish.*" }
      ],
      react: ["That sounds amazing!"]
    },
    {
      ask: "How was the food?",
      checks: [
        { label: "Used *was / were*", pattern: "\\b(it was|was|were)\\b", hint: "Say: *It was delicious!*" }
      ]
    },
    {
      ask: "Was there anything you didn't like?",
      checks: [
        { label: "A negative (*didn't, wasn't, weren't*)", pattern: "\\b(did not|was not|were not)\\b", hint: "Say: *I didn't like the long bus trip.*" }
      ]
    },
    {
      ask: "Where do you want to go next time?",
      checks: [
        { label: "Said where", words: ["want to go", "would like to go", "want to visit", "would like to visit", "go to"], hint: "Say: *I want to go to Oaxaca.*" }
      ]
    }
  ],

  grammar: [
    { label: "Regular past (*visited, stayed*)", pattern: "\\b\\w+ed\\b" },
    { label: "Irregular past (*went, saw, ate*)", pattern: "\\b(went|saw|ate|swam|bought|took|had|met|got|came|made|flew|drove)\\b" },
    { label: "*was / were*", pattern: "\\b(was|were)\\b" },
    { label: "*didn't* + verb", pattern: "\\bdid not\\s+\\w+" }
  ]
};
