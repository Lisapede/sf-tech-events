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
  checkedAt: "December 14, 2026 at 6:54 PM PT",
  updatedAt: "December 14, 2026",
  windowLabel: "December 14, 2026 → December 28, 2026",
  featured: [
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
    {
      title: "Ramp AI Eng Meetup #1: Harnesses",
      date: "Thu, Dec 17",
      recommendation: "Sign up now",
      summary: "Ramp engineers and former Segment and Codex CTO Calvin French-Owen unpack agent loops, state, context, tools, and sandboxes.",
      link: "https://luma.com/ramp-harnesses",
    },
  ],
  days: [
    {
      date: "Monday, December 14",
      verdict: "A just-in-time open-source infrastructure workshop is tonight's remaining option",
      note: "Noisebridge is the only surviving event that had not already started when this evening scan completed. Its lesson, demo, and troubleshooting format is practical but informal.",
      events: [
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though the agenda and attendance are intentionally loose.", "Free recurring workshop. The scan completed only minutes before the 7:00 PM start, so verify the listing before heading over; attendance is hidden and depth depends on the room.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqbsb/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Tuesday, December 15",
      verdict: "Reinforcement learning, embodied AI, and software factories make a deep technical night",
      note: "Inferact and AI Valley offer the most concentrated research room. OpenAI's sim-to-real fireside adds a tightly scoped embodied-AI discussion, while Sazabi is the strongest accessible practitioner room for internal software factories.",
      events: [
        card("Inferact (vLLM) RL Christmas Party", "6:30 PM - 9:30 PM PT", "Private rooftop, Union Square", "Inferact, vLLM, and AI Valley", "A curated supper brings reinforcement-learning researchers and engineers together for technical conversation on RL systems, model training, and the infrastructure behind vLLM's ecosystem.", "vLLM creator Woosuk Kwon, a tightly scoped RL audience, and an invite-only research format create exceptional room quality despite the holiday framing.", "Invite-only and capacity-limited; request access through the event page. The exact address is disclosed to accepted guests.", "https://luma.com/aivalley-hncs", "8.7/10", "Sign up now"),
        card("Researcher Evening with OpenAI", "5:00 PM - 8:00 PM PT; fireside starts 5:30 PM", "Private address, Clarendon Heights", "Shaya Deaton, Ascension by AGI House SF, and Kaius", "OpenAI MTS Mikhail Balakhno examines sim-to-real data, benchmarking robot models against physical outcomes, and the remaining gaps between simulation and deployment, followed by audience Q&A.", "A named OpenAI technical speaker, an explicitly researcher-focused audience, a narrow embodied-AI brief, and an approval-screened small-room format create excellent technical signal despite hidden attendance.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/z4j09m3b", "8.4/10", "Sign up now"),
        card("SF Software Factory Meetup: December 2026", "5:30 PM - 9:00 PM PT", "Hanwha AI Center, private SF address", "Sazabi", "Engineers from Tembo, Sazabi, Vectoral, and Dosu discuss internal software factories, agent-driven development loops, and the systems required to scale AI-assisted engineering.", "188 visible attendees, four named infrastructure teams, and a deliberately technical software-factory theme create strong practitioner signal.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/iqahb2ev", "8.1/10", "Sign up now"),
      ],
    },
    {
      date: "Wednesday, December 16",
      verdict: "DSPy, production recommendation systems, and legal-agent workflows make a deep applied-ML night",
      note: "DSPy is the clear pick for evals and programmatic language-model systems. The waitlisted Anyscale room offers production RecSys infrastructure depth, while Legal AI Vibe Lab adds live demos and workflow teardowns in a capped operator room.",
      events: [
        card("Bay Area DSPy Meetup & Book Launch", "5:30 PM - 8:30 PM PT", "Figma, 760 Market St, 10th Floor", "Drew Breunig and the Bay Area DSPy community", "Practitioners from Every, Berkeley, TypeSafe, and Snowflake cover DSPy optimizers, evals, structured language-model programs, and lessons from production systems.", "170 visible attendees, named expert speakers, a first-party Figma venue, and a dense technical agenda create an excellent practitioner room.", "Registration is open with approval. Doors open at 5:30 PM and the lightning talks begin at 6:00 PM.", "https://luma.com/2czukysp", "8.7/10", "Sign up now"),
        card("RecSys in Production: Faire x Paramount x Anyscale", "5:30 PM - 8:30 PM PT; talks start 6:00 PM", "Private address, San Francisco", "Anyscale, Faire, and Paramount", "ML infrastructure leaders explain how production recommendation systems combine classical rankers, two-tower deep learning, embeddings, LLM workloads, and emerging personal agents.", "113 visible attendees, named senior ML practitioners from Faire and Paramount, and Anyscale's Ray ecosystem create a strong production-ML room.", "Event full; join the waitlist. The exact address is disclosed to accepted attendees.", "https://luma.com/anyscale-x9al", "8.2/10", "Sign up now"),
        card("Legal AI Vibe Lab #7: Agents, Workflows, and the Future of Legal Work", "6:00 PM - 10:00 PM PT; demos start 7:00 PM", "Private address, West Portal", "Legal AI Vibe Lab at Vibe House", "Legal operators and AI builders run live demos, feedback sessions, and workflow teardowns across research, contract and invoice review, discovery, legal operations, risk, and human supervision.", "54 visible attendees, a deliberately capped approval-only format, recurring operator community, and no-vendor-theater rule create a credible applied-agent room with concrete work to compare.", "Event full; join the waitlist. The exact address is disclosed to accepted attendees.", "https://luma.com/legal-ai", "7.7/10", "Consider"),
      ],
    },
    {
      date: "Thursday, December 17",
      verdict: "Agent-harness engineering leads a sold-out swarm dinner and hands-on building",
      note: "Ramp has the strongest prepared program on execution loops, durable state, context, tools, and isolated sandboxes. Afore remains visible for its exceptional but sold-out swarm room, while Imbue offers the accessible hands-on alternative.",
      events: [
        card("Ramp AI Eng Meetup #1: Harnesses", "6:30 PM - 9:00 PM PT; talks start 7:00 PM", "Private Financial District address", "Ramp Events", "Ramp launches its SF AI engineering series with short technical talks and lightning demos on agent execution loops, durable state, context management, tool dispatch, and isolated cloud environments.", "Former Segment CTO and former Codex engineer Calvin French-Owen joins Ramp's agent-harness engineer Alexander Osmonov in a deliberately small, approval-screened practitioner room.", "Registration is open with approval. The exact address is disclosed to confirmed guests.", "https://luma.com/ramp-harnesses", "8.5/10", "Sign up now"),
        card("Agent Swarm Dinner @ Afore", "6:00 PM - 8:00 PM PT", "Afore, 680 2nd St", "Afore Events", "A tightly curated dinner examines orchestration, emergent behavior, cost efficiency, and reliability as agent systems move from single workflows to coordinated swarms.", "18 visible attendees against a stated 15-person format, a sharply scoped frontier-agent topic, and an approval-screened researcher and builder audience create exceptional small-room signal.", "Sold out and no longer taking registrations. Keep it visible for room-quality signal and monitor the page only for a reopening.", "https://luma.com/qd1jc0an", "8.3/10", "Sign up now"),
        card("Maker Mash-up Night with Imbue Studio", "6:00 PM - 10:00 PM PT", "Imbue, 292 Ivy St", "Imbue Events", "Attendees pair up to build small projects with Imbue's open agent ecosystem, work through a structured maker session, and close with demos.", "47 visible attendees, a first-party AI research-and-tools host, hands-on pairing, guided onboarding, and a ship-and-demo format provide unusually strong applied signal.", "Registration is open, and the live room is comfortably above the normal attendance floor.", "https://luma.com/yb3589nm", "7.7/10", "Consider"),
      ],
    },
    {
      date: "Friday, December 18",
      verdict: "Robotics demos lift a holiday social above the day's thin field",
      note: "Mission Robotics is still a holiday party, but live work from Degrees of Freedom members and hackathon teams gives it enough physical-AI substance to clear the Consider floor.",
      events: [
        card("Ugly Sweater Robot Holiday Party", "6:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics", "Robotics builders, Degrees of Freedom members, and hackathon teams gather around live robot demos and year-end project showcases.", "84 visible attendees, a dedicated robotics venue, a recurring embodied-AI community, and actual hardware demos create credible room signal beneath the social format.", "Registration is open with approval. The exact address is disclosed to accepted attendees, and the listing does not publish an end time.", "https://luma.com/mission-ugly-sweater", "6.7/10", "Consider"),
      ],
    },
    {
      date: "Saturday, December 19",
      verdict: "A substantive robot-foundation-model reading club starts an hour too early",
      note: "The content is unusually strong for a weekend research circle, but the 2:00 PM start is outside the preferred weekend window. It stays visible only as the day's marginal best available option.",
      events: [
        card("Robotics & World Models Reading Club 42: Spatial Intelligence for Robot Foundation Models", "2:00 PM - 5:00 PM PT; keynote starts 2:30 PM", "Private address, San Francisco", "Saturday Robotics and Junfan Zhu", "Haoquan Fang of Stanford SVL and NVIDIA presents spatial intelligence for robot foundation models through MolmoAct, MolmoAct2, and SAM2Act, followed by Q&A and a paper roundtable.", "47 visible attendees, a named Stanford and NVIDIA researcher, concrete model families, and a recurring research-first format provide strong physical-AI substance.", "Registration is open. The 2:00 PM start is an hour earlier than the preferred weekend window, so this is listed only as the day's best available option.", "https://luma.com/mt349nb5", "6.4/10", "Not recommended - best available"),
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
      verdict: "A grassroots infrastructure workshop is the day's marginal best option",
      note: "Noisebridge offers an open lesson, demo, and troubleshooting format for software infrastructure, but the recurring workshop has no fixed advanced agenda or visible attendance.",
      events: [
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though the agenda and attendance are intentionally loose.", "Free recurring workshop. Attendance is hidden and topic depth depends on the people who show up that week, so this is the day's marginal best available option.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqbcc/", "6.2/10", "Not recommended - best available"),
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
      verdict: "A community potluck is the marginal Christmas Day option",
      note: "The listing has no technical program or visible attendance, but it is the only SF tech-community gathering found for Christmas Day and is framed around a shared potluck rather than pitches or founder networking.",
      events: [
        card("Christmas Dinner", "5:30 PM PT; end time not published", "Entertainment Lounge, 185 Channel St", "Independent SF tech-community hosts", "A Christmas Day potluck brings local tech-community members together over a shared dinner; hosts provide salmon and lechon while guests bring an appetizer, side, or dessert.", "An in-person SF listing and a communal, non-pitch format provide a small amount of room signal, but there is no technical agenda, organizer reputation, or published attendance to evaluate.", "Currently waitlist-only. Registration details are available through the event mirror, which links to the original Luma RSVP; treat this only as a marginal holiday-community option, not an AI recommendation.", "https://not-luma.com/dinners/sf/jww7XHy1ehkPJywQOcC4", "5.1/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Saturday, December 26",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Sunday, December 27",
      verdict: "A tiny weekly demo dinner is the marginal late-window option",
      note: "Accelr8 is far below the normal attendance floor and its hacker-house audience may skew founder-heavy, but the evening requires concrete five-minute demos rather than generic networking. It is visible only as the day's best in-scope option.",
      events: [
        card("Accelr8 Dinner + Demo Night", "7:00 PM - 9:00 PM PT", "Private hacker house, San Francisco", "ACCELR8 Hacker House", "Participants share five-minute demos of a personal site, new app, hobby project, or the week's technical progress after a home-cooked dinner.", "Five visible attendees and a founder-oriented host make this a weak room-quality bet; the recurring demo-first format at least expects attendees to show real work.", "Registration is open with approval. Treat this as a marginal best-available option, not a recommendation; the exact address is disclosed to accepted guests.", "https://luma.com/accelr8-0zf3", "5.8/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, December 28",
      verdict: "A concrete Arduino-audio workshop leads a grassroots infrastructure night",
      note: "The Mozzi session has the sharper prepared brief and hands-on hardware depth. The parallel software-infrastructure workshop is broader and more dependent on whoever attends that week.",
      events: [
        card("Mozzi on Arduino (Circuit Hacking Mondays)", "7:30 PM - 9:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and Noah Glaser", "A hands-on workshop introduces the Mozzi audio library on Arduino and ESP32, builds a simple transistor-amplifier and speaker circuit, and runs example sketches for DIY effects pedals and synth modules.", "A specific electronics-and-code agenda, working circuit, documented open-source library, and Noisebridge's long-running hacker community provide credible grassroots technical signal despite hidden attendance.", "Free weekly workshop. Bring a laptop if you want to work through the Arduino IDE examples; attendance is not published.", "https://www.meetup.com/noisebridge/events/sdxbcvyjcqblc/", "6.6/10", "Consider"),
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though the agenda and attendance are intentionally loose.", "Free recurring workshop. Attendance is hidden and topic depth depends on the people who show up that week, so this remains a marginal best-available option.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqblc/", "6.2/10", "Not recommended - best available"),
      ],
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
