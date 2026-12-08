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
  title: "Talk with Mia: academic English",
  greeting: "Good afternoon, {name}. I'm Mia. Let's practice the academic voice: nominalization, hedging and stance. Ready?",
  goodbye: "Thanks, {name}! That was a great conversation. See you next time!",
  reactions: ["Very academic.", "Nicely phrased.", "That sounds like a research paper.", "Well hedged.", "Good.", "Precise."],

  questions: [
    {
      ask: "Summarize a study or project you know, starting with 'This study…' or 'The present study…'",
      checks: [
        { label: "Academic opening", pattern: "\\b(this study|the present study|the research|the study|this project|this paper)\\s+(examined|investigated|explored|analy[sz]ed|shows|showed|found|focuses|aims)\\b", hint: "Try: *The present study examined the effects of sleep on memory.*" }
      ]
    },
    {
      ask: "Nominalize this: 'Prices increased quickly.'",
      checks: [
        { label: "A noun phrase (*the rapid increase…*)", pattern: "\\b(the|a)\\s+(rapid|quick|sharp|sudden|significant)\\s+(increase|rise|growth)\\b", hint: "Try: *The rapid increase in prices…*" }
      ]
    },
    {
      ask: "Make this claim more cautious: 'Social media causes anxiety.'",
      checks: [
        { label: "Hedging (*may, tends to, is associated with…*)", pattern: "\\b(may|might|could|can) (cause|contribute|lead|be)\\b|\\btends? to\\b|\\bassociated with\\b|\\bsuggests?\\b", hint: "Try: *Social media may contribute to anxiety.*" }
      ]
    },
    {
      ask: "What are the main limitations of online learning?",
      checks: [
        { label: "Academic language (*limitation, however, may…*)", pattern: "\\b(limitation|it should be noted|however|may|might|lack of|tends? to)\\b", hint: "Try: *One limitation is the lack of interaction.*" }
      ]
    },
    {
      ask: "Express confidence: 'The results show a clear pattern.'",
      checks: [
        { label: "A booster (*clearly, evidently, demonstrate…*)", pattern: "\\b(clearly|evidently|undoubtedly|it is evident|demonstrate|demonstrates|strongly)\\b", hint: "Try: *The results clearly demonstrate a pattern.*" }
      ]
    },
    {
      ask: "Make a recommendation for future research.",
      checks: [
        { label: "*Further research… is recommended / should…*", pattern: "\\b(further research|future research|is recommended|should|it would be (useful|advisable))\\b", hint: "Try: *Further research is recommended with larger samples.*" }
      ]
    },
    {
      ask: "Describe a trend in your field using nominalizations.",
      checks: [
        { label: "Nominalizations (*-tion, -ment, -ity…*)", pattern: "\\b\\w+(tion|ment|sis|ance|ence|ity)s?\\b", min: 2, hint: "Use nouns: *The expansion of remote work and the digitalization of education…*" }
      ],
      react: ["Excellent academic style."]
    }
  ],

  grammar: [
    { label: "Nominalization (*-tion, -ment, -ity*)", pattern: "\\b\\w+(tion|ment|ity|ance|ence)s?\\b" },
    { label: "Hedging (*may, tend to, suggest*)", pattern: "\\b(may|might|tends? to|suggests?|appears? to|likely)\\b" },
    { label: "Boosters (*clearly, demonstrate*)", pattern: "\\b(clearly|evidently|demonstrate|undoubtedly)\\b" },
    { label: "Impersonal style (*this study, it is*)", pattern: "\\b(this study|the present study|it is (recommended|evident|likely))\\b" }
  ]
};
