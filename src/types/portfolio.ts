export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  display?: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  avatarUrl?: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  bio: string[];
  education: {
    degree: string;
    department: string;
    faculty: string;
    institution: string;
    period: string;
    status: string;
  };
  currentRole: {
    title: string;
    company: string;
    period: string;
    team: string;
  };
  professionalInterests: string[];
  stats: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  team: string;
  featured?: boolean;
  overview: string;
  technologies: string[];
  responsibilities: string[];
  contributions: string[];
  systemsEngineered: {
    name: string;
    badge: string;
    description: string;
    technologies: string[];
    highlights: string[];
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web Development' | 'Mobile Applications' | 'Enterprise Software' | 'Payment Applications' | 'Research Projects';
  featured: boolean;
  status?: string;
  period: string;
  companyOrContext: string;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentColor?: string;
  imageUrl?: string;
  images?: string[];
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level?: 'Advanced' | 'Proficient' | 'Familiar';
    highlight?: boolean;
    icon?: string;
  }[];
}

export interface ResearchData {
  title: string;
  subtitle: string;
  status: string;
  institution: string;
  period: string;
  overview: string;
  problemStatement: string;
  methodology: {
    phase: string;
    title: string;
    description: string;
    keyPoints: string[];
  }[];
  technologies: string[];
  modelsAndApproaches: string[];
  evaluationMetrics: {
    metric: string;
    value: string;
    description: string;
  }[];
  keyFindings: string[];
  publicationInfo: {
    statusText: string;
    targetVenue: string;
    manuscriptTitle: string;
    authors: string[];
    keywords: string[];
    note: string;
  };
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  department: string;
  faculty: string;
  location: string;
  period: string;
  currentStatus: string;
  keyCoursework: string[];
  academicFocus: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  credentialId?: string;
  icon: string;
  tags: string[];
  highlight?: boolean;
}

export interface AchievementItem {
  title: string;
  category: string;
  organization: string;
  period: string;
  description: string;
}
