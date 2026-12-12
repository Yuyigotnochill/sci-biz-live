/*
  What this controls: all the words on the About page (hero, story, mission, vision, "why both", school panel).
  Edit this when: you want to change any About text. Event date, venue and category counts come from other data files automatically.
  This is draft copy. Replace it with the organisers' own wording whenever you like.
*/

export const aboutContent = {
    hero: {
      eyebrow: "About SCI-BIZ",
      title: "Two worlds. One stage.",
      lede: "SCI-BIZ is an inter-school competition where science and business share the same event, the same venue and the same scoreboard.",
    },
  
    story: {
      title: "The story",
      paragraphs: [
        "SCI-BIZ is hosted by Lahore Grammar School, Gujranwala, and brings students from different institutions together to compete, build and pitch.",
        "Delegates pick a wing: Science & Tech or Business. Each wing has its own set of categories, from robotics, forensics and mathematics to investing, advertising and moot court.",
        "The aim is simple: give students a stage that rewards curiosity, teamwork and nerve, whichever wing they choose.",
      ],
    },
  
    mission: {
      title: "Our mission",
      text: "To give students from different schools a serious, well-run competition where good ideas are tested, defended and celebrated.",
    },
  
    vision: {
      title: "Our vision",
      text: "An event students remember, and proof of what young people can build when science and business work together.",
    },
  
    whyBoth: {
      title: "Why science and business together?",
      items: [
        {
          wing: "science",
          label: "Science & Tech",
          title: "Ideas need proof",
          text: "Science and technology teach students to test, measure and build instead of guess.",
        },
        {
          wing: "business",
          label: "Business",
          title: "Proof needs a plan",
          text: "Business turns a working idea into something people want, can afford and can actually use.",
        },
        {
          wing: "both",
          label: "Together",
          title: "Real work sits in the middle",
          text: "Most good products and ventures need both skills. SCI-BIZ lets students see each side and learn from the other.",
        },
      ],
    },
  
    school: {
      title: "Hosted by Lahore Grammar School, Gujranwala",
      // Add a short paragraph about the school here (its story, values, why it hosts SCI-BIZ).
      text: "SCI-BIZ is hosted on the campus of Lahore Grammar School, Gujranwala.",
      facts: [
        { label: "Host school", value: "Lahore Grammar School, Gujranwala" },
        { label: "City", value: "Gujranwala, Punjab, Pakistan" },
        { label: "Venue", value: "School campus" },
      ],
    },
  };