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
  title: "Talk with Mia about your weekend",
  greeting: "Hi {name}! I'm Mia. It's Monday, so let's talk about your weekend! Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",

  questions: [
    {
      ask: "How was your weekend?",
      checks: [
        { label: "Used *It was…*", pattern: "\\b(it was|was)\\b", hint: "Say: *It was great, thanks!*" },
        { label: "An adjective", words: ["great", "good", "fun", "boring", "relaxing", "tiring", "amazing", "terrible", "awful", "ok", "okay", "nice", "busy", "fantastic", "exciting", "quiet", "interesting", "lovely", "bad", "excellent", "wonderful", "horrible", "stressful", "calm"], hint: "Add an adjective: *relaxing, boring, fun…*" }
      ]
    },
    {
      ask: "What did you do on Saturday?",
      checks: [
        { label: "Past simple", pattern: "\\b(\\w+ed|went|saw|ate|swam|bought|took|had|met|got|came|made|drank|slept|found|gave|left|spent|wrote|ran|drove|rode|told|felt|did|was|were|watched|played|visited)\\b", hint: "Say: *I visited my grandparents.*" }
      ]
    },
    {
      ask: "Did you go out on Sunday?",
      minWords: 2,
      checks: [
        { label: "Short answer or past simple", pattern: "\\b(yes i did|no i did not|i went|i stayed|i did not)\\b", hint: "Answer: *Yes, I did. I went to the park.*" }
      ]
    },
    {
      ask: "Who did you spend time with?",
      checks: [
        { label: "Said who", words: ["with", "spent", "saw", "met", "visited", "alone", "my"], hint: "Say: *I spent time with my cousins.*" }
      ]
    },
    {
      ask: "Was there anything boring or tiring?",
      checks: [
        { label: "An *-ed / -ing* adjective", words: ["bored", "boring", "tired", "tiring", "exhausted", "exhausting", "annoyed", "annoying", "relaxed", "relaxing", "interested", "interesting"], hint: "Say: *Cleaning the house was tiring.*" }
      ]
    },
    {
      ask: "What didn't you have time to do?",
      checks: [
        { label: "*didn't* + verb", pattern: "\\bdid not\\s+\\w+", hint: "Say: *I didn't finish my homework.*" }
      ]
    },
    {
      ask: "What's the best part of your weekends, usually?",
      checks: [
        { label: "A description", words: ["great", "good", "fun", "boring", "relaxing", "tiring", "amazing", "terrible", "awful", "ok", "okay", "nice", "busy", "fantastic", "exciting", "quiet", "interesting", "lovely", "bad", "excellent", "wonderful", "horrible", "stressful", "calm", "the best part", "best", "favorite", "sleep"], hint: "Say: *The best part is sleeping late!*" }
      ],
      react: ["I agree!"]
    }
  ],

  grammar: [
    { label: "Past simple", pattern: "\\b(\\w+ed|went|saw|ate|swam|bought|took|had|met|got|came|made|drank|slept|found|gave|left|spent|wrote|ran|drove|rode|told|felt|did|was|were|watched|played|visited)\\b" },
    { label: "*was / were* + adjective", pattern: "\\b(was|were)\\s+(very\\s+|really\\s+)?\\w+" },
    { label: "*didn't* + verb", pattern: "\\bdid not\\s+\\w+" },
    { label: "*-ed / -ing* adjectives", pattern: "\\b(bored|boring|tired|tiring|relaxed|relaxing|exhausted|interesting|amazing)\\b" }
  ]
};
