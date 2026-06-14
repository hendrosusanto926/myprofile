import type {
  NavLink,
  Experience,
  ExpertiseCategory,
  Project,
  ContactInfo,
  StatItem,
} from "@/types";

export const siteConfig = {
  name: "Hendro Susanto",
  title: "Application Developer & AI Enthusiast",
  description:
    "Designing scalable backend systems, enterprise integrations, and digital banking solutions while exploring the future of AI-powered applications.",
  url: "https://hendrosusanto.com",
};

export const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export const heroStats: StatItem[] = [
  { value: 4, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "+", label: "Enterprise Projects" },
  { value: 15, suffix: "+", label: "Technologies Mastered" },
];

export const aboutStats: StatItem[] = [
  { value: 4, suffix: "+", label: "Years Building Enterprise Systems" },
  { value: 10, suffix: "+", label: "Large-Scale Projects" },
  { value: 15, suffix: "+", label: "Technologies & Tools" },
  { value: 8, suffix: "+", label: "Banking Solutions Delivered" },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    position: "Application Developer",
    company: "Multipolar Technology Tbk.",
    period: "Dec 2021 - Present",
    description: [
      "Develop and maintain secure and scalable backend services for banking and enterprise applications using Java (J2SE/J2EE).",
      "Build internet banking systems, virtual account services, omnichannel platforms, and notification engines supporting critical business operations.",
      "Design and implement RESTful APIs and integrate with mobile applications, core banking systems, and third-party services.",
      "Optimize SQL Server queries and JDBC-based data access layers for high-volume enterprise environments.",
      "Deploy and maintain Java applications on Apache Tomcat and support production issue resolution.",
      "Implement secure managed file transfer solutions using Axway MFT SecureTransport.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Struts2",
      "REST API",
      "SQL Server",
      "Oracle",
      "JDBC",
      "Git",
      "Linux",
      "Apache Tomcat",
      "Axway MFT",
    ],
  },
  {
    id: "exp-2",
    position: "IT Engineer",
    company: "PT Gemilang Satria Perkasa",
    period: "Jul 2021 - Nov 2021",
    description: [
      "Supported the development and testing of defense and security technology systems.",
      "Assisted system integration between internal applications and third-party technology devices.",
      "Collaborated with technical and non-technical teams to ensure compliance with project requirements.",
      "Participated in troubleshooting, testing, and deployment activities.",
    ],
    technologies: [
      "System Integration",
      "Testing",
      "Windows",
      "Linux",
      "Networking",
    ],
  },
];

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    skills: ["Java", "Spring Boot", "Struts2", "REST API", "JDBC"],
    icon: "server",
  },
  {
    id: "database",
    title: "Database",
    skills: ["SQL Server", "Oracle", "MySQL"],
    icon: "database",
  },
  {
    id: "integration",
    title: "System Integration",
    skills: ["REST API", "SOAP", "Axway MFT", "JSON", "XML"],
    icon: "cloud",
  },
  {
    id: "modern-tech",
    title: "Modern Technologies",
    skills: ["Next.js", "TypeScript", "AI Tools", "Git"],
    icon: "code",
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Corporate Internet Banking - Bank Sumsel Babel",
    description:
      "Developed and maintained a secure corporate internet banking platform using Struts2, enabling business customers to perform transactions, account management, and reporting activities.",
    technologies: ["Java", "Struts2", "SQL Server", "REST API"],
    impact:
      "Supported corporate banking operations through secure and reliable digital banking services.",
  },

  {
    id: "proj-2",
    name: "Corporate Internet Banking - Bank Nobu",
    description:
      "Contributed to the enhancement and maintenance of Bank Nobu's corporate internet banking platform, focusing on application stability, performance, and business functionality.",
    technologies: ["Java", "Struts2", "SQL Server", "REST API"],
    impact:
      "Improved platform reliability and supported daily banking operations for corporate customers.",
  },

  {
    id: "proj-3",
    name: "OVO for Business (OFB)",
    description:
      "Participated in the development of OVO's business platform, implementing merchant-related services, fund disbursement modules, and integrations with external partners.",
    technologies: ["Java", "Struts2", "REST API", "SQL Server"],
    impact:
      "Enabled business-focused financial services and secure partner integrations.",
  },

  {
    id: "proj-4",
    name: "Omnichannel Platform - Bank Bumi Artha",
    description:
      "Designed and developed core modules for an omnichannel service layer using Spring MVC, providing centralized services across multiple banking channels.",
    technologies: ["Java", "Spring MVC", "REST API", "SQL Server"],
    impact:
      "Supported consistent customer experiences across internet banking, mobile banking, and back-office systems.",
  },

  {
    id: "proj-5",
    name: "Axway MFT SecureTransport - Bank UOB Indonesia",
    description:
      "Implemented and maintained secure managed file transfer solutions using Axway MFT SecureTransport for automated data exchange between banking systems and external partners.",
    technologies: ["Axway MFT", "Linux", "Enterprise Integration"],
    impact:
      "Improved security, reliability, and compliance for enterprise-level file transfers.",
  },
];
export const contactInfo: ContactInfo[] = [
  {
    type: "email",
    label: "Email",
    value: "hendrosusanto926@gmail.com",
    icon: "mail",
    href: "mailto:hendrosusanto926@gmail.com",
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/hendro-susanto-5b70b5192/",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/hendro-susanto-5b70b5192/",
  },
  {
    type: "github",
    label: "GitHub",
    value: "github.com/hendrosusanto926",
    icon: "github",
    href: "https://github.com/hendrosusanto926",
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    value: "+62-821-1510-5688",
    icon: "message-circle",
    href: "https://wa.me/6282115105688",
  },
];

export const suggestedQuestions: string[] = [
  "Tell me about Hendro Susanto",
  "What experience does Hendro have in banking technology?",
  "What enterprise systems has Hendro worked on?",
  "Which technologies does Hendro specialize in?",
  "Why would Hendro be a good fit for a backend engineering role?",
];
