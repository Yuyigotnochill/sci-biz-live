/*
  What this controls: every event on the Schedule page (days, times, venues, wings).
  Edit this when: dates, times or venues are decided. To add an event: copy one { ... } line block and change it.
  wing must be one of: "science", "business" or "general" (general = for everyone).
  time: use "TBA" until decided, then write the real time, for example "9:00 AM".
  These items are examples. Replace them with the real programme.
  To hide the yellow draft notice, set scheduleNotice to "" (empty quotes).
*/

export const scheduleNotice = "Draft schedule. Dates, times and venues will be confirmed by the organisers.";

export const scheduleDays = [
  {
    id: "day-1",
    label: "Day 1",
    date: "", // when decided, for example "Saturday, 14 March 2027"
    items: [
      {
        time: "TBA",
        title: "Registration and check-in",
        wing: "general",
        venue: "Main entrance",
        description: "Collect your delegate pass and find your category venue.",
      },
      {
        time: "TBA",
        title: "Opening ceremony",
        wing: "general",
        venue: "Main hall",
        description: "Welcome, rules briefing and a look at the days ahead.",
      },
      {
        time: "TBA",
        title: "Science & Tech category rounds",
        wing: "science",
        venue: "Science labs",
        description: "First round of the Science & Tech categories.",
      },
      {
        time: "TBA",
        title: "Business category rounds",
        wing: "business",
        venue: "Business arena",
        description: "First round of the Business categories.",
      },
      {
        time: "TBA",
        title: "Lunch break",
        wing: "general",
        venue: "Cafeteria",
        description: "",
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    date: "",
    items: [
      {
        time: "TBA",
        title: "Science & Tech finals",
        wing: "science",
        venue: "Science labs",
        description: "Top teams from each Science & Tech category compete for the title.",
      },
      {
        time: "TBA",
        title: "Business finals",
        wing: "business",
        venue: "Business arena",
        description: "Top teams from each Business category compete for the title.",
      },
      {
        time: "TBA",
        title: "Showcase",
        wing: "general",
        venue: "Main hall",
        description: "A look at the best work from both wings.",
      },
      {
        time: "TBA",
        title: "Closing ceremony and awards",
        wing: "general",
        venue: "Main hall",
        description: "Results, awards and thank-yous.",
      },
    ],
  },
];