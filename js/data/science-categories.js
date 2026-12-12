/*
  What this controls: all 14 Science & Tech categories (names, tags, descriptions, team size).
  Pages will render cards from this list automatically.
  Edit this when: you rename a category, rewrite a blurb, change team size, or add/remove a science event.
  To add a category: copy an object, give it a unique id, then save.
*/

export const scienceFilters = ["All", "Engineering", "Computing", "Life Sciences", "Fun", "Compulsory"];

export const scienceCategories = [
  {
    id: "robinson-challenge",
    name: "Robinson Challenge",
    wing: "science",
    tags: ["Life Sciences", "Compulsory"],
    compulsory: true,
    teamSize: "3–4",
    icon: "atom",
    description:
      "A compulsory gauntlet of core physics, chemistry, and biology. Castaways of weak fundamentals will not last the island.",
    details:
      "Teams rotate through timed benches covering mechanics, titration logic, and living systems. No special kit beyond what we provide.",
    rulesPlaceholder: "Full station list and marking scheme will be published in the category study guide.",
  },
  {
    id: "langlands-research-prize",
    name: "Langland's Research Prize",
    wing: "science",
    tags: ["Life Sciences"],
    compulsory: false,
    teamSize: "2–3",
    icon: "leaf",
    description:
      "Pitch original environmental research that could actually move a needle — not a recycled science-fair poster.",
    details:
      "Submit a concise paper plus a live defence. Judges score novelty, method, and whether the planet would notice.",
    rulesPlaceholder: "Abstract length, citation format, and poster specs will appear in the study guide.",
  },
  {
    id: "icarus",
    name: "Icarus",
    wing: "science",
    tags: ["Engineering"],
    compulsory: false,
    teamSize: "3–4",
    icon: "wings",
    description:
      "Build it, fly it, and pray the sun is kind. An engineering brief that rewards daring structure over pretty sketches.",
    details:
      "On-site build against a published constraint sheet (mass, materials, payload). Flight or load test decides the ranking.",
    rulesPlaceholder: "Materials list and testing protocol will be released with the study guide.",
  },
  {
    id: "mystery-of-pipal-avenue",
    name: "Mystery of Pipal Avenue",
    wing: "science",
    tags: ["Life Sciences", "Fun"],
    compulsory: false,
    teamSize: "3–4",
    icon: "fingerprint",
    description:
      "A locked-street forensic case. Fingerprints, fibres, and alibis — someone on Pipal Avenue is lying.",
    details:
      "Work a staged crime scene, log chain of custody, and present a charge sheet the judges cannot tear apart.",
    rulesPlaceholder: "Evidence handling rules and lab limits will be in the study guide.",
  },
  {
    id: "turings-lair",
    name: "Turing's Lair",
    wing: "science",
    tags: ["Computing"],
    compulsory: false,
    teamSize: "2–3",
    icon: "lock",
    description:
      "Logic cages and cipher dens. If you cannot reason in the dark, the Lair keeps you.",
    details:
      "Paper ciphers, Boolean traps, and a live decode race. Calculators allowed; Wikipedia is not.",
    rulesPlaceholder: "Round structure and permitted tools will be listed in the study guide.",
  },
  {
    id: "race",
    name: "R.A.C.E",
    wing: "science",
    tags: ["Fun"],
    compulsory: false,
    teamSize: "3–4",
    icon: "quiz",
    description:
      "A fandom quiz that punishes casual scrolling. Lore, labs, and late-night trivia in one loud room.",
    details:
      "Buzzer rounds across science pop culture, films, games, and the odd Nobel-adjacent cameo.",
    rulesPlaceholder: "Round types and scoring will be confirmed in the study guide.",
  },
  {
    id: "cosmic-corona",
    name: "Cosmic Corona",
    wing: "science",
    tags: ["Engineering"],
    compulsory: false,
    teamSize: "2–3",
    icon: "orbit",
    description:
      "Astronomy and aerospace under one canopy. Name the sky, then design something that might leave it.",
    details:
      "Identification, orbital reasoning, and a small mission-design brief judged on feasibility, not fan-fiction.",
    rulesPlaceholder: "Instrument use and mission constraints will be in the study guide.",
  },
  {
    id: "wolf-of-tech-street",
    name: "Wolf of Tech Street",
    wing: "science",
    tags: ["Computing", "Fun"],
    compulsory: false,
    teamSize: "2–4",
    icon: "bullhorn",
    description:
      "A tech entrepreneurship pitch with teeth. Sell the product, own the numbers, survive the short-sellers on the panel.",
    details:
      "Five-minute pitch, two-minute grill. Prototype or tight mock-up required; vapourware is scored as vapour.",
    rulesPlaceholder: "Deck length and demo rules will be published in the study guide.",
  },
  {
    id: "genetic-enigma",
    name: "Genetic Enigma",
    wing: "science",
    tags: ["Life Sciences"],
    compulsory: false,
    teamSize: "2–3",
    icon: "dna",
    description:
      "Pedigrees, plasmids, and puzzles written in base pairs. Biology that does not let you bluff the codon chart.",
    details:
      "Wet-lab reasoning on paper plus a case file of inheritance, CRISPR ethics, and sequence logic.",
    rulesPlaceholder: "Lab access (if any) and permitted references will be in the study guide.",
  },
  {
    id: "axiom-override",
    name: "Axiom Override",
    wing: "science",
    tags: ["Engineering"],
    compulsory: false,
    teamSize: "3–4",
    icon: "robot",
    description:
      "Robotics with a bad attitude. Override the obvious path and make the machine do something impolite and precise.",
    details:
      "Arena task published on the day. Bring a bot that can be reprogrammed under pressure.",
    rulesPlaceholder: "Size, voltage, and safety rules will be in the study guide.",
  },
  {
    id: "fibonaccis-trials",
    name: "Fibonacci's Trials",
    wing: "science",
    tags: ["Computing", "Compulsory"],
    compulsory: true,
    teamSize: "2–3",
    icon: "spiral",
    description:
      "Compulsory mathematics. Beautiful sequences, ugly time limits, and proofs that have to land on the first try.",
    details:
      "Individual plus team papers spanning olympiad-style problems, modelling, and a short oral.",
    rulesPlaceholder: "Syllabus bounds and calculator policy will be in the study guide.",
  },
  {
    id: "adlers-abyss",
    name: "Adler's Abyss",
    wing: "science",
    tags: ["Life Sciences"],
    compulsory: false,
    teamSize: "2–3",
    icon: "mind",
    description:
      "Psychology with the lights off. Look into the abyss of bias, memory, and crowd behaviour — then write it up clean.",
    details:
      "Case analyses, experimental design, and a live observation task. Empathy scores; guesswork does not.",
    rulesPlaceholder: "Ethics constraints and task formats will be in the study guide.",
  },
  {
    id: "packet-loss",
    name: "Packet Loss",
    wing: "science",
    tags: ["Computing"],
    compulsory: false,
    teamSize: "2–3",
    icon: "network",
    description:
      "Computer science for people who have actually lost packets. Networks, code, and the quiet panic of a dropped handshake.",
    details:
      "Debugging, architecture questions, and a timed programming/networking hybrid.",
    rulesPlaceholder: "Languages allowed and machine spec will be in the study guide.",
  },
  {
    id: "picassos-pixels",
    name: "Picasso's Pixels",
    wing: "science",
    tags: ["Fun"],
    compulsory: false,
    teamSize: "1–3",
    icon: "pixels",
    description:
      "Art and design with a scientific spine. Make something the eye wants and the brief can defend.",
    details:
      "Prompt drop on the day. Digital or mixed-media, plus a 90-second rationale.",
    rulesPlaceholder: "Software, canvas size, and originality rules will be in the study guide.",
  },
];
