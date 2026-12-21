// Default portfolio content for Favour Alozie Nkumeh.
// Overrides can be saved in Supabase (`site_content` key: "portfolio") via /admin.
// Content integrity rule: only verified roles, recognitions, and qualitative outcomes are included.

export type ServiceCategory = {
  code: string;
  icon: string;
  title: string;
  value: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  organisation: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  recognition?: string;
};

export type ProjectCaseStudy = {
  id: string;
  engagement: string;
  organisation: string;
  category: string;
  context: string;
  challenge: string;
  responsibility: string;
  actions: string[];
  outcomes: string;
  tools: string[];
};

export type LeadershipItem = {
  title: string;
  organisation: string;
  period: string;
  badge?: string;
  description: string;
  points: string[];
};

export type SkillCategory = {
  title: string;
  icon: string;
  note?: string;
  items: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  status: "Completed" | "In Progress" | "Independent Learning" | "Status Pending Verification";
  period: string;
  details: string;
  certificateUrl?: string;
};

export type InsightItem = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  body: string;
  linkedinUrl?: string;
  isDraftNote?: boolean;
};

export type RecognitionItem = {
  type: "Award" | "Recommendation" | "Client Feedback" | "Colleague Feedback";
  title: string;
  issuer: string;
  year: string;
  quote: string;
  verified: boolean;
};

export type PortfolioContent = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    badge: string;
    headline: string;
    supportingStatement: string;
    philosophy: string;
    portraitUrl: string;
    portraitAlt: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    ctaTertiary: { label: string };
  };
  about: {
    heading: string;
    lead: string;
    paragraphs: string[];
    audiences: string[];
    availabilityNote: string;
  };
  services: {
    heading: string;
    subheading: string;
    categories: ServiceCategory[];
  };
  experience: {
    heading: string;
    subheading: string;
    note: string;
    items: ExperienceItem[];
  };
  projects: {
    heading: string;
    subheading: string;
    items: ProjectCaseStudy[];
  };
  leadership: {
    heading: string;
    subheading: string;
    items: LeadershipItem[];
  };
  skills: {
    heading: string;
    subheading: string;
    categories: SkillCategory[];
  };
  education: {
    heading: string;
    subheading: string;
    items: EducationItem[];
  };
  values: {
    heading: string;
    subheading: string;
    items: { icon: string; title: string; description: string }[];
  };
  insights: {
    heading: string;
    subheading: string;
    categories: string[];
    linkedinProfileUrl: string;
    items: InsightItem[];
  };
  recognition: {
    heading: string;
    subheading: string;
    items: RecognitionItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    location: string;
    linkedin: string;
    scheduleUrl: string;
    resumeUrl: string;
    enquiryTypes: string[];
  };
  footer: {
    name: string;
    positioning: string;
    philosophy: string;
    availability: string;
  };
};

export const defaultPortfolio: PortfolioContent = {
  meta: {
    title: "Favour Alozie Nkumeh — Business Development & Operations Professional",
    description:
      "Portfolio of Favour Alozie Nkumeh — Business Development & Operations Professional. Think. Solve. Deliver. Business growth, operational coordination, project delivery, and organisational support.",
    ogTitle: "Favour Alozie Nkumeh — Business Development & Operations Professional",
    ogDescription:
      "Turning Business Priorities Into Practical Execution. Business development, operations coordination, project delivery, and people development.",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Leadership", href: "#leadership" },
    { label: "Insights", href: "#insights" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    badge: "",
    headline: "Turning Business Priorities Into Practical Execution.",
    supportingStatement:
      "I'm Favour Alozie Nkumeh, a Business Development & Operations Professional working across business growth, operational coordination, project delivery and organisational support.\n\nI help businesses and teams identify opportunities, organise their operations, coordinate projects and move important priorities from planning to execution.",
    philosophy: "Think. Solve. Deliver.",
    portraitUrl: "/alozie.png",
    portraitAlt: "Favour Alozie Nkumeh — Business Development & Operations Professional",
    ctaPrimary: { label: "Explore My Experience", href: "#experience" },
    ctaSecondary: { label: "Let's Work Together", href: "#contact" },
    ctaTertiary: { label: "Download My CV" },
  },
  about: {
    heading: "A practical operator focused on clarity, coordination, and follow-through.",
    lead: "My professional journey combines business development, operations, project coordination, education, stakeholder engagement and programme leadership.",
    paragraphs: [
      "I enjoy understanding problems, identifying opportunities, developing practical solutions, and ensuring that plans move into execution. Across commercial consulting, marketplace operations, classroom leadership, office administration, and community programme direction, my focus has consistently been the same: bringing structure to competing priorities so people and organisations can achieve their objectives.",
      "I do not wait passively for instructions or treat operations as mere box-ticking. I take ownership—researching markets and prospects, organising documentation and workflows, coordinating teams across constraints, and keeping stakeholders aligned from initial plan to final delivery.",
      "I work with founders, CEOs, growing businesses, NGOs, and project teams in Nigeria and internationally across remote, hybrid, and on-site engagements.",
    ],
    audiences: [
      "Founders & CEOs",
      "Small & Medium-Sized Businesses",
      "Startups & Growing Organisations",
      "NGOs & Development Organisations",
      "International & Remote Teams",
      "Project & Programme Teams",
    ],
    availabilityNote: "Open to full-time, contract, remote, and hybrid roles in Nigeria and internationally.",
  },
  services: {
    heading: "Core Professional Services",
    subheading:
      "Four integrated areas of contribution designed to help businesses grow, operate smoothly, and execute with accountability.",
    categories: [
      {
        code: "01",
        icon: "TrendingUp",
        title: "Business Development & Growth Support",
        value:
          "Helping businesses identify opportunities, build relationships and create a more organised approach to growth.",
        items: [
          "Business and market research",
          "Prospect identification",
          "Lead generation",
          "B2B and B2C outreach",
          "Sales pipeline support",
          "Relationship management",
          "Client engagement",
          "Business development coordination",
          "Opportunity research",
        ],
      },
      {
        code: "02",
        icon: "Workflow",
        title: "Business Operations & Executive Support",
        value:
          "Helping business owners and teams reduce operational friction and maintain better control of daily activities.",
        items: [
          "Business operations coordination",
          "Operational workflow organisation",
          "Process documentation",
          "SOP development and maintenance",
          "Executive support",
          "Meeting and stakeholder coordination",
          "Business documentation",
          "Administrative process improvement",
          "Research and reporting",
          "Task and priority management",
        ],
      },
      {
        code: "03",
        icon: "Target",
        title: "Project & Programme Management",
        value:
          "Helping teams maintain clarity, accountability and forward momentum throughout project execution.",
        items: [
          "Project planning and coordination",
          "Programme implementation",
          "Task allocation and tracking",
          "Timeline and milestone monitoring",
          "Team coordination",
          "Stakeholder communication",
          "Progress reporting",
          "Meeting coordination and documentation",
          "Risk and issue tracking",
          "Programme monitoring and evaluation support",
        ],
      },
      {
        code: "04",
        icon: "Users",
        title: "Education, Mentorship & People Development",
        value:
          "Helping people develop skills, improve their confidence and translate learning into practical action.",
        items: [
          "Teaching and learning support",
          "Mentorship and accountability",
          "Professional development support",
          "Community programme coordination",
          "Learning programme organisation",
          "Career development support",
          "Knowledge sharing",
        ],
      },
    ],
  },
  experience: {
    heading: "Professional Experience",
    subheading:
      "Verified engagements across business development, marketplace operations, programme leadership, education, and office administration.",
    note: "Only verified roles and recognitions are listed. Employment dates can be added or updated via Admin.",
    items: [
      {
        role: "Business Development & Sales Consultant",
        organisation: "JRC",
        period: "",
        location: "Consulting & Recruitment",
        summary:
          "Supporting commercial growth through structured prospect research, strategic outreach, and client consultation coordination.",
        highlights: [
          "Conducted business development and prospect research to identify potential individual and corporate clients.",
          "Executed strategic outreach and relationship building to open qualified conversations.",
          "Supported sales conversations and consultation bookings across service lines.",
          "Promoted project management coaching, career coaching, consulting, and recruitment services.",
          "Contributed directly to ongoing business growth initiatives.",
        ],
      },
      {
        role: "Business Operations",
        organisation: "NovaParking",
        period: "",
        location: "Parking Marketplace Platform",
        summary:
          "Supporting business development and day-to-day operational execution for a parking marketplace platform.",
        highlights: [
          "Supported business development and operational activities across the marketplace platform.",
          "Researched potential parking space hosts and business partners.",
          "Identified host and partnership acquisition opportunities.",
          "Supported outreach and host activation initiatives.",
          "Worked across geographical and operational constraints to improve execution.",
        ],
      },
      {
        role: "Programme Director",
        organisation: "NYSC CDS Legal Aid Group",
        period: "2026",
        location: "Community Development Service",
        recognition: "Best Programme Director Award (2026)",
        summary:
          "Led a 16-member team to plan, coordinate, and deliver community legal aid programmes and stakeholder initiatives.",
        highlights: [
          "Provided leadership and coordination for a 16-member team.",
          "Coordinated more than nine programmes and activities from planning through delivery.",
          "Supported programme planning, implementation, and stakeholder engagement.",
          "Promoted accountability and active participation across the team.",
          "Recognised with the Best Programme Director Award in 2026.",
        ],
      },
      {
        role: "Teaching Experience",
        organisation: "Terrance Super Star School",
        period: "",
        location: "Education",
        summary:
          "Delivered structured classroom instruction and student support across a large school population.",
        highlights: [
          "Taught and supported students' academic learning and personal development.",
          "Managed classroom responsibilities, structure, and daily communication.",
          "Worked with a large student population of over 150 students.",
          "Strengthened communication, patience, coordination, and people-management capabilities.",
        ],
      },
      {
        role: "Office Assistant",
        organisation: "Nopex Global Ventures",
        period: "",
        location: "Operations & Administration",
        summary:
          "Supported daily office operations and improved internal filing and documentation systems.",
        highlights: [
          "Supported office administration and business documentation.",
          "Improved filing structure and document organisation for easier retrieval.",
          "Supported day-to-day office operations and administrative continuity.",
        ],
      },
    ],
  },
  projects: {
    heading: "Selected Projects & Professional Contributions",
    subheading:
      "Real engagements presented with clear context, responsibilities, actions, and honest qualitative outcomes. Select any card to read the full case study.",
    items: [
      {
        id: "jrc-business-development",
        engagement: "Business Development & Prospecting",
        organisation: "JRC Consulting",
        category: "Business Development",
        context:
          "JRC offers project management coaching, career coaching, consulting, and recruitment services to both individual professionals and corporate clients.",
        challenge:
          "Expanding client reach required consistent prospect research, structured outreach, and reliable coordination between initial interest and consultation bookings.",
        responsibility:
          "Business Development & Sales Consultant responsible for prospecting, outreach, relationship building, and supporting consultation conversions.",
        actions: [
          "Researched and mapped potential individual and corporate prospects aligned with JRC's coaching and consulting services.",
          "Conducted targeted outreach and maintained follow-up communication to build trust.",
          "Supported sales conversations and coordinated consultation bookings for the advisory team.",
        ],
        outcomes:
          "Strengthened JRC's outward pipeline consistency and created a more structured pathway from prospect identification to booked consultations.",
        tools: ["Market Research", "B2B & B2C Outreach", "Pipeline Coordination", "Relationship Management"],
      },
      {
        id: "novaparking-operations",
        engagement: "Host Acquisition & Business Development",
        organisation: "NovaParking",
        category: "Business Operations",
        context:
          "NovaParking operates a parking marketplace platform connecting drivers with available parking spaces provided by hosts and business partners.",
        challenge:
          "Growing marketplace supply required identifying viable parking space hosts, conducting outreach, and coordinating activation across geographical and operational constraints.",
        responsibility:
          "Business Operations contributor supporting host research, acquisition outreach, and operational coordination.",
        actions: [
          "Researched prospective parking space hosts and commercial partners in target areas.",
          "Identified acquisition opportunities and supported structured host outreach.",
          "Coordinated host activation steps while adapting to local geographical and operational constraints.",
        ],
        outcomes:
          "Improved host-side outreach execution and helped bridge early operational gaps between prospect identification and platform onboarding.",
        tools: ["Partner Research", "Host Activation", "Operations Coordination", "Problem-Solving"],
      },
      {
        id: "nysc-programme-leadership",
        engagement: "Programme Leadership & Community Engagement",
        organisation: "NYSC CDS Legal Aid Group",
        category: "Programme Management",
        context:
          "The NYSC Community Development Service (CDS) Legal Aid Group plans and delivers community-facing legal awareness and support programmes through volunteer corps members.",
        challenge:
          "Coordinating a 16-member team across multiple community initiatives required clear planning, role accountability, and dependable stakeholder communication.",
        responsibility:
          "Programme Director overseeing team coordination, programme planning, stakeholder engagement, and execution.",
        actions: [
          "Led and coordinated a 16-member team across planning and implementation cycles.",
          "Organised and delivered more than nine distinct programmes and group activities.",
          "Established clear accountability expectations and encouraged active participation across members and stakeholders.",
        ],
        outcomes:
          "Successfully delivered over nine programmes with strong team cohesion, earning the Best Programme Director Award in 2026.",
        tools: ["Programme Planning", "Team Leadership", "Stakeholder Engagement", "Execution Tracking"],
      },
      {
        id: "terrance-education-delivery",
        engagement: "Educational Delivery & Student Development",
        organisation: "Terrance Super Star School",
        category: "Education & People",
        context:
          "Terrance Super Star School serves a large student body requiring structured instruction, classroom organisation, and attentive student support.",
        challenge:
          "Maintaining engagement, clarity, and order while teaching and supporting a student population of over 150 students.",
        responsibility:
          "Classroom teacher responsible for lesson delivery, classroom management, and student development support.",
        actions: [
          "Planned and delivered lessons tailored to students' learning needs.",
          "Managed daily classroom responsibilities and clear communication across large groups.",
          "Built patience, adaptability, and structured people-management habits under high-volume classroom demands.",
        ],
        outcomes:
          "Supported consistent student learning across a 150+ student population while honing communication and group coordination skills transferable to corporate leadership.",
        tools: ["Instructional Delivery", "Classroom Coordination", "People Management", "Communication"],
      },
      {
        id: "nopex-office-documentation",
        engagement: "Office Documentation & Operational Organisation",
        organisation: "Nopex Global Ventures",
        category: "Operations Support",
        context:
          "Nopex Global Ventures required dependable day-to-day administrative support and better-structured internal documentation.",
        challenge:
          "Disorganised records and ad-hoc filing slow down daily office workflows and make document retrieval unreliable.",
        responsibility:
          "Office Assistant supporting daily operations, administration, and document organisation.",
        actions: [
          "Reviewed existing office records and improved filing and document organisation.",
          "Maintained daily administrative documentation to support smooth office workflows.",
          "Assisted team members with day-to-day operational requests and coordination.",
        ],
        outcomes:
          "Established clearer filing and documentation habits that supported reliable day-to-day office administration.",
        tools: ["Document Management", "Filing Systems", "Office Administration", "Workflow Support"],
      },
      {
        id: "the-becoming-initiative",
        engagement: "Mentorship & Professional Development",
        organisation: "The Becoming Initiative",
        category: "Mentorship & Impact",
        context:
          "Early-career professionals and peers often have potential but lack structured guidance on positioning, accountability, and practical career execution.",
        challenge:
          "Helping individuals move from vague career intentions to concrete LinkedIn positioning, skill development, and consistent follow-through.",
        responsibility:
          "Mentor and coordinator supporting participants with accountability, positioning, and practical career growth.",
        actions: [
          "Provided one-on-one and group mentorship focused on professional development and personal accountability.",
          "Guided participants on LinkedIn positioning and communicating their strengths honestly.",
          "Encouraged practical goal-setting and consistent execution habits.",
        ],
        outcomes:
          "Supported participants in gaining clearer professional direction, stronger LinkedIn presence, and disciplined accountability around their career goals.",
        tools: ["Mentorship", "LinkedIn Positioning", "Accountability", "Career Development"],
      },
    ],
  },
  leadership: {
    heading: "Leadership, Initiative & Community Impact",
    subheading:
      "Taking ownership beyond formal job descriptions—leading teams, delivering community programmes, and mentoring emerging professionals.",
    items: [
      {
        title: "Programme Director — NYSC CDS Legal Aid Group",
        organisation: "NYSC Community Development Service",
        period: "2026",
        badge: "Best Programme Director Award (2026)",
        description:
          "Led a 16-member team through the planning, stakeholder coordination, and execution of community legal aid initiatives.",
        points: [
          "Coordinated a 16-member volunteer team with clear role ownership and follow-through.",
          "Planned and delivered more than nine programmes and community activities.",
          "Managed stakeholder communication and promoted consistent team accountability.",
          "Recognised with the Best Programme Director Award in 2026.",
        ],
      },
      {
        title: "Mentor & Facilitator — The Becoming Initiative",
        organisation: "The Becoming Initiative",
        period: "Ongoing",
        badge: "Mentorship & People Development",
        description:
          "Supporting peers and emerging professionals with practical career growth, accountability, and professional positioning.",
        points: [
          "Guided participants on LinkedIn positioning and presenting real experience credibly.",
          "Provided structured accountability check-ins to turn career goals into weekly actions.",
          "Fostered a supportive environment focused on continuous learning and practical execution.",
        ],
      },
    ],
  },
  skills: {
    heading: "Skills & Professional Competencies",
    subheading:
      "Core capabilities developed through real operational, commercial, programme, and educational work—without arbitrary percentage ratings.",
    categories: [
      {
        title: "Business Development",
        icon: "TrendingUp",
        items: [
          "Prospect research",
          "Lead generation",
          "Strategic outreach",
          "Sales support",
          "Client relationship management",
          "Market research",
        ],
      },
      {
        title: "Operations",
        icon: "Workflow",
        items: [
          "Business operations",
          "Process coordination",
          "Documentation",
          "Workflow organisation",
          "Operational support",
          "Reporting",
        ],
      },
      {
        title: "Project Management",
        icon: "Target",
        items: [
          "Project planning",
          "Programme coordination",
          "Task tracking",
          "Stakeholder management",
          "Implementation support",
          "Progress monitoring",
        ],
      },
      {
        title: "Executive & Administrative Support",
        icon: "Briefcase",
        items: [
          "Executive assistance",
          "Meeting coordination",
          "Calendar and task management",
          "Business communication",
          "Document management",
        ],
      },
      {
        title: "People & Leadership",
        icon: "Users",
        items: [
          "Team coordination",
          "Mentorship",
          "Communication",
          "Teaching",
          "Leadership",
          "Problem-solving",
        ],
      },
      {
        title: "Technology & Digital Tools",
        icon: "Laptop",
        note: "Working tools subject to verification",
        items: [
          "Google Workspace",
          "Microsoft Office & Excel",
          "Notion",
          "Trello",
          "Asana",
          "Jira",
          "CRM platforms",
          "AI productivity tools",
        ],
      },
    ],
  },
  education: {
    heading: "Education & Professional Development",
    subheading:
      "Verified credentials, ongoing training, and independent learning. Certificate documents and completion dates can be attached via Admin.",
    items: [
      {
        title: "Chartered Institute of Human Resources (CIHR) Certification",
        institution: "Chartered Institute of Human Resources",
        status: "Status Pending Verification",
        period: "Details editable in Admin",
        details:
          "Human resources and people-management credential. Exact certification title, completion date, and supporting certificate document can be added in Admin.",
        certificateUrl: "",
      },
      {
        title: "QMCC Training",
        institution: "QMCC",
        status: "Status Pending Verification",
        period: "Details editable in Admin",
        details:
          "Course details, completion status, and supporting certificate can be verified and updated in Admin.",
        certificateUrl: "",
      },
      {
        title: "Project Management & Professional Development Training",
        institution: "Professional Training & Workshops",
        status: "In Progress",
        period: "Ongoing",
        details:
          "Structured training in project coordination, stakeholder communication, and operational delivery.",
        certificateUrl: "",
      },
      {
        title: "Independent Learning & Applied Practice",
        institution: "Self-Directed Study",
        status: "Independent Learning",
        period: "Continuous",
        details:
          "Continuous study across business development, SOP design, operational workflows, and practical AI productivity tools.",
        certificateUrl: "",
      },
    ],
  },
  values: {
    heading: "My Professional Values",
    subheading: "Think. Solve. Deliver. — The principles that guide how I work with founders, teams, and stakeholders.",
    items: [
      {
        icon: "CheckCircle2",
        title: "Accountability",
        description: "I take responsibility for my commitments and follow through until the work is properly completed.",
      },
      {
        icon: "ShieldCheck",
        title: "Integrity",
        description: "I represent my work, capabilities, and progress honestly—even when the truth requires a harder conversation.",
      },
      {
        icon: "Eye",
        title: "Transparency",
        description: "Clear updates, visible priorities, and early escalation of risks keep teams aligned and calm.",
      },
      {
        icon: "Compass",
        title: "Initiative",
        description: "I look for what needs solving rather than waiting passively to be told every next step.",
      },
      {
        icon: "BookOpen",
        title: "Continuous Learning",
        description: "Every engagement is an opportunity to sharpen judgment, refine systems, and learn new tools.",
      },
      {
        icon: "Users",
        title: "Collaboration",
        description: "Execution happens through people; I work to make communication smoother across roles and constraints.",
      },
      {
        icon: "Lightbulb",
        title: "Practical Problem-Solving",
        description: "I prefer workable, structured solutions over unnecessary complexity.",
      },
      {
        icon: "Target",
        title: "Ownership & Execution",
        description: "Plans only create value when someone owns the details that move them across the finish line.",
      },
    ],
  },
  insights: {
    heading: "Thought Leadership & Professional Insights",
    subheading:
      "Reflections on business development, operations, programme delivery, and career growth. Connect LinkedIn posts or publish articles via Admin.",
    categories: [
      "All",
      "Business Development",
      "Business Operations",
      "Project Management",
      "Leadership and Accountability",
      "Remote Work and Professional Growth",
      "Problem-Solving",
      "Lessons from Real Work Experiences",
      "Mentorship and People Development",
    ],
    linkedinProfileUrl: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
    items: [
      {
        id: "execution-gap",
        category: "Business Operations",
        title: "Why Good Business Plans Stall — And How Operational Ownership Fixes It",
        excerpt:
          "Ideas rarely fail from a lack of ambition; they stall when nobody owns the unglamorous coordination between planning and daily execution.",
        body: "Across startups, consulting teams, and community programmes, the gap between strategy and results is almost always operational. Clear documentation, explicit task ownership, and consistent follow-up turn intentions into reliable execution. When teams build simple repeatable habits—clear owners, realistic timelines, and honest progress check-ins—momentum becomes sustainable.",
        linkedinUrl: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
      },
      {
        id: "programme-accountability",
        category: "Leadership and Accountability",
        title: "Lessons from Coordinating a 16-Member Volunteer Team Across Nine+ Programmes",
        excerpt:
          "Leading volunteers without formal corporate authority teaches you what real accountability and clarity look like.",
        body: "Directing programmes in the NYSC CDS Legal Aid Group required aligning 16 people around shared goals without traditional workplace leverage. What worked was clarity of purpose, breaking programmes into concrete responsibilities, checking in early on blockers, and recognising contributors consistently.",
        linkedinUrl: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
      },
      {
        id: "prospecting-with-context",
        category: "Business Development",
        title: "Research Before Outreach: Making Business Development Human and Relevant",
        excerpt:
          "Effective prospecting is not about volume alone—it starts with understanding who you are reaching out to and why the conversation matters.",
        body: "Whether researching prospective coaching clients or marketplace hosts, taking time to understand a prospect's context changes the tone of outreach completely. Thoughtful research leads to better conversations, higher trust, and cleaner handoffs into sales or onboarding.",
        linkedinUrl: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
      },
    ],
  },
  recognition: {
    heading: "Testimonials & Professional Recognition",
    subheading:
      "Verified awards and authentic recommendations. Only genuine, permission-granted endorsements are published here.",
    items: [
      {
        type: "Award",
        title: "Best Programme Director Award",
        issuer: "NYSC CDS Legal Aid Group",
        year: "2026",
        quote:
          "Recognised as Best Programme Director in 2026 for leading a 16-member team, coordinating more than nine programmes and activities, and driving consistent accountability and team participation.",
        verified: true,
      },
    ],
  },
  contact: {
    heading: "Have a Business Challenge, Project or Opportunity?",
    subheading:
      "Whether you are building a business, improving operations, coordinating a project or looking for someone who takes ownership and gets things moving, I would be glad to connect.",
    email: "",
    location: "Nigeria · Available for Remote, Hybrid & International Engagements",
    linkedin: "https://www.linkedin.com/in/favour-nkumeh-750a85339",
    scheduleUrl: "",
    resumeUrl: "",
    enquiryTypes: [
      "Business Development",
      "Operations Support",
      "Project/Programme Coordination",
      "Executive Support",
      "Employment Opportunities",
      "Partnerships and Other Enquiries",
    ],
  },
  footer: {
    name: "Favour Alozie Nkumeh",
    positioning: "Business Development & Operations Professional",
    philosophy: "THINK. SOLVE. DELIVER.",
    availability: "Nigeria & International · Remote / Hybrid",
  },
};
