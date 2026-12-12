/*
  What this controls: event name, dates, venue, contacts, socials, and the register form endpoint.
  Edit this when: the date, school details, countdown, social links, or Formspree/Apps Script URL change.
*/

export const eventConfig = {
  name: "SCI-BIZ",
  tagline: "Where equations meet enterprise.",
  fullTitle: "SCI-BIZ — Inter-school Science & Business Competition",
  host: "Lahore Grammar School, Gujranwala",
  city: "Gujranwala",
  country: "Pakistan",

  /* ISO date used by the countdown. Adjust timezone as needed. */
  startDate: "2027-03-14T09:00:00+05:00",
  endDate: "2027-03-15T17:00:00+05:00",
  dateLabel: "14–15 March 2027",

  venue: {
    name: "Lahore Grammar School, Gujranwala",
    address: "Gujranwala, Punjab, Pakistan",
    mapEmbedUrl: "", // paste a Google Maps embed URL later
  },

  contact: {
    email: "k",
    phone: "",
    whatsapp: "",
  },

  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },

  stats: {
    categories: 28,
    days: 2,
    awards: 30,
    delegates: 400,
  },

  about: {
    eyebrow: "About the flagship",
    title: "One weekend. Two worlds. Zero half-measures.",
    body: "SCI-BIZ is Lahore Grammar School Gujranwala’s inter-school Science & Business competition — labs, logic, pitches and markets under one roof. Delegates pick a wing, lock categories, and spend two days proving they can think like a scientist and move like a founder.",
    aside: "Hosted on campus in Gujranwala, Pakistan. Science & Tech and Business each run 14 original categories, with compulsory science events called out on their cards.",
  },

  howItWorks: [
    {
      step: "01",
      title: "Choose a wing",
      text: "Science & Tech or Business — each zone is its own visual world, with 14 categories.",
    },
    {
      step: "02",
      title: "Lock categories",
      text: "Read the cards, check team size, and open a modal for rules placeholders and study-guide status.",
    },
    {
      step: "03",
      title: "Register",
      text: "One form: name, institution, category, Pakistani mobile. Coming from a card prefills the event.",
    },
    {
      step: "04",
      title: "Show up",
      text: "Two days on campus — opening, category blocks, showcase, awards. Times live in schedule.js.",
    },
  ],

  /* Paste your Formspree or Apps Script web app URL here. */
  registerEndpoint: "https://script.google.com/macros/s/AKfycbwC5V67QTBttBpkw1QRR48oGWnEyWibE88rBS5CZzGgLiznTePaAcu0lWhzM5fN6fXrWQ/exec",

  nav: {
    primary: [
      { label: "Home", href: "index.html" },
      { label: "Science & Tech", href: "science.html" },
      { label: "Business", href: "business.html" },
    ],
    more: [
      { label: "About", href: "about.html" },
      { label: "Team", href: "team.html" },
      { label: "Schedule", href: "schedule.html" },
      { label: "Rules", href: "rules.html" },
      { label: "Contact", href: "contact.html" },
    ],
    register: { label: "Register", href: "register.html" },
  },
};
