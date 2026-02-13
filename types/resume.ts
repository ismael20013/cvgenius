// types/resume.ts
export interface ExperienceInput {
  company: string;
  position: string;
  startDate: string;
  endDate?: string | null;
  description?: string;
  current?: boolean;
}

export interface EducationInput {
  school: string;
  degree: string;
  field?: string;
  startDate: string;
  endDate?: string | null;
  description?: string;
}

export interface SkillInput {
  name: string;
  level?: string;
}

export interface ProjectInput {
  name: string;
  description?: string;
  link?: string;
}

export interface ResumeUpdateInput {
  title?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  jobTitle?: string;
  bio?: string;
  profilePic?: string;
  templateId?: string;
  colorTheme?: string;
}