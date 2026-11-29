import type {
  NavLink,
  Experience,
  ExpertiseCategory,
  Project,
  ContactInfo,
  StatItem,
  CredentialItem,
} from "@/types";

export const siteConfig = {
  name: "Hendro Susanto",
  title: "Application Developer & AI Enthusiast",
  description:
    "Designing scalable backend systems, enterprise integrations, and digital banking solutions while exploring the future of AI-powered applications.",
  url: "https://hendrosusanto.com",
  location: "Tangerang, Banten, Indonesia",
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
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "+", label: "Enterprise Projects" },
  { value: 15, suffix: "+", label: "Technologies Mastered" },
];

export const aboutStats: StatItem[] = [
  { value: 5, suffix: "+", label: "Years Building Enterprise Systems" },
  { value: 10, suffix: "+", label: "Large-Scale Projects" },
  { value: 15, suffix: "+", label: "Technologies & Tools" },
  { value: 8, suffix: "+", label: "Banking Solutions Delivered" },
];

export const education = [
  {
    id: "edu-1",
    school: "Telkom University",
    degree: "Bachelor of Computer Science - Informatics",
    period: "2016 - 2020",
    note: "GPA 3.59 / 4.00",
  },
  {
    id: "edu-2",
    school: "SMA N 1 Kalianda",
    degree: "Senior High School",
    period: "2013 - 2016",
  },
];

export const resumeSkillGroups = [
  {
    id: "skills-languages",
    title: "Programming Languages",
    skills: ["Java (J2SE, J2EE)", "JavaScript", "SQL"],
  },
  {
    id: "skills-frameworks",
    title: "Web Frameworks & Libraries",
    skills: ["Spring MVC", "Spring Boot", "Struts2", "ReactJS", "JSP/Servlet"],
  },
  {
    id: "skills-backend",
    title: "Backend & API Development",
    skills: ["RESTful APIs", "JDBC", "JSON", "XML", "Notification Engine"],
  },
  {
    id: "skills-frontend",
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "ReactJS", "Bootstrap"],
  },
  {
    id: "skills-database",
    title: "Database Technologies",
    skills: ["SQL Server", "Oracle", "MySQL"],
  },
  {
    id: "skills-integration",
    title: "Integration & Middleware",
    skills: ["Axway MFT (SecureTransport)", "Web Services (REST/SOAP)"],
  },
  {
    id: "skills-tools",
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Bitbucket", "Apache Tomcat", "Postman", "Maven"],
  },
  {
    id: "skills-os",
    title: "Operating Systems",
    skills: ["Windows", "Linux (basic terminal operations)"],
  },
];

export const certifications: CredentialItem[] = [
  {
    title: "Oracle MySQL Implementation Certified Associate",
    year: "2025",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=B403FFBB2C3E0841A1DD2B5B9033666C25D9BDE19DEB81CB311D0C6A0AE23E0E",
  },
  {
    title: "Oracle Certified Professional - MySQL 8.0 Database Developer",
    year: "2025",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=C095EACF7F146061B79B4E5079AB1F4F6C94CD5FF8BD7A88FFDB8C2AA76BF590",
  },
];

export const trainings: CredentialItem[] = [
  {
    title: "AI Productivity and AI API Integration for Developers - Maju Bareng AI (Hacktiv8)",
    year: "2026",
    url: "https://students.hacktiv8.com/certificates/1c594a07-e871-49ff-9179-9312a3185c1e",
  },
  {
    title: "HashiCorp Vault for the Absolute Beginner (with Labs)",
    year: "2025",
  },
  {
    title: "HashiCorp Certified: Vault Operations Professional",
    year: "2025",
  },
  {
    title: "Axway MFT SecureTransport - Administrator Basics",
    year: "2025",
  },
  {
    title: "Axway MFT SecureTransport - Flow Engineer Basics",
    year: "2025",
  },
  {
    title: "Axway MFT SecureTransport - APIs",
    year: "2025",
  },
  {
    title: "Database MySQL: Pemula sampai Mahir - Udemy",
    year: "2023",
  },
  {
    title: "The Complete Java Development Bootcamp - Udemy",
    year: "2022",
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    position: "Application Developer",
    company: "Multipolar Technology Tbk.",
    period: "Dec 2021 - Present",
    description: [
      "Designed and developed secure and scalable backend services using Java (J2SE/J2EE) for various banking and enterprise applications, including internet banking systems, virtual account services, and omnichannel service layers. These systems supported critical operations such as fund transfers, user authentication, notification dispatching, and reporting.",
      "Collaborated closely with business analysts, testers, and operations teams to gather requirements, clarify use cases, and ensure the application design aligned with business rules and compliance needs.",
      "Optimized SQL Server queries and JDBC-based data access logic for high-volume environments, ensuring data accuracy and system performance under concurrent load.",
      "Created RESTful APIs and integrated with external systems (e.g., mobile apps, core banking systems, and notification engines) to enable seamless data exchange and real-time updates.",
      "Participated in end-to-end project delivery, including code versioning with Git, packaging and deploying Java applications to Apache Tomcat servers, and supporting post-deployment issue resolution.",
      "Worked with Axway MFT SecureTransport to implement secure, automated file transfers between internal systems and external partners. Configured flows, maintained file routing logic, and ensured compliance with enterprise-level security and audit requirements.",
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
      "Support the development and testing of defense and security technology systems.",
      "Ensure seamless integration between internal systems and third-party technology devices.",
      "Collaborate with both technical and non-technical teams to ensure solutions comply with national security standards.",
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
    id: "backend-engineering",
    title: "Backend Engineering",
    skills: [
      "Java (J2SE/J2EE)",
      "Spring Framework",
      "Spring MVC",
      "Spring Boot",
      "Struts2",
      "JSP/Servlet",
    ],
    icon: "server",
  },
  {
    id: "database-data-management",
    title: "Database & Data Management",
    skills: [
      "MySQL",
      "MariaDB",
      "Microsoft SQL Server",
      "Oracle Database",
      "PostgreSQL",
      "SQL Query Optimization",
    ],
    icon: "database",
  },
  {
    id: "middleware-enterprise-integration",
    title: "Middleware & Enterprise Integration",
    skills: [
      "RESTful APIs",
      "SOAP/REST Web Services",
      "Axway SecureTransport (MFT)",
      "Managed File Transfer",
      "SFTP",
      "FTP",
      "JSON",
      "XML",
      "System Integration",
    ],
    icon: "cloud",
  },
  {
    id: "security-devops-infrastructure",
    title: "Security & Infrastructure",
    skills: [
      "IBM HashiCorp Vault",
      "Secrets Management",
      "PKI",
      "SSL/TLS",
      "Docker",
      "Kubernetes",
      "Apache Tomcat",
      "Linux (RHEL/Rocky Linux)",
    ],
    icon: "shield",
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Omnichannel Platform - Bank Bumi Arta",
    description:
      "Designed and implemented core modules for an Omnichannel service layer using Spring MVC, enabling consistent and centralized services across multiple banking channels (mobile, internet banking, and backoffice).",
    technologies: ["Java", "Spring MVC", "REST API", "SQL Server"],
    impact:
      "Enabled consistent and centralized banking services across multiple channels.",
    externalUrl: "https://epersonal.bankbba.co.id/index.html",
  },

  {
    id: "proj-2",
    name: "Axway MFT - Bank UOB Indonesia",
    description:
      "Managed secure and automated Managed File Transfers using Axway MFT SecureTransport, facilitating data exchange with internal banking systems and external institutions, while maintaining compliance with enterprise security standards.",
    technologies: ["Axway MFT", "Linux", "Enterprise Integration"],
    impact:
      "Improved security, reliability, and compliance for enterprise file transfers.",
  },

  {
    id: "proj-3",
    name: "Axway MFT - Indo Tambangraya Megah (ITM)",
    description:
      "Implemented secure and automated Managed File Transfer (MFT) solutions using Axway SecureTransport, enabling reliable file exchange and integration between internal systems and external business partners while supporting secure, automated, and efficient data transfer processes.",
    technologies: ["Axway MFT", "Linux", "Enterprise Integration"],
    impact:
      "Enabled reliable and secure automated file exchange between internal and external systems.",
  },

  {
    id: "proj-4",
    name: "Corporate Internet Banking - Bank Sumsel Babel",
    description:
      "Developed and maintained a secure corporate internet banking platform using Struts, supporting business customers with transaction capabilities, account management, and reporting features.",
    technologies: ["Java", "Struts", "SQL Server", "REST API"],
    impact:
      "Supported corporate customers with secure digital banking transactions and reporting.",
    externalUrl: "https://ibank.banksumselbabel.com/corporate/index.html",
  },

  {
    id: "proj-5",
    name: "Corporate Internet Banking - Bank Nobu",
    description:
      "Contributed to the enhancement and stability of Bank Nobu's corporate internet banking system built on the Struts framework, ensuring seamless and reliable banking operations for corporate clients.",
    technologies: ["Java", "Struts", "SQL Server", "REST API"],
    impact:
      "Improved stability and reliability for corporate internet banking users.",
    externalUrl: "https://www.nobuwwwbanking.com/ib/index.html",
  },

  {
    id: "proj-6",
    name: "OVO for Business (OFB)",
    description:
      "Involved in the development of OVO's B2B platform using Struts, handling key modules such as merchant services, fund disbursement, and secure integration with external partners.",
    technologies: ["Java", "Struts", "REST API", "SQL Server"],
    impact:
      "Enabled merchant services, fund disbursement, and secure partner integrations for business users.",
    externalUrl: "https://business.ovo.id/index.html",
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
