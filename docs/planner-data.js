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
  checkedAt: "January 1, 2027 at 10:35 AM PT",
  updatedAt: "January 1, 2027",
  windowLabel: "January 1–15, 2027",
  featured: [
    {
      title: "Bay Area Frontier Research Club #36: Autonomous AI Research",
      date: "Wed, Jan 6",
      recommendation: "Sign up now",
      summary: "Apply for dinner at SignalFire. Researchers from Meta and Patronus AI will discuss how to test whether an agent can run an entire research project.",
      link: "https://luma.com/the-jqj5",
    },
    {
      title: "State of Post-Training",
      date: "Tue, Jan 12",
      recommendation: "Sign up now",
      summary: "Request a seat for Decagon’s account of building Arcus. NVIDIA, Hugging Face and Together AI will join the discussion about how to tell when a product needs its own model.",
      link: "https://luma.com/vq308doq",
    },
    {
      title: "Durable AI Meetup (January Edition)",
      date: "Thu, Jan 14",
      recommendation: "Sign up now",
      summary: "Request a seat with Temporal and WorkOS. Ask how their teams recover interrupted agent jobs and track whose permissions an agent used.",
      link: "https://luma.com/durable-ai-january",
    },
  ],
  days: [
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
        card("SF Lean Group", "7:00 PM PT (1–2 hours)", "Mox, 1680 Mission St", "SF Lean Group", "Work through a proof or programming problem with other Lean users after the group’s weekly talk and discussion.", "The community spans computer science, math and engineering. Recent speakers have presented their own systems and research. Attendance is hidden.", "The group meets Mondays at 7 PM. Confirm the January 4 meeting and door code in Discord. Allow one to two hours.", "https://sflean.group/", "6.8/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, January 5",
      verdict: "Hear Eagleman or join AI Safety SF’s discussion",
      note: "Eagleman speaks at 6 PM. AI Safety SF members should confirm the meetup date before choosing between the two.",
      events: [
        card("The Ageless Brain with Dr. David Eagleman", "5:00 PM arrival, 6:00 PM talk PT", "W San Francisco, 181 3rd St", "Silicon Zombies", "Stanford neuroscientist David Eagleman explores how the brain adapts to new sensory inputs and what distinguishes human cognition from AI.", "225 people are listed. The speaker brings expertise in neural interfaces, though the conversation also covers longevity.", "General admission registration is open. The private dinner at 7:30 PM requires its own ticket and host approval.", "https://luma.com/theagelessbrain", "7.5/10", "Consider"),
        card("Meetup: Short Timelines", "6:30–8:30 PM PT", "Mox, 1680 Mission St", "AI Safety San Francisco", "Members compare forecasts for rapid AI progress and propose projects that could reduce catastrophic risks on short timelines.", "194 people are listed. A reading requirement gives participants a shared starting point for evaluating possible projects.", "Registration is open to AI Safety SF members. SFOMO lists January 5 and Confs.ai shows January 6. Confirm on Luma and read one linked piece before going.", "https://luma.com/aisafety-iq97", "7.2/10", "Consider"),
      ],
    },
    {
      date: "Wednesday, January 6",
      verdict: "Sign up now for AI research or voice prototyping",
      note: "The three programs overlap. Choose the research dinner for agent evaluations, Deepgram for voice prototyping or AWS for deployment demos.",
      events: [
        card("Bay Area Frontier Research Club #36: Autonomous AI Research", "5:30–8:30 PM PT", "SignalFire, San Francisco, address upon approval", "The Frontier Syndicate", "Compare the evidence for autonomous AI research. Meta’s Jiacheng Zhu will present a benchmark that asks agents to train models across 29 extended tasks.", "Patronus AI research lead Mariya Vasileva studies how to supervise agents that evaluate their own work. The club shares papers in advance with approved guests. Attendance is hidden.", "Host approval required. A light dinner starts at 5:30 PM and talks begin at 6:30 PM. Approved guests receive the address and reading material.", "https://luma.com/the-jqj5", "9.2/10", "Sign up now"),
        card("Retro Gaming with Voice AI", "6:00–9:00 PM PT", "Deepgram Event Hub, 505 Howard St, Suite 100", "Deepgram Developer Relations", "Build a voice-controlled text adventure using speech recognition, an LLM game master and speech synthesis. Demo it to other participants.", "468 people are listed. Deepgram’s developer team hosts a working session where you can compare how other teams handle voice input and game state.", "Registration is open. Bring a laptop for the build and demo.", "https://luma.com/r2wpqpe0", "8.3/10", "Sign up now"),
        card("Code, Control & Compliance with monolayer and AWS", "5:00–8:00 PM PT", "AWS Builder Loft, San Francisco", "monolayer and AWS", "Watch five to seven teams demonstrate how they deploy AI in private cloud networks and control where sensitive data goes. Try the tools at the demo stations.", "The hosts expect 100 technical leaders, architects and builders. They list no public headcount. Ask the teams about deployments that failed and how they diagnosed them.", "AWS lists this as public. The booking page requires JavaScript. Confirm availability before going. Doors open at 5 PM, remarks start at 5:45 PM and demos begin at 6 PM.", "https://builder.aws.com/connect/event/a27785cd-9d06-3c94-9216-d1f738c29c8d", "8.0/10", "Consider"),
      ],
    },
    {
      date: "Thursday, January 7",
      verdict: "Join the waitlist for live agent demos in the Mission",
      note: "Both events are full. Prioritize the live demos if you want to question builders about how their agents handle real tasks.",
      events: [
        card("AI Automation Agency Meetup", "7:30–9:00 PM PT", "AI Start Academy, 1769 15th St", "AI START Academy", "Builders run their agents and automations live. The audience can question how each workflow handles a real client task and where it still needs work.", "90 people are listed. The live demos give engineers a chance to inspect the implementation, though many examples come from a business workshop.", "Full. Join the waitlist for the in-person demos. The separate workshop starts at 6 PM.", "https://luma.com/cqxyhby2", "6.9/10", "Consider"),
        card("DIY Bracelet & Stress Ball Night for Women in AI", "6:00–7:45 PM PT", "San Francisco, address shared upon confirmation", "Emergent", "Emergent hosts a short product demo followed by a craft night for women working in AI and tech.", "The AI app company has 110 people listed. Most of the evening is set aside for crafts and conversation.", "Full. Join the waitlist for a place. The host shares the address with confirmed guests.", "https://luma.com/emergent-3009", "5.7/10", "Not recommended - best available"),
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
      verdict: "Choose a developer talk, a CES demo or clinical AI",
      note: "The developer meetup is full. Apply to the CES salon for product demos or to the healthcare event for conversations about deploying AI in clinics.",
      events: [
        card("Browserbase and exe Developer Meetup", "6:00–9:00 PM PT", "San Francisco, address shared upon registration", "exe.dev", "Browserbase’s Paul Klein explains why websites are hard for agents to navigate. Ask how his team tests browser tasks when the underlying page changes.", "232 people are listed. The short talks and Q&A with Klein and exe’s David Crawshaw should draw engineers building tools for agents.", "Full. Join the waitlist and wait for a confirmed place before going.", "https://luma.com/exe-8qza", "8.8/10", "Consider"),
        card("AI in Action: Post-CES Salon on AI Hardware, Personal AI Agents & the Trust Gap", "6:00–9:30 PM PT", "San Francisco, address shared upon approval", "ShineGlobal and Walnut AI", "Watch product teams demo AI hardware and personal agents. Ask what happens when a user revokes an agent’s access midway through a task.", "The panel pairs a hardware founder with a former product manager from Walnut AI. Ask the demo teams how they test privacy controls. Attendance is hidden.", "Host approval required. Apply on Luma. The panel starts at 6:35 PM and live demos begin at 7:20 PM.", "https://luma.com/kfn06u6v", "7.6/10", "Consider"),
        card("The AI Digital Health Stack at JPM", "5:00–9:00 PM PT", "House of AI, 40 Boardman Pl", "Mito, Asteroid, Knowtex and Junction", "Ask teams deploying clinical AI how they connect records, lab results and wearable data when a hospital lacks an API.", "481 people are listed. The four hosts work on distinct parts of clinical software. The evening centers on conversation with health system operators and builders.", "Apply for host approval. Expect an industry reception with clinicians, executives and investors.", "https://luma.com/jpmhealth2027", "7.2/10", "Consider"),
      ],
    },
    {
      date: "Tuesday, January 12",
      verdict: "Choose post-training, an agent build or lab automation",
      note: "The talks overlap with the build night. Choose Together AI for evaluation, Box for hands-on work or BioPioneers for lab automation.",
      events: [
        card("State of Post-Training", "6:00–9:00 PM PT", "San Francisco, address shared with approved guests", "Together AI and NVIDIA", "Decagon’s Cyrus Asgari explains why the team trained Arcus for customer support agents. Ask which product evaluations showed an improvement over changing the prompts and tools.", "Researchers from NVIDIA and Together AI join Decagon and Hugging Face to discuss the data, base model and task for a first training run. Attendance is hidden.", "Free. Request host approval on Luma. The program includes audience questions and time to meet the speakers.", "https://luma.com/vq308doq", "9.3/10", "Sign up now"),
        card("AI Build Night with Box, DigitalOcean & Nous Research", "6:00–9:00 PM PT", "Digital Jungle SF, 972 Mission St", "Box, DigitalOcean and Nous Research", "Build a team of agents that share files in Box. Trigger a workflow on DigitalOcean when a new file arrives and use Hermes Agent to coordinate the handoffs.", "38 people are listed. The developer teams have set aside two hours to build and test a workflow with other engineers.", "Free with host approval. Bring a laptop, create a Box developer account and install Hermes Agent with the Box skill in advance.", "https://luma.com/ai-build-box-do-nous", "8.7/10", "Sign up now"),
        card("The Self-Driving Lab: When AI Agents Meet the Wet Lab", "5:00–8:30 PM PT", "FOCUS Innovation Studio, 181 2nd St", "BioPioneers, Bonneville Labs and Focus Innovation Studio", "Hear how teams translate an agent’s experimental plan into instructions for lab robots. Ask how the software detects a failed experiment before it schedules the next one.", "148 people are listed. Monomer Bio’s Jimmy Sastra and Edison Scientific’s Ali Ghareeb bring experience with lab automation and scientific agents.", "Free with host approval. Doors open at 5 PM, the panel starts at 6 PM and audience questions begin at 7 PM.", "https://luma.com/BVLJPM2027", "8.2/10", "Consider"),
      ],
    },
    {
      date: "Wednesday, January 13",
      verdict: "Hear how researchers test agents in the lab",
      note: "Doors open at Pebblebed at 7 PM. Both earlier panels end at 7 PM. Allow time to get to the Mission before lightning talks begin at 7:30.",
      events: [
        card("ML Suds & Science: Who’s Running the Lab?", "7:00–9:30 PM PT", "Pebblebed, 1417 15th St", "Pebblebed", "Researchers will show how agents run experiments in physics and chemistry. Ask how they detect a bad measurement before it changes the next experiment.", "Pebblebed curates a small group of researchers who connect models to lab equipment. The guest count is hidden.", "Request approval. Lightning talks run from 7:30 to 8:45 PM, followed by discussion.", "https://luma.com/pebblebed-f5zb", "8.9/10", "Sign up now"),
        card("From AI Discovery to Drug Candidate", "5:00–7:00 PM PT", "San Francisco, address shared upon approval", "Enveda, Basecamp Research and True Ventures", "Compare how two teams decide whether a model’s prediction merits a costly round of experiments.", "Enveda’s chief scientific officer and a Basecamp Research cofounder will discuss what evidence they need before moving a drug candidate forward. Attendance is hidden.", "Request host approval for this JPM Week discussion.", "https://lu.ma/vilshf6v", "7.9/10", "Consider"),
        card("AI × Bio Reception at JPM", "5:00–7:00 PM PT", "San Francisco, address shared upon approval", "Kerna Labs and Gradient", "Ask how teams move from a model of a biological system to an experiment that can validate it.", "Former Moderna chief scientist Melissa Moore joins speakers from NewLimit and Medra AI. The reception includes investors and scientists. The guest count is hidden.", "Host approval required. The listing includes a discussion and time to meet the speakers.", "https://luma.com/xg484rl4", "7.4/10", "Consider"),
      ],
    },
    {
      date: "Thursday, January 14",
      verdict: "Choose between production agents and model training",
      note: "Both meetups open at 5:30 PM. Apply to Temporal for agent reliability or NVIDIA for model evaluation. Imbue offers a longer hands-on session.",
      events: [
        card("Durable AI Meetup (January Edition)", "5:30–8:00 PM PT", "San Francisco, address shared upon approval", "Temporal and WorkOS", "Ask how a production agent can resume an interrupted task without repeating a payment or losing a user’s permissions.", "87 people are listed. WorkOS will demo its tools to engineers responsible for agent identity, reliability and access controls.", "Request approval. Talks and demos start at 6:05 PM. Open Q&A begins at 7 PM.", "https://luma.com/durable-ai-january", "9.4/10", "Sign up now"),
        card("Post-Training with Nemotron & NeMo", "5:30–7:30 PM PT", "181 Fremont St, San Francisco", "NVIDIA and Mercor", "Compare how researchers design agent evaluations and run reinforcement learning at scale with NeMo Gym and NeMo RL.", "NVIDIA and Mercor speakers will walk through training Nemotron and measuring agent progress. The guest count is hidden.", "Approval required. Use the guide’s registration button to apply. Luma availability is unverified.", "https://confs.ai/events/sf/post-training-with-nemotron-nemo-nvidia-mercor-developer-meetup-jan-2027", "8.8/10", "Consider"),
        card("Punk Software Hack Night", "6:00–10:00 PM PT", "San Francisco, address shared upon registration", "Imbue", "Bring a software project or find teammates on arrival. Build for two and a half hours, then try other teams’ software and show your own.", "30 people are listed. Imbue builds open tools for agent developers. The organizer has yet to announce the evening’s theme.", "Registration is open. Doors close at 6:45 PM. Demos begin at 9 PM.", "https://luma.com/3xql3qae", "7.8/10", "Consider"),
      ],
    },
    {
      date: "Friday, January 15",
      verdict: "Compare notes on shipping code with agents",
      note: "Bring one example of a review or testing task your team tried to hand off to an agent.",
      events: [
        card("Software Factories: Who Still Writes the Code?", "5:00–8:30 PM PT", "Near Oracle Park, San Francisco", "Anurag Verma", "Compare which coding tasks teams trust agents to complete and where engineers still intervene. The group will discuss Devin, Factory and other coding tools.", "The host selects a small group of engineers and engineering leads to share specific examples of adoption and failure. Attendance is hidden.", "Request approval for the small group. Debate starts at 5:45 PM and networking at 7:30 PM. Bring your own food and drinks.", "https://luma.com/1cq2y6h6", "8.1/10", "Consider"),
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
