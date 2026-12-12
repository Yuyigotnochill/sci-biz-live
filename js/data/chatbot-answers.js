/*
  What this controls: everything the SCI-BIZ Assistant knows: its welcome message, the quick-reply buttons and every answer.
  Edit this when: you want to change an answer, add a topic, or add keywords.
  Most answers are built from your other data files (event-config.js, the category files, schedule.js, rules.js),
  so they update by themselves when you change those files.
  To teach it something new: copy one { id, words, phrases, reply } block in INTENTS and edit it.
    words   = single keywords that trigger it (+1 point each)
    phrases = short phrases that trigger it (+2 points each)
  Optional extras you can add to event-config.js (the bot uses them if they exist):
    registrationDeadline: "20 February 2027",
    registrationFee: "Rs. 500 per team",
*/

import { eventConfig } from "./event-config.js";
import { scienceCategories } from "./science-categories.js";
import { businessCategories } from "./business-categories.js";
import { scheduleDays } from "./schedule.js";
import { rulesSections } from "./rules.js";

export const quickReplies = [
  "When is it?",
  "How do I register?",
  "Science categories",
  "Business categories",
  "Where is it?",
  "Contact",
];

export const welcomeMessage = {
  text: "Hi! I'm the SCI-BIZ Assistant. Ask me about categories, registration, the venue, the schedule or the rules.",
  chips: quickReplies,
};

/* ---------- Helpers ---------- */

const ALL = [...scienceCategories, ...businessCategories];
const link = (label, href) => ({ label, href });
const wingName = (wing) => (wing === "science" ? "Science & Tech" : "Business");

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Finding a category by name ---------- */

// Words too common to identify a category on their own.
const GENERIC = new Set([
  "the", "of", "your", "own", "and", "for", "tech", "street", "science", "business", "social",
  "challenge", "prize", "research", "trials", "making", "build", "idea", "lair", "pixels",
]);

const categoryIndex = ALL.map((category) => {
  const full = normalize(category.name);
  const keys = full.split(" ").filter((word) => word.length >= 4 && !GENERIC.has(word));
  return { category, full, keys };
});

function findCategories(text) {
  const tokens = text.split(" ");
  const padded = ` ${text} `;
  let best = 0;
  const scored = categoryIndex.map(({ category, full, keys }) => {
    let score = padded.includes(` ${full} `) ? 5 : 0;
    keys.forEach((key) => {
      const hit = tokens.some(
        (token) =>
          token === key ||
          (token.length >= 5 && key.startsWith(token)) ||
          (key.length >= 5 && token.startsWith(key))
      );
      if (hit) score += 1;
    });
    best = Math.max(best, score);
    return { category, score };
  });
  return best === 0 ? [] : scored.filter((item) => item.score === best).map((item) => item.category);
}

function categoryReply(category) {
  const wing = wingName(category.wing);
  const lines = [
    `${category.name} (${wing})`,
    category.description,
    `Team size: ${category.teamSize}${category.compulsory ? " · Compulsory" : ""}.`,
  ];
  return {
    text: lines.join("\n"),
    links: [
      link(`Register for ${category.name}`, `register.html?wing=${category.wing}&category=${encodeURIComponent(category.id)}`),
      link(`See all ${wing} categories`, `${category.wing}.html`),
    ],
    chips: ["How do I register?", "Which are compulsory?"],
  };
}

/* ---------- Answers ---------- */

function greetingReply() {
  return { text: "Hi there! I'm the SCI-BIZ Assistant. What would you like to know?", chips: quickReplies };
}

function thanksReply() {
  return { text: "You're welcome! Ask me anything else about SCI-BIZ any time.", chips: quickReplies };
}

function deadlineReply() {
  const deadline = eventConfig.registrationDeadline;
  return {
    text: deadline
      ? `The registration deadline is ${deadline}.`
      : "The registration deadline hasn't been announced yet. It will appear on the site once it's confirmed.",
    links: [link("Register", "register.html")],
    chips: ["How do I register?", "When is it?"],
  };
}

function feesReply() {
  const fee = eventConfig.registrationFee;
  return {
    text: fee
      ? `Registration fee: ${fee}.`
      : "Fee details haven't been announced yet. You can ask the organisers through the Contact page.",
    links: [link("Contact the team", "contact.html")],
    chips: ["How do I register?", "Contact"],
  };
}

function dateReply() {
  if (!eventConfig.startDate) {
    return {
      text: "The event date hasn't been announced yet. The countdown on the home page will start as soon as it's confirmed.",
      links: [link("Go to the home page", "index.html")],
      chips: ["How do I register?", "Where is it?"],
    };
  }
  return {
    text: `SCI-BIZ takes place ${eventConfig.dateLabel} at ${eventConfig.venue.name}.`,
    links: [link("See the schedule", "schedule.html")],
    chips: ["How do I register?", "Where is it?"],
  };
}

function venueReply() {
  const { venue } = eventConfig;
  const place = venue.address ? `${venue.name} (${venue.address})` : venue.name;
  return {
    text: `SCI-BIZ is hosted at ${place}. The Contact page has the address and map.`,
    links: [link("Open the Contact page", "contact.html")],
    chips: ["When is it?", "How do I register?"],
  };
}

function registerReply() {
  return {
    text: "Registration is one short form: your name, institution, category and phone number. Each registration covers one category, so register again to enter more than one. You'll get a reference ID when it goes through.",
    links: [link("Open the registration form", "register.html")],
    chips: ["Science categories", "Business categories", "Is there a fee?"],
  };
}

function eligibilityReply() {
  return {
    text: "SCI-BIZ is an inter-school competition, so students from different institutions can take part. Specific eligibility rules (such as grades or age) haven't been published yet. Please ask the team through the Contact page.",
    links: [link("Contact the team", "contact.html")],
    chips: ["How do I register?", "Rules"],
  };
}

function compulsoryReply() {
  const list = ALL.filter((category) => category.compulsory);
  if (!list.length) return { text: "No category is marked as compulsory right now.", chips: quickReplies };
  return {
    text: `Compulsory categories: ${list.map((c) => `${c.name} (${wingName(c.wing)})`).join(", ")}.`,
    links: [link("Science & Tech page", "science.html"), link("Business page", "business.html")],
    chips: ["How do I register?", "Science categories"],
  };
}

function teamSizeReply() {
  const examples = [ALL[0], ALL[ALL.length - 1]]
    .filter(Boolean)
    .map((c) => `${c.name}: ${c.teamSize}`)
    .join(" · ");
  return {
    text: `Team size depends on the category and is shown on each category card. For example, ${examples}. Ask me about any category by name.`,
    links: [link("Science & Tech page", "science.html"), link("Business page", "business.html")],
    chips: ["Science categories", "Business categories"],
  };
}

function scheduleReply() {
  const hasTimes = scheduleDays.some((day) => day.items.some((item) => item.time && item.time.toUpperCase() !== "TBA"));
  return {
    text: hasTimes
      ? "The full day-by-day schedule is on the Schedule page. You can filter it by wing and venue."
      : "The detailed schedule hasn't been confirmed yet. The Schedule page shows the draft plan and will update once times are set.",
    links: [link("Open the schedule", "schedule.html")],
    chips: ["When is it?", "Where is it?"],
  };
}

function rulesReply() {
  return {
    text: `The Rules page covers: ${rulesSections.map((section) => section.title).join(", ")}. Rules for each category are in its study guide.`,
    links: [link("Read the rules", "rules.html")],
    chips: ["How do I register?", "Which are compulsory?"],
  };
}

function contactReply() {
  const { email, phone } = eventConfig.contact;
  const parts = [];
  if (email) parts.push(`Email: ${email}`);
  if (phone) parts.push(`Phone: ${phone}`);
  return {
    text: parts.length
      ? `You can reach the organisers here:\n${parts.join("\n")}\nOr send a message from the Contact page.`
      : "Contact details haven't been published yet, but you can send the team a message from the Contact page and they'll reply.",
    links: [link("Open the Contact page", "contact.html")],
    chips: ["How do I register?", "Where is it?"],
  };
}

function organisersReply() {
  return {
    text: "The organising team is made up of students and staff of Lahore Grammar School, Gujranwala. You can meet them on the Team page.",
    links: [link("Meet the team", "team.html")],
    chips: quickReplies,
  };
}

function prizesReply() {
  return {
    text: "Winners are announced at the closing ceremony. Prize details haven't been announced yet.",
    links: [link("See the schedule", "schedule.html")],
    chips: ["When is it?", "How do I register?"],
  };
}

function socialReply() {
  const links = Object.entries(eventConfig.social)
    .filter(([, url]) => /^https:\/\//i.test(url))
    .map(([name, url]) => link(name.charAt(0).toUpperCase() + name.slice(1), url));
  if (!links.length) return { text: "Our social media pages haven't launched yet. Check back soon.", chips: quickReplies };
  return { text: "Follow SCI-BIZ here:", links, chips: quickReplies };
}

function aboutReply() {
  return {
    text: `${eventConfig.tagline} SCI-BIZ is an inter-school Science & Business competition hosted by ${eventConfig.host}. Students pick a wing, Science & Tech or Business, and compete in its categories.`,
    links: [link("Read more", "about.html")],
    chips: ["Science categories", "Business categories", "How do I register?"],
  };
}

function scienceReply() {
  return {
    text: `Science & Tech has ${scienceCategories.length} categories: ${scienceCategories.map((c) => c.name).join(", ")}. Ask me about any of them by name.`,
    links: [link("Open Science & Tech", "science.html")],
    chips: ["Which are compulsory?", "How do I register?"],
  };
}

function businessReply() {
  return {
    text: `Business has ${businessCategories.length} categories: ${businessCategories.map((c) => c.name).join(", ")}. Ask me about any of them by name.`,
    links: [link("Open Business", "business.html")],
    chips: ["Which are compulsory?", "How do I register?"],
  };
}

function categoriesReply() {
  return {
    text: `There are ${ALL.length} categories in total: ${scienceCategories.length} in Science & Tech and ${businessCategories.length} in Business. Pick a wing to see them all.`,
    links: [link("Science & Tech", "science.html"), link("Business", "business.html")],
    chips: ["Science categories", "Business categories", "Which are compulsory?"],
  };
}

function fallbackReply() {
  return {
    text: "I'm not sure about that one yet. Try asking about categories, registration, the venue, the schedule or the rules, or send the team a message.",
    links: [link("Contact the team", "contact.html")],
    chips: quickReplies,
  };
}

/* ---------- Topics (order matters: earlier topics win ties) ---------- */

const INTENTS = [
  { id: "greeting", words: ["hi", "hello", "hey", "salam", "assalam", "assalamualaikum", "aoa"], phrases: ["good morning", "good evening"], reply: greetingReply },
  { id: "thanks", words: ["thanks", "thank", "thankyou", "shukriya", "bye", "goodbye"], phrases: [], reply: thanksReply },
  { id: "deadline", words: ["deadline", "close", "closes", "closing"], phrases: ["last date", "last day"], reply: deadlineReply },
  { id: "fees", words: ["fee", "fees", "cost", "price", "charges", "charge", "paid", "payment", "free"], phrases: ["entry fee", "how much"], reply: feesReply },
  { id: "date", words: ["when", "date", "dates", "countdown", "held", "kab", "tareekh"], phrases: ["what day"], reply: dateReply },
  { id: "venue", words: ["where", "venue", "location", "address", "map", "directions", "kahan"], phrases: ["how to get"], reply: venueReply },
  { id: "register", words: ["register", "registration", "registered", "signup", "join", "enter", "apply", "enrol", "enroll", "participate"], phrases: ["sign up", "how to join"], reply: registerReply },
  { id: "eligibility", words: ["eligible", "eligibility", "schools", "institutions", "institution", "grade", "grades", "age"], phrases: ["who can", "open to"], reply: eligibilityReply },
  { id: "compulsory", words: ["compulsory", "mandatory"], phrases: [], reply: compulsoryReply },
  { id: "teamsize", words: ["solo", "individual", "alone"], phrases: ["team size", "how many members", "how many people", "group size", "members per team"], reply: teamSizeReply },
  { id: "schedule", words: ["schedule", "timetable", "timing", "timings", "program", "programme", "agenda", "itinerary"], phrases: ["day 1", "day 2"], reply: scheduleReply },
  { id: "rules", words: ["rules", "rule", "conduct", "disqualified", "disqualification", "cheating", "regulations", "policy"], phrases: [], reply: rulesReply },
  { id: "contact", words: ["contact", "email", "mail", "phone", "call", "whatsapp", "helpline"], phrases: ["get in touch", "talk to", "speak to", "reach you", "reach out"], reply: contactReply },
  { id: "organisers", words: ["organisers", "organizers"], phrases: ["who organises", "who organizes", "organising team", "organizing team", "meet the team", "who runs"], reply: organisersReply },
  { id: "prizes", words: ["prize", "prizes", "award", "awards", "winner", "winners", "trophy", "certificate", "certificates", "reward"], phrases: [], reply: prizesReply },
  { id: "social", words: ["instagram", "facebook", "linkedin", "social", "follow", "insta"], phrases: [], reply: socialReply },
  { id: "about", words: ["scibiz", "host", "hosted", "hosting", "lgs"], phrases: ["what is sci biz", "about sci biz", "about the event", "what is this event", "what is this"], reply: aboutReply },
  { id: "science", words: ["science", "tech", "technology", "stem", "engineering"], phrases: [], reply: scienceReply },
  { id: "business", words: ["business", "finance", "investing", "entrepreneur"], phrases: [], reply: businessReply },
  { id: "categories", words: ["categories", "category", "competitions", "events"], phrases: ["science and business", "science business", "both wings"], reply: categoriesReply },
];

/* ---------- Main entry point ---------- */

export function getReply(rawQuery) {
  const raw = String(rawQuery || "").trim();

  // Buttons that pick one specific category send "__cat:<id>".
  if (raw.startsWith("__cat:")) {
    const chosen = ALL.find((category) => category.id === raw.slice(6));
    if (chosen) return categoryReply(chosen);
  }

  const text = normalize(raw);
  if (!text) return { text: "Type a question and I'll do my best to help.", chips: quickReplies };

  const matches = findCategories(text);
  if (matches.length === 1) return categoryReply(matches[0]);
  if (matches.length > 1 && matches.length <= 4) {
    return {
      text: "Did you mean one of these?",
      chips: matches.map((category) => ({ label: category.name, query: `__cat:${category.id}` })),
    };
  }

  const tokens = new Set(text.split(" "));
  const padded = ` ${text} `;
  let best = null;
  let bestScore = 0;

  INTENTS.forEach((intent) => {
    let score = 0;
    intent.words.forEach((word) => {
      if (tokens.has(word)) score += 1;
    });
    intent.phrases.forEach((phrase) => {
      if (padded.includes(` ${phrase} `)) score += 2;
    });
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  });

  return best ? best.reply() : fallbackReply();
}