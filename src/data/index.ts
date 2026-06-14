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
  title: "Application Developer & Software Engineer",
  description:
    "Building Enterprise-Scale Banking Solutions, Omnichannel Platforms, and High-Performance Digital Experiences",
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
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 15, suffix: "+", label: "Enterprise Projects" },
  { value: 20, suffix: "+", label: "Technologies Mastered" },
];

export const aboutStats: StatItem[] = [
  { value: 15, suffix: "+", label: "Enterprise Projects" },
  { value: 10, suffix: "+", label: "Banking Solutions" },
  { value: 30, suffix: "+", label: "Integrated Services" },
  { value: 20, suffix: "+", label: "Technologies Used" },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    position: "Application Developer",
    company: "Enterprise Banking Solutions",
    period: "2022 - Present",
    description: [
      "Lead development of internet banking platforms serving millions of users across digital channels",
      "Architect and implement omnichannel solutions integrating web, mobile, and API services",
      "Design and maintain high-throughput notification engines for real-time transaction alerts",
      "Optimize backend systems for performance, scalability, and enterprise-grade reliability",
    ],
    technologies: ["Java", "Spring Boot", "REST API", "SQL Server", "Docker", "Linux"],
  },
  {
    id: "exp-2",
    position: "Software Engineer",
    company: "Digital Banking Platform",
    period: "2020 - 2022",
    description: [
      "Developed and maintained enterprise-grade internet banking applications",
      "Built RESTful APIs for seamless integration with core banking systems",
      "Implemented notification services handling millions of daily transactions",
      "Collaborated with cross-functional teams to deliver omnichannel banking experiences",
    ],
    technologies: ["Java", "Struts2", "Oracle", "REST API", "Git", "Linux"],
  },
  {
    id: "exp-3",
    position: "Backend Developer",
    company: "Financial Technology Solutions",
    period: "2018 - 2020",
    description: [
      "Designed and implemented scalable backend services for financial applications",
      "Developed system integration solutions connecting multiple banking platforms",
      "Created automated deployment pipelines and improved CI/CD workflows",
      "Provided technical documentation and mentored junior developers",
    ],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "REST API", "Docker", "Git"],
  },
  {
    id: "exp-4",
    position: "Junior Developer",
    company: "Technology Consulting Firm",
    period: "2016 - 2018",
    description: [
      "Assisted in development of enterprise web applications for banking clients",
      "Performed system testing, debugging, and performance optimization",
      "Participated in agile development processes and code reviews",
      "Built foundational expertise in enterprise Java development",
    ],
    technologies: ["Java", "SQL Server", "Linux", "Git", "REST API"],
  },
];

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "backend",
    title: "Backend",
    skills: ["Java", "Spring Boot", "Struts2", "REST API"],
    icon: "server",
  },
  {
    id: "database",
    title: "Database",
    skills: ["SQL Server", "Oracle", "PostgreSQL"],
    icon: "database",
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    skills: ["Linux", "Docker", "Git"],
    icon: "cloud",
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: ["Next.js", "TypeScript"],
    icon: "code",
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Internet Banking Platform",
    description:
      "Enterprise-grade internet banking system serving millions of users with secure transactions, real-time balances, and multi-channel access across web and mobile platforms.",
    technologies: ["Java", "Spring Boot", "REST API", "SQL Server", "Docker"],
    impact:
      "Serves 2M+ active users with 99.9% uptime and processes 500K+ daily transactions securely.",
    demoUrl: "#",
  },
  {
    id: "proj-2",
    name: "Omnichannel Services Hub",
    description:
      "Centralized omnichannel platform unifying banking services across internet banking, mobile apps, ATM networks, and branch systems with consistent user experience.",
    technologies: ["Java", "Spring Boot", "Oracle", "REST API", "Linux"],
    impact:
      "Integrated 5+ banking channels, reducing operational costs by 30% and improving customer satisfaction scores by 25%.",
    demoUrl: "#",
  },
  {
    id: "proj-3",
    name: "Notification Engine",
    description:
      "Real-time notification engine processing millions of transaction alerts, promotional messages, and system notifications across SMS, email, and push channels.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Linux"],
    impact:
      "Handles 10M+ notifications monthly with sub-second delivery latency and 99.99% delivery success rate.",
    demoUrl: "#",
  },
  {
    id: "proj-4",
    name: "Enterprise System Integration",
    description:
      "Enterprise integration solution connecting core banking systems with third-party services, payment gateways, and regulatory reporting platforms.",
    technologies: ["Java", "Spring Boot", "REST API", "SQL Server", "Docker"],
    impact:
      "Connected 15+ enterprise systems, reduced integration time by 40%, and enabled real-time data synchronization across the organization.",
  },
];

export const contactInfo: ContactInfo[] = [
  {
    type: "email",
    label: "Email",
    value: "hendro.susanto@example.com",
    icon: "mail",
    href: "mailto:hendro.susanto@example.com",
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/hendrosusanto",
    icon: "linkedin",
    href: "https://linkedin.com/in/hendrosusanto",
  },
  {
    type: "github",
    label: "GitHub",
    value: "github.com/hendrosusanto",
    icon: "github",
    href: "https://github.com/hendrosusanto",
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    value: "+62-xxx-xxxx-xxxx",
    icon: "message-circle",
    href: "https://wa.me/628xxxxxxxxxx",
  },
];

export const suggestedQuestions: string[] = [
  "Who is Hendro Susanto?",
  "What banking experience does he have?",
  "What technologies does he specialize in?",
  "What projects has he worked on?",
  "Why is he a strong backend developer?",
];
