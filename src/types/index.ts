export interface NavLink {
  href: string;
  label: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  skills: string[];
  icon: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  impact: string;
  image?: string;
  externalUrl?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface CredentialItem {
  title: string;
  year: string;
  url?: string;
}

export interface ContactInfo {
  type: string;
  label: string;
  value: string;
  icon: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
