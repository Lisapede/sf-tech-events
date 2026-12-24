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
  checkedAt: "December 24, 2026 at 8:50 AM PT",
  updatedAt: "December 24, 2026",
  windowLabel: "December 24, 2026 → January 7, 2027",
  featured: [
    {
      title: "Bay Area Frontier Research Club #36: Autonomous AI Research",
      date: "Wed, Jan 6",
      recommendation: "Sign up now",
      summary: "Request approval for dinner at SignalFire. Researchers from Meta and Patronus AI will discuss how to measure whether agents can conduct AI research end to end.",
      link: "https://luma.com/the-jqj5",
    },
    {
      title: "Retro Gaming with Voice AI",
      date: "Wed, Jan 6",
      recommendation: "Sign up now",
      summary: "Bring a laptop to Deepgram and build a game that takes spoken commands, updates its world with an LLM and talks back. Registration is open.",
      link: "https://luma.com/r2wpqpe0",
    },
    {
      title: "The Ageless Brain with Dr. David Eagleman",
      date: "Tue, Jan 5",
      recommendation: "Consider",
      summary: "David Eagleman discusses brain plasticity and AI at W San Francisco. Arrive at 5 PM for the 6 PM conversation. The private dinner requires a separate ticket.",
      link: "https://luma.com/theagelessbrain",
    },
  ],
  days: [
    {
      date: "Thursday, December 24",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Friday, December 25",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Saturday, December 26",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Sunday, December 27",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Monday, December 28",
      verdict: "Consider a working session on formal verification",
      note: "Bring a claim you want to prove or a Lean project that needs a second pair of eyes.",
      events: [
        card("SF Lean Group", "7:00–9:00 PM PT", "Mox, 1680 Mission St", "SF Lean Group", "A short talk leads into discussion and group work with the Lean proof assistant. Ask how people check the proofs their coding agents generate.", "The group brings software engineers and researchers together. Past sessions covered systems programming and formal proofs in biology. Attendance is hidden.", "The group posts a weekly Monday schedule. Confirm the holiday session and get the door code in Discord. The main discussion lasts about an hour.", "https://sflean.group/", "6.8/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, December 29",
      verdict: "A short visit to the Mission’s hackerspace",
      note: "This half-hour meeting is most useful if you want to find a local hardware or software project to join.",
      events: [
        card("Noisebridge Hackerspace Meeting", "7:00–7:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Members discuss proposals, volunteer needs and decisions about the shared workshop. Bring a question about a project or working group.", "The hackerspace has an active engineering community. The agenda focuses on running the space, and the meeting has no public headcount.", "Free and open to visitors. The city calendar lists December 29 from the regular Tuesday schedule. Confirm with Noisebridge before traveling.", "https://www.securitycalendar.com/san-francisco-ca.html#:~:text=Tue%2C%20Dec%2029%2C%202026", "5.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Wednesday, December 30",
      verdict: "A hands-on lab for motion tracking and sensors",
      note: "Kinetech brings hardware and software into a dance studio. Go if you want to see how a prototype responds to human movement.",
      events: [
        card("Dance & Tech Open Lab", "7:00 PM PT", "Kinetech Arts studio, San Francisco", "Kinetech Arts", "Dancers and engineers test motion capture, wearable sensors and projections that respond to movement in real time.", "Kinetech has hosted more than 125 labs. The weekly program gives hardware builders a chance to test with performers. Attendance is hidden.", "The organizer lists Wednesdays at 7 PM. Confirm the December 30 session and studio address before going.", "https://kinetech.org/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Thursday, December 31",
      verdict: "Robots on the runway for New Year’s Eve",
      note: "The planned show brings robotics teams and their machines together. The organizer is collecting interest for a separate guest list.",
      events: [
        card("2027 NYE Robotics Show & Live Stream", "9:00 PM PT (proposed general admission)", "San Francisco, venue pending", "SF Society and Robert the Robot", "The proposed program includes a robot runway, photo sessions and a midnight countdown with Robert the Robot.", "The organizers list Unitree and AGIBOT among the robotics groups. The emphasis is on the party, and the 637 signups include stream viewers and prospective partners.", "Interest list only. In-person admission requires a separate invitation. Wait for the venue, schedule and guest list to be confirmed.", "https://luma.com/sfsociety-robot-party", "6.1/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, January 1",
      verdict: "A first-Friday security meetup",
      note: "San Francisco’s 2600 group offers an informal place to compare notes with people who work on systems and security.",
      events: [
        card("San Francisco 2600 Meeting", "6:00 PM PT", "4 Embarcadero Center, ground floor by the information kiosk", "2600 San Francisco", "Bring a systems or security question to an open conversation with the local hacker community.", "2600 publishes a long-running first-Friday schedule. Attendance is hidden and the topic depends on who comes.", "Free. The monthly schedule falls on New Year’s Day. Confirm holiday access to the meeting point before leaving.", "https://www.2600.com/meetings/", "6.0/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Saturday, January 2",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Sunday, January 3",
      verdict: "A quiet evening to work on a prototype",
      note: "The Commons sets aside 95 minutes to build, then gives everyone a chance to share progress.",
      events: [
        card("Builders Night", "6:30–9:00 PM PT", "The Commons, 540 Laguna St", "The Commons and Rally SF", "Bring a software, hardware or research project. The closing round gives you time to show a result or ask for help with a specific problem.", "Rally’s AI community and the project format give the evening a technical focus, though the group also welcomes creative work.", "Registration is open. This new listing showed one person going when first spotted on December 20 and still shows one. Check the turnout before making the trip.", "https://luma.com/the-cvw3", "5.8/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, January 4",
      verdict: "Consider a technical Monday at Mox",
      note: "The first Monday of the year is a chance to compare approaches to AI-assisted coding with people who work on formal verification.",
      events: [
        card("SF Lean Group", "7:00–9:00 PM PT", "Mox, 1680 Mission St", "SF Lean Group", "Work through a proof or programming problem with other Lean users after the group’s weekly talk and discussion.", "The community spans computer science, math and engineering. Recent speakers have presented their own systems and research. Attendance is hidden.", "The organizer lists Mondays at 7 PM. Check Discord for the January 4 topic, door code and any schedule changes. Allow one to two hours.", "https://sflean.group/", "6.8/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, January 5",
      verdict: "Consider Eagleman’s talk or the AI safety waitlist",
      note: "Eagleman starts at 6 PM. The overlapping session at Mox asks AI Safety SF members to develop projects together.",
      events: [
        card("The Ageless Brain with Dr. David Eagleman", "5:00 PM arrival, 6:00 PM talk PT", "W San Francisco, 181 3rd St", "Silicon Zombies", "Stanford neuroscientist David Eagleman explores how the brain adapts to new sensory inputs and what distinguishes human cognition from AI.", "152 people are listed. The speaker brings expertise in neural interfaces, though the conversation also covers longevity.", "General admission registration is open. The private dinner at 7:30 PM requires its own ticket and host approval.", "https://luma.com/theagelessbrain", "7.5/10", "Consider"),
        card("Project-a-thon: Short Timelines", "6:30–8:30 PM PT", "Mox, 1680 Mission St", "AI Safety San Francisco", "Members compare forecasts for rapid AI progress and propose projects that could reduce catastrophic risks on short timelines.", "86 people are listed. A reading requirement gives participants a shared starting point for evaluating possible projects.", "Full. Join the waitlist if you’re an AI Safety SF member working on catastrophic risk. Read at least one linked piece beforehand.", "https://luma.com/aisafety-iq97", "7.2/10", "Consider"),
      ],
    },
    {
      date: "Wednesday, January 6",
      verdict: "Sign up now for AI research or voice prototyping",
      note: "Choose the research dinner for a discussion of agent evaluations or Deepgram for an evening of building and testing. The programs overlap.",
      events: [
        card("Bay Area Frontier Research Club #36: Autonomous AI Research", "5:30–8:30 PM PT", "SignalFire, San Francisco", "The Frontier Syndicate", "Researchers from Meta Superintelligence Labs and Patronus AI examine how well agents can run research experiments and how to evaluate their results.", "92 people are listed. The hosts send papers ahead of time and reserve most of the technical session for discussion with researchers and engineers.", "Host approval required. A light dinner starts at 5:30 PM and talks begin at 6:30 PM. Approved guests receive the address and reading material.", "https://luma.com/the-jqj5", "9.2/10", "Sign up now"),
        card("Retro Gaming with Voice AI", "6:00–9:00 PM PT", "Deepgram Event Hub, 505 Howard St, Suite 100", "Deepgram Developer Relations", "Build a voice-controlled text adventure using speech recognition, an LLM game master and speech synthesis. Demo it to other participants.", "270 people are listed. Deepgram’s developer team hosts a working session where you can compare how other teams handle voice input and game state.", "Registration is open. Bring a laptop for the build and demo.", "https://luma.com/r2wpqpe0", "8.3/10", "Sign up now"),
      ],
    },
    {
      date: "Thursday, January 7",
      verdict: "Consider live agent demos in the Mission",
      note: "The automation meetup has the more technical program. Emergent’s evening for women in AI has a waitlist and a short product demo.",
      events: [
        card("AI Automation Agency Meetup", "7:30–9:00 PM PT", "AI Start Academy, 1769 15th St", "AI START Academy", "Builders run their agents and automations live. The audience can question how each workflow handles a real client task and where it still needs work.", "45 people are listed. The live demos give engineers a chance to inspect the implementation, though many examples come from a business workshop.", "Free registration is open for the in-person demo session. The separate workshop starts at 6 PM.", "https://luma.com/cqxyhby2", "6.9/10", "Consider"),
        card("DIY Bracelet & Stress Ball Night for Women in AI", "6:00–7:45 PM PT", "San Francisco, address shared upon confirmation", "Emergent", "Emergent hosts a short product demo followed by a craft night for women working in AI and tech.", "The AI app company has 72 people listed. Most of the evening is set aside for crafts and conversation.", "Full. Join the waitlist for a place. The host shares the address with confirmed guests.", "https://luma.com/emergent-3009", "5.7/10", "Not recommended - best available"),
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
