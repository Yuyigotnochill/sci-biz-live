/*
  What this controls: the text of the Rules page (a notice banner plus the rule sections).
  Edit this when: you change, add or remove rules. To add a section, copy one { ... } block and give it a unique id.
  These are DRAFT rules. Confirm them with your coordinator before the event.
  To hide the yellow draft notice, set rulesNotice to "" (empty quotes).
*/

export const rulesNotice =
  "These are draft rules. The organising team will confirm the final rules before the event.";

export const rulesSections = [
  {
    id: "code-of-conduct",
    title: "Code of conduct",
    intro: "SCI-BIZ is a competition and a guest event at our school. Everyone is expected to behave accordingly.",
    rules: [
      "Treat delegates, judges, organisers and school staff with respect.",
      "No bullying, harassment or discrimination of any kind.",
      "Follow instructions from organisers and school staff at all times.",
      "Cheating or plagiarism leads to disqualification.",
      "Look after the campus and leave every room as you found it.",
    ],
  },
  {
    id: "general-rules",
    title: "General rules",
    intro: "These apply to every category in both wings.",
    rules: [
      "Every team must be registered for the category it competes in.",
      "Teams must stay within the team size shown on the category card.",
      "Report to your category venue before the reporting time given in the schedule.",
      "Carry your school ID card throughout the event.",
      "Phones and outside help are allowed only where the category rules say so.",
      "Bring your own materials unless the category guide says they will be provided.",
    ],
  },
  {
    id: "registration-teams",
    title: "Registration and teams",
    intro: "A smooth registration helps everyone.",
    rules: [
      "Each registration covers one category. Register again to enter another category.",
      "Give accurate details. Wrong details can delay or cancel your entry.",
      "Use a phone number that you can answer, as organisers may call you.",
      "Changes to a team must be approved by the organisers before the event.",
    ],
  },
  {
    id: "judging-results",
    title: "Judging and results",
    intro: "Judging is meant to be fair and open.",
    rules: [
      "Marking criteria for each category are listed in its study guide.",
      "The decision of the judges is final.",
      "Ties are settled by the method given in the category guide.",
      "Winners are announced at the closing ceremony.",
    ],
  },
  {
    id: "safety",
    title: "Safety and campus rules",
    intro: "Keep yourself and others safe.",
    rules: [
      "Follow the school's safety rules everywhere on campus.",
      "Lab and equipment categories run under staff supervision only.",
      "Report any injury or incident to an organiser straight away.",
      "Stay out of restricted areas.",
      "Keep your belongings with you. The organisers are not responsible for lost items.",
    ],
  },
];