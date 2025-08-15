export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  is_email_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface PersonalInfo {
  full_name: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary?: string;
}

export interface WorkExperience {
  id: string;
  position: string;
  company: string;
  location?: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  description: string;
  achievements?: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  start_date?: string;
  end_date?: string;
  url?: string;
  github?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'basic' | 'conversational' | 'professional' | 'native';
}

export interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  email?: string;
  phone?: string;
  relationship: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
  items?: Array<{
    id: string;
    title: string;
    description: string;
    date?: string;
  }>;
}

export interface CV {
  id: string;
  title: string;
  template: string;
  personal_info?: PersonalInfo;
  work_experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  languages: Language[];
  references: Reference[];
  custom_sections: CustomSection[];
  created_at: string;
  updated_at: string;
}

export interface CVTemplate {
  id: string;
  name: string;
  description: string;
  category: 'classic' | 'modern' | 'creative' | 'professional' | 'academic';
  preview_url: string;
  features: string[];
}

export interface PDFDocument {
  id: string;
  cv_id: string;
  template: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  file_url?: string;
  created_at: string;
  updated_at: string;
}

export interface APIError {
  message: string;
  code?: string;
  details?: Record<string, any>;
}

export interface PaginatedResponse<T> {
  count: number;
  next?: string;
  previous?: string;
  results: T[];
}

export type Theme = 'light' | 'dark' | 'system';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'ar';

export interface AppPreferences {
  theme: Theme;
  language: Language;
  auto_save: boolean;
  animations_enabled: boolean;
}