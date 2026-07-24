// Default portfolio content. The admin page overrides these in the database.
// Icon fields are string keys — see iconMap in the page component.

export type PortfolioContent = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  hero: {
    availability: string;
    greeting: string;
    firstName: string;
    lastName: string;
    tagline: string;
    intro: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    ctaTertiary: { label: string; href: string };
    stats: { n: number; suffix: string; label: string }[];
    floatCards: { icon: string; label: string; value: string }[];
    marquee: string[];
  };
  about: {
    heading: string;
    highlightWord: string;
    body: string;
    miniCards: { icon: string; title: string; description: string }[];
    mission: string;
    philosophy: string;
    timeline: { year: string; title: string; description: string }[];
  };
  services: {
    heading: string;
    subheading: string;
    items: { n: string; icon: string; title: string; description: string }[];
  };
  values: {
    heading: string;
    items: { icon: string; title: string; description: string }[];
  };
  projects: {
    heading: string;
    items: {
      tag: string;
      title: string;
      overview: string;
      objectives: string;
      challenges: string;
      solution: string;
      outcome: string;
      tools: string[];
    }[];
  };
  skills: {
    heading: string;
    items: { title: string; value: number }[];
  };
  certifications: {
    heading: string;
    items: { year: string; title: string; by: string }[];
  };
  testimonials: {
    heading: string;
    items: { quote: string; name: string; role: string }[];
  };
  blog: {
    heading: string;
    items: { title: string; excerpt: string }[];
  };
  resume: {
    heading: string;
    body: string;
    experience: string[];
    education: string[];
    achievements: string[];
    coreSkills: string[];
  };
  contact: {
    heading: string;
    highlightWord: string;
    body: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    scheduleUrl: string;
    resumeUrl: string;
  };
  footer: {
    tagline: string;
  };
  nav: { label: string; href: string }[];
};

export const defaultPortfolio: PortfolioContent = {
  meta: {
    title: "Nkumeh Favour Alozie — Project Manager & Executive VA Portfolio",
    description:
      "Portfolio of Nkumeh Favour Alozie — Project Manager, Executive Virtual Assistant, Operations Coordinator, and AI & Automation enthusiast helping teams deliver better results.",
    ogTitle: "Nkumeh Favour Alozie — Portfolio",
    ogDescription:
      "Project management, executive support, operations coordination, and AI-driven productivity — built for founders, executives, and global teams.",
  },
  hero: {
    availability: "Available for new projects — 2026",
    greeting: "Hi, I'm",
    firstName: "Nkumeh",
    lastName: "Favour Alozie.",
    tagline: "Project Manager & Executive Operations Professional helping teams deliver better results.",
    intro:
      "I help businesses, startups, NGOs, and executives stay organized, streamline operations, coordinate projects, and improve productivity through efficient systems and modern digital tools.",
    ctaPrimary: { label: "View Portfolio", href: "#projects" },
    ctaSecondary: { label: "Download Resume", href: "#resume" },
    ctaTertiary: { label: "Let's Work Together", href: "#contact" },
    stats: [
      { n: 40, suffix: "+", label: "Projects delivered" },
      { n: 12, suffix: "+", label: "Tools mastered" },
      { n: 98, suffix: "%", label: "On-time delivery" },
    ],
    floatCards: [
      { icon: "CheckCircle2", label: "Status", value: "On track — 6 projects" },
      { icon: "Sparkles", label: "AI Ops", value: "Workflows automated" },
    ],
    marquee: ["Notion", "Asana", "Trello", "Jira", "Google Workspace", "Microsoft 365", "HubSpot", "Zendesk", "Slack", "Zapier", "Make", "ChatGPT"],
  },
  about: {
    heading: "An operator who turns intention into",
    highlightWord: "execution",
    body: "I've spent the past years building the muscle for the work executives rely on but rarely have time to design: crisp systems, faithful documentation, calm coordination, and quiet ownership of the details that make projects land.",
    miniCards: [
      { icon: "ShieldCheck", title: "Confidentiality", description: "Discretion by default." },
      { icon: "Compass", title: "Clarity", description: "Simple beats clever." },
      { icon: "Rocket", title: "Momentum", description: "Ship weekly." },
      { icon: "Brain", title: "Curiosity", description: "Always upgrading." },
    ],
    mission:
      "Help teams simplify operations, deliver successful projects, and build efficient systems through organization, technology, and strategic execution.",
    philosophy:
      "Lead with clarity, follow through with rigor, and leave every process better than I found it. People do their best work when the system supports them.",
    timeline: [
      { year: "2026", title: "Project Manager & Executive VA", description: "Multi-project delivery for founders, NGOs and small teams." },
      { year: "2025", title: "Operations Coordinator", description: "Systems, SOPs, and cross-functional coordination." },
      { year: "2024", title: "Executive Virtual Assistant", description: "Inbox, calendar and stakeholder communications." },
      { year: "2023", title: "Foundations", description: "Google Workspace, Microsoft 365, Notion, Trello, Asana." },
    ],
  },
  services: {
    heading: "Services designed to make teams calmer and faster.",
    subheading: "A full stack of executive, project and operations capabilities — chosen to remove friction from the work you actually care about.",
    items: [
      { n: "01", icon: "Target", title: "Project Management", description: "End-to-end project planning, execution, and delivery with clear milestones." },
      { n: "02", icon: "Users", title: "Executive Virtual Assistance", description: "Confidential support for founders and executives — inbox, calendar, follow-ups." },
      { n: "03", icon: "Workflow", title: "Operations Coordination", description: "Systems, SOPs and cross-functional workflows that scale with your team." },
      { n: "04", icon: "Calendar", title: "Calendar & Email", description: "Zero-inbox routines, meeting orchestration, and priority triage." },
      { n: "05", icon: "FileText", title: "Project Documentation", description: "Charters, briefs, status reports, and knowledge bases teams actually use." },
      { n: "06", icon: "MessageSquare", title: "Meeting Coordination", description: "Agendas, minutes, action logs and stakeholder follow-through." },
      { n: "07", icon: "Database", title: "CRM Management", description: "Pipeline hygiene, segmentation, and reporting across HubSpot, Zoho, Zendesk." },
      { n: "08", icon: "Chrome", title: "Google Workspace", description: "Docs, Sheets, Drive, Calendar, and Meet — set up for productivity." },
      { n: "09", icon: "FileSpreadsheet", title: "Microsoft Office", description: "Word, Excel, Outlook, PowerPoint — executive-grade documents." },
      { n: "10", icon: "Sparkles", title: "AI Productivity", description: "Prompting, GPT-powered workflows, automation and content ops." },
      { n: "11", icon: "Zap", title: "Workflow Automation", description: "Zapier, Make, Notion automations — remove manual toil." },
      { n: "12", icon: "Search", title: "Research & Reporting", description: "Market research, briefs, and decision-ready summaries." },
      { n: "13", icon: "Headphones", title: "Stakeholder Communication", description: "Clear updates across leaders, clients and cross-functional teams." },
      { n: "14", icon: "BarChart3", title: "Data Management", description: "Trackers, dashboards, and clean data across tools." },
      { n: "15", icon: "Briefcase", title: "Administrative Support", description: "Travel, expenses, procurement, and personal admin done right." },
    ],
  },
  values: {
    heading: "Traits that show up on Monday morning — not just on paper.",
    items: [
      { icon: "Layers", title: "Highly Organized", description: "Structure wins. I turn chaos into calm, trackable systems." },
      { icon: "MessageSquare", title: "Strong Communication", description: "Crisp writing, clean updates, no ambiguity for stakeholders." },
      { icon: "Compass", title: "Problem Solver", description: "Root-cause first. Simple, durable fixes over quick patches." },
      { icon: "CheckCircle2", title: "Attention to Detail", description: "Nothing slips — from calendars to case study copy." },
      { icon: "Brain", title: "Fast Learner", description: "New tool, new industry, new team — I ramp fast." },
      { icon: "Star", title: "Leadership Mindset", description: "I own outcomes and lift the standard around me." },
      { icon: "ShieldCheck", title: "Confidentiality", description: "Discretion is a default, not a policy." },
      { icon: "Briefcase", title: "Business Focused", description: "Every action tied to a business result." },
      { icon: "Rocket", title: "Continuous Improvement", description: "Retros, reviews, and better every sprint." },
    ],
  },
  projects: {
    heading: "Selected work across NGOs, startups and executive teams.",
    items: [
      { tag: "NGO Ops", title: "NGO Project Tracker in Notion", overview: "A unified Notion workspace for tracking programs, donors, budgets and field activities for a community NGO.", objectives: "Give leadership real-time visibility into program progress and donor commitments.", challenges: "Fragmented spreadsheets, inconsistent reporting cadence, and no single source of truth.", solution: "Designed a relational Notion system with linked databases, roll-ups and automated status views.", tools: ["Notion", "Google Sheets", "Slack"], outcome: "40% faster reporting cycle and 100% donor-report on-time delivery." },
      { tag: "Training", title: "Digital Skills Training Program", overview: "Coordinated a cohort-based digital skills program for early-career professionals.", objectives: "Enroll, onboard and graduate learners with measurable skill uplift.", challenges: "Distributed learners, mentor scheduling, and progress tracking.", solution: "Built a training ops backbone with Trello boards, Google Forms assessments and weekly reporting.", tools: ["Trello", "Google Forms", "Google Meet"], outcome: "92% completion rate across three cohorts." },
      { tag: "Community", title: "Community Outreach Project", overview: "Planned and executed a community outreach initiative reaching 500+ residents.", objectives: "Deliver a coordinated field event with volunteers, vendors and stakeholders.", challenges: "Tight timeline, multi-party coordination, and on-day logistics.", solution: "RACI matrix, run-of-show, risk register and daily standups in the week of execution.", tools: ["Asana", "Google Docs", "WhatsApp"], outcome: "Delivered on time, under budget, with zero critical incidents." },
      { tag: "Executive", title: "Executive Calendar Management System", overview: "Redesigned a founder's calendar and inbox operating rhythm.", objectives: "Protect deep-work blocks and eliminate scheduling friction.", challenges: "Overbooked days, timezone conflicts, and reactive inbox.", solution: "Priority framework, buffer blocks, templated replies and delegated triage.", tools: ["Google Calendar", "Gmail", "Calendly"], outcome: "12+ hours of reclaimed deep-work time per week." },
      { tag: "Automation", title: "Workflow Automation Demo", overview: "Automated a lead-to-CRM-to-onboarding flow for a service business.", objectives: "Cut manual data entry and shorten onboarding time.", challenges: "Manual copy-paste between form, CRM and drive folders.", solution: "Zapier + Make routed leads, created CRM records, provisioned folders, and sent welcome sequences.", tools: ["Zapier", "Make", "HubSpot", "Google Drive"], outcome: "Onboarding time reduced from 2 days to 15 minutes." },
      { tag: "PMO", title: "Project Budget & Risk Dashboard", overview: "A living dashboard for budget burn, risk register and milestone health.", objectives: "Give sponsors weekly clarity without another status meeting.", challenges: "Data trapped in silos and stale weekly decks.", solution: "Sheets model + charted dashboard with owner assignments and RAG status.", tools: ["Google Sheets", "Looker Studio", "Jira"], outcome: "Cancelled the weekly status meeting — stakeholders self-serve." },
    ],
  },
  skills: {
    heading: "The tools and disciplines behind the outcomes.",
    items: [
      { title: "Project Management", value: 92 },
      { title: "Operations", value: 90 },
      { title: "Executive Support", value: 95 },
      { title: "Google Workspace", value: 94 },
      { title: "Microsoft Office", value: 90 },
      { title: "Notion", value: 92 },
      { title: "Asana", value: 88 },
      { title: "Trello", value: 90 },
      { title: "Jira", value: 82 },
      { title: "CRM (HubSpot/Zoho)", value: 85 },
      { title: "Zendesk", value: 80 },
      { title: "AI Tools", value: 90 },
      { title: "Communication", value: 95 },
      { title: "Documentation", value: 93 },
      { title: "Research", value: 88 },
      { title: "Scheduling", value: 94 },
      { title: "Reporting", value: 90 },
      { title: "Problem Solving", value: 92 },
      { title: "Leadership", value: 88 },
    ],
  },
  certifications: {
    heading: "Continuous professional development.",
    items: [
      { year: "2026", title: "AI Productivity & Prompting", by: "Continuous learning track" },
      { year: "2025", title: "Project Management Foundations", by: "Google / Coursera" },
      { year: "2025", title: "Notion for Teams", by: "Notion Academy" },
      { year: "2024", title: "Asana Workflow Specialist", by: "Asana Academy" },
      { year: "2024", title: "Trello Project Boards", by: "Atlassian Learning" },
      { year: "2024", title: "Jira Fundamentals", by: "Atlassian Learning" },
      { year: "2024", title: "CRM Essentials", by: "HubSpot Academy" },
      { year: "2023", title: "Zendesk Support Agent", by: "Zendesk Training" },
      { year: "2023", title: "Google Workspace Administration", by: "Google" },
      { year: "2023", title: "Microsoft Office Specialist Track", by: "Microsoft Learn" },
    ],
  },
  testimonials: {
    heading: "What collaborators say.",
    items: [
      { quote: "Favour turned our operations from reactive to proactive. Every meeting has an agenda, every project has an owner, and every deadline is met.", name: "Program Director", role: "Community NGO" },
      { quote: "One of the most organized professionals I've worked with. She thinks two weeks ahead and quietly removes blockers before they surface.", name: "Startup Founder", role: "SaaS company" },
      { quote: "Her documentation is the reason our team scaled without chaos. Clear, consistent, and actually maintained.", name: "Operations Lead", role: "Consulting firm" },
      { quote: "Reliable under pressure and calm in every room. Executives trust her instantly — and so do their calendars.", name: "Executive Coach", role: "Independent" },
    ],
  },
  blog: {
    heading: "Notes on operations, leadership and AI.",
    items: [
      { title: "Lessons I've Learned Managing Projects", excerpt: "Field notes on kick-offs, status rituals, and the meetings you should cancel." },
      { title: "How AI Is Changing Executive Support", excerpt: "Practical GPT workflows that give hours back to founders and their teams." },
      { title: "5 Habits of High Performing Teams", excerpt: "What consistently high-output teams do differently — and how to install it." },
      { title: "Building Better Systems", excerpt: "From SOP to self-serve: designing operations people actually follow." },
      { title: "Project Planning Mistakes", excerpt: "The five planning mistakes I see most and the one-page fix for each." },
      { title: "Leadership and Accountability", excerpt: "Ownership beats authority. Building an accountable culture, quietly." },
    ],
  },
  resume: {
    heading: "A snapshot of experience, skills and achievements.",
    body: "Download the full resume, or scan the interactive summary. Every line here is backed by delivered work and verifiable outcomes.",
    experience: [
      "Project Manager & Executive VA — multi-client (2026)",
      "Operations Coordinator — NGO & startups (2025)",
      "Executive Virtual Assistant — founders & consultants (2024)",
    ],
    education: ["BSc — completed", "Continuous professional development"],
    achievements: [
      "Delivered 40+ projects across NGOs, startups and executives",
      "Reduced onboarding time from 2 days to 15 minutes with automation",
      "Reclaimed 12+ deep-work hours weekly for a founder",
    ],
    coreSkills: ["Project management", "Executive support", "Operations", "Notion / Asana / Trello / Jira", "AI productivity"],
  },
  contact: {
    heading: "Let's build something",
    highlightWord: "meaningful",
    body: "Whether you need a project delivered, an executive supported, or an operation quietly transformed — I'd love to hear about it.",
    email: "favour.alozie@example.com",
    phone: "Available on request",
    location: "Nigeria — Remote worldwide",
    linkedin: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
    scheduleUrl: "#",
    resumeUrl: "#",
  },
  footer: {
    tagline: "Project Manager • Executive Virtual Assistant • Operations Coordinator • AI & Automation Enthusiast.",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Insights", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};
