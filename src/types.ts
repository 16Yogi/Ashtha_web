export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  category: 'sales' | 'healthcare' | 'design';
  highlights: string[];
  skillsUsed: string[];
  description?: string;
  badge?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface AchievementItem {
  id: string;
  number: number;
  suffix: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution?: string;
  cgpa: string;
  period?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  iconName: string;
  description: string;
  skills: string[];
}

export interface WhyHireMeCard {
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  points: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}
