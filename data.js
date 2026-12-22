/**
 * Avinash Kumar's Portfolio Configuration
 * Populated directly from Avinash_Kumar_Resume_Updated-1.pdf
 */

const PORTFOLIO_DATA = {
  profile: {
    brand: "avinash",
    fullName: "Avinash Kumar",
    role: "B.E. Computer Science Engineer & Operations Floor Support",
    availability: "B.E. CSE Graduate · 2 Years Experience at eClerx",
    location: "India",
    headline: "Engineering clarity, leading teams, delivering results.",
    bioLead:
      "I'm Avinash Kumar — a Computer Science graduate and award-winning Operations Floor Support professional with 2 years at eClerx managing US-based Comcast operations, combining software development fundamentals with team leadership and workflow optimization.",
    email: "akakavinash913533@gmail.com",
    resumeUrl: "assets/Avinash_Kumar_Resume.pdf",
    socials: [
      { label: "LinkedIn", url: "https://linkedin.com/in/avinash-kumar" },
      { label: "GitHub", url: "https://github.com/Rajputavinash" },
      { label: "Download Resume", url: "assets/Avinash_Kumar_Resume.pdf" },
    ],
    stats: [
      { value: "2 Years", label: "eClerx Tenure" },
      { value: "10 Agents", label: "Team Led & Mentored" },
      { value: "AIR 3943", label: "Google Kick Start '22" },
      { value: "#40 Global", label: "HackCode Rank" },
    ],
  },

  about: {
    heading: "Technical depth meets calm, high-accountability execution.",
    paragraphs: [
      "I hold a Bachelor of Engineering in Computer Science from Chandigarh University and bring 2 years of progressive corporate experience at eClerx Services Limited handling US-based client operations for Comcast.",
      "Across roles as Analyst and Floor Support, I led and mentored a team of 10 agents, drove the highest sales volume in the process, safeguarded strict SLAs, and earned multiple honors including Star Employee of the Year and a double-salary performance bonus.",
      "With hands-on foundations in C++, Python, Java, React, TypeScript, DSA, DBMS, and Linux administration, I bridge engineering thinking with structured operational leadership.",
    ],
    principles: [
      {
        title: "Team Leadership",
        description: "Mentoring 10 agents to consistently surpass sales goals, client targets, and SLAs.",
      },
      {
        title: "Engineering Rigor",
        description: "Strong grounding in DSA, OOPS, web & mobile apps, DBMS, and Linux systems.",
      },
      {
        title: "Process Optimization",
        description: "Auditing data workflows, isolating bottlenecks, and cutting cycle turnaround times.",
      },
    ],
  },

  skills: [
    {
      group: "Core Languages & CS",
      items: ["C++", "DSA", "JavaScript", "TypeScript", "OOPS", "Operating Systems", "Computer Networks"],
    },
    {
      group: "Web & Mobile",
      items: ["HTML", "CSS", "React.js", "React Native", "Bootstrap", "SEO"],
    },
    {
      group: "Backend, Cloud & Systems",
      items: ["Python", "Java", "MySQL", "Linux Administration", "Cyber Security Foundations"],
    },
    {
      group: "Operations & Leadership",
      items: ["Team Management", "SLA Governance", "Stakeholder Coordination", "Pipeline Tracking", "Data Auditing", "Executive Reporting"],
    },
  ],

  projects: [
    {
      id: "mental-health-chatbot",
      number: "01",
      title: "Chatbot for Mental Health Support",
      category: "NLP & Cloud",
      year: "2024",
      summary:
        "A generative NLP system for context-aware mental health support with a geo-aware API linking postal codes to local counseling directories.",
      description:
        "Spearheaded the development of a generative natural language processing chatbot designed to offer empathetic, context-aware mental health support. Integrated a geo-aware API module that maps user postal codes to nearby verified counseling directories.",
      highlights: [
        "Generative NLP pipeline delivering context-aware conversational support",
        "Geo-aware API module mapping user postal codes to local counseling directories",
        "Cloud-backed architecture combining Python (Flask), TensorFlow, AWS, and MySQL",
      ],
      tags: ["Python (Flask)", "TensorFlow", "AWS", "MySQL", "NLP"],
      accent: "#ff5a36",
      accentSoft: "rgba(255, 90, 54, 0.16)",
      visual: "terminal",
      mockupTitle: "mental-health-bot / app.py",
      mockupLines: [
        { type: "cmd", text: "$ flask run --host=0.0.0.0" },
        { type: "dim", text: "Loading TensorFlow NLP model..." },
        { type: "raw", text: 'POST /chat {"zip":"140413"}' },
        { type: "ok", text: "200 OK · 3 local clinics matched" },
        { type: "ok", text: "AWS + MySQL session healthy" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/Rajputavinash",
    },
    {
      id: "qr-indoor-navigation",
      number: "02",
      title: "Indoor Navigation Using QR Codes",
      category: "Mobile Dev",
      year: "2023",
      summary:
        "An Android indoor positioning architecture using QR matrix-code triggers to deliver context-specific campus and enterprise routing.",
      description:
        "Designed an indoor positioning mobile architecture utilizing matrix-code triggers to deliver context-specific routing layouts within large enterprise campuses and university buildings where GPS signals fall short.",
      highlights: [
        "Fast matrix-code scanning powered by the ZXing Library on Android",
        "Context-specific indoor floor routing tailored for campuses and enterprises",
        "Clean Android Studio implementation with modular XML layouts in Java",
      ],
      tags: ["Java", "Android Studio", "ZXing Library", "XML Layouts"],
      accent: "#2d9cdb",
      accentSoft: "rgba(45, 156, 219, 0.16)",
      visual: "notes",
      mockupTitle: "campus-nav / RouteActivity.java",
      mockupHeading: "Block B -> Lab 304",
      liveUrl: "",
      repoUrl: "https://github.com/Rajputavinash",
    },
    {
      id: "nasa-space-apps-ai",
      number: "03",
      title: "Generative Text-to-Image AI Blueprint",
      category: "AI & Innovation",
      year: "Challenge",
      summary:
        "University-representative blueprint developed for the NASA International Space Apps Challenge exploring generative text-to-image workflows.",
      description:
        "Represented Chandigarh University at the NASA International Space Apps Challenge, designing a conceptual architecture and blueprint for a generative text-to-image AI system aimed at turning complex prompts into clear visual outputs.",
      highlights: [
        "Selected as University Representative for NASA International Space Apps Challenge",
        "Designed end-to-end generative text-to-image pipeline blueprint",
        "Collaborated under hackathon constraints combining AI research and engineering design",
      ],
      tags: ["Generative AI", "System Design", "NASA Space Apps"],
      accent: "#f2994a",
      accentSoft: "rgba(242, 153, 74, 0.16)",
      visual: "chart",
      mockupTitle: "space-apps / blueprint",
      kpis: [
        { label: "event", val: "NASA" },
        { label: "role", val: "Rep" },
        { label: "domain", val: "Gen AI" },
      ],
      liveUrl: "",
      repoUrl: "https://github.com/Rajputavinash",
    },
    {
      id: "comcast-ops-pipeline",
      number: "04",
      title: "Comcast US Operations & Governance",
      category: "Operations",
      year: "2024–2026",
      summary:
        "End-to-end operational pipeline management, SLA governance, data auditing, and executive reporting for a 10-agent team at eClerx.",
      description:
        "Built and oversaw structured daily operational workflows, proactive pipeline follow-up tracking, and governance cadences for Comcast US operations at eClerx — ensuring zero missed client opportunities or unattended escalations.",
      highlights: [
        "Managed and mentored 10 agents consistently overachieving targets and SLAs",
        "Served as primary POC for Comcast project tracking and complex escalations",
        "Maintained SOP documentation, Minutes of Meetings, and executive performance reports",
      ],
      tags: ["Team Leadership", "SLA Governance", "Pipeline Tracking", "Data Auditing"],
      accent: "#27ae60",
      accentSoft: "rgba(39, 174, 96, 0.16)",
      visual: "kanban",
      mockupTitle: "comcast-ops / daily-pipeline",
      liveUrl: "",
      repoUrl: "",
    },
  ],

  awards: [
    {
      badge: "eClerx",
      title: "Star Employee of eClerx",
      detail: "Recognized for exceptional operational execution and rewarded with a double-salary performance bonus.",
    },
    {
      badge: "Annual Award",
      title: "Star Employee of the Year",
      detail: "Awarded in recognition of outstanding contribution and sustained performance excellence.",
    },
    {
      badge: "Annual Award",
      title: "Top Performer of the Year",
      detail: "Consistently exceeded stringent operational benchmarks and sales targets.",
    },
    {
      badge: "Sales",
      title: "Top Sales Performer",
      detail: "Achieved the highest sales volume across the entire Comcast process as an Analyst.",
    },
    {
      badge: "Competitive Coding",
      title: "AIR 3943 — Google Kick Start 2022",
      detail: "Earned All India Rank 3943 in Google's global algorithmic programming competition.",
    },
    {
      badge: "Global Rank",
      title: "Rank 40 Globally — HackCode",
      detail: "Placed 40th worldwide in the University Level Elite Programming Championship.",
    },
    {
      badge: "Hackathon",
      title: "NASA Space Apps Representative",
      detail: "University Representative developing a generative Text-to-Image AI blueprint.",
    },
  ],

  buzzAwards: [
    {
      title: "Super Achiever Award",
      tag: "Top Yearly Performer",
      date: "07 Jul 2026",
      from: "Mandeep Singh",
      citation:
        "Avinash has been with XM chat for more than an year. While working, he not only ensured that he is delivering outstanding performance but has been a team player too. His hard work, focus, and result-driven approach have made a significant impact. Being a Top Yearly Performer is a testament to his consistency, accountability, and passion for delivering quality outcomes. We truly appreciate his efforts and look forward to his continued success.",
      certificateUrl: "assets/certificates/super-achiever-jul-2026.png",
      certificateAlt: "eClerx Super Achiever Award Certificate of Appreciation awarded to Avinash Kumar on 07 July 2026",
    },
    {
      title: "Business Special Award",
      tag: "Client Visit · Top FS",
      date: "11 Oct 2026",
      from: "Mandeep Singh",
      citation: "RNR during John visit - TOP FS",
      certificateUrl: "assets/certificates/business-special-oct-2026.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 11 October 2026",
    },
    {
      title: "Business Special Award",
      tag: "Same-Day R&R",
      date: "09 Dec 2026",
      from: "Mandeep Singh",
      citation: "Congrats for winning same day RNR",
      certificateUrl: "assets/certificates/business-special-dec-2026.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 09 December 2026",
    },
    {
      title: "Business Special Award",
      tag: "XM Sales",
      date: "06 Nov 2026",
      from: "Mandeep Singh",
      citation: "thank you for your valuable contribution on xm sales",
      certificateUrl: "assets/certificates/business-special-nov-2026.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 06 November 2026",
    },
    {
      title: "Business Special Award",
      tag: "Client Visit R&R",
      date: "10 Jul 2026",
      from: "Mandeep Singh",
      citation: "client visit rnr points",
      certificateUrl: "assets/certificates/business-special-jul-2026.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 10 July 2026",
    },
    {
      title: "Well Done",
      tag: "5 Lines in a Day",
      date: "Sep 18",
      from: "Shivam Goyal",
      citation:
        "Kudos to the best performing agent for outstanding performance in closing the 5 lines in a day on 17th Sept. Your commitment to excellence truly shines through. I am truly impressed by your outstanding achievements. Great job!",
    },
    {
      title: "Values Award",
      tag: "LAT Critical Intervals · Excellence",
      date: "15 Dec 2025",
      from: "Mandeep Singh",
      citation:
        "Thank you for supporting LAT during Critical Intervals, we really value your contribution",
      certificateUrl: "assets/certificates/values-award-dec-2025.png",
      certificateAlt: "eClerx Values Award (Excellence) Certificate of Appreciation awarded to Avinash Kumar on 15 December 2025",
    },
    {
      title: "Business Special Award",
      tag: "March Fiscal",
      date: "20 Apr 2026",
      from: "Mandeep Singh",
      citation: "Thank you for your valuable contribution - in March fiscal",
      certificateUrl: "assets/certificates/business-special-apr-2026.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 20 April 2026",
    },
    {
      title: "Business Special Award",
      tag: "October R&R",
      date: "01 Nov 2025",
      from: "Mandeep Singh",
      citation: "Many congratulation for winning oct RNR",
      certificateUrl: "assets/certificates/business-special-nov-2025.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 01 November 2025",
    },
    {
      title: "Business Special Award",
      tag: "Same-Day Activation R&R",
      date: "11 Aug 2025",
      from: "Mandeep Singh",
      citation: "Congrats for winning same day activation RNR",
      certificateUrl: "assets/certificates/business-special-aug-11-2025.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 11 August 2025",
    },
    {
      title: "Business Special Award",
      tag: "Valuable Contributions",
      date: "04 Aug 2025",
      from: "eClerx Customer Operations & HR",
      citation: "Recognized for valuable contributions in Customer Operations.",
      certificateUrl: "assets/certificates/business-special-aug-04-2025.png",
      certificateAlt: "eClerx Business Special Award Certificate of Appreciation awarded to Avinash Kumar on 04 August 2025",
    },
  ],

  experience: [
    {
      period: "Feb 2026 — Aug 2026",
      role: "Floor Support (Comcast US Operations)",
      organization: "eClerx Services Limited · 7 Months",
      summary:
        "Managed and mentored a high-performing team of 10 agents, consistently overachieving client targets, sales goals, and SLAs. Served as the primary point of contact for Comcast project tracking and escalations while driving pipeline follow-ups, team alignment, MoMs, and executive leadership reports.",
      highlights: ["10-Agent Leadership", "SLA Management", "Stakeholder Coordination", "Executive Reporting"],
    },
    {
      period: "Aug 2024 — Feb 2026",
      role: "Analyst / Customer Operations",
      organization: "eClerx Services Limited · 1 Year 6 Months",
      summary:
        "Executed US-centric customer operations and inbound sales for Comcast, securing the highest sales volume in the entire process. Orchestrated data auditing workflows, mapped pipeline benchmarks, maintained SOPs, and engineered targeted fixes that drastically reduced cycle turnaround times.",
      highlights: ["Top Sales Volume", "Data Auditing", "SOP Management", "Troubleshooting"],
    },
    {
      period: "July 2023 — Aug 2023",
      role: "Martian Internship Trainee",
      organization: "Persistent Systems",
      summary:
        "Acquired rigorous, hands-on development expertise across Java Programming, Database Management Systems (DBMS), Linux Systems Administration, and advanced Data Structures and Algorithms (DSA).",
      highlights: ["Java", "DBMS", "Linux Administration", "DSA"],
    },
    {
      period: "June 2022 — July 2022",
      role: "SEO Trainee",
      organization: "Klevvrtech",
      summary:
        "Spearheaded comprehensive keyword discovery pipelines and deployed targeted on-page optimizations to reinforce web platform discovery and user acquisition metrics.",
      highlights: ["Keyword Pipelines", "On-Page SEO", "User Acquisition"],
    },
  ],

  education: [
    {
      period: "2020 — 2024",
      degree: "B.E. in Computer Science Engineering",
      institution: "Chandigarh University, Punjab",
      score: "CGPA: 7.46 (~74.6%)",
    },
    {
      period: "2018 — 2020",
      degree: "Intermediate (CBSE — Class XII)",
      institution: "Lord Buddha Public School, Aurangabad, Bihar",
      score: "Percentage: 67%",
    },
    {
      period: "2017 — 2018",
      degree: "Matriculation (CBSE — Class X)",
      institution: "D.A.V. Public School, Aurangabad, Bihar",
      score: "Percentage: 89%",
    },
  ],
};
