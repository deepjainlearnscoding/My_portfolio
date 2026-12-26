export interface SkillItem {
  name: string;
  status: "Core" | "Active Focus" | "Applied" | "Exploring";
  note: string;
}

export interface SkillStation {
  id: string;
  stationNumber: string;
  title: string;
  objectLabel: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectEntry {
  id: string;
  code: string;
  title: string;
  tagline: string;
  status: "Featured Build" | "Upcoming";
  overview: string;
  sections: {
    heading: string;
    body?: string;
    bullets?: string[];
  }[];
  technologies: string[];
  screenshots: {
    title: string;
    caption: string;
    isPlaceholder: boolean;
  }[];
  links: {
    github?: { url: string; label: string; isPlaceholder: boolean };
    live?: { url: string; label: string; isPlaceholder: boolean };
  };
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: "Portfolio" | "Exploration";
  status: "completed" | "in_progress" | "locked";
  description: string;
  evidence: string;
}

export interface GuildMission {
  id: string;
  code: string;
  title: string;
  summary: string;
  highlights: string[];
  editableNote: string;
}

export interface EcosystemPillar {
  id: "evodoc" | "evocare" | "evodev";
  name: string;
  audience: string;
  role: string;
  description: string;
}

export interface LeadershipSkill {
  name: string;
  branch: "Outreach" | "Community" | "Coordination";
  context: string;
}

export interface CollectibleFact {
  id: string;
  worldId: string;
  x: number;
  y: number;
  title: string;
  fact: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    title: "DEEP'S WORLD",
    edition: "PLAYER 001 — DEVELOPER EDITION",
    taglinePrimary: "Developer by curiosity. Builder by passion.",
    taglineSecondary: "I build things with code, explore AI and turn ideas into experiences.",
    motto: "Don't just visit my portfolio. Explore my world.",
  },
  about: {
    name: "Deep",
    role: "Computer Science Student & Full-Stack / AI Builder",
    education: "B.Tech Computer Science Engineering — AI/ML specialization",
    introParagraphs: [
      "I'm a computer science student interested in AI, machine learning, web development and building meaningful digital experiences.",
      "I enjoy experimenting with new technologies, solving problems and turning ideas into working products.",
    ],
    interests: [
      "Artificial Intelligence & Agentic Systems",
      "Machine Learning & Deep Learning Foundations",
      "Interactive Web Experiences & Modern UI",
      "Product-Minded Full-Stack Engineering",
    ],
    learningJourney: [
      {
        phase: "Foundations",
        detail: "Problem solving and core programming with Python, C, C++, and JavaScript.",
      },
      {
        phase: "Web Craft",
        detail: "Building responsive interfaces and applications with HTML, CSS, React, Next.js, and Tailwind CSS.",
      },
      {
        phase: "AI / ML Specialization",
        detail: "Exploring Machine Learning, Deep Learning, LLMs, Generative AI, and Agentic AI workflows.",
      },
    ],
  },
  skillStations: [
    {
      id: "station-programming",
      stationNumber: "STATION 01",
      title: "PROGRAMMING",
      objectLabel: "Crafting Table",
      subtitle: "Core languages for algorithms, systems, and web logic.",
      items: [
        { name: "Python", status: "Core", note: "AI/ML experiments, scripting & problem solving" },
        { name: "C", status: "Applied", note: "Low-level fundamentals & memory concepts" },
        { name: "C++", status: "Applied", note: "Data structures, algorithms & OOP" },
        { name: "JavaScript", status: "Core", note: "Interactive web & application logic" },
      ],
    },
    {
      id: "station-ai-ml",
      stationNumber: "STATION 02",
      title: "AI AND MACHINE LEARNING",
      objectLabel: "Enchanting Table",
      subtitle: "Academic specialization and active exploration areas.",
      items: [
        { name: "Machine Learning", status: "Active Focus", note: "B.Tech AI/ML specialization core" },
        { name: "Deep Learning", status: "Active Focus", note: "Neural architectures & representation learning" },
        { name: "LLMs", status: "Exploring", note: "Prompt engineering & model integration" },
        { name: "Generative AI", status: "Exploring", note: "Building creative & useful AI-powered flows" },
        { name: "Agentic AI", status: "Exploring", note: "Tool-using workflows and autonomous reasoning" },
      ],
    },
    {
      id: "station-web-dev",
      stationNumber: "STATION 03",
      title: "WEB DEVELOPMENT",
      objectLabel: "Bookshelf",
      subtitle: "Frontend architecture, styling, and interactive interfaces.",
      items: [
        { name: "HTML", status: "Core", note: "Semantic structure & accessibility" },
        { name: "CSS", status: "Core", note: "Responsive layouts & visual polish" },
        { name: "JavaScript", status: "Core", note: "Client interactivity & DOM/Canvas workflows" },
        { name: "React", status: "Active Focus", note: "Component-driven UI & state management" },
        { name: "Next.js", status: "Active Focus", note: "App Router applications & production builds" },
        { name: "Tailwind CSS", status: "Active Focus", note: "Utility-first design systems" },
      ],
    },
    {
      id: "station-tools",
      stationNumber: "STATION 04",
      title: "TOOLS AND TECHNOLOGIES",
      objectLabel: "Redstone Furnace",
      subtitle: "Version control, hosting, backend services, and AI integrations.",
      items: [
        { name: "Git", status: "Core", note: "Version control & branching workflows" },
        { name: "GitHub", status: "Core", note: "Repositories & project collaboration" },
        { name: "Firebase", status: "Applied", note: "App backend & realtime services" },
        { name: "Vercel", status: "Applied", note: "Modern web deployment" },
        { name: "AI APIs", status: "Exploring", note: "Integrating intelligence into web apps" },
      ],
    },
  ] as SkillStation[],
  projects: [
    {
      id: "project-crowd-pulse",
      code: "PROJECT 01",
      title: "CROWD PULSE",
      tagline: "Smart stadium management platform for crowd intelligence and flow.",
      status: "Featured Build",
      overview:
        "A smart stadium management platform featuring crowd density visualization, interactive heatmaps, navigation and congestion hotspot identification.",
      sections: [
        {
          heading: "Problem Statement",
          body: "Large stadium venues experience bottlenecks at gates, concourses, and exits when visitors and operations teams lack clear, real-time spatial visibility into crowd distribution.",
        },
        {
          heading: "Solution",
          body: "Crowd Pulse brings crowd density visualization and interactive venue heatmaps together with guided navigation cues so congestion hotspots can be spotted early and visitors routed more smoothly.",
        },
        {
          heading: "Core Capabilities",
          bullets: [
            "Crowd density visualization across stadium zones",
            "Interactive heatmaps for spatial awareness",
            "Wayfinding and navigation support",
            "Congestion hotspot identification",
          ],
        },
      ],
      technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Interactive Visualization"],
      screenshots: [
        {
          title: "Heatmap & Zone Density Overview",
          caption: "Placeholder preview — add actual Crowd Pulse UI capture here.",
          isPlaceholder: true,
        },
        {
          title: "Navigation & Hotspot View",
          caption: "Placeholder preview — add actual route & hotspot capture here.",
          isPlaceholder: true,
        },
      ],
      links: {
        github: {
          url: "https://github.com/placeholder-deep/crowd-pulse",
          label: "GitHub Repository (Placeholder)",
          isPlaceholder: true,
        },
        live: {
          url: "https://crowd-pulse-demo.placeholder.example.com",
          label: "Live Demo (Placeholder)",
          isPlaceholder: true,
        },
      },
    },
    {
      id: "project-grind",
      code: "PROJECT 02",
      title: "GRIND",
      tagline: "Specialty coffee e-commerce experience built around product discovery and UX.",
      status: "Featured Build",
      overview:
        "A premium specialty coffee e-commerce experience focused on product discovery, modern UI/UX and interactive shopping experiences.",
      sections: [
        {
          heading: "Design Approach",
          body: "Designed to spotlight coffee origins, roast profiles, and brewing personality through warm editorial hierarchy, uncluttered browsing, and intentional visual pacing.",
        },
        {
          heading: "UX Improvements",
          body: "Focused on reducing friction between discovery and selection with clear flavor/roast cues, responsive layout rhythm, and interactive cart and product exploration flows.",
        },
        {
          heading: "Key Features",
          bullets: [
            "Curated specialty coffee product discovery",
            "Modern, tactile e-commerce UI/UX",
            "Interactive shopping and selection experience",
            "Responsive browsing across desktop and mobile",
          ],
        },
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
      screenshots: [
        {
          title: "Storefront & Product Discovery",
          caption: "Placeholder preview — add actual Grind storefront screenshot here.",
          isPlaceholder: true,
        },
        {
          title: "Interactive Product & Cart Flow",
          caption: "Placeholder preview — add actual Grind UX capture here.",
          isPlaceholder: true,
        },
      ],
      links: {
        live: {
          url: "https://grind-coffee.placeholder.example.com",
          label: "Live Website (Placeholder)",
          isPlaceholder: true,
        },
      },
    },
    {
      id: "project-future-builds",
      code: "PROJECT 03",
      title: "FUTURE BUILDS",
      tagline: "Upcoming AI/ML and full-stack builds currently in the workshop.",
      status: "Upcoming",
      overview:
        "An active excavation zone reserved for upcoming AI/ML experiments, agentic tooling, and full-stack web products currently under exploration.",
      sections: [
        {
          heading: "What's Next in the Mines",
          bullets: [
            "Applied AI/ML systems combining Python modeling with clean Next.js interfaces",
            "Agentic AI and LLM-powered developer workflows",
            "Full-stack experiments deployed and documented openly",
          ],
        },
      ],
      technologies: ["Python", "AI APIs", "Next.js", "Agentic AI", "Deep Learning"],
      screenshots: [
        {
          title: "Excavation in Progress",
          caption: "Placeholder slot — upcoming build screenshots will appear here upon release.",
          isPlaceholder: true,
        },
      ],
      links: {},
    },
  ] as ProjectEntry[],
  achievements: [
    {
      id: "ach-first-project",
      title: "First Project",
      category: "Portfolio",
      status: "completed",
      description: "Designed and built featured projects including Crowd Pulse and Grind.",
      evidence: "Backed by Crowd Pulse & Grind project documentation in Project Mines.",
    },
    {
      id: "ach-web-explorer",
      title: "Web Explorer",
      category: "Portfolio",
      status: "completed",
      description: "Built interactive web experiences using HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS.",
      evidence: "Demonstrated across Grind and this playable Phaser + Next.js portfolio.",
    },
    {
      id: "ach-ai-enthusiast",
      title: "AI Enthusiast",
      category: "Portfolio",
      status: "completed",
      description: "Pursuing B.Tech Computer Science Engineering with an AI/ML specialization.",
      evidence: "Active academic specialization in AI, Machine Learning, Deep Learning, LLMs, and Agentic AI.",
    },
    {
      id: "ach-first-deployment",
      title: "First Deployment",
      category: "Portfolio",
      status: "in_progress",
      description: "Prepare and link live production deployments for every featured build.",
      evidence: "In progress — project demo links currently use placeholders until live URLs are attached.",
    },
    {
      id: "ach-continuous-learner",
      title: "Continuous Learner",
      category: "Portfolio",
      status: "in_progress",
      description: "Ongoing journey into Deep Learning, Agentic AI, and full-stack architecture.",
      evidence: "In progress — continuously expanding skills and building Future Builds.",
    },
    {
      id: "ach-beyond-code",
      title: "Beyond Code",
      category: "Portfolio",
      status: "completed",
      description: "Led outreach, community engagement, and team coordination as Outreach Lead at EvoDoc.",
      evidence: "Featured in World 05 — The Guild Hall & Professional Experience.",
    },
    {
      id: "ach-world-traveler",
      title: "World Traveler",
      category: "Exploration",
      status: "locked",
      description: "Visit all six connected regions of Deep's World in a single adventure.",
      evidence: "Explore Spawn Village through Contact Portal (including The Guild Hall) to unlock.",
    },
    {
      id: "ach-gem-collector",
      title: "Gem Collector",
      category: "Exploration",
      status: "locked",
      description: "Find all hidden code gems tucked across platforms and caverns.",
      evidence: "Collect all 6 hidden gems across the world.",
    },
    {
      id: "ach-duck-debugger",
      title: "Rubber Duck Debugger",
      category: "Exploration",
      status: "locked",
      description: "Discovered the hidden golden rubber duck Easter egg.",
      evidence: "Inspect an unexpected perch high in the forest.",
    },
  ] as AchievementEntry[],
  educationAndJourney: [
    {
      period: "Current Degree",
      title: "B.Tech in Computer Science Engineering (AI/ML Specialization)",
      detail: "Building strong foundations in computer science, algorithms, machine learning, and intelligent systems.",
    },
    {
      period: "Craft & Practice",
      title: "Full-Stack Web & UI Engineering",
      detail: "Turning ideas into interactive experiences with React, Next.js, Tailwind CSS, and thoughtful UX design.",
    },
    {
      period: "Exploration",
      title: "Generative & Agentic AI",
      detail: "Experimenting with LLMs, AI APIs, and agentic workflows to bridge machine intelligence with user-centered software.",
    },
  ],
  guildHall: {
    signTitle: "THE GUILD HALL — WHERE IDEAS MEET PEOPLE.",
    signBody:
      "Step inside The Guild Hall or inspect the Courtyard Mission Board to explore Deep's professional experience as Outreach Lead at EvoDoc—where communication, community building, and technology meet.",
    npcName: "Guild Coordinator",
    npcDialogue:
      "Welcome to the Guild Hall! Here you'll discover another side of Deep's journey — leadership, outreach and collaboration beyond coding.",
    featuredExperience: {
      company: "EvoDoc",
      role: "Outreach Lead",
      dates: "[Add exact employment dates]",
      datesIsPlaceholder: true,
      website: "https://evodoc.in",
      websiteIsPlaceholder: false,
      responsibilitiesSummary:
        "Outreach, community engagement, communication and team coordination.",
      context:
        "I worked as an Outreach Lead for EvoDoc, contributing to outreach initiatives, community engagement and communication around the EvoDoc ecosystem.",
      editablePlaceholderNote:
        "Editable placeholder: Add verified employment dates, specific initiative highlights, or official EvoDoc links in game/data/portfolio.ts.",
    },
    ecosystem: [
      {
        id: "evodoc",
        name: "EvoDoc",
        audience: "Doctor-Focused Product",
        role: "Clinical & Doctor Experience",
        description:
          "Doctor-focused product within the ecosystem designed around clinician workflows and medical practice engagement.",
      },
      {
        id: "evocare",
        name: "EvoCare",
        audience: "Patient-Focused Product",
        role: "Care & Patient Experience",
        description:
          "Patient-focused product connecting individuals to care pathways and clearer health communication.",
      },
      {
        id: "evodev",
        name: "EvoDev",
        audience: "Ecosystem Technology",
        role: "Engineering & Infrastructure Core",
        description:
          "Technology layer powering the connected EvoDoc and EvoCare ecosystem.",
      },
    ] as EcosystemPillar[],
    missions: [
      {
        id: "mission-outreach",
        code: "MISSION 01",
        title: "OUTREACH",
        summary:
          "Leading outreach and clear communication initiatives to introduce the EvoDoc vision to people and stakeholders.",
        highlights: [
          "Represented EvoDoc across outreach initiatives and external communication touchpoints.",
          "Translated the ecosystem story clearly for non-technical and technical audiences alike.",
          "Prepared structured outreach messaging aligned with product goals.",
        ],
        editableNote: "Placeholder: Add specific verified outreach campaigns or milestones here.",
      },
      {
        id: "mission-community",
        code: "MISSION 02",
        title: "COMMUNITY BUILDING",
        summary:
          "Fostering active community engagement and building lasting relationships around the EvoDoc ecosystem.",
        highlights: [
          "Nurtured community engagement through consistent follow-ups and open dialogue.",
          "Focused on relationship building, trust, and meaningful two-way feedback.",
          "Helped bridge community perspectives back to the broader team.",
        ],
        editableNote: "Placeholder: Add specific community formats or events when ready.",
      },
      {
        id: "mission-coordination",
        code: "MISSION 03",
        title: "TEAM COORDINATION",
        summary:
          "Collaborating alongside and coordinating with an outreach team to keep shared initiatives moving smoothly.",
        highlights: [
          "Coordinated outreach tasks and communication flow across team members.",
          "Supported alignment between outreach efforts and ecosystem priorities.",
          "Practiced collaborative problem-solving and shared accountability.",
        ],
        editableNote: "Placeholder: Add verified team structure or workflow details if desired.",
      },
      {
        id: "mission-ecosystem",
        code: "MISSION 04",
        title: "PRODUCT ECOSYSTEM",
        summary:
          "Communicating how EvoDoc, EvoCare, and EvoDev connect doctors, patients, and underlying technology.",
        highlights: [
          "EvoDoc — Doctor-focused product supporting clinical interaction.",
          "EvoCare — Patient-focused product centered on patient experience.",
          "EvoDev — Technology powering and connecting the ecosystem.",
        ],
        editableNote: "Placeholder: Link official product pages once published.",
      },
    ] as GuildMission[],
    leadershipSkills: [
      {
        name: "Communication",
        branch: "Outreach",
        context: "Explaining ideas clearly across diverse audiences and contexts.",
      },
      {
        name: "Community engagement",
        branch: "Community",
        context: "Creating welcoming conversations and sustained community connection.",
      },
      {
        name: "Team coordination",
        branch: "Coordination",
        context: "Aligning outreach team members around shared priorities.",
      },
      {
        name: "Outreach strategy",
        branch: "Outreach",
        context: "Planning structured outreach approaches for the EvoDoc ecosystem.",
      },
      {
        name: "Relationship building",
        branch: "Community",
        context: "Developing thoughtful, long-term connections with people.",
      },
      {
        name: "Collaboration",
        branch: "Coordination",
        context: "Working smoothly across people, outreach efforts, and product goals.",
      },
      {
        name: "Problem-solving",
        branch: "Coordination",
        context: "Adapting communication and plans when navigating real-world challenges.",
      },
      {
        name: "Professional communication",
        branch: "Outreach",
        context: "Representing EvoDoc with clarity, empathy, and professionalism.",
      },
    ] as LeadershipSkill[],
  },
  contact: {
    portalQuote: "Every adventure starts somewhere. Let's build something together.",
    email: "deepbhai094@gmail.com",
    emailIsPlaceholder: false,
    github: "https://github.com/deepjainlearnscoding",
    githubIsPlaceholder: false,
    linkedin: "https://www.linkedin.com/in/deep-sand-7a0611371",
    linkedinIsPlaceholder: false,
    resumePath: "/resume",
  },
  collectibles: [
    {
      id: "gem-village",
      worldId: "spawn-village",
      x: 920,
      y: 260,
      title: "Village Rooftop Gem",
      fact: "Fun Fact: Deep's World runs real Phaser 3 Arcade Physics inside a Next.js App Router shell.",
    },
    {
      id: "gem-forest",
      worldId: "crafting-forest",
      x: 2450,
      y: 210,
      title: "Canopy Gem",
      fact: "Fun Fact: Every pixel sprite in this world was generated from a consistent master grid palette.",
    },
    {
      id: "gem-mines",
      worldId: "project-mines",
      x: 4120,
      y: 245,
      title: "Cavern Ore Gem",
      fact: "Fun Fact: Crowd Pulse was conceptualized around visual clarity for dense stadium environments.",
    },
    {
      id: "gem-mountain",
      worldId: "achievement-mountain",
      x: 5820,
      y: 185,
      title: "Summit Gem",
      fact: "Fun Fact: Every achievement status reflects real progress—no fabricated stats!",
    },
    {
      id: "gem-guild",
      worldId: "guild-hall",
      x: 7560,
      y: 270,
      title: "Guild Loft Gem",
      fact: "Fun Fact: EvoDoc, EvoCare, and EvoDev unite doctors, patients, and technology under one ecosystem.",
    },
    {
      id: "gem-portal",
      worldId: "contact-portal",
      x: 8680,
      y: 270,
      title: "Clearing Gem",
      fact: "Fun Fact: You've reached the eastern clearing—thanks for exploring Deep's World!",
    },
  ] as CollectibleFact[],
};
