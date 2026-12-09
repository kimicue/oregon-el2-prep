const EXAM_QUESTIONS = [
  [
  {
    id: 1,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "A Grade 5 multilingual learner says, “They runned to the playground.”",
    question: "Which linguistic feature is most clearly demonstrated in the student's utterance?",
    options: [
      "The learner's overgeneralization of morphological rules",
      "A pragmatic misunderstanding of turn-taking",
      "A semantic difficulty with the word “playground”",
      "A phonological difficulty with consonant clusters"
    ],
    correctIndex: 0,
    correctExplanation: "The student's use of “runned” applies the regular English past-tense suffix -ed to a verb that has an irregular past-tense form.",
    wrongExplanations: [
      "Correct: Overgeneralizing morphological rules is evident when the learner applies a regular rule to an irregular verb.",
      "Wrong: Turn-taking is a pragmatic interaction skill, not demonstrated by verb formation.",
      "Wrong: The meaning of “playground” is not in question.",
      "Wrong: No consonant-cluster pronunciation difficulty is presented."
    ],
    keyTakeaway: "Overgeneralization occurs when learners apply an otherwise productive morphological rule too broadly."
  },
  {
    id: 2,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "A student pronounces “ship” as “sip” by omitting the /ʃ/ sound.",
    question: "This student's speech production issue is primarily associated with which area of language?",
    options: [
      "Syntax",
      "Semantics",
      "Pragmatics",
      "Phonology"
    ],
    correctIndex: 3,
    correctExplanation: "The omission or substitution of a speech sound concerns phonology, specifically a phonemic production or perception pattern.",
    wrongExplanations: [
      "Wrong: Syntax concerns word and sentence structure, not individual sound production.",
      "Wrong: Semantics concerns meaning.",
      "Wrong: Pragmatics concerns language use in social contexts.",
      "Correct: Phonology studies speech sounds and sound patterns."
    ],
    keyTakeaway: "Phonology focuses on the sound system of language, including production and organization of phonemes."
  },
  {
    id: 3,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "During a group discussion, a student answers a teacher's question without waiting for a turn.",
    question: "Which aspect of language use does this behavior most directly illustrate?",
    options: [
      "Morphology",
      "Pragmatics",
      "Phonology",
      "Semantics"
    ],
    correctIndex: 1,
    correctExplanation: "Pragmatics concerns socially appropriate use of language, including turn-taking and conversational norms.",
    wrongExplanations: [
      "Wrong: Morphology concerns word formation.",
      "Correct: Turn-taking is governed by pragmatic and sociocultural interaction rules.",
      "Wrong: Phonology concerns speech sounds.",
      "Wrong: Semantics concerns meanings of words and sentences."
    ],
    keyTakeaway: "Pragmatics addresses how context and social conventions shape language use."
  },
  {
    id: 4,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "A multilingual preschooler begins combining words and says, “My milk spill.”",
    question: "This sample best demonstrates which component of language?",
    options: [
      "Syntax",
      "Phonology",
      "Pragmatics",
      "Lexical semantics"
    ],
    correctIndex: 0,
    correctExplanation: "“My milk spill” reflects the learner's developing arrangement of words and omission or reduction of grammatical elements.",
    wrongExplanations: [
      "Correct: Syntax concerns word order and grammatical sentence structure.",
      "Wrong: The example does not primarily concern speech-sound patterns.",
      "Wrong: The context-sensitive rules governing use are not the central issue.",
      "Wrong: The difficulty is not mainly word meaning."
    ],
    keyTakeaway: "Syntax involves how words are arranged and combined into phrases and sentences."
  },
  {
    id: 5,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "A student says, “I am 12 years old” in English and is able to participate in classroom small talk.",
    question: "According to Cummins, which language domain is the student most likely demonstrating?",
    options: [
      "BICS",
      "CALP",
      "Academic morphology",
      "Advanced syntax"
    ],
    correctIndex: 0,
    correctExplanation: "BICS refers to Basic Interpersonal Communicative Skills, the context-embedded, socially situated language used in face-to-face interaction.",
    wrongExplanations: [
      "Correct: Giving personal information in casual conversation is typical BICS.",
      "Wrong: CALP involves context-reduced academic language.",
      "Wrong: No specialized academic morphology is demonstrated.",
      "Wrong: Advanced sentence structure is not evidenced."
    ],
    keyTakeaway: "BICS is everyday, context-supported social language and can develop more quickly than academic language."
  },
  {
    id: 6,
    domain: "Domain I: Foundations of Language",
    difficulty: "Easy",
    scenario: "A teacher asks an English learner to explain how a change in temperature affects the rate of evaporation.",
    question: "This task primarily requires which of Cummins's language domains?",
    options: [
      "BICS",
      "CALP",
      "Conversational discourse",
      "Nonverbal communication"
    ],
    correctIndex: 1,
    correctExplanation: "Explaining a scientific relationship requires context-reduced, cognitively demanding academic language, which is characteristic of CALP.",
    wrongExplanations: [
      "Wrong: BICS is mainly everyday interpersonal communication.",
      "Correct: CALP is the academic language needed for cognitively demanding school tasks.",
      "Wrong: The task is not limited to casual spoken discourse.",
      "Wrong: The task requires verbal explanation, not simply nonverbal communication."
    ],
    keyTakeaway: "CALP is cognitively demanding, context-reduced academic language needed for school learning."
  },
  {
    id: 7,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A newcomer remains largely silent during a science group activity for several weeks but listens attentively.",
    question: "According to common stages of second-language acquisition, which stage is the student most likely in?",
    options: [
      "Preproduction",
      "Early production",
      "Speech emergence",
      "Intermediate fluency"
    ],
    correctIndex: 0,
    correctExplanation: "The preproduction stage is characterized by limited or no oral production, receptive listening, gestures, and high comprehension.",
    wrongExplanations: [
      "Correct: Minimal oral response and silent listening are common in the preproduction stage.",
      "Wrong: Early production includes brief phrases or one- or two-word responses.",
      "Wrong: Speech emergence includes longer phrases and growing sentences.",
      "Wrong: Intermediate fluency includes increasingly complex and connected language."
    ],
    keyTakeaway: "The preproduction stage is marked by receptive listening and little spoken language."
  },
  {
    id: 8,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "During shared reading, an English learner answers “green frog” and “lives in pond” to questions about a simple text.",
    question: "Which stage of second-language acquisition is most clearly reflected by these responses?",
    options: [
      "Preproduction",
      "Early production",
      "Speech emergence",
      "Advanced proficiency"
    ],
    correctIndex: 1,
    correctExplanation: "The early production stage commonly involves brief words and simple phrases with limited grammatical development.",
    wrongExplanations: [
      "Wrong: Preproduction involves little or no oral response.",
      "Correct: Short phrases and basic factual responses are typical of early production.",
      "Wrong: Speech emergence involves more complete sentences and longer responses.",
      "Wrong: Advanced proficiency would show highly developed academic and grammatical control."
    ],
    keyTakeaway: "Early production features limited vocabulary and short phrases, often with errors."
  },
  {
    id: 9,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A Grade 7 learner in speech emergence says, “I don't know why the rock is float? It because it have air.”",
    question: "Which teaching response best supports this student's current stage of acquisition?",
    options: [
      "Require a grammatically perfect paragraph immediately",
      "Provide sentence frames and opportunities to explain with peers",
      "Limit the student to listening and prohibit spoken practice",
      "Ask the student to complete advanced figurative-language analysis"
    ],
    correctIndex: 1,
    correctExplanation: "Sentence frames provide useful scaffolding while peer interaction allows the student to increase fluency and experiment with increasingly complex language.",
    wrongExplanations: [
      "Wrong: Immediate perfection is developmentally inappropriate and may increase pressure.",
      "Correct: Structured frames and interaction appropriately support emerging speech.",
      "Wrong: Continued practice is essential; a silent-only approach is not suitable.",
      "Wrong: Figurative-language analysis may exceed the student's current language needs."
    ],
    keyTakeaway: "Instruction should provide meaningful practice and appropriate scaffolds as learners move through SLA stages."
  },
  {
    id: 10,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A teacher tells a Spanish-speaking student, “You already understand sentence structure in your first language, so learning clauses in English will be easier.”",
    question: "Which principle about language acquisition is this statement most consistent with?",
    options: [
      "Morphology and syntax of all languages are identical",
      "L1 knowledge can support or transfer to aspects of L2 learning",
      "Learners must avoid all use of the first language",
      "BICS always transfers before CALP"
    ],
    correctIndex: 1,
    correctExplanation: "Transfer occurs when knowledge or patterns from the first language influence or assist learning in the second language.",
    wrongExplanations: [
      "Wrong: Languages differ in syntax and morphology.",
      "Correct: Structural similarities between languages can create positive transfer.",
      "Wrong: First-language use can be a useful resource.",
      "Wrong: BICS and CALP describe contexts of language use, not a fixed transfer sequence."
    ],
    keyTakeaway: "Positive L1 transfer occurs when existing first-language knowledge facilitates second-language learning."
  },
  {
    id: 11,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A student whose first language places adjectives after nouns writes, “The house red is small.”",
    question: "Which explanation best accounts for this grammatical pattern?",
    options: [
      "Negative transfer from the student's native-language syntax",
      "A lack of all grammatical knowledge",
      "A deficiency in pragmatic competence",
      "An inability to understand semantics"
    ],
    correctIndex: 0,
    correctExplanation: "The word order resembles a first-language pattern and may negatively transfer to English, where attributive adjectives ordinarily precede nouns.",
    wrongExplanations: [
      "Correct: Applying native-language word order to English is negative syntactic transfer.",
      "Wrong: The student shows partial knowledge of English structure.",
      "Wrong: Pragmatics is not the primary concern in this sentence.",
      "Wrong: The intended meanings of the words are not necessarily unclear."
    ],
    keyTakeaway: "Negative transfer occurs when a learner applies an L1 pattern that differs from the L2."
  },
  {
    id: 12,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A student produces the word “banana” with a rising final pitch despite using it in a statement.",
    question: "Which feature of language is primarily involved?",
    options: [
      "Inflectional morphology",
      "Prosody in phonology",
      "Lexical semantics",
      "Pragmatic refusal"
    ],
    correctIndex: 1,
    correctExplanation: "Final pitch patterns and intonation are suprasegmental features of phonology, often called prosody.",
    wrongExplanations: [
      "Wrong: Inflectional morphology changes grammatical form.",
      "Correct: Intonation and pitch movement are prosodic elements of phonology.",
      "Wrong: Lexical semantics concerns word meaning.",
      "Wrong: The scenario does not describe refusal or an explicit communicative refusal."
    ],
    keyTakeaway: "Prosody includes pitch, stress, rhythm, and intonation patterns that convey linguistic meaning."
  },
  {
    id: 13,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A teacher provides comprehensible input slightly above students' current level, but only after establishing a safe, low-anxiety environment.",
    question: "Which combination of Krashen's hypotheses is reflected in this instruction?",
    options: [
      "Acquisition-Learning and Monitor",
      "Input and Affect",
      "Natural Order and Input",
      "Monitor and Natural Order"
    ],
    correctIndex: 1,
    correctExplanation: "Comprehensible input slightly beyond the current level reflects the Input Hypothesis, while low anxiety reflects the Affective Filter Hypothesis.",
    wrongExplanations: [
      "Wrong: The Acquisition-Learning and Monitor hypotheses are not both the central features described.",
      "Correct: The instruction directly reflects i+1 input and affective-filter reduction.",
      "Wrong: A natural order is not specifically established in the scenario.",
      "Wrong: The scenario emphasizes input and affect rather than monitoring or natural order."
    ],
    keyTakeaway: "Krashen's Input Hypothesis emphasizes comprehensible input at i+1, and the Affective Filter Hypothesis emphasizes low anxiety."
  },
  {
    id: 14,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "An intermediate learner says, “I have went to the museum yesterday.”",
    question: "Which Krashen hypothesis predicts that grammatical structures are acquired in a generally predictable sequence?",
    options: [
      "Input Hypothesis",
      "Natural Order Hypothesis",
      "Affective Filter Hypothesis",
      "Monitor Hypothesis"
    ],
    correctIndex: 1,
    correctExplanation: "The Natural Order Hypothesis proposes that some grammatical structures tend to emerge in a predictable developmental order, regardless of conscious teaching.",
    wrongExplanations: [
      "Wrong: The Input Hypothesis addresses exposure to comprehensible language.",
      "Correct: Developmental errors such as “have went” can reflect a predictable acquisition process.",
      "Wrong: The Affective Filter Hypothesis concerns anxiety and motivation.",
      "Wrong: The Monitor Hypothesis concerns conscious grammatical editing."
    ],
    keyTakeaway: "The Natural Order Hypothesis proposes that language structures emerge in generally predictable developmental sequences."
  },
  {
    id: 15,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A student can speak fluently in a conversation with the teacher but struggles to complete a text-dependent comparison of two historical sources.",
    question: "What does this contrast most clearly illustrate?",
    options: [
      "The student has not acquired either BICS or CALP",
      "BICS and CALP differ in context and cognitive demands",
      "CALP is acquired only through casual conversation",
      "BICS is more cognitively demanding than CALP"
    ],
    correctIndex: 1,
    correctExplanation: "Conversational fluency may be supported by context and interaction, whereas academic tasks require the context-reduced, cognitively demanding language of CALP.",
    wrongExplanations: [
      "Wrong: Demonstrated conversational fluency indicates some BICS.",
      "Correct: Cummins distinguishes social and academic language on contextual and cognitive dimensions.",
      "Wrong: CALP requires sustained academic instruction and practice, not casual conversation alone.",
      "Wrong: CALP is generally the more cognitively and linguistically demanding domain."
    ],
    keyTakeaway: "Conversational fluency does not ensure equally developed academic language proficiency."
  },
  {
    id: 16,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "An English learner understands a teacher's read-aloud and summarizes the main idea orally but cannot identify the text's formal evidence for her claim.",
    question: "Which distinction is most relevant to the teacher's next instructional decision?",
    options: [
      "Phonemic awareness versus phonics",
      "BICS versus CALP",
      "Derivational versus inflectional morphology",
      "Acquisition versus syntax"
    ],
    correctIndex: 1,
    correctExplanation: "The student's oral comprehension is more basic or interpersonal, while selecting and organizing textual evidence requires academic, context-reduced language and literacy skills associated with CALP.",
    wrongExplanations: [
      "Wrong: The sample is not primarily about decoding or sound-symbol relationships.",
      "Correct: It highlights a gap between general understanding and academic discourse.",
      "Wrong: Word formation is not the central issue.",
      "Wrong: This contrast does not describe the acquisition-learning distinction."
    ],
    keyTakeaway: "CALP includes the academic literacy and discourse skills required to analyze and cite formal texts."
  },
  {
    id: 17,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A student understands a story's literal events but does not detect sarcasm in a character's statement.",
    question: "Which area of language knowledge is this student least demonstrating?",
    options: [
      "Lexical morphology",
      "Pragmatic interpretation",
      "Sentential syntax",
      "Lexical semantics"
    ],
    correctIndex: 1,
    correctExplanation: "Recognizing sarcasm requires understanding the intended meaning in context, which is a pragmatic skill.",
    wrongExplanations: [
      "Wrong: Morphology does not primarily explain the failure to recognize sarcasm.",
      "Correct: Pragmatics enables interpretation of implied or context-dependent speaker intent.",
      "Wrong: Grammar may be understood while pragmatic inference remains weak.",
      "Wrong: Knowing literal word meanings is insufficient for recognizing sarcasm, but is not the missing competence most directly."
    ],
    keyTakeaway: "Pragmatics focuses on intended meaning, speaker purpose, and context rather than literal meaning alone."
  },
  {
    id: 18,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A student says, “The teacher gave it to I” and a peer quietly asks whether that is natural English.",
    question: "Which Krashen hypothesis is most directly concerned with the student's conscious use of an explicit rule?",
    options: [
      "Monitor Hypothesis",
      "Input Hypothesis",
      "Affective Filter Hypothesis",
      "Natural Order Hypothesis"
    ],
    correctIndex: 0,
    correctExplanation: "The Monitor Hypothesis describes the conscious use of learned grammatical rules to plan or correct language output.",
    wrongExplanations: [
      "Correct: The student's or teacher's correction could reflect monitored, rule-based editing.",
      "Wrong: The Input Hypothesis concerns acquisition from comprehensible input.",
      "Wrong: The Affective Filter Hypothesis concerns emotional variables.",
      "Wrong: The Natural Order Hypothesis concerns developmental sequences."
    ],
    keyTakeaway: "The Monitor Hypothesis explains conscious rule application, but it is more useful for edited language than spontaneous speech."
  },
  {
    id: 19,
    domain: "Domain I: Foundations of Language",
    difficulty: "Hard",
    scenario: "A Spanish-English bilingual correctly produces “apples” and “wanted” but retains systematic vowel reduction in rapid English speech and uses the Spanish /r/ pattern in English words.",
    question: "Which explanation is most precise?",
    options: [
      "The learner shows morphology but no evidence of syntax",
      "The learner demonstrates phonological transfer and productive English morphological knowledge",
      "The learner is in the preproduction stage",
      "The learner lacks CALP because of BICS-level errors"
    ],
    correctIndex: 1,
    correctExplanation: "Regular English plural and past-tense morphology are present, while L1-influenced sound patterns and vowel reduction concern phonology and L1 transfer.",
    wrongExplanations: [
      "Wrong: The scenario provides no basis for claiming that syntax is absent.",
      "Correct: It separates productive morphology from phonological influence.",
      "Wrong: The learner is producing multisyllabic words and inflections, not remaining silent.",
      "Wrong: BICS/CALP and morphology/phonology are distinct dimensions."
    ],
    keyTakeaway: "A learner may simultaneously demonstrate advanced features in one domain and influence from L1 in another."
  },
  {
    id: 20,
    domain: "Domain I: Foundations of Language",
    difficulty: "Hard",
    scenario: "A teacher notes that a student uses correct English word order in guided writing but in spontaneous speech continues to produce, “Yesterday I am went to library.”",
    question: "What is the strongest interpretation of this performance pattern?",
    options: [
      "The student's language system is identical to a native speaker's",
      "Conscious monitoring can improve planned output while spontaneous utterances reflect the developing acquisition system",
      "The student has only learned morphology and no syntax",
      "The student is demonstrating pragmatically appropriate speech"
    ],
    correctIndex: 1,
    correctExplanation: "This pattern is consistent with conscious monitoring of planned language alongside continuing acquisition and incomplete automatic control in spontaneous speech.",
    wrongExplanations: [
      "Wrong: The spontaneous error indicates a developing, not identical, system.",
      "Correct: Planned language can benefit from learned rules, while spontaneous speech draws on more integrated acquisition processes.",
      "Wrong: The sample includes syntactic elements and no basis exists to claim morphology alone.",
      "Wrong: No pragmatic feature is the focus."
    ],
    keyTakeaway: "Monitored, planned language and automatic acquired language may differ in accuracy."
  },
  {
    id: 21,
    domain: "Domain I: Foundations of Language",
    difficulty: "Hard",
    scenario: "A student says, “Because the rain, the field was flooded,” in English, reproducing a common sentence pattern from the student's first language.",
    question: "Which two principles are most relevant in designing a corrective and supportive response?",
    options: [
      "Negative syntactic transfer and the need for meaningful, guided practice",
      "Pragmatic marker use and positive phonological transfer",
      "CALP development and the absence of all morphosyntax",
      "Natural order and a permanent prohibition on L1 use"
    ],
    correctIndex: 0,
    correctExplanation: "The sentence reflects L1-influenced syntactic structure, and the student needs meaningful practice that notices, contrasts, and uses the target English pattern.",
    wrongExplanations: [
      "Correct: Both negative transfer and appropriate guided practice explain the issue and instructional response.",
      "Wrong: The example is syntactic, not mainly pragmatic or phonological.",
      "Wrong: It does not establish an absence of CALP or morphosyntax.",
      "Wrong: Natural order may inform development, but first-language use should not be prohibited."
    ],
    keyTakeaway: "Identify likely L1 transfer, then provide explicit comparison and meaningful target-language practice rather than focusing only on error correction."
  },
  {
    id: 22,
    domain: "Domain I: Foundations of Language",
    difficulty: "Hard",
    scenario: "A middle school English learner participates confidently in hallway conversation but avoids complex writing tasks and produces short, literal summaries of challenging texts.",
    question: "Which assessment interpretation is most appropriate?",
    options: [
      "The learner is equally proficient in BICS and CALP",
      "Strong BICS may mask CALP needs in academic language and literacy",
      "The learner has no need for academic language support",
      "The learner's difficulty demonstrates a sociolinguistic disorder"
    ],
    correctIndex: 1,
    correctExplanation: "Conversational confidence can coexist with developing academic language, and short literal summaries suggest CALP and academic literacy remain in progress.",
    wrongExplanations: [
      "Wrong: The writing and reading evidence indicates uneven proficiency.",
      "Correct: Cummins cautions that fluency in social language should not be mistaken for full academic proficiency.",
      "Wrong: The pattern indicates a continuing need for CALP support.",
      "Wrong: Sociolinguistic variation is not a disorder by itself."
    ],
    keyTakeaway: "BICS fluency can coexist with emerging CALP and should not be used alone to determine language proficiency."
  },
  {
    id: 23,
    domain: "Domain I: Foundations_of_Language",
    difficulty: "Hard",
    scenario: "During a school presentation, a student understands an idiom in one context but interprets “break a leg” as literal physical injury in a new context.",
    question: "Which combination of language knowledge is most directly involved?",
    options: [
      "Morphology and phonology",
      "Semantics and pragmatics",
      "Syntax and prosody",
      "BICS and derivational morphology"
    ],
    correctIndex: 1,
    scenario: "During a school presentation, a student understands an idiom in one context but interprets “break a leg” as literal physical injury in a new context.",
    question: "Which combination of language knowledge is most directly involved?",
    options: [
      "Morphology and phonology",
      "Semantics and pragmatics",
      "Syntax and prosody",
      "BICS and derivational morphology"
    ],
    correctIndex: 1,
    correctExplanation: "The phrase has a conventional figurative meaning (semantics) that depends on social context and speaker intention (pragmatics).",
    wrongExplanations: [
      "Wrong: Morphology and phonology do not explain idiomatic contextual meaning.",
      "Correct: Idiomatic meaning combines semantic knowledge with pragmatic interpretation.",
      "Wrong: Sentence structure and prosody are not the central issue.",
      "Wrong: This is not primarily a BICS/CALP or morphology distinction."
    ],
    keyTakeaway: "Idioms require semantic knowledge of conventional meaning and pragmatic sensitivity to context."
  },
  {
    id: 24,
    domain: "Domain I: Foundations of Language",
    difficulty: "Hard",
    scenario: "A student code-switches into the home language during peer problem solving, then explains the solution in English using the academic term “rate of change.”",
    question: "Which interpretation best reflects appropriate sociolinguistic and linguistic understanding?",
    options: [
      "Code-switching indicates an incomplete or disordered language system",
      "Code-switching can serve as a strategic communicative resource while the learner develops academic language",
      "The learner should be required to suppress the home language",
      "The use of an academic term proves the learner no longer needs CALP instruction"
    ],
    correctIndex: 1,
    correctExplanation: "Code-switching can strategically support comprehension, participation, and identity across communicative contexts while learners continue developing both languages.",
    wrongExplanations: [
      "Wrong: Code-switching is often rule-governed and functional, not evidence of disorder.",
      "Correct: It can help the student reason, collaborate, and bridge languages.",
      "Wrong: Suppressing the home language undermines an available linguistic resource.",
      "Wrong: One advanced term does not establish mastery of the full range of academic language."
    ],
    keyTakeaway: "Code-switching is a normal, often strategic sociolinguistic practice that can support bilingual learning."
  },
  {
    id: 25,
    domain: "Domain I: Foundations of Language",
    difficulty: "Medium",
    scenario: "A beginning English learner says “He book” for “His book” and “She happy” instead of “She is happy.”",
    question: "Which developmental pattern is most clearly demonstrated?",
    options: [
      "Complete acquisition of English morphology",
      "A systematic omission of unstressed function words and inflections",
      "High proficiency in pragmatics",
      "Positive transfer of every English phoneme"
    ],
    correctIndex: 1,
    correctExplanation: "The learner omits or reduces grammatical markers and copular be, a common developing interlanguage pattern in early syntax and morphology.",
    wrongExplanations: [
      "Wrong: Complete morphology is not demonstrated.",
      "Correct: Function-word and inflection omission is common in early interlanguage development.",
      "Wrong: The scenario does not assess pragmatic competence.",
      "Wrong: No evidence indicates complete phonological transfer or identical proficiency."
    ],
    keyTakeaway: "Early interlanguage often simplifies grammatical form by omitting unstressed function words and inflections."
  }
]
  [
  {
    id: 26,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher explains that WIDA's English language development standards describe language students use to participate in academic content areas.",
    question: "What is the primary purpose of the WIDA ELD standards?",
    options: [
      "To replace grade-level content standards",
      "To describe the language needed for content learning",
      "To classify students solely by native language",
      "To assess only conversational English"
    ],
    correctIndex: 1,
    correctExplanation: "The WIDA ELD standards identify the language practices English learners need to engage successfully in academic disciplines.",
    wrongExplanations: [
      "Wrong: ELD standards complement rather than replace content standards.",
      "Correct: They describe language for academic participation across content areas.",
      "Wrong: WIDA standards are not organized solely around students' native languages.",
      "Wrong: WIDA addresses integrated academic language, not only conversation."
    ],
    keyTakeaway: "WIDA standards connect language development with academic content."
  },
  {
    id: 26,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A middle school teacher separates a large informational text into shorter sections and adds a glossary of essential terms.",
    question: "Which instructional support is this teacher primarily providing?",
    options: [
      "Scaffolding",
      "Summative assessment",
      "Curriculum reduction",
      "Language exclusion"
    ],
    correctIndex: 0,
    correctExplanation: "Chunking the text and defining key terms provide temporary supports that help students access complex content.",
    wrongExplanations: [
      "Wrong: These supports scaffold access to the text.",
      "Wrong: This is an instructional strategy, not a summative assessment.",
      "Wrong: The content remains intact rather than being removed.",
      "Wrong: The strategy supports language use rather than excluding it."
    ],
    keyTakeaway: "Scaffolding gives temporary, purposeful support as students work toward independence."
  },
  {
    id: 27,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher writes, “Analyze how two characters respond to conflict,” and shows students sentence starters containing “The first character...” and “In contrast...”",
    question: "Which type of language support is the sentence frame?",
    options: [
      "Cognitive task simplification",
      "Language scaffold",
      "Content modification",
      "Informal assessment"
    ],
    correctIndex: 1,
    correctExplanation: "Sentence starters provide structural support for expressing academic language while preserving the intended learning task.",
    wrongExplanations: [
      "Wrong: The task remains cognitively demanding.",
      "Correct: Sentence frames scaffold language production.",
      "Wrong: The content concept is not removed or replaced.",
      "Wrong: The frame is instruction, although student use can inform assessment."
    ],
    keyTakeaway: "Language frames help learners organize and produce complex academic language."
  },
  {
    id: 28,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A science teacher uses gestures, labeled diagrams, demonstrations, and oral explanations to introduce photosynthesis.",
    question: "What instructional principle does this combination most directly demonstrate?",
    options: [
      "Comprehensible input through multiple modes",
      "Independent content delivery",
      "Assessment only",
      "English-only restriction"
    ],
    correctIndex: 0,
    correctExplanation: "Multiple visual, physical, and verbal representations make the same concept accessible and understandable.",
    wrongExplanations: [
      "Correct: Redundant multimodal input increases comprehensibility.",
      "Wrong: The teacher is actively supporting rather than simply assigning independent work.",
      "Wrong: The activity is instruction.",
      "Wrong: Multiple modalities do not imply prohibiting students' linguistic resources."
    ],
    keyTakeaway: "Comprehensible input can be strengthened by visual, verbal, gestural, and experiential modes."
  },
  {
    id: 29,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher posts both a lesson's content objective and a language objective.",
    question: "Which pair of objectives is most appropriate?",
    options: [
      "Content: explain erosion; Language: use because and evidence",
      "Content: take attendance; Language: sharpen pencils",
      "Content: decorate the board; Language: sit quietly",
      "Content: finish early; Language: read silently"
    ],
    correctIndex: 0,
    correctExplanation: "The content objective identifies what students will learn, while the language objective identifies language they will use to demonstrate that learning.",
    wrongExplanations: [
      "Correct: This pair aligns an academic concept with useful language.",
      "Wrong: Neither objective reflects academic content or language development.",
      "Wrong: These are classroom tasks rather than learning objectives.",
      "Wrong: These do not specify academic content or language."
    ],
    keyTakeaway: "Effective sheltered lessons make both content learning and language development explicit."
  },
  {
    id: 30,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher defines “hypothesis,” “variable,” and “independent variable” before a lab investigation.",
    question: "Which category of vocabulary is the teacher emphasizing?",
    options: [
      "Academic and discipline-specific vocabulary",
      "Only home-language vocabulary",
      "Conversational slang",
      "Phonics patterns"
    ],
    correctIndex: 0,
    correctExplanation: "The terms are specialized words students need to understand and use in science.",
    wrongExplanations: [
      "Correct: These are academic, content-specific terms.",
      "Wrong: The lesson is explicitly teaching English academic vocabulary.",
      "Wrong: Slang is unrelated to the scientific concepts.",
      "Wrong: The focus is meaning and concept, not sound-symbol instruction."
    ],
    keyTakeaway: "Academic vocabulary includes words that support learning within disciplines."
  },
  {
    id: 31,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A WIDA Level 2 student is studying ecosystem relationships. The student selects an image to represent “predator” and orally names it with a partner.",
    question: "Which design feature is most appropriate for this student's WIDA level?",
    options: [
      "Words with no visual or contextual support",
      "A performance option with visuals and partner language",
      "A written research report with no scaffold",
      "An individual timed test with terminology only"
    ],
    correctIndex: 1,
    correctExplanation: "At emerging levels, language production is more accessible when it combines visuals, collaborative interaction, and a limited oral response.",
    wrongExplanations: [
      "Wrong: Unsupported words provide less access.",
      "Correct: Visual support and partner interaction match the student's developing language.",
      "Wrong: This would place an excessive unscaffolded demand on writing.",
      "Wrong: A timed isolated test offers neither meaningful context nor support."
    ],
    keyTakeaway: "WIDA-aligned assessment should provide language-demand-appropriate performance options."
  },
  {
    id: 32,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A student reads a complex passage with peers and uses a teacher-prepared visual to identify the main idea.",
    question: "Which SIOP component is most directly evident?",
    options: [
      "Supplementary materials",
      "Whole-class lecturing",
      "Eliminating assessment",
      "Unstructured independent reading"
    ],
    correctIndex: 0,
    correctExplanation: "Visual aids, sentence organizers, and peer grouping are supplementary materials and instructional supports.",
    wrongExplanations: [
      "Correct: The teacher-prepared visual supplements the text.",
      "Wrong: There is no evidence of a lecture-only approach.",
      "Wrong: The activity may inform assessment but does not eliminate it.",
      "Wrong: The reading is supported and collaborative."
    ],
    keyTakeaway: "SIOP emphasizes supplementary materials that make content concepts more accessible."
  },
  {
    id: 33,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "Before a history lesson, the teacher previews the words “colonize,” “indigenous,” and “resistance,” then models how to use them in a short claim.",
    question: "Which instructional sequence is most appropriate?",
    options: [
      "Vocabulary comes after students have mastered the text",
      "Vocabulary is previewed, explicitly defined, and used in academic language",
      "Vocabulary is ignored until a summative test",
      "Only translation is used as the sole form of instruction"
    ],
    correctIndex: 1,
    correctExplanation: "Explicit preview and modeled use help students understand and apply discipline-specific academic vocabulary.",
    wrongExplanations: [
      "Wrong: Useful vocabulary support can precede successful text access.",
      "Correct: This sequence combines meaning, modeling, and authentic use.",
      "Wrong: Delayed teaching gives students less support during learning.",
      "Wrong: Translation can help but should not replace other meaningful supports."
    ],
    keyTakeaway: "Teach key academic terms explicitly and provide opportunities for meaningful use."
  },
  {
    id: 34,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "After teaching a fractions lesson, the teacher gives one group base-ten blocks, another group a partially worked example, and a third group an open-ended extension problem.",
    question: "What instructional approach is illustrated?",
    options: [
      "Uniform instruction with no differentiation",
      "Differentiated instruction based on readiness and support needs",
      "Random grouping",
      "Tracking students permanently"
    ],
    correctIndex: 1,
    correctExplanation: "The teacher varies supports and complexity to match different students' readiness while maintaining the same concept.",
    wrongExplanations: [
      "Wrong: The supports and tasks clearly vary.",
      "Correct: Differentiation adjusts access, support, or challenge.",
      "Wrong: The materials are likely purposeful, not random.",
      "Wrong: The approach does not imply permanent labels or tracks."
    ],
    keyTakeaway: "Differentiation can adjust content, process, or product according to learner needs."
  },
  {
    id: 35,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher first says a new word, then asks students to repeat it, draw a representation, and use it in a sentence.",
    question: "Which principle of academic vocabulary instruction does this reflect?",
    options: [
      "Students need repeated encounters and active use",
      "Vocabulary should be taught once and not revisited",
      "Visuals should be used without verbal interaction",
      "Only definitions should be assessed"
    ],
    correctIndex: 0,
    correctExplanation: "Pronunciation, representation, and use provide repeated multimodal encounters that deepen word knowledge.",
    wrongExplanations: [
      "Correct: Repetition and active production support vocabulary retention.",
      "Wrong: Strong instruction revisits words in varied contexts.",
      "Wrong: The sequence combines visual and oral modes.",
      "Wrong: Use and representation reflect deeper understanding than memorized definitions."
    ],
    keyTakeaway: "Academic vocabulary is strengthened through repeated, meaningful, multimodal practice."
  },
  {
    id: 36,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "During a SIOP lesson, the teacher previews key ideas, has students interact in small groups, and circulates with targeted sentence frames.",
    question: "Which component is the teacher emphasizing?",
    options: [
      "Interaction",
      "Independent test review",
      "Classroom decoration",
      "Parent communication"
    ],
    correctIndex: 0,
    correctExplanation: "Small-group interaction, supported oral production, and teacher facilitation emphasize meaningful student interaction.",
    wrongExplanations: [
      "Correct: Interaction is a central SIOP component.",
      "Wrong: There is no test-taking activity described.",
      "Wrong: Decoration is unrelated.",
      "Wrong: Parent communication is not evident."
    ],
    keyTakeaway: "Sheltered lessons should provide frequent, purposeful interaction among students and with the teacher."
  },
  {
    id: 37,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher begins a lesson with a quick sketch, a home-language discussion, and a think-aloud before introducing key English terms.",
    question: "What is the teacher attempting to build?",
    options: [
      "Background knowledge and connections",
      "A single final assessment",
      "Permanent language isolation",
      "Only grammar drills"
    ],
    correctIndex: 0,
    correctExplanation: "The warm-up activates prior knowledge and uses familiar knowledge and language to prepare for new content.",
    wrongExplanations: [
      "Correct: These activities build context and prior knowledge.",
      "Wrong: The scenario describes lesson opening, not final assessment.",
      "Wrong: It uses students' linguistic resources.",
      "Wrong: The focus is broader than grammar."
    ],
    keyTakeaway: "Building background knowledge makes new academic content more comprehensible."
  },
  {
    id: 38,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher gives English learners a choice to explain a science concept through a labeled diagram, a short oral recording, or a written paragraph.",
    question: "Which assessment principle is demonstrated?",
    options: [
      "The mode should be identical for every student",
      "Accessible performance options can assess the same concept",
      "Options always measure different standards",
      "Student choice eliminates assessment criteria"
    ],
    correctIndex: 1,
    correctExplanation: "Multiple modes can provide equivalent opportunities to demonstrate understanding while addressing language differences.",
    wrongExplanations: [
      "Wrong: A single mode may disadvantage some learners.",
      "Correct: Different modes can assess the same content with consistent criteria.",
      "Wrong: Options can still assess the same standard.",
      "Wrong: Choices do not remove the need for clear standards."
    ],
    keyTakeaway: "Assessment options should provide accessible ways to demonstrate the same learning target."
  },
  {
    id: 39,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher's content objective is “Students will explain the causes of migration.” The language objective says, “Students will use because and due to in complete sentences.”",
    question: "How should the teacher evaluate students?",
    options: [
      "Only on factual recall",
      "On accurate content understanding and intentional use of the target language",
      "Only on perfect pronunciation",
      "Only on the completion of the worksheet"
    ],
    correctIndex: 1,
    correctExplanation: "The objectives make two learning targets explicit: conceptual understanding of migration causes and academic language used to explain them.",
    wrongExplanations: [
      "Wrong: Recall alone does not assess the explanation or language goal.",
      "Correct: A strong assessment addresses both content and language.",
      "Wrong: Pronunciation is not the stated target.",
      "Wrong: Completion does not establish understanding or language use."
    ],
    keyTakeaway: "Aligned assessment measures both the content standard and the stated language objective."
  },
  {
    id: 40,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher gives an English learner an illustrated, leveled version of a text that preserves the same main science concept.",
    question: "What is the most defensible use of this support?",
    options: [
      "Replace all grade-level content permanently",
      "Provide a temporary bridge to grade-level text and concepts",
      "Assess only the student's illustrations",
      "Eliminate all academic vocabulary"
    ],
    correctIndex: 1,
    correctExplanation: "A leveled and illustrated text can reduce linguistic burden while maintaining access to the grade-level concept.",
    wrongExplanations: [
      "Wrong: Effective scaffolds build toward rather than replace grade-level content.",
      "Correct: The text is a bridge to equivalent concepts and later independence.",
      "Wrong: Illustration may support but does not replace the content assessment.",
      "Wrong: Key academic vocabulary should be preserved and taught."
    ],
    keyTakeaway: "Scaffolds should reduce language barriers without unnecessarily lowering academic expectations."
  },
  {
    id: 41,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A beginning-level student can point to correct answers during a science demonstration but struggles to describe an observation in English.",
    question: "How should the teacher interpret this evidence?",
    options: [
      "The student understands everything if pointing is correct",
      "Pointing may show conceptual knowledge, but productive language assessment requires additional evidence",
      "The student has no science knowledge",
      "The teacher should stop all spoken instruction"
    ],
    correctIndex: 1,
    correctExplanation: "Nonverbal response can reveal recognition or understanding but does not provide enough evidence of the student's ability to explain a scientific idea in English.",
    wrongExplanations: [
      "Wrong: Pointing alone does not reveal the student's full understanding or language ability.",
      "Correct: Separate receptive evidence from productive language evidence.",
      "Wrong: Lack of spoken English does not indicate lack of content knowledge.",
      "Wrong: Instruction should continue and include accessible language practice."
    ],
    keyTakeaway: "Receptive performance may demonstrate content understanding while not measuring speaking or writing proficiency."
  },
  {
    id: 42,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A WIDA Level 3 student completes a concept map and a sentence frame but has not yet demonstrated mastery of the language objective.",
    question: "What is the best next step?",
    options: [
      "Assign a full essay immediately",
      "Use targeted feedback and additional modeled practice before reassessment",
      "Lower the content standard permanently",
      "Disregard the language objective"
    ],
    correctIndex: 1,
    correctExplanation: "Targeted feedback and guided practice address the specific language gap while maintaining the academic task and standard.",
    wrongExplanations: [
      "Wrong: A complex essay without additional support may not reveal mastery.",
      "Correct: This is formative, scaffolded next-step instruction.",
      "Wrong: The content standard should remain accessible and rigorous.",
      "Wrong: The language objective remains part of instruction and assessment."
    ],
    keyTakeaway: "Formative evidence should lead to specific scaffolding and reassessment opportunities."
  },
  {
    id: 43,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A teacher uses students' home-language texts to build background knowledge, then expects a final English response with evidence.",
    question: "Which instructional principle is most strongly reflected?",
    options: [
      "Remove all prior knowledge",
      "Use bilingual and disciplinary resources as bridges to academic English",
      "Exclude home-language literacy",
      "Use translation only as an end product"
    ],
    correctIndex: 1,
    correctExplanation: "Students' bilingual and disciplinary resources can provide access to concepts while instruction moves toward an English academic performance.",
    wrongExplanations: [
      "Wrong: Prior knowledge is valuable and should be activated.",
      "Correct: Home-language literacy can bridge content and language development.",
      "Wrong: Bilingual resources can support learning.",
      "Wrong: Translation may support but is not the sole purpose of the activity."
    ],
    keyTakeaway: "Bilingual resources can build conceptual knowledge and prepare learners for academic English."
  },
  {
    id: 44,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A team of teachers agrees to use the same rubric for an oral explanation, a paragraph, and a diagram, but each mode also has mode-specific criteria.",
    question: "Which assessment design is most defensible?",
    options: [
      "A rubric that measures content and language but not mode",
      "A common content rubric plus mode-specific communication criteria",
      "Three unrelated standards with no shared target",
      "A score based only on student spelling"
    ],
    correctIndex: 1,
    correctExplanation: "A common target preserves valid comparison across modes, while mode-specific criteria fairly address features unique to speech, writing, or visuals.",
    wrongExplanations: [
      "Wrong: Mode-specific performance features may need to be considered.",
      "Correct: This design aligns a shared construct with accessible performance modes.",
      "Wrong: Shared standards are important for comparability.",
      "Wrong: Spelling alone is too narrow and may penalize language outside the target."
    ],
    keyTakeaway: "Accessible assessment should align shared standards with appropriate mode-specific criteria."
  },
  {
    id: 45,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A teacher observes that a student uses Tier 2 words in conversation but misses them on an academic reading quiz.",
    question: "What is the most precise interpretation?",
    options: [
      "The student demonstrates mastery of the words",
      "Conversational familiarity may not indicate decontextualized academic word knowledge",
      "Tier 2 words are never used in speech",
      "A quiz cannot assess vocabulary"
    ],
    correctIndex: 1,
    correctExplanation: "Tier 2 words may appear in speech and be partially known, but accurate comprehension in academic reading requires stronger precision and contextual knowledge.",
    wrongExplanations: [
      "Wrong: Recognition in one context does not prove full mastery in another.",
      "Correct: This distinction reflects productive-versus-academic and contextualized-versus-decontextualized use.",
      "Wrong: Tier 2 words often occur in speech and written academic language.",
      "Wrong: A quiz can be one valid evidence source if aligned and not the only measure."
    ],
    keyTakeaway: "Vocabulary knowledge varies across contexts and modalities, so assessment should include multiple uses."
  },
  {
    id: 46,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A teacher gives a student 10 minutes to plan, provides a model, and offers a bilingual glossary during an academic writing task.",
    question: "How should these supports be handled for a valid assessment?",
    options: [
      "Treat every writing score as fully independent of any supports",
      "Align the supports with the construct and document when they reduce the language barrier rather than the target skill",
      "Remove all supports after the first draft",
      "Give the supports only to native speakers"
    ],
    correctIndex: 1,
    correctExplanation: "Validity requires clarity about which knowledge and skills are being assessed and whether a support changes or only enables access to the construct.",
    wrongExplanations: [
      "Wrong: Supports can legitimately affect performance and should be considered.",
      "Correct: Documented, construct-aligned supports promote valid interpretation.",
      "Wrong: Supports may remain appropriate during and across phases.",
      "Wrong: Supports should be provided based on need, not native-speaker status."
    ],
    keyTakeaway: "Assessment accommodations should improve access without changing the targeted learning construct."
  },
  {
    id: 47,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A sheltered lesson includes a clear objective, relevant visuals, academic language practice, student interaction, and frequent checks for understanding.",
    question: "What is the strongest evidence that the lesson is instructionally coherent?",
    options: [
      "The activities are numerous but unrelated",
      "The objectives, materials, interactions, and checks align to the same content and language targets",
      "Only the teacher speaks",
      "The final test covers only English grammar"
    ],
    correctIndex: 1,
    correctExplanation: "Alignment means that each lesson component supports the stated content and language goals and provides evidence of student progress.",
    wrongExplanations: [
      "Wrong: Quantity of activities does not ensure coherence.",
      "Correct: Coherence is shown by alignment across objectives, instruction, interaction, and assessment.",
      "Wrong: Teacher-centered delivery omits meaningful interaction.",
      "Wrong: Assessment should align with the academic content target."
    ],
    keyTakeaway: "Coherence requires alignment of objectives, instruction, supports, interaction, and assessment."
  },
  {
    id: 48,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A student knows the word “environment” in a limited context but cannot use it to compare ecosystems.",
    question: "Which instructional step best develops deeper academic vocabulary knowledge?",
    options: [
      "Give the word once and move on",
      "Use the word repeatedly with related concepts, examples, and student-generated explanations",
      "Test only dictionary recall",
      "Use the word only in isolation"
    ],
    correctIndex: 1,
    correctExplanation: "Deep word knowledge involves semantic relationships, varied contexts, and productive use.",
    wrongExplanations: [
      "Wrong: One exposure is unlikely to build academic depth.",
      "Correct: Repeated meaningful encounters develop conceptual and linguistic knowledge.",
      "Wrong: Definitions alone do not demonstrate flexible use.",
      "Wrong: Isolated repetition omits meaningful conceptual and syntactic context."
    ],
    keyTakeaway: "Academic vocabulary should be taught through concept, context, relationships, and use."
  },
  {
    id: 49,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher asks students to sort cards labeled “matter,” “mixture,” “solution,” and “separate,” then explain the categories.",
    question: "Which type of instructional activity is this?",
    options: [
      "A low-demand memory task",
      "Active academic vocabulary practice that supports conceptual organization",
      "An informal oral-only assessment with no standards",
      "A substitute for all direct instruction"
    ],
    correctIndex: 1,
    correctExplanation: "Sorting requires conceptual distinctions and explanation of academic terms, not mere memorization.",
    wrongExplanations: [
      "Wrong: The task requires reasoning and language.",
      "Correct: It combines vocabulary, classification, and explanation.",
      "Wrong: Although informal, it can generate standards-aligned evidence.",
      "Wrong: It is one useful activity, not a complete instructional system."
    ],
    keyTakeaway: "Active vocabulary tasks should require conceptual understanding and language use."
  },
  {
    id: 50,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A Grade 4 teacher plans a lesson in which students predict outcomes, examine evidence, revise claims, and justify conclusions.",
    question: "What quality of instruction is this lesson best demonstrating?",
    options: [
      "Cognitive demand is simplified by removing evidence",
      "Meaningful scaffolding that maintains grade-level thinking",
      "Language objectives are disconnected from content",
      "Permanent use of nonacademic tasks"
    ],
    correctIndex: 1,
    correctExplanation: "Predicting, revising, and justifying maintain the disciplinary thinking task while supports make academic language and evidence accessible.",
    wrongExplanations: [
      "Wrong: Evidence and reasoning remain central.",
      "Correct: Scaffolding should support rather than remove cognitive rigor.",
      "Wrong: The activities integrate language and content.",
      "Wrong: The lesson retains academic disciplinary tasks."
    ],
    keyTakeaway: "Effective scaffolding preserves cognitive demand while making language and process accessible."
  }
]
  [
  {
    id: 51,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher has students read a short passage and identify who is speaking before summarizing the text orally.",
    question: "Which integrated language skills are primarily being developed?",
    options: [
      "Reading and speaking",
      "Writing and phonics",
      "Listening and spelling",
      "Grammar and handwriting"
    ],
    correctIndex: 0,
    correctExplanation: "Students first read the passage and then orally summarize it, integrating reading comprehension with speaking.",
    wrongExplanations: [
      "Correct: Reading and oral speaking are both explicitly addressed.",
      "Wrong: Writing and phonics are not the central skills in this task.",
      "Wrong: Listening and spelling are not demonstrated.",
      "Wrong: Grammar and handwriting are not the primary targets."
    ],
    keyTakeaway: "Integrated literacy tasks combine receptive and productive language skills around meaningful texts."
  },
  {
    id: 52,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "Before listening to a news report, a teacher previews a few key words and asks students to predict the topic.",
    question: "Which listening instruction practice does this represent?",
    options: [
      "Using listening strategies before and during listening",
      "Grading students only on test scores",
      "Eliminating spoken language",
      "Teaching only vocabulary definitions"
    ],
    correctIndex: 0,
    correctExplanation: "Previewing vocabulary and predicting the topic activate knowledge and set purposes before students listen.",
    wrongExplanations: [
      "Correct: This is effective preparation and strategic listening instruction.",
      "Wrong: The lesson includes instruction, not only scoring.",
      "Wrong: Spoken language is central to the activity.",
      "Wrong: Prediction and purpose extend beyond isolated definitions."
    ],
    keyTakeability: "Preparing listeners with a purpose and relevant language improves comprehension."
  },
  {
    id: 53,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "An EL writes several ideas in the home language before organizing them into an English paragraph.",
    question: "Which biliteracy practice is the teacher supporting?",
    options: [
      "Using the student's full linguistic repertoire",
      "Replacing English instruction",
      "Forcing a language switch without purpose",
      "Avoiding all writing planning"
    ],
    correctIndex: 0,
    correctExplanation: "Using the home language to plan can help develop ideas while students continue to compose in English.",
    wrongExplanations: [
      "Correct: Biliteracy instruction draws on both languages as resources.",
      "Wrong: The goal remains English writing development.",
      "Wrong: The language choice is purposeful rather than forced.",
      "Wrong: Planning is encouraged rather than avoided."
    ],
    keyTakeaway: "Home-language literacy can support planning and concept development for biliterate writing."
  },
  {
    id: 54,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher provides a graphic organizer before students write a compare-and-contrast paragraph.",
    question: "What kind of writing support is this?",
    options: [
      "A comprehension-only test",
      "A planning scaffold",
      "A phonemic-awareness drill",
      "A final assessment"
    ],
    correctIndex: 1,
    correctExplanation: "A graphic organizer temporarily structures ideas and relationships before or during the writing process.",
    wrongExplanations: [
      "Wrong: The organizer supports composition, although it may also use reading skills.",
      "Correct: It is a planning scaffold for writing.",
      "Wrong: It does not focus on speech sounds.",
      "Wrong: It is instruction, though evidence from use may inform assessment."
    ],
    keyTakeaway: "Graphic organizers help students plan and organize writing."
  },
  {
    id: 55,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A teacher asks students to underline unfamiliar words, reread a paragraph, and look for context clues.",
    question: "Which instructional focus is most evident?",
    options: [
      "Reading comprehension strategies",
      "Summative grading",
      "Speech articulation",
      "Handwriting fluency"
    ],
    correctIndex: 0,
    correctExplanation: "Monitoring unknown words and using context clues are strategies that build reading comprehension.",
    wrongExplanations: [
      "Correct: These are comprehension monitoring and context-clue strategies.",
      "Wrong: The activity is instruction, not solely grading.",
      "Wrong: It does not focus on producing individual speech sounds.",
      "Wrong: Handwriting is not the central skill."
    ],
    keyTakeaway: "Explicit comprehension strategies help ELs determine meaning and monitor understanding."
  },
  {
    id: 56,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Easy",
    scenario: "A formative writing rubric has a separate line for organization and a separate line for sentence conventions.",
    question: "Why is this type of rubric useful for EL instruction?",
    options: [
      "It combines all strengths and needs into one unknown score",
      "It identifies specific areas for targeted feedback",
      "It replaces teacher observation",
      "It prevents students from revising"
    ],
    correctIndex: 1,
    correctExplanation: "Separating dimensions allows the teacher to identify and provide feedback on particular aspects of writing.",
    wrongExplanations: [
      "Wrong: Separate criteria make feedback more interpretable.",
      "Correct: Specific criteria support targeted revision.",
      "Wrong: Rubrics complement rather than replace observation.",
      "Wrong: Rubrics can guide revision."
    ],
    keyTakeaway: "Analytic rubrics make formative feedback specific and actionable."
  },
  {
    id: 57,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "An intermediate EL reads fluently enough to complete a passage, but repeatedly chooses answers that use only one detail rather than a complete text-based explanation.",
    question: "What instructional response is most appropriate?",
    options: [
      "Return only to phonics drills",
      "Teach text evidence, close reading, and explicit use of evidence in responses",
      "Reduce the reading level permanently",
      "Use only oral answers for every future task"
    ],
    correctIndex: 1,
    correctExplanation: "The need appears to be using and integrating textual evidence rather than basic decoding.",
    wrongExplanations: [
      "Wrong: Phonics drills do not address the main evidence-based reading need.",
      "Correct: Modeling claims and evidence can improve analytical reading and response.",
      "Wrong: Scaffolding should support increased complexity.",
      "Wrong: Oral and written modes both remain important."
    ],
    keyTakeaway: "Reading instruction for ELs should include close reading and explicit text-evidence language."
  },
  {
    id: 58,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher reads a short text orally, then has students listen for signal words that show sequence.",
    question: "Which listening and comprehension practice is emphasized?",
    options: [
      "Listening for discourse organization",
      "Independent decoding",
      "Morphological analysis",
      "Reading only for spelling"
    ],
    correctIndex: 0,
    correctExplanation: "Signal words such " +
      " as “first,” “then,” and “finally” help students identify chronological organization in listening.",
    wrongExplanations: [
      "Correct: Listening for discourse markers supports comprehension of organization.",
      "Wrong: Decoding is not the focus of an oral listening task.",
      "Wrong: The task does not emphasize word parts.",
      "Wrong: It does not assess spelling."
    ],
    keyTakeaway: "Explicit attention to discourse markers supports listening comprehension."
  },
  {
    id: 59,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A Grade 6 EL reads and writes successfully in the home language. The teacher has the student make a dual-language concept chart before drafting.",
    question: "Which principle of biliteracy does this practice illustrate?",
    options: [
      "Languages should be kept completely separate at all times",
      "Cross-linguistic transfer can support academic concept development",
      "English skills develop only through English-only reading",
      "Home-language literacy has no academic value"
    ],
    correctIndex: 1,
    correctExplanation: "A dual-language chart supports students in comparing concepts and transferring relevant knowledge across languages.",
    wrongExplanations: [
      "Wrong: Strategic bilingual connections are beneficial.",
      "Correct: Knowledge and academic concepts can transfer across language contexts.",
      "Wrong: Strong biliteracy instruction does not require permanent separation.",
      "Wrong: Home-language literacy can strengthen overall academic learning."
    ],
    keyTakeaway: "Biliteracy allows students to use and connect knowledge across languages."
  },
  {
    id: 60,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "During a science lab, students listen to instructions, discuss observations with partners, read a procedure, and write a conclusion.",
    question: "What type of instruction is this?",
    options: [
      "Unintegrated single-skill practice",
      "Integrated language and content instruction",
      "A test of pronunciation alone",
      "A reading-only lesson"
    ],
    correctIndex: 1,
    correctExplanation: "The lesson combines listening, speaking, reading, writing, and content knowledge in a meaningful science activity.",
    wrongExplanations: [
      "Wrong: Several language skills are intentionally integrated.",
      "Correct: Integrated instruction develops language through academic content.",
      "Wrong: Pronunciation is not the sole target.",
      "Wrong: The lesson involves all four language domains."
    ],
    keyTakeaway: "EL instruction is strongest when receptive and productive language skills are integrated with content learning."
  },
  {
    id: 61,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A student consistently makes subject-verb agreement errors in timed written assessments but uses the correct forms when revising with a peer.",
    question: "Which instructional implication is most appropriate?",
    options: [
      "The student cannot use the grammar feature",
      "Provide editing practice and formative feedback; timed writing alone may not show emerging control",
      "Exclude the student from grammar instruction",
      "Score every timed error as a disability"
    ],
    correctIndex: 1,
    correctExplanation: "Improved accuracy during revision suggests developing competence that can benefit from editing support and multiple assessment opportunities.",
    wrongExplanations: [
      "Wrong: The peer revision evidence shows some control.",
      "Correct: Formative feedback and revision provide a more complete picture.",
      "Wrong: Continued targeted instruction is appropriate.",
      "Wrong: Language-development errors alone do not indicate disability."
    ],
    keyTakeaway: "Multiple assessments, including revision opportunities, are needed to distinguish developing skill from persistent need."
  },
  {
    id: 62,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher wants to measure whether a student can follow multistep oral directions. She gives an untimed, one-on-one version with repeated directions.",
    question: "What should the teacher do to preserve assessment validity?",
    options: [
      "Ignore the original performance standard",
      "Use a consistent target and record what accommodation is provided",
      "Assume repeated directions do not change the task",
      "Give the accommodation only after the student scores poorly"
    ],
    correctIndex: 1,
    correctExplanation: "Valid accommodation requires the assessed skill to remain clear and the format support to be identified and applied consistently.",
    wrongExplanations: [
      "Wrong: Accommodation must preserve the learning target.",
      "Correct: Documenting and aligning the accommodation supports fair interpretation.",
      "Wrong: Repeated directions may change the listening-demand features.",
      "Wrong: Eligibility and use should not depend on prior failure."
    ],
    keyTakeaway: "Assessment accommodations should be planned, documented, and aligned to the construct."
  },
  {
    id: 63,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A summative reading test gives an EL more time and an audio-supported item where the standard requires independent silent reading.",
    question: "Which concern is most important?",
    options: [
      "The accommodation may change the construct being measured",
      "Extra time always invalidates every assessment",
      "Audio access is required for all students",
      "Only written answers are acceptable"
    ],
    correctIndex: 0,
    correctExplanation: "If the target is independent silent reading, providing audio may measure listening or text access rather than the intended reading skill.",
    wrongExplanations: [
      "Correct: Accommodations must not alter the construct unless the construct is deliberately changed.",
      "Wrong: Extra time is often appropriate and does not automatically invalidate assessment.",
      "Wrong: Audio is not required for all students.",
      "Wrong: Multiple response modes may be valid depending on the target."
    ],
    keyTakeaway: "Select accommodations that provide access without changing the assessed skill."
  },
  {
    id: 64,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher notices that a student understands a story but gives short, incomplete written summaries.",
    question: "Which response most appropriately separates language need from reading comprehension?",
    options: [
      "Diagnose a reading disability immediately",
      "Use oral summary and drawing as evidence of comprehension, then scaffold written language",
      "Stop assessing reading",
      "Require only silent reading"
    ],
    correctIndex: 1,
    correctExplanation: "Multiple modes can show whether comprehension exists independently of writing proficiency.",
    wrongExplanations: [
      "Wrong: A writing gap alone does not establish a reading disability.",
      "Correct: This response separates comprehension from written expression.",
      "Wrong: Reading should continue to be assessed.",
      "Wrong: Silent reading provides limited evidence of spoken or written comprehension."
    ],
    keyTakeaway: "Use multiple response modes to distinguish language-form challenges from comprehension problems."
  },
  {
    id: 65,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A student has strong oral storytelling skills but struggles with organizing a written essay.",
    question: "Which instructional approach best builds the bridge between speaking and writing?",
    options: [
      "Have the student dictate a first draft and then jointly revise it into written form",
      "Forbid oral storytelling",
      "Grade only spelling",
      "Give no writing planning time"
    ],
    correctIndex: 0,
    correctExplanation: "Dictation and guided revision leverage oral language strengths while teaching written organization and form.",
    wrongExplanations: [
      "Correct: Oral composition can be a productive bridge to writing.",
      "Wrong: Oral language is a valuable resource, not an obstacle.",
      "Wrong: Spelling alone does not assess composition.",
      "Wrong: Planning is likely to support the task."
    ],
    keyTakeaway: "Speaking can serve as a scaffold for planning and generating written language."
  },
  {
    id: 66,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A student reads a narrative with a teacher and identifies “he” as referring to the protagonist.",
    question: "Which reading skill is being demonstrated?",
    options: [
      "Pronoun-reference comprehension",
      "Phonemic isolation",
      "Letter formation",
      "Morphological derivation"
    ],
    correctIndex: 0,
    correctExplanation: "Determining that “he” refers to a previously mentioned character is a pronoun-reference comprehension skill.",
    wrongExplanations: [
      "Correct: Pronoun reference connects a pronoun to its antecedent.",
      "Wrong: Phonemic isolation concerns speech sounds.",
      "Wrong: Letter formation is handwriting.",
      "Wrong: Morphological derivation concerns word structure."
    ],
    keyTakeaway: "Discourse-level skills such as pronoun reference support coherent text comprehension."
  },
  {
    id: 67,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A teacher uses a weekly anecdotal log, an exit ticket, and a brief conference to adjust small-group instruction.",
    question: "Which purpose do these measures serve?",
    options: [
      "Formative assessment",
      "Final course evaluation",
      "Special education placement",
      "Standardized norming"
    ],
    correctIndex: 0,
    correctExplanation: "Frequent low-stakes evidence is used to monitor progress and modify instruction.",
    wrongExplanations: [
      "Correct: These are formative assessment practices.",
      "Wrong: They are ongoing measures rather than final course evaluation.",
      "Wrong: They are not sufficient for placement decisions.",
      "Wrong: They are not standardized norming procedures."
    ],
    keyTakeaway: "Formative assessment informs instruction through ongoing, actionable evidence."
  },
  {
    id: 68,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "An EL is referred for SPED due to limited written vocabulary and difficulty organizing paragraphs. The student has received inconsistent literacy instruction and has strong mathematical reasoning.",
    question: "What is the strongest evaluation response?",
    options: [
      "Proceed to SPED eligibility based on current work",
      "Consider opportunity to learn, language proficiency, and literacy history before interpreting discrepancy",
      "Disqualify every EL from SPED",
      "Retest only in the home language"
    ],
    correctIndex: 1,
    correctExplanation: "A sound referral process examines whether limited instruction or language development could explain the performance before attributing needs to disability.",
    wrongExplanations: [
      "Wrong: The current work is not sufficient for eligibility.",
      "Correct: Opportunity to learn and language background are essential to valid interpretation.",
      "Wrong: EL status does not determine eligibility.",
      "Wrong: Testing language alone may not fully address academic strengths and needs."
    ],
    keyTakeaway: "SPED decisions for ELs require disentangling disability from second-language development and educational opportunity."
  },
  {
    id: 69,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A bilingual evaluator considers a student's school records and observes that quiet behavior in a large-group discussion does not occur in a one-to-one English conversation.",
    question: "Which bias risk is most relevant?",
    options: [
      "Underinterpreting due to cultural or context-dependent participation norms",
      "Overinterpreting visual errors",
      "Confusing reading with handwriting",
      "Assuming biliteracy is a disability"
    ],
    correctIndex: 0,
    correctExplanation: "Silence or participation style may reflect context or cultural communication norms rather than lack of language or cognitive ability.",
    wrongExplanations: [
      "Correct: Multiple contexts are needed to avoid culturally biased conclusions.",
      "Wrong: No visual task is described.",
      "Wrong: Reading and writing are not necessarily being confused.",
      "Wrong: Biliteracy is a strength, not a disability."
    ],
    keyTakeaway: "Observe language and behavior across contexts before attributing differences to disability."
  },
  {
    id: 70,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A reading assessment includes a passage about American baseball, and an EL unfamiliar with the sport performs below peers despite strong general reading strategies.",
    question: "Which issue should be addressed?",
    options: [
      "The risk of cultural or experiential bias",
      "The student's inability to read in any language",
      "A guaranteed need for phonics instruction",
      "A need to eliminate all inferential questions"
    ],
    correctIndex: 0,
    background: "The student may lack background knowledge because of an unfamiliar cultural topic, not necessarily reading competence.",
    correctExplanation: "Content-specific familiarity can affect comprehension independently of reading skill.",
    wrongExplanations: [
      "Correct: The passage may disadvantage students without relevant cultural knowledge.",
      "Wrong: No evidence indicates inability to read in every context.",
      "Wrong: The problem is not necessarily decoding.",
      "Wrong: Inferential questions can remain valid with a more accessible context."
    ],
    keyTakeaway: "Assessments should minimize irrelevant cultural or experiential knowledge demands."
  },
  {
    id: 71,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A SPED team is deciding whether to evaluate a student for a reading disability. The team has not reviewed ELD progress or the quality and duration of literacy intervention.",
    question: "Which action is necessary before referral evaluation?",
    options: [
      "Administer an IQ test only",
      "Collect evidence of language development and adequate, well-implemented intervention",
      "Diagnose based on classroom pronunciation",
      "Exclude the student from the general curriculum"
    ],
    correctIndex: 1,
    correctExplanation: "Pre-referral and eligibility decisions require evidence that instruction and language development have been considered and that interventions were implemented and monitored.",
    wrongExplanations: [
      "Wrong: An IQ score alone cannot determine disability or rule out language influence.",
      "Correct: This evidence helps distinguish disability from inadequate opportunity or emerging proficiency.",
      "Wrong: Pronunciation is not sufficient for a reading-disability diagnosis.",
      "Wrong: Exclusion would increase the risk of false attribution."
    ],
    keyTakeaway: "Before disability referral, document intervention quality, opportunity to learn, and language development."
  },
  {
    id: 72,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A student is more accurate on a listening assessment in the home language than in English but performs similarly across languages on a nonverbal reasoning task.",
    question: "How should this evidence be interpreted?",
    options: [
      "It proves a disability in both languages",
      "It suggests that language-specific listening demands may explain the gap, not that nonverbal reasoning is deficient",
      "It means the student should never take English assessments",
      "It shows that the student has no biliteracy"
    ],
    correctIndex: 1,
    correctExplanation: "Stronger listening in the home language with comparable nonverbal reasoning supports a language-development explanation rather than a broad cognitive deficit.",
    wrongExplanations: [
      "Wrong: Cross-language listening differences alone do not prove disability.",
      "Correct: The pattern indicates possible language burden in English assessment.",
      "Wrong: English assessment remains an important part of monitoring growth.",
      "Wrong: Biliteracy is not negated by differential listening performance."
    ],
    keyTakeaway: "Compare performance across appropriate language and nonlanguage measures before attributing deficits."
  },
  {
    id: 73,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A teacher uses a rubric to score a writing sample for both content and English conventions. The EL receives low scores for both and has no history of revision.",
    question: "How can the teacher obtain clearer formative evidence?",
    options: [
      "Combine all scores without interpretation",
      "Separate content, organization, vocabulary, and conventions and use a revision conference",
      "Ignore the conventions rubric",
      "Require a perfect draft immediately"
    ],
    correctIndex: 1,
    correctExplanation: "Analytic scoring and conferencing reveal whether low marks reflect content understanding or specific language forms, and guide revision.",
    wrongExplanations: [
      "Wrong: A combined score conceals the source of difficulty.",
      "Correct: Separate dimensions and process evidence provide actionable interpretation.",
      "Wrong: Conventions can remain a target within appropriate instruction.",
      "Wrong: Perfect drafts are unrealistic for formative learning."
    ],
    keyTakeaway: "Disaggregate writing evidence and use revision to identify targeted instructional needs."
  },
  {
    id: 74,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Medium",
    scenario: "A reading specialist gives an EL an alternate text that retains the grade-level conceptual target and uses familiar examples.",
    question: "Which accommodation is most appropriate?",
    options: [
      "An accommodation that reduces the grade-level concept",
      "A construct-aligned text-access support",
      "An entirely unrelated interest activity",
      "A home-language-only summative exam"
    ],
    correctIndex: 1,
    correctExplanation: "Familiar examples and accessible language can reduce irrelevant linguistic and cultural barriers while preserving the reading or concept target.",
    wrongExplanations: [
      "Wrong: The alternative should not unnecessarily lower the target.",
      "Correct: It provides access while preserving the construct.",
      "Wrong: The activity should assess the intended standard.",
      "Wrong: A language switch may not preserve the target in all cases."
    ],
    keyTakeaway: "Text accommodations should reduce barriers while maintaining alignment to grade-level learning."
  },
  {
    id: 75,
    domain: "Domain II: Instruction & Assessment",
    difficulty: "Hard",
    scenario: "A final writing assessment permits home-language planning, English-only revision, and an extended time window, but the rubric assigns points for English organization and conventions.",
    question: "Which condition most clearly threatens score validity?",
    options: [
      "Students use planning in their home language",
      "The rubric rewards organizational features that the task does not provide an opportunity to demonstrate",
      "Students revise their work",
      "Students receive additional time"
    ],
    correctIndex: 1,
    correctExplanation: "A valid assessment must provide an opportunity to demonstrate each rubric dimension and align scoring criteria to the actual task.",
    wrongExplanations: [
      "Wrong: Home-language planning may support idea development and preserve the target.",
      "Correct: Mismatched task and rubric constructs prevent valid evidence.",
      "Wrong: Revision is usually a valuable and supported part of writing.",
      "Wrong: Extra time generally improves access rather than invalidating the target."
    ],
    keyTakeaway: "Assessment validity requires alignment among task demands, student opportunity, rubric criteria, and the intended construct."
  }
]
  [
  {
    id: 76,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A school provides a bilingual student with the same English-only worksheets as classmates but no targeted language support.",
    question: "Which Supreme Court decision is most directly concerned with providing meaningful access to education for EL students?",
    options: [
      "Lau v. Nichols",
      "Plyler v. Doe",
      "Brown v. Board of Education",
      "Tinker v. Des Moines"
    ],
    correctIndex: 0,
    correctExplanation: "Lau v. Nichols held that placing students in classes without language support can deny meaningful access to education.",
    wrongExplanations: [
      "Correct: Lau v. Nichols established the principle of meaningful access for students lacking English proficiency.",
      "Wrong: Plyler v. Doe concerns public-school access for undocumented students.",
      "Wrong: Brown v. Board addresses racial segregation.",
      "Wrong: Tinker concerns student expression."
    ],
    keyTakeaway: "Equal treatment does not provide meaningful access when students need language assistance."
  },
  {
    id: 77,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A district adopts a new ELD plan and identifies three requirements: theory, implementation, and evaluation.",
    question: "Which legal framework is reflected by this three-part structure?",
    options: [
      "Castañeda v. Pickard",
      "Plyler v. Doe",
      "Lau v. Nichols",
      "No Child Left Behind only"
    ],
    correctIndex: 0,
    correctExplanation: "Castañeda requires an educational program to be based on sound educational theory, reasonably implemented, and periodically evaluated.",
    wrongExplanations: [
      "Correct: The three elements directly mirror the Castañeda test.",
      "Wrong: Plyler v. Doe concerns enrollment and exclusion.",
      "Wrong: Lau v. Nichols established the right to meaningful access.",
      "Wrong: ESSA is broader federal education law, not this specific framework."
    ],
    keyTakeaway: "Castañeda evaluates program theory, implementation, and results."
  },
  {
    id: 78,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A district considers charging tuition to an undocumented student who is enrolling in kindergarten.",
    question: "Which Supreme Court decision protects the student's right to a free public education?",
    options: [
      "Plyler v. Doe",
      "Castañeda v. Pickard",
      "Lau v. Nichols",
      "Every Student Succeeds Act"
    ],
    correctIndex: 0,
    correctExplanation: "Plyler v. Doe prohibits states from denying a free public education to students because of their immigration status.",
    wrongExplanations: [
      "Correct: Plyler v. Doe protects access to free public education.",
      "Wrong: Castañeda focuses on the adequacy of language-support programs.",
      "Wrong: Lau v. Nichols concerns meaningful access for EL students.",
      "Wrong: ESSA is federal education legislation, not the Supreme Court decision at issue."
    ],
    keyTakeaway: "Undocumented status does not permit a school to deny a free public education."
  },
  {
    id: 79,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A parent asks which federal law requires states to include English learners in accountability and federally funded school improvement systems.",
    question: "Which law is the teacher referring to?",
    options: [
      "ESSA",
      "IDEA",
      "FERPA",
      "Title II of the Civil Rights Act"
    ],
    correctIndex: 0,
    correctExplanation: "ESSA requires states to include English learners in accountability systems and provide related supports and reporting.",
    wrongExplanations: [
      "Correct: ESSA governs federal school accountability and EL reporting.",
      "Wrong: IDEA governs special education.",
      "Wrong: FERPA governs student education records.",
      "Wrong: Title II primarily addresses public accommodations and is not the school's main accountability framework."
    ],
    keyTakeaway: "ESSA includes English learners in accountability and improvement requirements."
  },
  {
    id: 80,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A school offers one-way dual-language instruction in which most students enter with English as a home language and receive part of the day in Spanish.",
    question: "Which description best fits this program model?",
    options: [
      "One-way dual-language enrichment",
      "Sheltered English only",
      "Structured English immersion",
      "Pull-out ESL exclusively"
    ],
    correctIndex: 0,
    correctExplanation: "One-way dual-language programs generally serve a majority population of ELs in a program that develops both languages and content.",
    wrongExplanations: [
      "Correct: One-way dual-language education serves a predominantly EL or language-minority population.",
      "Wrong: The program provides planned bilingual instruction rather than English-only sheltered instruction.",
      "Wrong: Structured immersion emphasizes English development and not a balanced second-language partnership.",
      "Wrong: Pull-out ESL is a separate language-support model."
    ],
    keyTakeaway: "One-way dual-language programs serve primarily EL or heritage-language students seeking bilingualism."
  },
  {
    id: 81,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A teacher uses family food traditions to help students explain measurement, cultural history, and descriptive writing.",
    question: "Which approach is the teacher applying?",
    options: [
      "Funds of knowledge",
      "Deficit-based instruction",
      "Standardized-only instruction",
      "Segregated grouping"
    ],
    correctIndex: 0,
    correctExplanation: "Funds-of-knowledge instruction recognizes and incorporates the knowledge, practices, and resources within students' families and communities.",
    wrongExplanations: [
      "Correct: Family traditions are treated as valuable cultural and intellectual resources.",
      "Wrong: The practice is asset-based rather than deficit-based.",
      "Wrong: The teacher goes beyond standardized-only instruction.",
      "Wrong: The practice is inclusive rather than segregating."
    ],
    keyTakeaway: "Funds of knowledge are the valuable skills and knowledge found in families and communities."
  },
  {
    id: 82,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Easy",
    scenario: "A school hosts a translated family workshop and offers interpretation during parent-teacher conferences.",
    question: "Which principle of family engagement is most evident?",
    options: [
      "Families receive accessible, linguistically responsive communication",
      "Families are responsible for teaching the school curriculum",
      "Only English-speaking families may participate",
      "Interpretation is optional and not documented"
    ],
    correctIndex: 0,
    correctExplanation: "Translation and interpretation remove language barriers and support meaningful family participation.",
    wrongExplanations: [
      "Correct: Linguistic access enables authentic family engagement.",
      "Wrong: Family engagement complements rather than replaces school teaching.",
      "Wrong: Participation should be inclusive.",
      "Wrong: Communication access should be consistently provided."
    ],
    keyTakeaway: "Family engagement is equitable only when language access is intentional and reliable."
  },
  {
    id: 83,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A district offers a bilingual program based on recent research, trains staff, and reviews student outcomes each year.",
    question: "Which Castañeda requirement has been addressed in this scenario?",
    options: [
      "Sound theory and implementation, with evaluation",
      "Only sound theory",
      "Only implementation",
      "Only enrollment"
    ],
    correctIndex: 0,
    correctExplanation: "The scenario includes a research-based program, staff training, implementation, and outcome review, addressing all three Castañeda elements.",
    wrongExplanations: [
      "Correct: Theory, implementation, and evaluation are all represented.",
      "Wrong: Implementation and evaluation are also described.",
      "Wrong: Theory and evaluation are also described.",
      "Wrong: Enrollment is not the Castañeda standard."
    ],
    keyTakeaway: "Castañeda requires a defensible program, effective implementation, and evidence of results."
  },
  {
    id: 84,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A school revises a weak ELD program after reviewing language assessment data and finding that instruction does not improve students' proficiency.",
    question: "Which Castañeda principle is reflected?",
    options: [
      "Periodic evaluation and action based on program results",
      "No need to evaluate successful programs",
      "A preference for all-English-only instruction",
      "A ban on student assessment"
    ],
    correctIndex: 0,
    correctExplanation: "Castañeda requires programs to be evaluated and for persistent failure to be addressed.",
    wrongExplanations: [
      "Correct: Monitoring outcomes and changing ineffective practices reflect Castañeda.",
      "Wrong: Evaluation remains necessary regardless of initial success.",
      "Wrong: The framework does not mandate one language model.",
      "Wrong: Assessment is a key source of program evidence."
    ],
    keyTakeaway: "Programs must be evaluated, and poor outcomes must lead to responsible review."
  },
  {
    id: 85,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A state receives federal ESSA funds but proposes using EL achievement data only in English-language arts and excluding EL growth measures.",
    question: "Which issue is most important?",
    options: [
      "Federal accountability requirements may be inadequately addressed",
      "The plan exceeds all ESSA rules",
      "The plan clearly satisfies WIDA",
      "The plan is unrelated to school accountability"
    ],
    correctIndex: 0,
    correctExplanation: "ESSA accountability includes English learners and requires appropriate academic achievement and progress measures.",
    wrongExplanations: [
      "Correct: Excluding needed EL measures may violate or fail to implement ESSA accountability requirements.",
      "Wrong: ESSA sets minimum accountability expectations.",
      "Wrong: WIDA is an assessment consortium, not the federal accountability framework itself.",
      "Wrong: EL accountability is a central federal issue."
    ],
    keyTakeaway: "ESSA requires meaningful inclusion of EL performance and progress in accountability systems."
  },
  {
    id: 86,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A community group asks why EL outcome data are reported for the whole school rather than by EL subgroup.",
    question: "Which ESSA principle is directly relevant?",
    options: [
      "Disaggregation and subgroup accountability",
      "Eliminating school reporting",
      "Using only national averages",
      "Exempting ELs from testing"
    ],
    correctIndex: 0,
    correctExplanation: "ESSA requires disaggregated reporting for student subgroups so achievement gaps are visible and actionable.",
    wrongExplanations: [
      "Correct: Disaggregation helps ensure EL needs are not hidden in aggregate data.",
      "Wrong: ESSA reporting is designed to increase transparency.",
      "Wrong: School and subgroup results remain relevant.",
      "Wrong: ELs participate in applicable assessments with appropriate accommodations."
    ],
    keyTakeaway: "Subgroup reporting prevents English learners from being overlooked in aggregate accountability."
  },
  {
    id: 87,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A school is deciding between a pull-out ESL model and a one-way Spanish-English dual-language program.",
    question: "Which factor is most important in comparing the models?",
    options: [
      "Instructional goals, student population, and program resources",
      "Which model uses more worksheets",
      "Which model excludes the home language",
      "Which model has the shorter name"
    ],
    correctIndex: 0,
    correctExplanation: "Program selection should consider goals such as English proficiency, biliteracy, student needs, staffing, and access to resources.",
    wrongExplanations: [
      "Correct: Purpose, population, and capacity determine appropriateness.",
      "Wrong: Worksheet quantity is not a sound basis.",
      "Wrong: Exclusion of the home language is not a desirable deciding principle.",
      "Wrong: Naming is irrelevant."
    ],
    keyTakeaway: "Bilingual program models should fit goals, student populations, and implementation capacity."
  },
  {
    id: 88,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A two-way dual-language program enrolls equal numbers of native English speakers and native Spanish speakers.",
    question: "What is the central goal of this model?",
    options: [
      "English-only remediation",
      "Bilingualism and biliteracy for both language groups",
      "Temporary ESL support only",
      "Home-language instruction without English"
    ],
    correctIndex: 1,
    correctExplanation: "Two-way programs bring language groups together to develop bilingualism and biliteracy while meeting academic standards.",
    wrongExplanations: [
      "Wrong: The program is not English-only remediation.",
      "Correct: It aims for additive bilingualism and biliteracy.",
      "Wrong: It is a sustained language-development model rather than temporary ESL.",
      "Wrong: English instruction is also essential."
    ],
    keyTakeaway: "Two-way dual-language programs promote bilingualism for both language-minority and language-majority students."
  },
  {
    id: 89,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A teacher assumes that a family's limited attendance at evening meetings means the family is uninvolved in the child's education.",
    question: "Which response demonstrates culturally responsive family engagement?",
    options: [
      "Assume the family's level of interest based on meeting attendance",
      "Explore access barriers and offer varied, respectful ways to participate",
      "Send all communication only in English",
      "Contact the family only when behavior is an issue"
    ],
    correctIndex: 1,
    correctExplanation: "Limited attendance may reflect scheduling, transportation, language, or work barriers; multiple forms of participation should be offered.",
    wrongExplanations: [
      "Wrong: Attendance alone is not a reliable measure of involvement.",
      "Correct: Asset-based engagement considers barriers and flexible participation.",
      "Wrong: English-only communication may exclude families.",
      "Wrong: Contact should be proactive and relationship-oriented."
    ],
    keyTakeaway: "Family engagement should measure partnership through multiple inclusive opportunities, not only meeting attendance."
  },
  {
    id: 90,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A family makes extensive use of household repair skills, such as welding and toolmaking.",
    question: "Which classroom application best uses funds of knowledge?",
    options: [
      "Invite this knowledge into lessons on measurement and design",
      "Ignore it because it is outside the school curriculum",
      "Use it only for a school cleanup",
      "Label it as unacademic"
    ],
    correctIndex: 0,
    correctExplanation: "The family's technical practices can support authentic learning in measurement, design, problem-solving, and subject-area language.",
    wrongExplanations: [
      "Correct: Academic learning can begin with meaningful family and community knowledge.",
      "Wrong: Community knowledge can align with the curriculum.",
      "Wrong: It can inform curriculum, not only cleaning tasks.",
      "Wrong: Funds of knowledge are valuable academic resources."
    ],
    keyTakeaway: "Funds of knowledge connect family practices to rigorous academic learning."
  },
  {
    id: 91,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A school sends notices in English, hires interpreters without a translation process, and relies on students to interpret for parents.",
    question: "What family engagement improvement is most urgent?",
    options: [
      "Establish consistent, accurate communication access",
      "Use children as the primary interpreters",
      "Stop using written communication",
      "Schedule all meetings only during work hours"
    ],
    correctIndex: 0,
    correctExplanation: "Professional interpretation and translation policies protect accuracy, confidentiality, and equitable family access.",
    wrongExplanations: [
      "Correct: Reliable language access is foundational to engagement.",
      "Wrong: Children should not carry sensitive communication responsibilities.",
      "Wrong: Written communication remains useful when accessible.",
      "Wrong: Scheduling should consider family availability."
    ],
    keyTakeaway: "Use qualified interpreters and translated materials rather than student interpreters or English-only communication."
  },
  {
    id: 92,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "A district has an effective heritage-language program in theory but lacks bilingual-certified staff and frequently changes the language plan.",
    question: "Which Castañeda element is primarily deficient?",
    options: [
      "Program implementation",
      "Program theory",
      "Student eligibility",
      "Federal assessment disaggregation"
    ],
    correctIndex: 0,
    correctExplanation: "An unstable plan and inadequate qualified staffing undermine reasonable implementation even if the program concept is sound.",
    wrongExplanations: [
      "Correct: Implementation depends on qualified staff and consistent delivery.",
      "Wrong: No evidence suggests the program theory itself is unsound.",
      "Wrong: Eligibility is not the issue described.",
      "Wrong: Data reporting is separate from program delivery."
    ],
    keyTakeaway: "A sound program requires stable, well-supported implementation."
  },
  {
    id: 93,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Medium",
    scenario: "An EL family moves frequently and has been enrolled in several schools over one year.",
    question: "Which professional response best supports continuity?",
    options: [
      "Reinterpret all past performance as fixed inability",
      "Coordinate records, prior instruction, and assessment history with the receiving school",
      "Ignore previous ELD services",
      "Automatically reclassify the student"
    ],
    correctIndex: 1,
    correctExplanation: "Reviewing cumulative records and service history provides a fuller and more accurate picture of the student's progress.",
    wrongExplanations: [
      "Wrong: Mobility should not be interpreted as permanent inability.",
      "Correct: Continuity depends on coordinated records and prior supports.",
      "Wrong: Prior services remain relevant.",
      "Wrong: Reclassification requires established criteria and evidence."
    ],
    keyTakeaway: "Mobile EL students need coordinated educational records and careful interpretation of interrupted learning."
  },
  {
    id: 94,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A school has a strong program theory and trained staff, but annual EL growth remains stagnant. Leaders terminate the program model without examining instruction.",
    question: "Which Castañeda concern is most serious?",
    options: [
      "Failure to evaluate implementation and results responsibly",
      "Failure to translate notices",
      "Failure to follow state graduation requirements",
      "Failure to identify Tier 1 vocabulary"
    ],
    correctIndex: 0,
    correctExplanation: "Castañeda requires examination of both implementation quality and outcomes; changing programs without that analysis may not address the real cause.",
    wrongExplanations: [
      "Correct: Responsible evaluation must connect outcomes to theory, implementation, and evidence.",
      "Wrong: Translation is a separate access concern.",
      "Wrong: Graduation is not the framework at issue.",
      "Wrong: Tier 1 vocabulary is not a Castañeda evaluation element."
    ],
    keyTakeaway: "Program evaluation should diagnose implementation and outcomes before making major changes."
  },
  {
    id: 95,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A district claims Lau compliance because it has an ESL course for newcomers. Outcome data show that students do not receive content access and remain excluded from meaningful course participation.",
    question: "What is the most accurate conclusion?",
    options: [
      "The program may lack meaningful access even if ESL is offered",
      "Lau requires ESL and nothing else",
      "Plyler is the only relevant decision",
      "Course enrollment alone proves meaningful access"
    ],
    correctIndex: 0,
    correctExplanation: "Lau focuses on meaningful access to the educational program, not merely the existence of a separate ESL course.",
    wrongExplanations: [
      "Correct: Separate support must enable access to grade-level learning.",
      "Wrong: Lau does not reduce compliance to course enrollment.",
      "Wrong: Enrollment is not the central issue from Plyler.",
      "Wrong: Participation and outcomes matter in addition to placement."
    ],
    keyTakeaway: "Language support must lead to meaningful participation and access to core instruction."
  },
  {
    id: 96,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A district eliminates a dual-language program because aggregate student achievement decreased, without examining language allocation, staffing, and student mobility.",
    question: "Which principle is missing from the evaluation?",
    options: [
      "Castañeda-style analysis of theory, implementation, and results",
      "Plyler-based immigration verification",
      "A requirement for English-only classrooms",
      "A ban on disaggregated data"
    ],
    correctIndex: 0,
    correctExplanation: "Program evaluation requires examining design, implementation fidelity, context, and outcomes rather than relying on aggregate change alone.",
    wrongExplanations: [
      "Correct: Castañeda supports careful program and outcome evaluation.",
      "Wrong: Immigration verification is not relevant to program quality.",
      "Wrong: Castañeda does not mandate English-only instruction.",
      "Wrong: Disaggregated data can help assess who is affected."
    ],
    keyTakeaway: "Outcome changes should be interpreted within program theory, implementation evidence, and student context."
  },
  {
    id: 97,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "An ESSA plan identifies EL subgroup goals but funds only language support outside content instruction and no professional learning.",
    question: "Which implementation concern is most significant?",
    options: [
      "The plan may set goals without adequate instructional capacity",
      "The plan must eliminate all language support",
      "ELs should be excluded from general education",
      "ESSA prohibits school-level data"
    ],
    correctIndex: 0,
    correctExplanation: "Accountability goals should be matched with resources, professional learning, and integrated support; otherwise implementation is unlikely to improve outcomes.",
    wrongExplanations: [
      "Correct: Funding and capacity must support the stated goals.",
      "Wrong: Language support is an allowable and often necessary component.",
      "Wrong: English learners belong in general education with appropriate supports.",
      "Wrong: ESSA promotes transparent data reporting."
    ],
    keyTakeaway: "ESSA accountability requires both measurable goals and implementation resources."
  },
  {
    id: 98,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A teacher asks a family to explain household agricultural practices and then uses that context to teach measurement, ecological systems, and English academic language.",
    question: "Which instructional move best represents asset-based funds-of-knowledge practice?",
    options: [
      "Connecting community expertise to rigorous, standards-aligned inquiry",
      "Treating the family narrative as social time with no academic purpose",
      "Separating students by family background",
      "Replacing standards with personal stories"
    ],
    correctIndex: 0,
    correctExplanation: "Funds of knowledge become powerful curriculum resources when connected intentionally to rigorous academic concepts and language.",
    wrongExplanations: [
      "Correct: Community expertise is integrated into standards-aligned learning.",
      "Wrong: The family knowledge is not merely social or recreational.",
      "Wrong: Funds-of-knowledge practice is inclusive, not segregating.",
      "Wrong: Standards and community knowledge can align rather than compete."
    ],
    keyTakeaway: "Funds-of-knowledge instruction is academically rigorous when community expertise connects to grade-level goals."
  },
  {
    id: 99,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A newcomer student is placed in a dual-language class and is expected to learn Spanish and English, but the school provides no bilingual staffing or design plan.",
    question: "Which legal and educational concern is most directly raised?",
    options: [
      "The program may lack sound implementation and meaningful access",
      "Plyler requires automatic graduation",
      "ESSA forbids dual-language programs",
      "Lau requires only a self-study course"
    ],
    correctIndex: 0,
    correctExplanation: "The lack of qualified bilingual staff and coherent program design undermines both implementation and the student's meaningful access.",
    wrongExplanations: [
      "Correct: Castañeda implementation and Lau meaningful-access principles are relevant.",
      "Wrong: Plyler concerns free public education access.",
      "Wrong: ESSA does not prohibit bilingual or dual-language programs.",
      "Wrong: Lau requires meaningful language support, not a self-study option."
    ],
    keyTakeaway: "A bilingual program label is insufficient without sound design, staffing, and meaningful instructional access."
  },
  {
    id: 100,
    domain: "Domain III: Cultural & Professional Contexts",
    difficulty: "Hard",
    scenario: "A school director asks whether enrollment, instruction, and outcomes for ELs have improved after two years of a new language program.",
    question: "Which evaluation approach is most comprehensive?",
    options: [
      "Analyze enrollment only",
      "Compare implementation data, student progress, disaggregated outcomes, and stakeholder feedback",
      "Use only final state test scores",
      "Ask only staff whether the program feels successful"
    ],
    correctIndex: 1,
    correctExplanation: "Comprehensive evaluation considers who is served, whether the program was delivered as designed, whether students progress, and how stakeholders experience it.",
    wrongExplanations: [
      "Wrong: Enrollment does not demonstrate learning or implementation.",
      "Correct: This integrated evidence addresses program quality and results.",
      "Wrong: Final tests provide incomplete, delayed outcomes.",
      "Wrong: Staff perception alone is not sufficient evidence."
    ],
    keyTakeaway: "Program evaluation should combine implementation, student outcome, and stakeholder evidence."
  }
]
];
