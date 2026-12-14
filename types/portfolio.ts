export type ThemeMode = "light" | "dark";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
}

export interface ProjectGradientStops {
  light: [string, string, string];
  dark: [string, string, string];
}

export interface PortfolioProject {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  liveUrl: string;
  repoStatus: "Private";
  logo: string;
  screenshots: ProjectScreenshot[];
  highlights: string[];
  techStack: string[];
  accentGradient: ProjectGradientStops;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  status: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl: string;
}

export interface SocialLink {
  label: string;
  shortLabel: string;
  href: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    firstName: string;
    lastName: string;
    fullName: string;
    monogram: string;
    role: string;
    location: string;
    timezone: string;
    email: string;
    phone: string;
    copyrightYear: string;
    portraitCutout: string;
    portraitCutoutBw: string;
    portraitStudio: string;
  };
  hero: {
    leftWords: [string, string, string];
    rightWords: [string, string, string];
    leadPrefix: string;
    leadItalicRole: string;
    leadSuffix: string;
    secondarySummary: string;
  };
  story: {
    eyebrow: string;
    ethosLeadPrefix: string;
    ethosItalicOne: string;
    ethosMiddle: string;
    ethosItalicTwo: string;
    manifestoLines: [string, string, string, string, string];
    experience: ExperienceItem[];
    education: EducationItem[];
    skillCategories: SkillCategory[];
    certification: CertificationItem;
  };
  projects: PortfolioProject[];
  socials: SocialLink[];
}
