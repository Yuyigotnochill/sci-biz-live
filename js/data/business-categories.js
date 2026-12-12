/*
  What this controls: all 14 Business categories (names, tags, descriptions, team size).
  Pages will render cards from this list automatically.
  Edit this when: you rename a category, rewrite a blurb, change team size, or add/remove a business event.
  To add a category: copy an object, give it a unique id, then save.
*/

export const businessFilters = ["All", "Entrepreneurship", "Markets", "Strategy", "Experience"];

export const businessCategories = [
  {
    id: "build-your-own-idea",
    name: "Build Your Own Idea",
    wing: "business",
    tags: ["Entrepreneurship"],
    compulsory: false,
    teamSize: "2–4",
    icon: "lightbulb",
    description:
      "Turn a napkin sketch into a venture the judges might actually fund. No franchise clones, no 'Uber for X' without the X.",
    details:
      "Problem, model, traction plan, and a prototype or mock-up. The panel will hunt for holes in the unit economics.",
    rulesPlaceholder: "Pitch length and slide cap will be in the study guide.",
  },
  {
    id: "ad-making",
    name: "Ad Making",
    wing: "business",
    tags: ["Experience"],
    compulsory: false,
    teamSize: "2–4",
    icon: "clapper",
    description:
      "A brand brief, a clock, and a campaign that has to land in one sitting. Pretty is optional. Memorable is not.",
    details:
      "On-site film or static campaign against a secret client. Strategy board plus the actual ad.",
    rulesPlaceholder: "Runtime, music rights, and software rules will be in the study guide.",
  },
  {
    id: "investomania",
    name: "Investomania",
    wing: "business",
    tags: ["Markets"],
    compulsory: false,
    teamSize: "2–3",
    icon: "chart",
    description:
      "A trading floor without the mercy of a practice account. Read the tape, defend the book, live with the drawdown.",
    details:
      "Simulated market with news shocks. Ranking by risk-adjusted return, not raw luck.",
    rulesPlaceholder: "Platform, starting capital, and short-selling rules will be in the study guide.",
  },
  {
    id: "social-entrepreneurship",
    name: "Social Entrepreneurship",
    wing: "business",
    tags: ["Entrepreneurship"],
    compulsory: false,
    teamSize: "2–4",
    icon: "handshake",
    description:
      "Profit with a conscience that still has a spreadsheet. If it cannot survive without a donation, it is a charity pitch — say so.",
    details:
      "Impact thesis, beneficiary math, and a revenue path. Judges score dignity as well as scale.",
    rulesPlaceholder: "Impact metrics and pitch format will be in the study guide.",
  },
  {
    id: "corporate-espionage",
    name: "Corporate Espionage",
    wing: "business",
    tags: ["Strategy", "Experience"],
    compulsory: false,
    teamSize: "3–4",
    icon: "spy",
    description:
      "Competitive intelligence, not cartoon villains. Steal the insight, not the laptop — then brief the board.",
    details:
      "A live case: public filings, planted leaks, and a rival to outmanoeuvre within the rules of the game.",
    rulesPlaceholder: "Fair-play boundaries and briefing format will be in the study guide.",
  },
  {
    id: "fiscal-frontier",
    name: "Fiscal Frontier",
    wing: "business",
    tags: ["Markets"],
    compulsory: false,
    teamSize: "2–3",
    icon: "ledger",
    description:
      "Tax, treasury, and the thin air of public finance. Numbers that have to reconcile when someone asks why.",
    details:
      "Budget construction, policy trade-offs, and a viva on the fiscal story you just told.",
    rulesPlaceholder: "Calculator policy and case pack rules will be in the study guide.",
  },
  {
    id: "mall-street",
    name: "Mall Street",
    wing: "business",
    tags: ["Markets", "Experience"],
    compulsory: false,
    teamSize: "3–4",
    icon: "store",
    description:
      "Retail warfare in a corridor of shops. Footfall, merch, and a till that has to ring before the mall lights dim.",
    details:
      "Design a stall, price the goods, and sell to a live crowd of delegates. Inventory is finite. Charm is not a strategy by itself.",
    rulesPlaceholder: "Capital, product constraints, and stall size will be in the study guide.",
  },
  {
    id: "jurisprudential",
    name: "Jurisprudential",
    wing: "business",
    tags: ["Strategy"],
    compulsory: false,
    teamSize: "2–3",
    icon: "gavel",
    description:
      "Moot court for people who plan to run companies, not just sue them. Argue the contract, then live with the clause.",
    details:
      "A commercial dispute with a skeleton argument and an oral. Style points die on contact with statute.",
    rulesPlaceholder: "Time on feet and authorities allowed will be in the study guide.",
  },
  {
    id: "rubicon",
    name: "Rubicon",
    wing: "business",
    tags: ["Strategy"],
    compulsory: false,
    teamSize: "3–4",
    icon: "river",
    description:
      "A crisis case you cannot un-cross. One irreversible decision, a hostile press, and a board that wants blood or a plan.",
    details:
      "Timed simulation with incoming cables. Ranked on judgement, communication, and whether the company still exists at sundown.",
    rulesPlaceholder: "Team roles and comms rules will be in the study guide.",
  },
  {
    id: "chess",
    name: "Chess",
    wing: "business",
    tags: ["Strategy"],
    compulsory: false,
    teamSize: "1",
    icon: "knight",
    description:
      "Sixty-four squares, no slides. If you cannot think three moves past the obvious, sit this one out.",
    details:
      "Swiss or knockout over standard time controls. Business wing, still a real board.",
    rulesPlaceholder: "Time control and FIDE-adjacent conduct will be in the study guide.",
  },
  {
    id: "muney",
    name: "MUNey",
    wing: "business",
    tags: ["Strategy", "Experience"],
    compulsory: false,
    teamSize: "1–2",
    icon: "un",
    description:
      "Model UN with a treasury. Debate the motion, then explain who pays for it.",
    details:
      "Committees mix diplomacy and fiscal reality. Resolutions without a funding line fail on arrival.",
    rulesPlaceholder: "Rules of procedure and portfolio briefs will be in the study guide.",
  },
  {
    id: "the-amazing-race",
    name: "The Amazing Race",
    wing: "business",
    tags: ["Experience"],
    compulsory: false,
    teamSize: "3–4",
    icon: "flag",
    description:
      "Campus as a board game. Clues, checkpoints, and tasks that punish teams who cannot split brains and legs.",
    details:
      "Timed route across the school. Some stations are physical, some are caselets, all of them count.",
    rulesPlaceholder: "Safety, out-of-bounds, and penalty rules will be in the study guide.",
  },
  {
    id: "corporate-canvas",
    name: "Corporate Canvas",
    wing: "business",
    tags: ["Experience"],
    compulsory: false,
    teamSize: "2–3",
    icon: "palette",
    description:
      "Visual identity under a brutal brief. Logo, system, and a wall that has to look expensive from ten metres.",
    details:
      "Brand world for a fictional house. Judges want coherence, not a Pinterest board.",
    rulesPlaceholder: "Deliverable list and print specs will be in the study guide.",
  },
  {
    id: "techeneurship",
    name: "Techeneurship",
    wing: "business",
    tags: ["Entrepreneurship", "Markets"],
    compulsory: false,
    teamSize: "2–4",
    icon: "chip",
    description:
      "The business of building tech, not the demo of it. Moats, margins, and a product story that survives due diligence.",
    details:
      "Investor memo plus a live grill on go-to-market. Code is welcome; a business that is only code is not.",
    rulesPlaceholder: "Memo length and demo rules will be in the study guide.",
  },
];
