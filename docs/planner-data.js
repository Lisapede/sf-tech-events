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
  checkedAt: "December 21, 2026 at 12:32 PM PT",
  updatedAt: "December 21, 2026",
  windowLabel: "December 21, 2026 → January 4, 2027",
  featured: [
    {
      title: "Degrees of Freedom: Embodied AI Builders Night",
      date: "Mon, Dec 21",
      recommendation: "Sign up now",
      summary: "Mission Robotics gives 250 builders three practical hours to debug grippers, policies, simulations, and hardware together; the room is full, with a waitlist open.",
      link: "https://luma.com/mission-915y",
    },
    {
      title: "Rattle Research & Development Meeting",
      date: "Mon, Dec 21",
      recommendation: "Sign up now",
      summary: "A 48-person proof-systems room pairs an architecture walkthrough of Anthropic's Rattle preview with a live parser-and-SIMD verification jam.",
      link: "https://luma.com/xunrubmk",
    },
    {
      title: "Christmas Party Edition of the Future of Compilers and Programming Languages",
      date: "Mon, Dec 21",
      recommendation: "Sign up now",
      summary: "An 87-person working group asks what compilers, code, and chip architectures should become when LLMs maintain software.",
      link: "https://luma.com/vs04jkuu",
    },
  ],
  days: [
    {
      date: "Monday, December 21",
      verdict: "Embodied AI, verified systems, and compiler futures create the window's strongest night",
      note: "Degrees of Freedom is the practical robotics pick but is full and waitlist-only. Rattle offers the deepest hands-on systems program, while the compiler working group tackles architecture and code in an LLM-maintained world.",
      events: [
        card("Degrees of Freedom: Embodied AI Builders Night @ Mission Robotics", "6:00 PM - 9:00 PM PT", "Mission Robotics, private Mission District address", "Mission Robotics", "Builders bring grippers, simulations, policies, and software to work side by side, troubleshoot with peers, and close with a show-what-moved demo round.", "250 visible attendees, a dedicated robotics workspace, a recurring embodied-AI community, and three hours of hands-on building create the strongest practical room of the night.", "Event full; join the waitlist. The exact address is disclosed to accepted attendees.", "https://luma.com/mission-915y", "8.5/10", "Sign up now"),
        card("Rattle Research & Development Meeting", "5:00 PM - 7:45 PM PT", "Private Alamo Square address, San Francisco", "Rattle Community, Pat Santiago, Victoria, and Daniel Morgan", "An architecture walkthrough traces Anthropic's Rattle research preview from MIR through the AnTT proof assistant to executable x86, followed by lightning talks and a live parser-or-SIMD verification jam.", "Forty-eight visible attendees, open-source project maintainers, preconfigured sandboxes, and a concrete proof-engineering agenda create a rare hands-on systems room.", "Registration is open with approval. The exact address is released to accepted attendees.", "https://luma.com/xunrubmk", "8.3/10", "Sign up now"),
        card("Christmas Party Edition of the Future of Compilers and Programming Languages", "7:00 PM - 10:00 PM PT", "Private Clarendon Heights address", "Intelligent Machine Guild and AGI House OPS", "A recurring working group asks how compilers, source code, and software engineering should change when LLMs write and maintain code, extending into spatial fabrics, 3D chip stacking, photonics, and statistical computing.", "Eighty-seven visible attendees, seven named hosts, a recurring technical format, and a sharply scoped systems agenda outweigh the holiday-party framing.", "Registration is open with approval. The exact address is released to accepted attendees.", "https://luma.com/vs04jkuu", "8.1/10", "Sign up now"),
      ],
    },
    {
      date: "Tuesday, December 22",
      verdict: "A small technical AI-safety study group is credible but already sold out",
      note: "ARENA clears the attendance floor and offers real curriculum work at an established AI community venue. The session is self-directed rather than instructor-led, keeping it in Consider rather than Sign up now.",
      events: [
        card("ARENA Technical AI Safety Study Group", "5:30 PM PT; end time not published", "Mox, 1680 Mission St", "Will Ye and Adi Baradwaj", "Participants bring laptops and work independently through ARENA's technical AI-safety curriculum alongside peers, comparing exercises and keeping each other accountable.", "Thirty-two visible attendees, hands-on technical material, and Mox's established AI-community room clear the normal credibility floor despite the loose facilitation.", "Sold out with no waitlist shown. The session is self-directed and not instructor-led.", "https://luma.com/wn0cvtvh", "6.8/10", "Consider"),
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
        card("Romanian Tech in SF: Last One of 2026 Drinks & Chat", "5:00 PM PT; end time not published", "Private Embarcadero address", "San Francisco Bay Area Romanian Tech Events", "Romanian engineers, founders, and operators still in the city meet for the community's final monthly after-hours conversation of the year.", "Eleven visible attendees and no technical program make this a weak bet; the established identity-based technical community and sponsor-free format provide the only meaningful room signal.", "Registration is open with approval. There are no talks or demos; treat this only as a marginal tech-community social.", "https://luma.com/45ylkaih", "5.1/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Thursday, December 31",
      verdict: "A robot-centered New Year's Eve party is the marginal physical-AI option",
      note: "This is a large social night, not a conference or demo program, and the venue and final lineup are still being formed. The physical robots and robotics-team audience keep it barely in scope.",
      events: [
        card("NYE 2027 SF Robot Party & Live Stream", "8:00 PM PT - after midnight", "Venue to be announced, San Francisco", "SF Society, Ben Holfeld, and Robert the Robot", "Robotics teams, creators, and guests bring robots into a futuristic New Year's Eve gathering with a robot runway, live-streamed channel launch, DJ set, and midnight countdown.", "Two hundred fifty-four visible attendees and actual robot guests provide some physical-AI signal, but the crowd also includes founders and investors and the night remains primarily a social production.", "Interest list only; this is not a confirmed ticket, and the venue and final lineup remain to be announced. Treat it only as a marginal holiday option.", "https://luma.com/sfsociety-robot-party", "5.9/10", "Not recommended - best available"),
      ],
    },
    {
      date: "Friday, January 1",
      verdict: "An indie-game showcase and playtest night is the marginal New Year's Day option",
      note: "Showcase Showdown is gaming-heavy rather than AI-focused, but developers can demo work, collect playtest feedback, and meet the people building the games on display.",
      events: [
        card("Showcase Showdown", "7:00 PM - 11:59 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and LX", "Indie game developers set up playable projects, gather direct feedback, and share work alongside a recurring fighting-game tournament.", "A developer-demo and public playtesting format at a long-running hackerspace creates real maker signal, though attendance is hidden and the night is primarily gaming rather than AI.", "Free and open to the public. Meetup currently says the location needs confirmation, while the event description specifies Noisebridge at 272 Capp St.", "https://www.meetup.com/noisebridge/events/317806524/", "6.2/10", "Not recommended - best available"),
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
      verdict: "A newly listed project-first builder night is the credible late-window option",
      note: "The Commons and Rally offer a concrete deep-work and share-back format rather than a mixer. Attendance is still tiny because the listing is new, so this uses the explicit new-listing exception.",
      events: [
        card("Builders Night", "6:30 PM - 9:00 PM PT", "The Commons, 540 Laguna St", "The Commons, Lee Flannery, and Rally SF", "People bring software, hardware, research, design, or creative projects for an opening intention, a 95-minute deep-work sprint, and a closing show-what-you-built round.", "A repeat community workspace, an explicit no-networking norm, and Rally's AI-builder affiliation create credible room signal despite only one visible attendee on the newly posted page.", "Registration is open. The listing is new, so the one-person count is treated as an early-signup exception rather than an established-room signal.", "https://luma.com/the-cvw3", "6.6/10", "Consider"),
      ],
    },
    {
      date: "Monday, January 4",
      verdict: "A grassroots infrastructure workshop is the marginal best available room",
      note: "Noisebridge provides a concrete lesson, demo, exercises, and troubleshooting format on an otherwise empty holiday-observed Monday. The two-person early count keeps it below Consider.",
      events: [
        card("All things software infrastructure", "7:00 PM - 8:30 PM PT", "Noisebridge, 272 Capp St", "Noisebridge Hackerspace and Loren M.", "A recurring open workshop covers software infrastructure through a lesson or demo, questions, readings, exercises, and collaborative troubleshooting; attendees are encouraged to bring a laptop.", "Noisebridge's durable technical community and a hands-on agenda provide real grassroots signal, but only two people are currently shown and the exact weekly topic is not published.", "Free recurring workshop. The current attendance is far below the normal floor, so treat this only as the day's best-available option.", "https://www.meetup.com/noisebridge/events/xvzbjtykccbgb/", "6.0/10", "Not recommended - best available"),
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
