export interface EducationRecord {
  level: string;
  institution?: string;
  status: string;
  details: string[];
}

export interface LanguageProficiency {
  language: string;
  level: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface CertificateItem {
  title: string;
  category: string;
  issuer: string;
  dateLabel: string;
  certificateId?: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export type ProjectStatus = "Completed" | "In Progress";

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface VerifiedProject {
  title: string;
  status: ProjectStatus;
  summary: string;
  contribution?: string;
  availabilityNote?: string;
  technologies?: string[];
  liveUrl?: string;
  repoUrl?: string;
  screenshot?: ProjectScreenshot;
}

export const PROFILE = {
  name: "Muhammad Asad",
  headline: "Computer Science Student | Aspiring Software Developer",
  location: "Faisalabad, Punjab, Pakistan",
  email: "amuhammadasad041@gmail.com",
  heroIntro:
    "Intermediate in Computer Science (ICS) student building foundational skills in Python programming, Microsoft Office tools, and AI-assisted web development while preparing for undergraduate Computer Science studies.",
  aboutParagraphs: [
    "I am an Intermediate in Computer Science (ICS) student at Government Islamia Graduate College, Faisalabad, Punjab, Pakistan, with a strong interest in programming, web development, and Artificial Intelligence. I am currently completing ICS Part 2 with an expected completion in 2027, and I aim to pursue an undergraduate degree in Computer Science.",
    "At present, I am learning Python programming at a beginner level and have practical familiarity with Microsoft Excel and Microsoft Word. I am committed to building my technical foundations step by step through structured coursework, hands-on practice, and continuous learning.",
    "This portfolio website is my first published web development project. It was built with substantial AI assistance, where my personal contribution involved reviewing, editing, and customizing the generated code to accurately represent my academic background and learning progress.",
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    level: "Intermediate in Computer Science (ICS)",
    institution: "Government Islamia Graduate College, Faisalabad",
    status: "In Progress (Expected Completion: 2027)",
    details: [
      "ICS Part 1: 383 marks",
      "ICS Part 2: Currently in progress",
    ],
  },
  {
    level: "Matriculation",
    status: "Completed",
    details: ["Obtained Marks: 763 marks"],
  },
];

export const LANGUAGES: LanguageProficiency[] = [
  { language: "Urdu", level: "Native" },
  { language: "English", level: "Basic" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    items: [
      {
        name: "Python",
        note: "Beginner / Currently Learning",
      },
    ],
  },
  {
    category: "Office Tools",
    items: [
      { name: "Microsoft Excel" },
      { name: "Microsoft Word" },
    ],
  },
  {
    category: "Development Experience",
    items: [
      { name: "AI-assisted web development" },
      { name: "Code editing and customization" },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Microsoft Office Certificate (Certificate of Merit)",
    category: "Office Productivity Training",
    issuer: "Corvit Systems",
    dateLabel: "11-Aug-2025 to 11-Oct-2025",
    note: "Certificate of Merit for completing a training course in Microsoft Office at Corvit Systems.",
    imageSrc: "/certificates/microsoft-office-certificate.png",
    imageAlt:
      "Original Microsoft Office Certificate of Merit issued to Muhammad Asad by Corvit Systems",
    imageWidth: 2339,
    imageHeight: 1653,
  },
  {
    title: "Artificial Intelligence Using Python — Training Certificate",
    category: "Introductory AI & Python Training",
    issuer: "DigiSkills.pk (DigiSkills Training Program)",
    dateLabel: "DSTP3.0-Batch-03 (Apr 2026 – Jul 2026) · Issued 20/07/2026",
    certificateId: "FVETMAWMK",
    note: "Training certificate for completing the Artificial Intelligence Using Python course under DigiSkills.pk, supporting ongoing beginner-level Python study.",
    imageSrc: "/certificates/digiskills-ai-python-certificate.png",
    imageAlt:
      "Original Artificial Intelligence Using Python Training Certificate issued to Muhammad Asad by DigiSkills.pk",
    imageWidth: 2339,
    imageHeight: 1653,
  },
];

export const VERIFIED_PROJECTS: VerifiedProject[] = [
  {
    title: "Personal Portfolio Website",
    status: "Completed",
    summary:
      "My first published personal web project, created to present my academic background, foundational skills, certificates, and contact details for undergraduate Computer Science scholarship applications.",
    contribution:
      "Built with substantial AI assistance, including personal review, editing, customization, and content corrections.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://muhammadasadportfolio.vercel.app/",
    repoUrl: "https://github.com/asad041140/portfolio-2",
  },
  {
    title: "Birthday Surprise Maker",
    status: "In Progress",
    summary:
      "An in-progress web application project focused on creating and customizing birthday surprise pages.",
    availabilityNote:
      "Current location: Google AI Studio workspace only. Public GitHub repository and live demo are not yet available.",
  },
  {
    title: "Zoya AI Assistant",
    status: "In Progress",
    summary:
      "An in-progress Android AI assistant project exploring mobile application development and AI-assisted features.",
    availabilityNote:
      "Current location: Google AI Studio workspace only. Public GitHub repository and live demo are not yet available.",
  },
];
