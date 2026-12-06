export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  resumeUrl: string;
}

export interface CaseStudySection {
  description: string;
  mermaid: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  duration: string;
  tools: string[];
  order: number;
  published: boolean;
  overview: string;
  businessProcessFlow: CaseStudySection;
  erd: CaseStudySection;
  technicalDocumentation: string;
  userTesting: string;
  developmentProcess: string;
}

export interface SiteSettings {
  siteTitle: string;
  heroHeadline: string;
  heroSubheadline: string;
}

export interface ContentData {
  settings: SiteSettings;
  profile: Profile;
  caseStudies: CaseStudy[];
}
