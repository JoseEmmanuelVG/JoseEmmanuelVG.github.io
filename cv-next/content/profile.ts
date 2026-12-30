export type ProfileLink = {
  label: string;
  href: string;
};

export type Position = {
  id?: string;
  role: string;
  type?: string;
  start?: string | null;
  end?: string | null;
  duration?: string;
  isCurrent?: boolean;
  bullets?: string[];
  technologies?: string[];
  links?: ProfileLink[];
};

export type AcademicAverage = {
  score: number;
  scale: number;
};

export type TimelineItem = {
  id?: string;
  org: string;
  start?: string | null;
  end?: string | null;
  duration?: string;
  isCurrent?: boolean;
  location?: string;
  summary?: string;
  href?: string;
  logoSrc?: string;
  role?: string;
  type?: string;
  bullets?: string[];
  positions?: Position[];
  technologies?: string[];
  links?: ProfileLink[];
  studyStatus?: string;
  gpa?: AcademicAverage;
  professionalLicense?: string;
};

export type SocialProfile = {
  id: string;
  href: string;
  label: string;
  sub?: string;
  icon: string;
  section: "professional" | "contact" | "both";
  pending?: boolean;
};

export type Profile = {
  name: string;
  portfolioLabel: string;
  professionalDescription: string;
  currentRole: string;
  currentCompany: string;
  academicLabel: string;
  engineeringLabel: string;
  specializations: string[];
  contactDescription: string;
  multicloudLearning: string[];
  imageSrc?: string;
};

const microsoftPosition: Position = {
  id: "microsoft-global-cloud-solution-architect",
  role: "Global Cloud Solution Architect",
  type: "Full-time",
  start: "Oct 2026",
  isCurrent: true,
  bullets: [
    "Supporting organizations in the adoption of Microsoft 365 Copilot, AI agents, and related AI capabilities through the Microsoft Digital Accelerator program.",
  ],
  links: [
    {
      label: "Microsoft Digital Accelerator program",
      href: "https://adoption.microsoft.com/en-us/digital-accelerator/",
    },
  ],
};

const microsoftExperience: TimelineItem = {
  id: "microsoft",
  org: "Microsoft",
  logoSrc: "/images/logos/Microsoft.png",
  positions: [microsoftPosition],
};

export const experience: TimelineItem[] = [
  microsoftExperience,
  {
    id: "ultrasist",
    org: "ULTRASIST – An iLink Digital Company",
    start: "Sep 2024",
    end: "Oct 2025",
    location: "Mexico City, Mexico (Remote)",
    logoSrc: "/images/logos/Ultrasist.png",
    href: "https://www.ultrasist.mx/ultrasite/",
    positions: [
      {
        id: "ultrasist-agent-specialist",
        role: "Software Engineer — Automation, AI and Agent Specialist",
        type: "Full-time",
        start: "Sep 2025",
        bullets: [
          "Provided technical leadership in the architecture and deployment of AI and process automation solutions, spanning proofs of concept, MVPs, pilots, and production deployments.",
          "Designed and developed AI-enabled solutions integrating APIs, data pipelines, and specialized agents.",
          "Designed solutions using Microsoft 365 Copilot, Power Platform, Copilot Studio, Azure, and Microsoft Foundry.",
        ],
      },
      {
        id: "ultrasist-rpa-consulting",
        role: "Software Engineer · RPA Consulting",
        type: "Full-time",
        start: "Apr 2025",
        end: "Sep 2025",
        bullets: [
          "Managed and developed automation solutions using Automation Anywhere and Microsoft Power Automate to optimize business processes.",
          "Owned process and technical design documentation (PDD/TDD), KPIs, and stakeholder alignment.",
        ],
      },
      {
        id: "sforce-rpa-consultant",
        role: "RPA Developer Consultant (under SForce brand)",
        type: "Contract",
        start: "Jan 2025",
        end: "Mar 2025",
        bullets: [
          "Led end-to-end RPA projects using Automation Anywhere and Microsoft Power Automate.",
          "Developed proofs of concept for U.S. stakeholders, including requirements analysis and technical documentation.",
        ],
      },
      {
        id: "sforce-scholarship",
        role: "RPA Scholarship Program (SForce)",
        type: "Apprenticeship",
        start: "Sep 2024",
        end: "Jan 2025",
        bullets: [
          "Completed project management training and specialized courses in Automation Anywhere and Microsoft Power Automate.",
        ],
      },
    ],
  },
  {
    id: "lips-lab",
    org: "IPN-UPIITA (LIPS Lab)",
    role: "Research Stay & Social Service",
    type: "Apprenticeship",
    start: "Aug 2023",
    end: "Aug 2024",
    duration: "1 yr 1 mo",
    location: "Mexico City, Mexico (Hybrid)",
    summary: "Synthetic EEG signal generator; AWS console & WordPress management.",
    bullets: [
      "Main-author research: CORE 2023 & CCE 2024 (EEG synthetic morphologies).",
      "Maintained lab website & infra (AWS + WordPress).",
    ],
    logoSrc: "/images/logos/LIPSregistrada.png",
    href: "https://www.labips.com.mx/",
  },
  {
    id: "bancambios",
    org: "Bancambios",
    role: "Full Stack Web Developer",
    type: "Freelance",
    start: "Mar 2023",
    end: "Aug 2024",
    duration: "1 yr 6 mos",
    location: "Remote",
    summary: "Built to participate in international Web3 and blockchain hackathons",
    bullets: [
      "Developed prototypes for Solana, Ripple CBDC, ETH MX / Base LATAM.",
      "React/Next, Node.js, MongoDB; Azure + OpenAI APIs.",
    ],
    logoSrc: "/images/logos/Bancambios.png",
    href: "https://bancambios.com",
  },
];

export const education: TimelineItem[] = [
  {
    id: "masters-applied-ai",
    org: "Tecnológico de Monterrey",
    role: "Master’s in Applied Artificial Intelligence (MNA)",
    start: "Apr 2025",
    end: "2027",
    duration: "2 yr",
    isCurrent: true,
    studyStatus: "In progress",
    gpa: { score: 98.73, scale: 100 },
    logoSrc: "/images/logos/Itesm.png",
    href: "https://tec.mx/en",
  },
  {
    id: "mechatronics-engineering",
    org: "IPN – UPIITA",
    role: "B.Eng. in Mechatronics",
    start: "Jan 2020",
    end: "Jan 2025",
    professionalLicense: "15155597",
    gpa: { score: 9.43, scale: 10 },
    logoSrc: "/images/logos/Upiita.png",
    href: "https://www.upiita.ipn.mx/",
  },
  {
    id: "computer-aided-manufacturing",
    org: "IPN – CECyT 3",
    role: "Technician, Computer Aided Manufacturing (CAM)",
    start: "Aug 2016",
    end: "Jul 2019",
    professionalLicense: "12907766",
    gpa: { score: 9.11, scale: 10 },
    logoSrc: "/images/logos/Cecyt3.png",
    href: "https://www.cecyt3.ipn.mx/",
  },
];

export const professionalProfile: Profile = {
  name: "José Emmanuel Vázquez Galán - JEVG",
  portfolioLabel: "Professional & Research Portfolio",
  professionalDescription:
    "Personal and research portfolio of a Global Cloud Solution Architect at Microsoft, Mechatronics Engineer, and master's student in Applied Artificial Intelligence, focused on Microsoft 365 Copilot, AI agents, cloud architecture, and academic research.",
  currentRole: microsoftPosition.role,
  currentCompany: microsoftExperience.org,
  academicLabel: "Master's Student in Applied Artificial Intelligence",
  engineeringLabel: "Mechatronics Engineer",
  specializations: [
    "Microsoft 365 Copilot",
    "AI Agents",
    "Cloud Architecture",
    "Microsoft Foundry",
    "Power Platform",
    "Applied AI",
  ],
  contactDescription:
    "Open to professional networking, academic collaboration, and knowledge exchange in applied AI, cloud architecture, and emerging technologies.",
  multicloudLearning: ["Azure", "AWS", "GCP"],
};

export const socialLinks: Record<string, SocialProfile> = {
  github: {
    id: "github",
    href: "https://github.com/JoseEmmanuelVG",
    label: "GitHub",
    sub: "@JoseEmmanuelVG",
    icon: "GH",
    section: "professional",
  },
  googleScholar: {
    id: "google-scholar",
    href: "https://scholar.google.com.mx/citations?hl=es&user=eP8h05UAAAAJ",
    label: "Google Scholar",
    sub: "Citations & publications",
    icon: "GS",
    section: "professional",
  },
  orcid: {
    id: "orcid",
    href: "https://orcid.org/0009-0003-8131-0069",
    label: "ORCID",
    sub: "0009-0003-8131-0069",
    icon: "OR",
    section: "professional",
  },
  linkedIn: {
    id: "linkedin",
    href: "https://www.linkedin.com/in/vazquez-galan-jose-emmanuel-664968221/",
    label: "LinkedIn",
    sub: "/vazquez-galan-jose-emmanuel-664968221",
    icon: "in",
    section: "both",
  },
  email: {
    id: "email",
    href: "mailto:jevgjosemmanuel@gmail.com",
    label: "Email",
    sub: "jevgjosemmanuel@gmail.com",
    icon: "✉",
    section: "contact",
  },
  instagram: {
    id: "instagram",
    href: "https://www.instagram.com/jose_emmanuel_vg",
    label: "Instagram",
    sub: "@jose_emmanuel_vg",
    icon: "IG",
    section: "contact",
  },
  tiktok: {
    id: "tiktok",
    href: "https://www.tiktok.com/@Bonzopedia",
    label: "TikTok",
    sub: "@Bonzopedia",
    icon: "TT",
    section: "contact",
  },
  telegram: {
    id: "telegram",
    href: "https://t.me/joseemmanuelVG",
    label: "Telegram",
    sub: "@joseemmanuelVG",
    icon: "TG",
    section: "contact",
  },
  discord: {
    id: "discord",
    href: "https://discordapp.com/users/0",
    label: "Discord",
    sub: "#joseemmanuelVG",
    icon: "DC",
    section: "contact",
    pending: true,
  },
};

export const pendingProfileData = {
  employmentDates: [
    {
      experienceId: "microsoft",
      positionId: "microsoft-global-cloud-solution-architect",
      field: "start",
    },
    { experienceId: "ultrasist", field: "end" },
    {
      experienceId: "ultrasist",
      positionId: "ultrasist-agent-specialist",
      field: "end",
    },
  ],
  socialLinkIds: ["discord"],
  optionalPortrait: "/images/profile/portrait.webp",
};
