import type { LucideIcon } from "lucide-react";
import {
  BookOpenCheck,
  Building2,
  Code2,
  Film,
  GraduationCap,
  HeartHandshake,
  Keyboard,
  Landmark,
  Laptop,
  Network,
  Palette,
  Stethoscope,
  School,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export type Pillar = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  number: string;
};

export const pillars: Pillar[] = [
  {
    number: "01",
    title: "Digital solutions",
    description:
      "Thoughtful websites, software and business systems that make everyday work clearer and more effective.",
    href: "/solutions",
    icon: Code2,
  },
  {
    number: "02",
    title: "Training & consultancy",
    description:
      "Practical digital skills and technology guidance that help people and teams move forward with confidence.",
    href: "/training-consultancy",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Cybersecurity",
    description:
      "Responsible security reviews and awareness that help organisations make better-informed decisions.",
    href: "/cybersecurity",
    icon: ShieldCheck,
  },
];

export type Offering = {
  title: string;
  summary: string;
  icon: LucideIcon;
};

export const offerings: Offering[] = [
  {
    title: "Systems & software",
    summary: "Web applications, portals, databases and workflow automation.",
    icon: Code2,
  },
  {
    title: "Digital skills",
    summary: "Computer literacy, productivity tools and team capability building.",
    icon: BookOpenCheck,
  },
  {
    title: "Safer technology",
    summary: "Authorised security reviews, awareness and practical guidance.",
    icon: ShieldCheck,
  },
];

export const industries = [
  { title: "Education", icon: School },
  { title: "Small businesses", icon: Building2 },
  { title: "Institutions", icon: Landmark },
  { title: "Community organisations", icon: HeartHandshake },
  { title: "Professionals", icon: Laptop },
  { title: "Growing teams", icon: Network },
];

export const deliverySteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals, people and current challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Agree scope, priorities, approach and what success means.",
  },
  {
    number: "03",
    title: "Build & deliver",
    description: "Create a practical solution and test it with care.",
  },
  {
    number: "04",
    title: "Support",
    description: "Hand over clearly and discuss the right next steps.",
  },
];

export const projects = [
  {
    name: "CareSync MedCare",
    category: "solutions",
    status: "Active development",
    description:
      "A multi-tenant clinic management platform bringing patient services, clinical workflows and practice operations into one system.",
    detail:
      "The published project overview describes a React and TypeScript frontend with a Java service platform, PostgreSQL, Firebase Authentication and private document storage. Deployment and end-to-end integration checks are still in progress; this is not represented as HIPAA-certified.",
    tags: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Firebase"],
    icon: Stethoscope,
    links: [
      { label: "Visit frontend", href: "https://caresync-medcare-9e0a5.web.app/" },
      { label: "Project overview", href: "https://bkresume.vercel.app/caresync-medcare.html" },
    ],
  },
  {
    name: "Career Connect Lesotho",
    category: "solutions",
    status: "Live platform",
    description:
      "A career platform for job seekers and employers in Lesotho, with candidate matching and employer onboarding.",
    detail:
      "The public portfolio identifies a live application and a private source repository. Implementation details and repository access remain limited to the information published on the portfolio.",
    tags: ["React", "Firebase", "Career platform", "Matching"],
    icon: Workflow,
    links: [
      { label: "Visit live app", href: "https://career-connect-lesotho.web.app/" },
      { label: "Project documents", href: "https://bkresume.vercel.app/documents.html#live-docs" },
    ],
  },
  {
    name: "Motsamai",
    category: "solutions",
    status: "Live application",
    description:
      "A ride-hailing web application connecting riders and local drivers across Lesotho.",
    detail:
      "The portfolio describes separate frontend and backend repositories and links to the live application. The repository links are provided there; private repository contents have not been independently reviewed.",
    tags: ["Web application", "Firebase Hosting", "Frontend + backend"],
    icon: Network,
    links: [
      { label: "Visit live app", href: "https://motsamai.web.app/" },
      {
        label: "Frontend repository",
        href: "https://github.com/Baffy-s-Computer-Solution/motsamaiFrontend",
      },
      {
        label: "Backend repository",
        href: "https://github.com/Baffy-s-Computer-Solution/motsamaiBackend",
      },
    ],
  },
  {
    name: "AI Backend API",
    category: "solutions",
    status: "Live API",
    description:
      "A deployed machine-learning API with prediction endpoints, service health checks and developer documentation.",
    detail:
      "The public portfolio links to the deployed API documentation and prediction endpoint. The app links directly to the interactive documentation and API OpenAPI specification.",
    tags: ["FastAPI", "Machine learning", "REST API", "Deployment"],
    icon: Sparkles,
    links: [
      { label: "API documentation", href: "https://bafokengkhoali-ai-backend.hf.space/docs" },
      {
        label: "OpenAPI specification",
        href: "https://bafokengkhoali-ai-backend.hf.space/openapi.json",
      },
    ],
  },
  {
    name: "Kali Linux Web Pen Test Scripts",
    category: "security",
    status: "Security project",
    description:
      "A collection of security assessment scripts and supporting documentation for authorised web and network testing.",
    detail:
      "Any security assessment must be limited to systems with explicit written authorisation, agreed scope and rules of engagement.",
    tags: ["Kali Linux", "Bash", "Python", "Authorised testing"],
    icon: ShieldCheck,
    links: [
      {
        label: "Portfolio project details",
        href: "https://bkresume.vercel.app/projects.html",
      },
    ],
  },
  {
    name: "Enterprise Network Engineering",
    category: "security",
    status: "Network design project",
    description:
      "A multi-site network design focused on segmented departments, resilient routing and controlled inter-site connectivity.",
    detail:
      "The published project description covers isolated guest access and verification of VLANs, routing, VPN sessions, DHCP leases and end-to-end branch connectivity.",
    tags: ["VLANs", "GRE over IPsec", "Routing", "ACLs", "802.1X"],
    icon: Network,
    links: [
      {
        label: "Portfolio project details",
        href: "https://bkresume.vercel.app/projects.html",
      },
    ],
  },
  {
    name: "Kali Linux & Active Directory",
    category: "security",
    status: "Security practice",
    description:
      "Practical security and Windows domain administration work centred on authorised assessment and responsible access management.",
    detail:
      "Work described on the portfolio includes Kali Linux assessment practice alongside Active Directory users, groups, organisational units and group policy.",
    tags: ["Kali Linux", "Active Directory", "Least privilege", "Security"],
    icon: ShieldCheck,
    links: [
      {
        label: "Portfolio project details",
        href: "https://bkresume.vercel.app/projects.html",
      },
    ],
  },
  {
    name: "Dance of Fingers",
    category: "learning",
    status: "GitHub project",
    description:
      "A typing practice game for Sesotho and English, designed to make speed and accuracy practice more engaging.",
    detail:
      "Its public repository describes practice modes, progress tracking and cross-platform development. This listing links to the source repository rather than implying a live production deployment.",
    tags: ["Flutter", "Sesotho", "English", "Typing practice"],
    icon: Keyboard,
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Baffy-s-Computer-Solution/basothoTypingSpeedGame",
      },
    ],
  },
  {
    name: "KoboWave",
    category: "solutions",
    status: "GitHub project",
    description:
      "A review platform concept for discovering movies and restaurants, with Firebase integration.",
    detail:
      "The public repository describes a React frontend and Express backend, including movie discovery and restaurant review features.",
    tags: ["React", "Express", "Firebase", "Reviews"],
    icon: Film,
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Baffy-s-Computer-Solution/Kobowave",
      },
    ],
  },
  {
    name: "BookaArtist Lesotho",
    category: "solutions",
    status: "GitHub project",
    description:
      "A digital marketplace concept connecting local artists in Lesotho with people looking to book creative services.",
    detail:
      "The public repository describes artist portfolios and booking workflows. Payment integrations and several roadmap items are listed as future work, not completed features.",
    tags: ["React", "Firebase", "Artist marketplace", "Bookings"],
    icon: Palette,
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Baffy-s-Computer-Solution/book-artist-lesotho",
      },
    ],
  },
];

export const serviceDetails = {
  systems: {
    eyebrow: "Digital solutions",
    title: "Systems & software",
    description:
      "Make processes simpler with websites, web applications and digital systems shaped around the way your organisation works.",
    icon: Sparkles,
    intro:
      "Start with the problem, not the technology. We can help clarify needs, plan a right-sized solution and map out a considered path from idea to delivery.",
    services: [
      "Business websites and web applications",
      "Portals and internal digital platforms",
      "HR, workforce and employee management systems",
      "Database and information system planning",
      "Workflow automation and process improvement",
      "Requirements discovery and technical planning",
    ],
    note: "Each engagement is scoped around its requirements. Technologies, timeline and costs are agreed before work begins.",
  },
  training: {
    eyebrow: "Training & consultancy",
    title: "Practical digital skills & consultancy",
    description:
      "Cybersecurity awareness, digital-skills training and grounded technology advice for people, teams and organisations.",
    icon: GraduationCap,
    intro:
      "Training starts with your audience, current confidence and goals. Sessions use clear explanations and practical examples, while consultancy helps you choose realistic next steps for your systems and projects.",
    services: [
      "Cybersecurity awareness and safer online habits",
      "Digital literacy, productivity tools and workplace skills",
      "Role-based learning for staff, students and technical teams",
      "Technology and software-project consultancy",
      "Digital transformation discovery and planning",
    ],
    note: "Audience, format, availability and intended outcomes are agreed before delivery. Training is not represented as an accredited qualification unless that is explicitly confirmed.",
  },
  cybersecurity: {
    eyebrow: "Website security testing & cyber awareness",
    title: "Test with permission. Improve with confidence.",
    description:
      "Scoped website and web-application security reviews, practical penetration testing and cybersecurity awareness for organisations.",
    icon: ShieldCheck,
    intro:
      "We help owners understand web security risks and choose sensible remediation steps. Every penetration test is limited to systems you own or are authorised to assess, with written permission and agreed boundaries in place before any testing begins.",
    services: [
      "Website and web-application penetration testing",
      "Agreed-scope reviews of authentication, access and data handling",
      "Security configuration and exposure reviews",
      "Prioritised, understandable findings and remediation guidance",
      "Cybersecurity awareness workshops for staff and teams",
    ],
    note: "No third-party or out-of-scope system is tested. Reviews are non-destructive and time-bounded; they reduce uncertainty but cannot guarantee that a system is secure or free of vulnerabilities.",
  },
  support: {
    eyebrow: "Supporting IT services",
    title: "Practical help with everyday IT",
    description:
      "Keep essential technology working with diagnostics, maintenance and straightforward technical support.",
    icon: Laptop,
    intro:
      "Technical support remains an important supporting service. Tell us what you need help with so availability and the right next step can be confirmed.",
    services: [
      "Computer diagnostics and troubleshooting",
      "Repairs, upgrades and maintenance where available",
      "Operating system and software setup",
      "Network troubleshooting and basic IT support",
      "Practical advice on equipment and technology",
    ],
    note: "Service coverage, availability, turnaround and pricing are confirmed individually; no unverified service guarantees are made.",
  },
} as const;
