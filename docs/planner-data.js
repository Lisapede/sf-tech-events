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
  checkedAt: "December 28, 2026 at 6:50 AM PT",
  updatedAt: "December 28, 2026",
  windowLabel: "December 28, 2026 → January 11, 2027",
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
      title: "Browserbase and exe Developer Meetup",
      date: "Mon, Jan 11",
      recommendation: "Consider",
      summary: "Join the waitlist for a 6 PM developer meetup in San Francisco. Browserbase’s Paul Klein will discuss why agents struggle with the web. David Crawshaw from exe will also speak.",
      link: "https://luma.com/exe-8qza",
    },
  ],
  days: [
    {
      date: "Monday, December 28",
      verdict: "Consider a working session on formal verification",
      note: "Check Discord for a holiday update before bringing a Lean project to Mox.",
      events: [
        card("SF Lean Group", "7:00 PM PT (1–2 hours)", "Mox, 1680 Mission St", "SF Lean Group", "A short talk leads into discussion and group work with the Lean proof assistant. Ask how people check the proofs their coding agents generate.", "The group brings software engineers and researchers together. Past sessions covered systems programming and formal proofs in biology. Attendance is hidden.", "The group posts a weekly Monday schedule. Confirm the holiday session and get the door code in Discord. The main discussion lasts about an hour.", "https://sflean.group/", "6.8/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, December 29",
      verdict: "A short visit to the Mission’s hackerspace",
      note: "This community meeting is most useful if you want to find a local hardware or software project to join.",
      events: [
        card("Noisebridge Hackerspace Meeting", "7:00 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Members discuss proposals, volunteer needs and decisions about the shared workshop. Bring a question about a project or working group.", "The hackerspace has an active engineering community. The agenda focuses on running the space, and the meeting has no public headcount.", "Free and open to visitors. The city calendar lists December 29 from the regular Tuesday schedule. Confirm with Noisebridge before traveling.", "https://www.securitycalendar.com/san-francisco-ca.html#:~:text=Tue%2C%20Dec%2029%2C%202026", "5.2/10", "Not recommended - best available"),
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
      note: "Request early access for the 8 PM robot runway. General admission starts an hour later.",
      events: [
        card("SF NYE Robot Show (In-Person)", "7:00 PM early entry, 8:00 PM runway, 9:00 PM party PT", "Paname SF, 523 Broadway", "SF Social Clubs and Robert the Robot", "The hosts are bringing humanoid robots and their teams to a runway show. Early entry gives you a chance to see the machines up close.", "The program features Robert the Robot and local robotics teams. The in-person count is hidden and most of the evening is a party.", "The 7 PM tickets require approval and include the runway show. The 9 PM party starts after the runway show. Confirm the tentative schedule when booking.", "https://luma.com/f9gnh8jw", "6.3/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, January 1",
      verdict: "A first-Friday security meetup",
      note: "San Francisco’s 2600 group offers an informal place to compare notes with people who work on systems and security.",
      events: [
        card("San Francisco 2600 Meeting", "6:00 PM PT", "4 Embarcadero Center, ground floor by the information kiosk", "2600 San Francisco", "Bring a systems or security question to an open conversation with the local hacker community.", "2600 publishes a long-running first-Friday schedule. Attendance is hidden and the topic depends on who comes.", "Free. The city calendar lists January 1 from the monthly schedule. Confirm the holiday meeting and building access before going.", "https://www.2600.com/meetings/", "6.0/10", "Not recommended - best available"),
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
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Monday, January 4",
      verdict: "Consider a technical Monday at Mox",
      note: "Confirm the first Monday session in Discord. Bring an example of AI-generated code you want to verify.",
      events: [
        card("SF Lean Group", "7:00 PM PT (1–2 hours)", "Mox, 1680 Mission St", "SF Lean Group", "Work through a proof or programming problem with other Lean users after the group’s weekly talk and discussion.", "The community spans computer science, math and engineering. Recent speakers have presented their own systems and research. Attendance is hidden.", "The organizer lists Mondays at 7 PM. Check Discord for the January 4 topic, door code and any schedule changes. Allow one to two hours.", "https://sflean.group/", "6.8/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, January 5",
      verdict: "Consider Eagleman’s talk or the AI safety waitlist",
      note: "Eagleman starts at 6 PM. The overlapping session at Mox asks AI Safety SF members to develop projects together.",
      events: [
        card("The Ageless Brain with Dr. David Eagleman", "5:00 PM arrival, 6:00 PM talk PT", "W San Francisco, 181 3rd St", "Silicon Zombies", "Stanford neuroscientist David Eagleman explores how the brain adapts to new sensory inputs and what distinguishes human cognition from AI.", "180 people are listed. The speaker brings expertise in neural interfaces, though the conversation also covers longevity.", "General admission registration is open. The private dinner at 7:30 PM requires its own ticket and host approval.", "https://luma.com/theagelessbrain", "7.5/10", "Consider"),
        card("Project-a-thon: Short Timelines", "6:30–8:30 PM PT", "Mox, 1680 Mission St", "AI Safety San Francisco", "Members compare forecasts for rapid AI progress and propose projects that could reduce catastrophic risks on short timelines.", "85 people are listed. A reading requirement gives participants a shared starting point for evaluating possible projects.", "Full. Join the waitlist if you’re an AI Safety SF member working on catastrophic risk. Read at least one linked piece beforehand.", "https://luma.com/aisafety-iq97", "7.2/10", "Consider"),
      ],
    },
    {
      date: "Wednesday, January 6",
      verdict: "Sign up now for AI research or voice prototyping",
      note: "The three programs overlap. Choose the research dinner for agent evaluations, Deepgram for voice prototyping or AWS for deployment demos.",
      events: [
        card("Bay Area Frontier Research Club #36: Autonomous AI Research", "5:30–8:30 PM PT", "SignalFire, San Francisco", "The Frontier Syndicate", "Researchers from Meta Superintelligence Labs and Patronus AI examine how well agents can run research experiments and how to evaluate their results.", "A recent Luma count showed 110 guests. Jiacheng Zhu will present Mini-Frontier-Lab, a test of research agents across 29 tasks. Ask Mariya Vasileva how her team checks the agents’ work.", "Host approval required. A light dinner starts at 5:30 PM and talks begin at 6:30 PM. Approved guests receive the address and reading material.", "https://luma.com/the-jqj5", "9.2/10", "Sign up now"),
        card("Retro Gaming with Voice AI", "6:00–9:00 PM PT", "Deepgram Event Hub, 505 Howard St, Suite 100", "Deepgram Developer Relations", "Build a voice-controlled text adventure using speech recognition, an LLM game master and speech synthesis. Demo it to other participants.", "361 people are listed. Deepgram’s developer team hosts a working session where you can compare how other teams handle voice input and game state.", "Registration is open. Bring a laptop for the build and demo.", "https://luma.com/r2wpqpe0", "8.3/10", "Sign up now"),
        card("Code, Control & Compliance with monolayer and AWS", "5:00–8:00 PM PT", "AWS Builder Loft, San Francisco", "monolayer and AWS", "Watch five to seven teams demonstrate how they deploy AI in private cloud networks and control where sensitive data goes. Try the tools at the demo stations.", "The hosts expect 100 technical leaders, architects and builders. They list no public headcount. Ask the teams about deployments that failed and how they diagnosed them.", "AWS lists this as a public event. Check availability with the host. Doors open at 5 PM, remarks start at 5:45 PM and demos begin at 6 PM.", "https://builder.aws.com/connect/event/a27785cd-9d06-3c94-9216-d1f738c29c8d", "8.0/10", "Consider"),
      ],
    },
    {
      date: "Thursday, January 7",
      verdict: "Join the waitlist for live agent demos in the Mission",
      note: "Both events are full. Prioritize the live demos if you want to question builders about how their agents handle real tasks.",
      events: [
        card("AI Automation Agency Meetup", "7:30–9:00 PM PT", "AI Start Academy, 1769 15th St", "AI START Academy", "Builders run their agents and automations live. The audience can question how each workflow handles a real client task and where it still needs work.", "60 people are listed. The live demos give engineers a chance to inspect the implementation, though many examples come from a business workshop.", "Full. Join the waitlist for the in-person demos. The separate workshop starts at 6 PM.", "https://luma.com/cqxyhby2", "6.9/10", "Consider"),
        card("DIY Bracelet & Stress Ball Night for Women in AI", "6:00–7:45 PM PT", "San Francisco, address shared upon confirmation", "Emergent", "Emergent hosts a short product demo followed by a craft night for women working in AI and tech.", "The AI app company has 97 people listed. Most of the evening is set aside for crafts and conversation.", "Full. Join the waitlist for a place. The host shares the address with confirmed guests.", "https://luma.com/emergent-3009", "5.7/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, January 8",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Saturday, January 9",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Sunday, January 10",
      verdict: "Consider the scientific AI forum if invited",
      note: "The researcher roundtables are the best fit for a discussion of how biology teams test models and decide which tools to adopt.",
      events: [
        card("The Scientific AI Forum: From Biological Models to Research Practice", "5:00–9:00 PM PT", "The Pearl, 601 19th St", "Nebius", "Ask researchers where AI models fail in biological experiments and what evidence would persuade them to adopt a new tool.", "Nebius brings together scientists and enterprise AI teams for moderated roundtables and a discussion of R&D workflows. Attendance is hidden.", "Invitation only. The event guide links to registration, but availability is unverified. Confirm your invitation with Nebius before going.", "https://confs.ai/events/sf/the-scientific-ai-forum-from-biological-models-to-research-practice-jan-2027", "7.8/10", "Consider"),
      ],
    },
    {
      date: "Monday, January 11",
      verdict: "Join the developer waitlist and request a salon seat",
      note: "Both start at 6 PM. Choose Browserbase and exe for agent infrastructure or the salon for live demos of personal AI products.",
      events: [
        card("Browserbase and exe Developer Meetup", "6:00–9:00 PM PT", "San Francisco, address shared upon registration", "exe.dev", "Browserbase’s Paul Klein explains why websites are hard for agents to navigate. Ask how his team tests browser tasks when the underlying page changes.", "219 people are listed. The short talks and Q&A with Klein and exe’s David Crawshaw should draw engineers building tools for agents.", "Full. Join the waitlist and wait for a confirmed place before going.", "https://luma.com/exe-8qza", "8.8/10", "Consider"),
        card("AI in Action: Post-CES Salon on AI Hardware, Personal AI Agents & the Trust Gap", "6:00–9:30 PM PT", "San Francisco, address shared upon approval", "ShineGlobal and Walnut AI", "Watch product teams demo AI hardware and personal agents. Ask what happens when a user revokes an agent’s access midway through a task.", "The panel pairs a hardware founder with a former product manager from Walnut AI. Ask the demo teams how they test privacy controls. Attendance is hidden.", "Host approval required. Apply on Luma. The panel starts at 6:35 PM and live demos begin at 7:20 PM.", "https://luma.com/kfn06u6v", "7.6/10", "Consider"),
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
