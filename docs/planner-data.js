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
  checkedAt: "December 7, 2026 at 4:57 AM PT",
  updatedAt: "December 7, 2026",
  windowLabel: "December 7, 2026 → December 21, 2026",
  featured: [
    {
      title: "Agentic AI in the Wild: Software Factory Engineering",
      date: "Tue, Dec 8",
      recommendation: "Sign up now",
      summary: "GitHub Next, NVIDIA, Qodo, and Bright Data engineers cover agent harnesses, verification, evals, and production trust.",
      link: "https://luma.com/mobsaf60",
    },
    {
      title: "Demo Night @ WorkOS (December)",
      date: "Mon, Dec 7",
      recommendation: "Sign up now",
      summary: "A 400-person builder room runs live demos only, with explicit bans on slides and company pitches; the waitlist is open.",
      link: "https://luma.com/demo-night-dec2026",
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
      date: "Monday, December 7",
      verdict: "Pitch-free demos lead a strong applied-AI alternative",
      note: "WorkOS is the clear room-quality pick, although it is now full and waitlist-only. EliseAI and TypeSafe AI offer the more focused technical discussion on evaluating a small multimodal model against larger systems.",
      events: [
        card("Demo Night @ WorkOS (December)", "5:30 PM - 8:00 PM PT", "WorkOS, 660 Market St", "WorkOS Events", "Builders show side projects, internal tools, open-source work, and startups through live demos, then get feedback from a room structured around shipping rather than pitching.", "400 visible attendees, a first-party WorkOS host and venue, and live-demos-only rules with no slides or company pitches create an exceptional builder room.", "Event full; join the waitlist. Demo submissions use the separate form linked from the event page.", "https://luma.com/demo-night-dec2026", "8.9/10", "Sign up now"),
        card("Building with Jev: Applied AI at EliseAI & TypeSafe AI", "6:00 PM - 8:30 PM PT; panel starts 6:30 PM", "Private address, China Basin", "EliseAI and TypeSafe AI", "EliseAI's research team explains how it tested Jev's image mode on appliance serial plates, compared it with larger models, and tuned thresholds around accuracy, speed, and cost.", "Named product, research, and model-company speakers, a technical deep dive, and production maintenance data provide strong signal despite hidden attendance.", "Registration requires approval. The event is at Andreessen Horowitz's SF office; the exact address is disclosed to accepted attendees.", "https://luma.com/ach582pi", "8.3/10", "Sign up now"),
      ],
    },
    {
      date: "Tuesday, December 8",
      verdict: "Software factories and persistent agents make the strongest night in the window",
      note: "Qodo's practitioner panel leads on engineering rigor. LangChain adds a founder-and-research room for persistent agents, while Daytona offers the most implementation-heavy mix of sandboxes, traces, evals, and agent infrastructure.",
      events: [
        card("Agentic AI in the Wild: Software Factory Engineering", "5:00 PM - 9:00 PM PT", "Bright Data, 625 2nd St", "Qodo, Bright Data, NVIDIA, and MCP Community", "GitHub Next, NVIDIA NeMoClaw, Qodo, and Bright Data engineers examine agent harnesses, code verification, trusted data, evals, and the controls needed to turn autonomous coding into dependable software production.", "Named engineers from GitHub Next and NVIDIA, a no-sales-pitches policy, and a four-hour first-party infrastructure program create the highest-signal practitioner room in the window.", "Registration is open with approval. The program begins at the earliest acceptable weekday time.", "https://luma.com/mobsaf60", "9.1/10", "Sign up now"),
        card("LangChain Presents: Engineering Persistent Agents", "6:00 PM - 9:00 PM PT", "Exploratorium, Pier 15", "LangChain", "Harrison Chase and LangChain Labs discuss agents that operate across long time horizons, retain context, survive interruptions, and remain governable as they take on persistent work.", "A first-party LangChain program, the framework's founding team, a substantive persistent-agent theme, and the Exploratorium venue create a strong technical room.", "Registration is open with approval. Capacity and visible attendance are not published.", "https://luma.com/213ppkvj", "8.9/10", "Sign up now"),
        card("Daytona AI Builders SF - December 2026", "5:30 PM - 8:00 PM PT", "Private address, San Francisco", "Daytona", "Talks cover sandbox boundaries for agents, Brex's trace-to-eval loop, Langfuse observability, and the infrastructure required to run and debug autonomous coding systems.", "522 visible attendees, concrete production talks, and a first-party agent-sandbox host create a large but technically credible builder room.", "Registration is open with approval. The exact venue is disclosed to accepted attendees.", "https://luma.com/ai-builders-sf-dec", "8.8/10", "Sign up now"),
      ],
    },
    {
      date: "Wednesday, December 9",
      verdict: "Agent interfaces lead two hands-on and physical-AI alternatives",
      note: "TinyFish, Vercel, Merge, Salesforce, and DeepEval offer the strongest program on designing products for agent users. The robot-learning room is closed, while the Codex video jam is sold out; both remain visible because their technical signal is still useful.",
      events: [
        card("How to build products agents want?", "6:30 PM - 9:00 PM PT", "Entrepreneurs First, 501 Folsom St", "TinyFish Events, LSquare, and DeepEval", "Engineers and product leaders from Vercel, Merge, TinyFish, and Salesforce cover MCP design, agent-facing interfaces, production agent evals, and the engineering choices behind tools that agents can use reliably.", "Four named practitioner talks, concrete MCP and eval topics, and partners with real agent infrastructure create a high-signal room despite hidden attendance.", "Registration is open with approval. Pizza and doors are at 6:30 PM; talks begin at 7:00 PM.", "https://luma.com/zfo2h3w6", "8.7/10", "Sign up now"),
        card("Codex Community Hack Night - Video Generation Jam", "6:00 PM - 9:30 PM PT; build sprint starts 6:30 PM", "Private address, Yerba Buena", "HackerSquad, Pollo Community, and Amplitude Community", "Participants use Codex to turn an idea into a creative brief, script, and shot plan, then build a short brand video before an end-of-night screening and audience vote.", "129 visible attendees, a reputable builder community, a 90-minute hands-on sprint, and a concrete premiere format provide credible applied-AI signal.", "Sold out. The venue is disclosed to confirmed attendees, and the event is accessible to mixed technical and creative backgrounds.", "https://luma.com/video-generation-jam-with-codex-1", "7.8/10", "Consider"),
        card("Robot Learning #03: Simulation vs Reality & Robot Data Engine", "5:00 PM - 8:30 PM PT", "Bright Data, 625 2nd St", "Bright Data and HackerSquad", "Short demos and a practitioner panel examine simulated, real-world, and demonstration data for VLAs and world models, transfer gaps, task-relevant evals, and feedback loops from deployment failures into training.", "A private Bright Data and HackerSquad room, a sharply technical physical-AI scope, and a researcher-and-ML-engineer audience provide credible signal despite hidden attendance.", "Registration is closed. The host page says the event is not currently accepting registrations; contact the host or subscribe for updates.", "https://luma.com/robot-learning-data-engine-dec9-2026", "7.6/10", "Consider"),
      ],
    },
    {
      date: "Thursday, December 10",
      verdict: "Inference systems and databases anchor a technical infrastructure night",
      note: "vLLM and AMD offer the deepest systems program. PlanetScale adds a mature database community with deployed infrastructure stories, while CoralBricks is a smaller focused option on fast open models in CI.",
      events: [
        card("vLLM x AMD Meetup: Agentic Inference", "6:00 PM - 9:00 PM PT", "Private address, San Francisco", "vLLM and AMD", "Engineers cover unified memory and bandwidth for agentic inference, monokernel execution, and running MiniMax M3.1 Flash on AMD MI355X infrastructure.", "A first-party vLLM and AMD room with concrete model-serving and GPU-systems talks creates unusually strong inference-engineering signal.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/vllm-r0zt", "8.7/10", "Sign up now"),
        card("THE SF DATABASE MEETUP: December", "5:30 PM - 9:00 PM PT", "PlanetScale, 108 Natoma St", "PlanetScale", "Database builders from git.cafe, Supermemory, and the PlanetScale ecosystem present infrastructure work and production lessons in a room centered on modern data systems.", "A first-party PlanetScale venue, named database and memory-system builders, and a recurring practitioner community provide strong room quality.", "Registration is open with approval. The agenda still includes one speaker slot marked to be announced.", "https://luma.com/planet-dhx0", "8.2/10", "Sign up now"),
        card("Tech talk - Fast Inference in CI", "5:30 PM - 7:30 PM PT", "Pacific Foundations, 142 Minna St", "CoralBricks", "A focused technical talk examines running fast open models in CI/CD workflows, balancing inference speed, cost, and quality before an open practitioner discussion.", "72 visible attendees, a concrete developer-infrastructure topic, and approval gating create a credible focused room, though the speaker detail is thinner than the night's leaders.", "Registration is open with approval. The host also plans to add remote viewing links, but this card is for the in-person San Francisco room.", "https://luma.com/5daw1diy", "7.3/10", "Consider"),
      ],
    },
    {
      date: "Friday, December 11",
      verdict: "Durable agent demos make the clear after-work room",
      note: "HackerSquad's evening program turns a daytime build event into concrete finalist demos and a practitioner panel on production reliability, recovery, idempotency, and human approval.",
      events: [
        card("AI Reliability & AI Teams in the Enterprise", "5:00 PM - 8:00 PM PT; demos start 5:30 PM", "AWS Builder Loft, 525 Market St", "HackerSquad", "Finalists from Durable Agents Hack Day demo systems that recover from failures, wait for human approval, and resume interrupted work, followed by a panel on moving agents into production.", "A first-party AWS venue, live finalist demos, and a sharply scoped panel on retries, duplicate actions, durable workflows, and human control create strong enterprise-agent signal.", "Registration is open. The evening program is available without participating in the daytime hackathon.", "https://luma.com/durable-agents-panel", "8.2/10", "Sign up now"),
      ],
    },
    {
      date: "Saturday, December 12",
      verdict: "Two substantive agent build days, but both require an early commitment",
      note: "The rooms have real first-party engineering support and large builder cohorts, but their morning starts are five or more hours before the preferred weekend window. They remain visible only as the day's marginal best-available options.",
      events: [
        card("Anthropic x Microsoft x Durable Intelligence: Swarm Engineering Hackathon", "9:30 AM - 5:30 PM PT; happy hour follows", "Private address, San Francisco", "Durable Intelligence, Anthropic, and Microsoft", "Roughly 200 engineers build multi-agent systems with support from Anthropic's applied AI team and Microsoft AI, then present finalist demos.", "First-party Anthropic and Microsoft engineering support, a substantive swarm-engineering brief, and a demo finish create strong technical signal.", "Registration is open with approval. The 9:30 AM start is five and a half hours before the preferred weekend window, so this is not an evening recommendation.", "https://luma.com/FrontierSwarms", "6.4/10", "Not recommended - best available"),
        card("1Password x Grok Bot Santa's Agenthon", "10:00 AM - 7:00 PM PT", "Private address, San Francisco", "1Password Developers and Grok Bot", "A projected 200 engineers build AI agents over a holiday-themed challenge with 1Password developer tooling, mentor support, demos, and $10,000 in prizes.", "A first-party 1Password developer host, a concrete build format, and a large engineering cohort provide credible signal beneath the seasonal wrapper.", "Registration is open with approval. The 10:00 AM start is five hours before the preferred weekend window, so this is listed only as a marginal best-available option.", "https://luma.com/1password-hra2", "6.3/10", "Not recommended - best available"),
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
        card("E-Discuss SF: Clean Capacity for Large Loads", "6:00 PM - 8:00 PM PT; talk starts 6:30 PM", "9Zero, 350 California St, 4th Floor", "9Zero", "Erin Boyle leads a technical discussion on clean electrical capacity for large loads, an increasingly important infrastructure constraint for data centers and AI compute.", "A named expert, a climate-and-energy technology venue, and a concrete infrastructure problem provide credible technical signal despite hidden attendance.", "Registration is open. The listing does not publish a visible attendee count.", "https://luma.com/du1v3e0d", "6.8/10", "Consider"),
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though the agenda and attendance are intentionally loose.", "Free recurring workshop. Attendance is hidden, and topic depth depends on the people who show up that week.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqbsb/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Tuesday, December 15",
      verdict: "Reinforcement learning and software factories lead a deep technical night",
      note: "Inferact and AI Valley offer the most concentrated research room, though access is tightly curated. Steve Yegge's builder discussion and Sazabi's internal-software-factory meetup are strong, more accessible alternatives.",
      events: [
        card("Inferact (vLLM) RL Christmas Party", "6:30 PM - 9:30 PM PT", "Private rooftop, Union Square", "Inferact, vLLM, and AI Valley", "A curated supper brings reinforcement-learning researchers and engineers together for technical conversation on RL systems, model training, and the infrastructure behind vLLM's ecosystem.", "vLLM creator Woosuk Kwon, a tightly scoped RL audience, and an invite-only research format create exceptional room quality despite the holiday framing.", "Invite-only and capacity-limited; request access through the event page. The exact address is disclosed to accepted guests.", "https://luma.com/aivalley-hncs", "8.7/10", "Sign up now"),
        card("What Stays Human: Decisions Builder Teams Must Make Now", "5:45 PM - 8:30 PM PT", "Private address, SoMa", "SageOx Community", "Steve Yegge and Ajit Banerjee examine which decisions AI-native builder teams should automate, which require human judgment, and how engineering organizations should adapt now.", "Two named veteran engineering leaders, a 70-person cap, and a decision-oriented format create a concentrated senior-builder room.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/q84vyxqw", "8.3/10", "Sign up now"),
        card("SF Software Factory Meetup: December 2026", "5:30 PM - 9:00 PM PT", "Hanwha AI Center, private SF address", "Sazabi", "Engineers from Tembo, Sazabi, Falconer, and Dosu discuss internal software factories, agent-driven development loops, and the systems required to scale AI-assisted engineering.", "58 visible attendees, four named infrastructure teams, and a deliberately technical software-factory theme create strong practitioner signal.", "Registration is open with approval. The exact address is disclosed to accepted attendees.", "https://luma.com/iqahb2ev", "8.1/10", "Sign up now"),
      ],
    },
    {
      date: "Wednesday, December 16",
      verdict: "DSPy practitioners lead a high-signal technical program",
      note: "The DSPy meetup is the clear pick for evals and programmatic language-model systems. Fireworks and LangChain offer a scarce-ticket social alternative whose room quality is stronger than its movie-centered program.",
      events: [
        card("Bay Area DSPy Meetup & Book Launch", "5:00 PM - 8:30 PM PT", "Figma, 760 Market St, 10th Floor", "Drew Breunig and the Bay Area DSPy community", "Practitioners from Every, Berkeley, TypeSafe, and Snowflake cover DSPy optimizers, evals, structured language-model programs, and lessons from production systems.", "158 visible attendees, named expert speakers, a first-party Figma venue, and a dense technical agenda create an excellent practitioner room.", "Registration is open with approval. The program begins at the earliest acceptable weekday time.", "https://luma.com/2czukysp", "8.7/10", "Sign up now"),
        card("Dune: Part Three Pre-Release Screening", "6:00 PM check-in; film starts 6:45 PM PT", "Private screening venue, San Francisco", "Fireworks AI and LangChain", "A small pre-release screening brings the Fireworks AI and LangChain communities together for informal conversation before the film.", "First-party hosts from two leading AI infrastructure communities and scarce capacity provide room signal, but there is no technical program.", "Three spots remained when checked; registration requires approval. This is a social movie night, so treat it as the lower-priority alternative.", "https://luma.com/fireworks-imk2", "7.1/10", "Consider"),
      ],
    },
    {
      date: "Thursday, December 17",
      verdict: "A paired AI build session leads a company-community social option",
      note: "Imbue Studio's maker night is the substantive pick: paired hands-on work, open agent tooling, and demos. Together AI's screening is useful mainly for the room, not the program.",
      events: [
        card("Maker Mash-up Night with Imbue Studio", "6:00 PM - 10:00 PM PT", "Private address, Civic Center", "Imbue Events", "Attendees pair up to build small projects with Imbue's open agent ecosystem, work through a structured maker session, and close with demos.", "A first-party AI research-and-tools host, hands-on pairing, and a ship-and-demo format provide strong applied builder signal despite hidden attendance.", "Registration is open. The exact address is disclosed to confirmed attendees.", "https://luma.com/yb3589nm", "8.0/10", "Sign up now"),
        card("Together at the Movies: Avengers Doomsday", "5:30 PM check-in; film starts 6:00 PM PT", "Alamo Drafthouse, 2550 Mission St", "Together AI", "Together AI gathers its local engineer and researcher community for an informal screening and conversation before the film.", "A first-party frontier-model infrastructure host and a concentrated technical community provide credible room signal, but the evening has no formal technical content.", "Registration is open with approval. Treat this as a social room-quality bet, not a technical program.", "https://luma.com/together-7qta", "6.7/10", "Consider"),
      ],
    },
    {
      date: "Friday, December 18",
      verdict: "Robotics demos lift a holiday social above the day's thin field",
      note: "Mission Robotics is still a holiday party, but live work from Degrees of Freedom members and hackathon teams gives it enough physical-AI substance to clear the Consider floor.",
      events: [
        card("Ugly Sweater Robot Holiday Party", "6:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics", "Robotics builders, Degrees of Freedom members, and hackathon teams gather around live robot demos and year-end project showcases.", "A dedicated robotics venue, a recurring embodied-AI community, and actual hardware demos create credible room signal beneath the social format.", "Registration is open with approval. The exact address is disclosed to accepted attendees, and the listing does not publish an end time or visible count.", "https://luma.com/mission-ugly-sweater", "6.7/10", "Consider"),
      ],
    },
    {
      date: "Saturday, December 19",
      verdict: "A substantive robot-foundation-model reading club starts an hour too early",
      note: "The content is unusually strong for a weekend research circle, but the 2:00 PM start is outside the preferred weekend window. It stays visible only as the day's marginal best available option.",
      events: [
        card("Robotics & World Models Reading Club 42: Spatial Intelligence for Robot Foundation Models", "2:00 PM - 5:00 PM PT; keynote starts 2:30 PM", "Private address, San Francisco", "Saturday Robotics and Junfan Zhu", "Haoquan Fang of Stanford SVL and NVIDIA presents spatial intelligence for robot foundation models through MolmoAct, MolmoAct2, and SAM2Act, followed by Q&A and a paper roundtable.", "A named Stanford and NVIDIA researcher, concrete model families, and a recurring research-first format provide strong physical-AI substance.", "Registration is open. The 2:00 PM start is an hour earlier than the preferred weekend window, so this is listed only as the day's best available option.", "https://luma.com/mt349nb5", "6.4/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Sunday, December 20",
      verdict: "Open night",
      note: "",
      events: [],
    },
    {
      date: "Monday, December 21",
      verdict: "A grassroots electronics workshop is the day's marginal best option",
      note: "Noisebridge offers real hands-on access to soldering, test equipment, embedded systems, programming, and robotics, but the recurring open-lab format has no fixed advanced agenda or visible attendance.",
      events: [
        card("Circuit Hacking Monday - Open Electronics Workshop", "7:00 PM - 9:00 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Participants work directly with soldering tools, oscilloscopes, microcontrollers, embedded systems, programming, robotics, and electronics repair with help from the Noisebridge community.", "Noisebridge's long-running hacker community and a genuinely hands-on hardware format provide credible grassroots technical signal.", "Free recurring workshop. Attendance is hidden and the depth varies with participant projects, so this is the day's marginal best available option.", "https://www.meetup.com/noisebridge/events/cqwfbvyjcqbcc/", "6.2/10", "Not recommended - best available"),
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
