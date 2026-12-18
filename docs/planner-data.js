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
  checkedAt: "December 18, 2026 at 2:06 PM PT",
  updatedAt: "December 18, 2026",
  windowLabel: "December 18, 2026 → January 1, 2027",
  featured: [
    {
      title: "Ugly Sweater Robot Holiday Party @ Mission Robotics",
      date: "Fri, Dec 18",
      recommendation: "Sign up now",
      summary: "Mission Robotics and CoreWeave put live local robot demos inside a rare 383-person embodied-AI holiday room.",
      link: "https://luma.com/mission-ugly-sweater",
    },
    {
      title: "c0mpiled: Video Game Showcase!",
      date: "Fri, Dec 18",
      recommendation: "Sign up now",
      summary: "A builder-first software, AI, and design community turns its year-end gathering into an open project showcase.",
      link: "https://luma.com/8dqvsr1o",
    },
    {
      title: "Degrees of Freedom: Embodied AI Builders Night",
      date: "Mon, Dec 21",
      recommendation: "Sign up now",
      summary: "Mission Robotics gives 141 builders three practical hours to debug grippers, policies, simulations, and hardware together.",
      link: "https://luma.com/mission-915y",
    },
  ],
  days: [
    {
      date: "Friday, December 18",
      verdict: "Robotics demos, a builder showcase, and a public-data lecture make the strongest night of the window",
      note: "Mission Robotics is the highest-signal room but is full and waitlist-only. c0mpiled is the best open builder option, while the Public Data Cultures talk offers a more academic discussion of data and infrastructure.",
      events: [
        card("Ugly Sweater Robot Holiday Party @ Mission Robotics", "6:00 PM - 9:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics, Tech Makers, and CoreWeave", "Local robotics teams bring live projects and short demos, with CoreWeave Robotics Tech Lead Anu Vatsa opening the night before the community showcase.", "383 visible attendees, a dedicated robotics venue, a named technical sponsor, and actual hardware demos turn the holiday framing into a high-signal embodied-AI room.", "Event full; join the waitlist. The exact address is disclosed to accepted guests.", "https://luma.com/mission-ugly-sweater", "8.1/10", "Sign up now"),
        card("c0mpiled: Video Game Showcase!", "5:00 PM - 10:00 PM PT", "Transpose Platform, 27 S Park St, Suite 100", "c0mpiled and Transpose Platform", "A builder-focused software, AI, and design community gathers to share playable projects, prototypes, and experiments rather than sit through a generic holiday mixer.", "58 visible attendees, a ship-first community, a concrete showcase format, and a full evening at a technical workspace provide strong maker signal.", "Registration is open with approval. Dinner, drinks, and snacks are included.", "https://luma.com/8dqvsr1o", "7.8/10", "Sign up now"),
        card("Public Data Cultures", "7:00 PM - 9:00 PM PT", "tiat, 151 Powell St", "tiat and Jonathan W. Y. Gray", "King's College London researcher and Public Data Lab co-founder Jonathan Gray gives a focused talk on data as cultural material, digital methods, public participation, and critical infrastructure, followed by discussion.", "A named infrastructure scholar, prepared material, and a discussion-first creative-technology venue provide credible intellectual depth even though attendance is hidden.", "Tickets are available by donation or standard admission. This is a data-and-society lecture, not an applied-AI builder meetup.", "https://luma.com/tiat-w8pi", "7.2/10", "Consider"),
      ],
    },
    {
      date: "Saturday, December 19",
      verdict: "A research-dense robot-foundation-model reading club starts an hour too early",
      note: "The content and room are excellent, but the 2:00 PM start is outside the preferred weekend window. It stays visible as the day's best available option rather than being promoted as an evening recommendation.",
      events: [
        card("Saturday Robotics Reading Club 42: Spatial Intelligence for Robot Foundation Models", "2:00 PM - 5:00 PM PT; talks start 2:30 PM", "Assembly SF, San Francisco", "Saturday Robotics, Junfan Zhu, Haoquan Fang, and Yuze Zhu", "Stanford, NVIDIA, and Berkeley researchers go deep on MolmoAct, MolmoAct2, SAM2Act, BridgeVLA, spatial memory, and mechanistic understanding for robot policies, followed by a paper roundtable.", "94 visible attendees, two named research keynotes, concrete benchmarks, and a recurring research-first community create exceptional physical-AI substance.", "Registration is open. The 2:00 PM start is an hour earlier than the preferred weekend window, so this is listed only as the day's best available option.", "https://luma.com/mt349nb5", "6.4/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Sunday, December 20",
      verdict: "An advanced context-engineering guild is substantive but early and very small",
      note: "The material is directly on target for experienced coding-agent practitioners, but the 2:00 PM start and 11-person room keep it below the Consider floor.",
      events: [
        card("Context Engineering Guild of San Francisco: December Edition", "2:00 PM - 4:00 PM PT", "Private address, San Francisco", "Context Engineering Guild of San Francisco", "Advanced LLM-coding practitioners review the month's changes in orchestration, context engineering, agentic workflows, and tools, then compare working setups on their own laptops.", "Eleven visible attendees, an explicitly advanced audience, a lecture-plus-guided-discussion format, and strong topic fit provide real substance despite the small room.", "Registration is open with approval. The early start and attendance below the usual floor make this only the day's marginal best available option.", "https://luma.com/8l4sd60c", "6.4/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, December 21",
      verdict: "Hands-on embodied AI and compiler systems create the last truly strong technical night before the holiday",
      note: "Degrees of Freedom is the practical pick for builders with hardware, simulations, or robot policies. The compiler working group offers the stronger prepared discussion on how AI changes code, architectures, and software engineering.",
      events: [
        card("Degrees of Freedom: Embodied AI Builders Night @ Mission Robotics", "6:00 PM - 9:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics", "Builders bring grippers, simulations, policies, and software to work side by side, troubleshoot with peers, and close with a show-what-moved demo round.", "141 visible attendees, a dedicated robotics workspace, a recurring embodied-AI community, and three hours of hands-on building create the strongest practical room of the night.", "Registration is open and free. The exact address is disclosed to registered attendees.", "https://luma.com/mission-915y", "8.5/10", "Sign up now"),
        card("Christmas Party Edition of the Future of Compilers and Programming Languages", "7:00 PM - 10:00 PM PT", "Private Clarendon Heights address", "Intelligent Machine Guild and AGI House OPS", "A recurring working group asks how compilers, source code, and software engineering should change when LLMs write and maintain code, extending into spatial fabrics, 3D chip stacking, photonics, and statistical computing.", "67 visible attendees, seven named hosts, a recurring technical format, and a sharply scoped systems agenda outweigh the holiday-party framing.", "Registration is open with approval. The exact address is released to accepted attendees.", "https://luma.com/vs04jkuu", "8.1/10", "Sign up now"),
      ],
    },
    {
      date: "Tuesday, December 22",
      verdict: "A hackerspace community meeting is the marginal best available room",
      note: "Noisebridge's weekly meeting is community governance rather than a prepared technical program, but it is the only in-person SF tech gathering that survives the date's hard filters.",
      events: [
        card("Noisebridge Weekly Meeting", "7:00 PM - 7:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Newcomers meet members, hear announcements, learn how the volunteer-run hackerspace operates, and participate in community decisions about projects and the space.", "Noisebridge is a durable grassroots technical community, but this specific session is a short open meeting rather than a talk, workshop, or builder program.", "Free and open to the public. Treat this only as a marginal best-available tech-community option.", "https://www.securitycalendar.com/san-francisco-ca.html", "5.0/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Wednesday, December 23",
      verdict: "A company-hosted tech holiday social is the day's marginal best available option",
      note: "Casco and primitive.dev provide a legitimate engineering and security-company room, but there is no prepared technical program. It is visible only because stronger AI and tech options did not survive the date-level audit.",
      events: [
        card("A Very Merry Shipmas: SF Tech Holiday Party", "6:00 PM - 9:00 PM PT", "Casco, 670 5th St", "Casco and primitive.dev", "Engineers, security practitioners, founders, and friends still in the city gather at Casco's office for a low-key year-end social hosted by two technical companies.", "A real software-and-security host pair and an office setting provide more room signal than a generic public mixer, but attendance is hidden and no talk, demo, or workshop is scheduled.", "Registration is open with approval. Treat this as a marginal company-community social, not an AI recommendation.", "https://luma.com/eofnql7c", "5.6/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Thursday, December 24",
      verdict: "An electronics-driven open mic is the marginal Christmas Eve option",
      note: "Noisebridge's monthly program is more electronic-music performance than AI meetup, but participants bring the hardware, software, and custom instruments behind their work.",
      events: [
        card("Resident Electronics Monthly Meetup", "8:00 PM - 10:00 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and Franck Martin", "An electronic-music open mic gives builders a stage for live sets and the synthesizers, controllers, signal chains, software, and embedded hardware behind them.", "Noisebridge's long-running hacker community and a recurring show-and-tell format provide real grassroots electronics signal, though there is no prepared technical talk.", "Free recurring meetup. Treat this as a marginal hardware-and-creative-coding option, not a mainstream AI recommendation.", "https://www.meetup.com/noisebridge/events/317711059/", "5.7/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, December 25",
      verdict: "A community potluck is the marginal Christmas Day option",
      note: "The listing has no technical program, but it is the only SF tech-community gathering found for Christmas Day and is framed around a shared meal rather than pitches or fundraising.",
      events: [
        card("Christmas Dinner", "5:30 PM PT; end time not published", "Entertainment Lounge, 185 Channel St", "Rani Cordova So", "A Christmas Day potluck brings local tech-community members together over a shared dinner; hosts provide salmon and lechon while guests bring an appetizer, side, or dessert.", "A communal, non-pitch format provides a small amount of room signal, but there is no technical agenda or established organizer reputation to evaluate.", "RSVP through the Partiful page. Treat this only as a marginal holiday-community option, not an AI recommendation.", "https://partiful.com/e/jww7XHy1ehkPJywQOcC4", "5.2/10", "Not recommended - best available"),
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
      verdict: "A tiny demo-first hacker-house dinner is the marginal late-window option",
      note: "Accelr8 is far below the normal attendance floor and its audience may skew founder-heavy, but the evening requires concrete five-minute demos rather than generic networking.",
      events: [
        card("Accelr8 Dinner + Demo Night", "7:00 PM - 9:00 PM PT", "Private hacker house, San Francisco", "ACCELR8 Hacker House", "Participants share five-minute demos of a personal site, new app, hobby project, or the week's technical progress after a home-cooked dinner.", "Six visible attendees and a founder-oriented host make this a weak room-quality bet; the recurring demo-first format at least expects attendees to show real work.", "Registration is open with approval. Treat this as a marginal best-available option; the exact address is disclosed to accepted guests.", "https://luma.com/accelr8-0zf3", "5.8/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Monday, December 28",
      verdict: "A grassroots infrastructure workshop is the day's marginal best option",
      note: "Noisebridge offers an open lesson, demo, and troubleshooting format for software infrastructure. Attendance and the exact weekly topic remain loose.",
      events: [
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "A recurring open workshop covers software infrastructure through short lessons, demos, questions, readings, exercises, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's long-running technical community and hands-on format provide credible grassroots signal, though attendance and topic depth depend on the people who show up.", "Free recurring workshop. Attendance is hidden, so this remains a marginal best-available option.", "https://www.meetup.com/noisebridge/events/xvzbjtyjcqblc/", "6.2/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Tuesday, December 29",
      verdict: "A hackerspace community meeting is the marginal late-window option",
      note: "Noisebridge's weekly meeting is governance rather than a prepared technical program. It is the only in-person SF tech gathering that survives the date's AI, tech, city, and organizer checks.",
      events: [
        card("Noisebridge Weekly Meeting", "7:00 PM - 7:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace", "Newcomers meet members, hear announcements, learn how the volunteer-run hackerspace operates, and participate in community decisions about projects and the space.", "Noisebridge is a durable grassroots technical community, but this specific session is a short open meeting rather than a talk, workshop, or builder program.", "Free and open to the public. Treat this only as a marginal best-available tech-community option.", "https://noisebridge.net/meeting", "5.0/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Wednesday, December 30",
      verdict: "A tiny Romanian tech-community social is the marginal best available room",
      note: "This is explicitly drinks and conversation with no presentations, panels, or sponsors. It remains visible only because the alternative in-scope listing was a beginner game-development class.",
      events: [
        card("Romanian Tech in SF: Last One of 2026 Drinks & Chat", "5:00 PM PT; end time not published", "Private Embarcadero address", "San Francisco Bay Area Romanian Tech Events", "Romanian engineers, founders, and operators still in the city meet for the community's final monthly after-hours conversation of the year.", "Three visible attendees and no technical program make this a very weak bet; the established identity-based technical community and sponsor-free format provide the only meaningful room signal.", "Registration is open with approval. There are no talks or demos; treat this only as a marginal tech-community social.", "https://luma.com/45ylkaih", "4.8/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Thursday, December 31",
      verdict: "A robot-centered New Year's Eve party is the marginal physical-AI option",
      note: "This is a social night, not a conference or demo program, and the venue and lineup are still being formed. The physical robots and robotics-team audience keep it barely in scope.",
      events: [
        card("NYE 2027 SF Robot Party", "8:00 PM PT - after midnight", "Venue to be announced, San Francisco", "SF Society and Ben Holfeld", "Robotics teams, creators, and guests bring robots into a futuristic New Year's Eve gathering centered on Robert the Robot and other humanoid hardware.", "A physical-AI theme and actual robot guests provide some technical-community signal, but the crowd also includes founders and investors and no substantive program is announced.", "Interest list only; this is not yet a confirmed ticket, and the venue and lineup remain to be announced. Treat it only as a marginal holiday option.", "https://luma.com/sfsociety-robot-party", "5.5/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, January 1",
      verdict: "An indie-game showcase and playtest night is the marginal New Year's Day option",
      note: "Showcase Showdown is gaming-heavy rather than AI-focused, but developers can demo work, collect playtest feedback, and meet the people building the games on display.",
      events: [
        card("Showcase Showdown", "7:00 PM - 11:59 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and LX", "Indie game developers set up playable projects, gather direct feedback, and share work alongside a recurring fighting-game tournament.", "A developer-demo and public playtesting format at a long-running hackerspace creates real maker signal, though attendance is hidden and the night is primarily gaming rather than AI.", "Free and open to the public. Meetup currently says the location needs confirmation, while the event description specifies Noisebridge at 272 Capp St.", "https://www.meetup.com/noisebridge/events/dkgxwtykccbcb/", "6.2/10", "Not recommended - best available"),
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
