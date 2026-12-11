const card = (
  title,
  time,
  venue,
  host,
  why,
  signal,
  notes,
  link,
  score,
  recommendation = "Consider",
) => ({ title, time, venue, host, why, signal, notes, link, score, recommendation });

window.plannerData = {
  checkedAt: "December 11, 2026 at 8:41 AM PT",
  updatedAt: "December 11, 2026",
  windowLabel: "December 11, 2026 → December 25, 2026",
  featured: [
    {
      title: "AI Reliability & AI Teams in the Enterprise",
      date: "Fri, Dec 11",
      recommendation: "Sign up now",
      summary: "Durable-agent finalists demo failure recovery, idempotency, resumable workflows, and human approval at AWS Builder Loft.",
      link: "https://luma.com/durable-agents-panel",
    },
    {
      title: "Inferact (vLLM) RL Christmas Party",
      date: "Tue, Dec 15",
      recommendation: "Sign up now",
      summary: "Woosuk Kwon and the Inferact team host a tightly curated supper for reinforcement-learning researchers and systems engineers.",
      link: "https://luma.com/aivalley-hncs",
    },
    {
      title: "Bay Area DSPy Meetup & Book Launch",
      date: "Wed, Dec 16",
      recommendation: "Sign up now",
      summary: "DSPy practitioners from Every, Berkeley, TypeSafe, and Snowflake go deep on optimizers, evals, and production systems.",
      link: "https://luma.com/2czukysp",
    },
  ],
  days: [
    {
      date: "Friday, December 11",
      verdict: "Durable-agent demos lead a focused debate on agent factories",
      note: "HackerSquad's evening program has the strongest production detail. The small agent-factories debate is the more conversational alternative for research agents, moats, infrastructure, and what comes after coding agents.",
      events: [
        card("AI Reliability & AI Teams in the Enterprise", "5:00 PM - 8:00 PM PT; demos start 5:30 PM", "AWS Builder Loft, 525 Market St", "HackerSquad", "Finalists from Durable Agents Hack Day demo systems that recover from failures, wait for human approval, and resume interrupted work, followed by a panel on moving agents into production.", "A first-party AWS venue, live finalist demos, and a sharply scoped panel on retries, duplicate actions, durable workflows, and human control create strong enterprise-agent signal.", "Registration is open. The evening program is available without participating in the daytime hackathon.", "https://luma.com/durable-agents-panel", "8.2/10", "Sign up now"),
        card("Agent Factories: Alpha, Moats & the Next Wave of AI", "5:00 PM - 8:30 PM PT; framing starts 5:30 PM", "Private address near Oracle Park", "Anurag Verma", "A no-slides framing and rotating small-group debate examine agent-run research companies, infrastructure and data moats, commoditization, and the next category after coding agents.", "Approval screening, limited capacity, no sponsors or pitches, and a format built around researchers, engineers, product people, and thesis-driven discussion create credible room signal despite hidden attendance.", "Registration is open with approval. Bring your own food or drinks; the exact address is released to accepted attendees.", "https://luma.com/tw49f5tt", "7.3/10", "Consider"),
      ],
    },
    {
      date: "Saturday, December 12",
      verdict: "A substantive agent build day requires an early commitment",
      note: "1Password supplies real first-party developer support and a large engineering cohort, but the 10:00 AM start is five hours before the preferred weekend window. It remains visible only as the day's marginal best available option.",
      events: [
        card("1Password x Grok Bot Santa's Agenthon", "10:00 AM - 7:00 PM PT", "Private address, San Francisco", "1Password Developers and Grok Bot", "Engineers build AI agents over a holiday-themed challenge with 1Password developer tooling, mentor support, demos, and $15,000 in prizes and credits.", "654 visible attendees, a first-party 1Password developer host, and a concrete build format provide credible signal beneath the seasonal wrapper.", "Registration is open with approval. The 10:00 AM start is five hours before the preferred weekend window, so this is listed only as a marginal best-available option.", "https://luma.com/1password-hra2", "6.3/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Sunday, December 13",
      verdict: "A strong software-agent build day starts too early for the weekend profile",
      note: "Vercel and Factory provide excellent tooling and a real ten-hour engineering brief, but the 10:00 AM start is far outside the preferred weekend window. It stays visible as the day's marginal best available option.",
      events: [
        card("Sleigh the Backlog: Vercel x Factory Hackathon", "10:00 AM - 8:00 PM PT", "475 Brannan St", "Vercel and Factory", "Builders use Factory's Droid SDK and Vercel Sandbox to attack real software backlogs, instrument autonomous coding loops, and ship a working result over a ten-hour build day.", "First-party Vercel and Factory support, production-grade agent tooling, and a full build-to-demo format create strong technical signal.", "Registration is open with approval. The 10:00 AM start is five hours before the preferred weekend window, so this is not an evening recommendation.", "https://luma.com/sleigh", "6.4/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, December 14",
      verdict: "Energy infrastructure leads a practical open-source workshop",
      note: "9Zero has the stronger prepared program on serving large electrical loads. Noisebridge offers the more informal, hands-on alternative for software infrastructure questions and demos.",
      events: [
        card("E-Discuss SF: Clean Capacity for Large Loads", "6:00 PM - 8:00 PM PT; talk starts 6:30 PM", "9Zero, 350 California St, 4th Floor", "9Zero", "Erin Boyle leads a technical discussion on clean electrical capacity for large loads, an increasingly important infrastructure constraint for data centers and AI compute.", "22 visible attendees; retained under the new-listing exception because a named power-systems expert, a credible climate-tech venue, and a concrete infrastructure problem outweigh the early count.", "Registration is open. This is still a small room, and attendees are asked to bring a holiday-themed potluck contribution.", "https://luma.com/du1v3e0d", "6.8/10", "Consider"),
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though the agenda and attendance are intentionally loose.", "Free recurring workshop. Attendance is hidden, and topic depth depends on the people who show up that week.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqbsb/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Tuesday, December 15",
      verdict: "Reinforcement learning and software factories lead a deep technical night",
      note: "Inferact and AI Valley offer the most concentrated research room, though access is tightly curated. Steve Yegge's builder discussion and Sazabi's internal-software-factory meetup are strong, more accessible alternatives.",
      events: [
        card("Inferact (vLLM) RL Christmas Party", "7:00 PM - 9:30 PM PT", "Private rooftop, Union Square", "Inferact, vLLM, and AI Valley", "A curated supper brings reinforcement-learning researchers and engineers together for technical conversation on RL systems, model training, and the infrastructure behind vLLM's ecosystem.", "vLLM creator Woosuk Kwon, a tightly scoped RL audience, and an invite-only research format create exceptional room quality despite the holiday framing.", "Invite-only and capacity-limited; request access through the event page. The exact address is disclosed to accepted guests.", "https://luma.com/aivalley-hncs", "8.7/10", "Sign up now"),
        card("What Stays Human: Decisions Builder Teams Must Make Now", "5:45 PM - 8:30 PM PT", "Private address, SoMa", "SageOx Community", "Steve Yegge and Ajit Banerjee examine which decisions AI-native builder teams should automate, which require human judgment, and how engineering organizations should adapt now.", "96 visible attendees and two named veteran engineering leaders create a concentrated senior-builder room around decisions AI-native teams must make now.", "Sold out and no longer taking registrations. The venue is not wheelchair accessible.", "https://luma.com/q84vyxqw", "8.3/10", "Sign up now"),
        card("SF Software Factory Meetup: December 2026", "5:30 PM - 9:00 PM PT", "Hanwha AI Center, private SF address", "Sazabi", "Engineers from Tembo, Sazabi, Vectoral, and Dosu discuss internal software factories, agent-driven development loops, and the systems required to scale AI-assisted engineering.", "188 visible attendees, four named infrastructure teams, and a deliberately technical software-factory theme create strong practitioner signal.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/iqahb2ev", "8.1/10", "Sign up now"),
      ],
    },
    {
      date: "Wednesday, December 16",
      verdict: "DSPy and production recommendation systems make a deep ML night",
      note: "DSPy is the clear pick for evals and programmatic language-model systems. The waitlisted Faire, Paramount, and Anyscale session offers practical RecSys infrastructure depth, while Fireworks and LangChain remain a social room-quality bet.",
      events: [
        card("Bay Area DSPy Meetup & Book Launch", "5:30 PM - 8:30 PM PT", "Figma, 760 Market St, 10th Floor", "Drew Breunig and the Bay Area DSPy community", "Practitioners from Every, Berkeley, TypeSafe, and Snowflake cover DSPy optimizers, evals, structured language-model programs, and lessons from production systems.", "162 visible attendees, named expert speakers, a first-party Figma venue, and a dense technical agenda create an excellent practitioner room.", "Registration is open with approval. Doors open at 5:30 PM and the lightning talks begin at 6:00 PM.", "https://luma.com/2czukysp", "8.7/10", "Sign up now"),
        card("RecSys in Production: Faire x Paramount x Anyscale", "5:30 PM - 8:30 PM PT; talks start 6:00 PM", "Private address, San Francisco", "Anyscale, Faire, and Paramount", "ML infrastructure leaders explain how production recommendation systems combine classical rankers, two-tower deep learning, embeddings, LLM workloads, and emerging personal agents.", "74 visible attendees, named senior ML practitioners from Faire and Paramount, and Anyscale's Ray ecosystem create a strong production-ML room.", "Event full; join the waitlist. The exact address is disclosed to accepted attendees.", "https://luma.com/anyscale-x9al", "8.2/10", "Sign up now"),
        card("Dune: Part Three Pre-Release Screening", "6:00 PM check-in; film starts 6:45 PM PT", "Alamo Drafthouse, 2550 Mission St", "Fireworks AI and LangChain", "A small pre-release screening brings the Fireworks AI and LangChain communities together for informal conversation before the film.", "First-party hosts from two leading AI infrastructure communities and scarce capacity provide room signal, but there is no technical program.", "Three spots remained when checked, with approval required. This is a social movie night, so treat it as the lower-priority alternative.", "https://luma.com/fireworks-imk2", "7.1/10", "Consider"),
      ],
    },
    {
      date: "Thursday, December 17",
      verdict: "A sold-out agent-swarms dinner leads hands-on building and a company-community social",
      note: "Afore's tiny sold-out dinner has the highest room quality for multi-agent orchestration and reliability. Imbue Studio is the substantive accessible pick with paired hands-on work and demos; Together AI's screening is useful mainly for the room.",
      events: [
        card("Agent Swarm Dinner @ Afore", "6:00 PM - 8:00 PM PT", "Afore, 680 2nd St", "Afore Events", "A tightly curated dinner examines orchestration, emergent behavior, cost efficiency, and reliability as agent systems move from single workflows to coordinated swarms.", "17 visible attendees against a stated 15-person format, a sharply scoped frontier-agent topic, and an approval-screened researcher and builder audience create exceptional small-room signal.", "Sold out and no longer taking registrations. Keep it visible for room-quality signal and monitor the page only for a reopening.", "https://luma.com/qd1jc0an", "8.3/10", "Sign up now"),
        card("Maker Mash-up Night with Imbue Studio", "6:00 PM - 10:00 PM PT", "Imbue, 292 Ivy St", "Imbue Events", "Attendees pair up to build small projects with Imbue's open agent ecosystem, work through a structured maker session, and close with demos.", "25 visible attendees; retained under the new-listing exception because a first-party AI research-and-tools host, hands-on pairing, guided onboarding, and a ship-and-demo format provide unusually strong applied signal.", "Registration is open. This is a deliberately small builder room, so the live count remains below the normal floor.", "https://luma.com/yb3589nm", "7.7/10", "Consider"),
        card("Together at the Movies: Avengers Doomsday", "5:15 PM check-in; film starts 6:00 PM PT", "Alamo Drafthouse, 2550 Mission St", "Together AI", "Together AI gathers its local engineer and researcher community for an informal screening and conversation before the film.", "A first-party frontier-model infrastructure host and a concentrated technical community provide credible room signal, but the evening has no formal technical content.", "Registration is open with approval. Treat this as a social room-quality bet, not a technical program.", "https://luma.com/together-7qta", "6.7/10", "Consider"),
      ],
    },
    {
      date: "Friday, December 18",
      verdict: "Robotics demos lift a holiday social above the day's thin field",
      note: "Mission Robotics is still a holiday party, but live work from Degrees of Freedom members and hackathon teams gives it enough physical-AI substance to clear the Consider floor.",
      events: [
        card("Ugly Sweater Robot Holiday Party", "6:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics", "Robotics builders, Degrees of Freedom members, and hackathon teams gather around live robot demos and year-end project showcases.", "30 visible attendees, a dedicated robotics venue, a recurring embodied-AI community, and actual hardware demos create credible room signal beneath the social format.", "Registration is open with approval. The exact address is disclosed to accepted attendees, and the listing does not publish an end time.", "https://luma.com/mission-ugly-sweater", "6.7/10", "Consider"),
      ],
    },
    {
      date: "Saturday, December 19",
      verdict: "A substantive robot-foundation-model reading club starts an hour too early",
      note: "The content is unusually strong for a weekend research circle, but the 2:00 PM start is outside the preferred weekend window. It stays visible only as the day's marginal best available option.",
      events: [
        card("Robotics & World Models Reading Club 42: Spatial Intelligence for Robot Foundation Models", "2:00 PM - 5:00 PM PT; keynote starts 2:30 PM", "Private address, San Francisco", "Saturday Robotics and Junfan Zhu", "Haoquan Fang of Stanford SVL and NVIDIA presents spatial intelligence for robot foundation models through MolmoAct, MolmoAct2, and SAM2Act, followed by Q&A and a paper roundtable.", "32 visible attendees, a named Stanford and NVIDIA researcher, concrete model families, and a recurring research-first format provide strong physical-AI substance.", "Registration is open. The 2:00 PM start is an hour earlier than the preferred weekend window, so this is listed only as the day's best available option.", "https://luma.com/mt349nb5", "6.4/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Sunday, December 20",
      verdict: "A tiny weekly demo dinner is the marginal best available room",
      note: "Accelr8 is far below the normal attendance floor and its hacker-house audience may skew founder-heavy, but the evening requires concrete five-minute demos rather than generic networking. It is visible only to keep the day's best in-scope option explicit.",
      events: [
        card("Accelr8 Dinner + Demo Night", "7:00 PM - 9:00 PM PT", "Private hacker house, San Francisco", "ACCELR8 Hacker House", "Participants share five-minute demos of a personal site, new app, hobby project, or the week's technical progress after a home-cooked dinner.", "Four visible attendees and a founder-oriented host make this a very weak room signal; the only redeeming factor is a recurring, demo-first format that expects attendees to show real work.", "Registration is open with approval. Treat this as a marginal best-available option, not a recommendation; the exact address is disclosed to accepted guests.", "https://luma.com/accelr8-2irb", "5.8/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, December 21",
      verdict: "A grassroots electronics workshop is the day's marginal best option",
      note: "Noisebridge offers real hands-on access to soldering, test equipment, embedded systems, programming, and robotics, but the recurring open-lab format has no fixed advanced agenda or visible attendance.",
      events: [
        card("Circuit Hacking Monday - Open Electronics Workshop", "7:00 PM - 9:00 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Participants work directly with soldering tools, oscilloscopes, microcontrollers, embedded systems, programming, robotics, and electronics repair with help from the Noisebridge community.", "Noisebridge's long-running hacker community and a genuinely hands-on hardware format provide credible grassroots technical signal.", "Free recurring workshop. Attendance is hidden and the depth varies with participant projects, so this is the day's marginal best available option.", "https://www.meetup.com/noisebridge/events/cqwfbvyjcqbcc/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Tuesday, December 22",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Wednesday, December 23",
      verdict: "An advanced context-engineering guild is the late-window specialist option",
      note: "The technical fit is excellent and the 7:00 PM timing works, but the live room is far below the normal attendance floor. It stays visible as a marginal best-available option rather than a credible recommendation.",
      events: [
        card("Context Engineering Guild of San Francisco: December Edition", "7:00 PM PT; end time not published", "Private address, San Francisco", "Context Engineering Guild of San Francisco", "Advanced LLM-coding practitioners review the month's changes in orchestration, context engineering, agentic workflows, and tooling, then compare working setups on their own laptops.", "Six visible attendees, but an explicitly advanced audience, lecture-plus-guided-discussion format, and strong fit for practitioners already shipping with coding agents provide real technical substance.", "Registration is open with approval. The low visible count and unpublished end time keep this below the Consider floor; the exact address is released to accepted attendees.", "https://luma.com/8l4sd60c", "6.3/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Thursday, December 24",
      verdict: "An electronics-driven open mic is the marginal Christmas Eve option",
      note: "Noisebridge's monthly program is more electronic-music performance than AI meetup, but participants bring and explain the hardware, software, and custom instruments behind their work. It stays visible only as the day's best in-scope technical gathering.",
      events: [
        card("Resident Electronics Monthly Meetup", "8:00 PM - 10:00 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and Franck Martin", "An electronic-music open mic gives builders a stage for live sets and the custom synthesizers, controllers, signal chains, software, and embedded hardware behind them.", "Noisebridge's long-running hacker community and a recurring show-and-tell format provide real grassroots electronics signal, though only one attendee is currently visible and there is no prepared technical talk.", "Free recurring meetup. Treat this as a marginal hardware-and-creative-coding option, not a mainstream AI recommendation.", "https://www.meetup.com/noisebridge/events/317711059/", "5.7/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, December 25",
      verdict: "Open night",
      note: "",
      events: [],
    },
  ],
  profile: {
    description: "Our recommended events target high-signal, after-work gatherings across AI topics, prioritizing rooms with applied AI builders and technical PMs over generic networking. We favor curated venues and substantive topics like agents, evals, and AI infrastructure, while filtering out founder-heavy and novice-oriented events.",
    sourceHeading: "Event Calendars",
    sources: [
      {
        label: "Discover AI events",
        link: "https://luma.com/ai",
        image: "./ai-square.png",
      },
      {
        label: "Discover tech events",
        link: "https://luma.com/tech",
        image: "./tech-square.png",
      },
    ],
  },
};
