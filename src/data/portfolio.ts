export const profile = {
  name: "Deeksha Verma",
  title: "Software Developer",
  location: "Agra, Uttar Pradesh",
  phone: "+91-8532972848",
  email: "deekshaverma2505@gmail.com",
  resumeUrl: "/Deeksha-Verma-Resume.pdf",
  // TODO: resume PDF text extraction only gave the link labels, not the actual
  // hyperlink targets — replace these with the real profile URLs.
  links: {
    linkedin: "#",
    github: "#",
    leetcode: "#",
    codechef: "#",
    codeforces: "#",
  },
};

export const billboardSlides = [
  {
    kicker: "PROJECTS",
    title: "Twelve modules,\none platform.",
    blurb:
      "A monorepo-style HRMS integrating 12+ modular HR feature repositories — Attendance, Payroll, Tasks, Assets, and more.",
    cta: "Discover work",
    href: "#work",
  },
  {
    kicker: "EXPERIENCE",
    title: "Shipping production\nsoftware since 2024.",
    blurb:
      "From frontend modules to full-stack HRMS platforms — four roles, one throughline: ship things that work.",
    cta: "See experience",
    href: "#experience",
  },
  {
    kicker: "SKILLS",
    title: "Full-stack,\nend to end.",
    blurb:
      "React, Next.js, and Node.js in production, with a growing edge in AI-assisted developer tooling.",
    cta: "View skills",
    href: "#skills",
  },
  {
    kicker: "CONTACT",
    title: "Let's build\nsomething.",
    blurb: "Based in Agra, open to remote and hybrid roles.",
    cta: "Get in touch",
    href: "#contact",
  },
];

export const projects = [
  {
    name: "Core HRMS Platform",
    stack: ["Next.js", "React.js", "React Native", "TypeScript", "Tailwind CSS"],
    period: "Jan 2026 – Present",
    impact:
      "Integrated and managed 12+ modular HR feature repositories (Attendance, Payroll, Tasks, Assets, PMS, Claims, Overtime, Tours) via a monorepo architecture with shared components and centralized routing.",
    href: null,
  },
  {
    name: "CodeMedic",
    stack: ["TypeScript", "Node.js", "LangGraph", "LLMs", "Commander.js", "Turborepo"],
    period: "Jun 2026",
    impact:
      "Built and published an AI-powered npm package that detects, diagnoses, and resolves build, lint, and test failures with automated root-cause analysis and fix recommendations.",
    href: null,
  },
  {
    name: "Ldgers",
    stack: ["React.js", "Material UI", "Node.js", "React Native", "MongoDB", "TypeScript"],
    period: "Jun 2025 – Nov 2025",
    impact:
      "A hospitality-focused finance platform for 50+ live restaurant outlets, streamlining accounting, reporting, reconciliations, and tax workflows.",
    href: null,
  },
  {
    name: "MEDGEN",
    stack: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB", "Elasticsearch"],
    period: "Aug 2024",
    impact:
      "Suggests affordable generic alternatives to brand-name medications with 95% matching accuracy on active pharmaceutical ingredients, serving 1,000+ users.",
    href: null,
  },
];

export const experience = [
  {
    company: "Daffodil Software Ltd.",
    role: "Software Developer",
    location: "Hisar/Gurgaon, India (Offline)",
    period: "June 2025 – Present",
    impact:
      "Developed and maintained scalable, high-performance applications using React (TypeScript), Node.js, and MySQL/MongoDB, ensuring efficient data flow and clean architecture.",
  },
  {
    company: "Qualtech Consultants Pvt. Ltd.",
    role: "Developer",
    location: "Noida, India (Hybrid)",
    period: "Nov 2024 – May 2025",
    impact:
      "Contributed to software development and testing at a product-based finance company — frontend development and database management across industries.",
  },
  {
    company: "Site Guru Pvt. Ltd.",
    role: "Full Stack Developer (Internship)",
    location: "Allahabad, India (Hybrid)",
    period: "Sept 2024 – Nov 2024",
    impact:
      "Delivered 6+ client projects at a service-based startup, each tailored to unique requirements across diverse industries.",
  },
  {
    company: "Lending Budha",
    role: "Full Stack Intern",
    location: "Noida, India (Remote)",
    period: "Jun 2024 – Aug 2024",
    impact:
      "Built responsive frontend modules and supported backend development for an HRMS platform using React.js and Node.js — contributed to a 40% increase in team productivity.",
  },
];

export const skills = [
  {
    discipline: "Languages",
    items: ["Python", "Java", "C++", "JavaScript", "SQL", "PHP"],
  },
  {
    discipline: "Frontend",
    items: [
      "TypeScript",
      "Next.js",
      "React.js",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Redux",
      "Vue.js",
    ],
  },
  {
    discipline: "Backend",
    items: ["Node.js", "Express.js", "Passport.js", "RESTful APIs", "AJAX", "Multer", "PHP"],
  },
  {
    discipline: "Developer Tools",
    items: [
      "Git",
      "Elasticsearch",
      "Jira",
      "MongoDB Compass",
      "AWS",
      "Azure Cloud",
      "Selenium",
      "Jupyter/Colab",
    ],
  },
];

export const achievements = [
  "3rd position in university-level academic performance, 4th semester",
  "Selected as an Unstop Executive Ambassador from AKTU",
  "235+ LeetCode submissions in 3 months — top 50% in contest ranking",
  "3★ at CodeChef, Specialist at Codeforces",
];

export const certifications = [
  "Hackathon contributor at SIH 2024; selected contributor at GSSoC EXT. 2024",
  "Recognition at an IIIT Delhi hackathon",
  "MERN Stack certificate — BCS-Infallible Technology, Delhi",
  "Scalable System Design & Generative AI certification",
];

export const education = [
  {
    school: "Anand Engineering College (A.K.T.U.)",
    degree: "B.Tech — Computer Science and Engineering",
    detail: "CGPA 8.7",
    period: "2021 – 2025",
    location: "Agra, India",
  },
  {
    school: "Gayatri Public School (CBSE)",
    degree: "Senior Secondary — PCM",
    detail: "92%",
    period: "2020 – 2021",
    location: "Agra, India",
  },
];
