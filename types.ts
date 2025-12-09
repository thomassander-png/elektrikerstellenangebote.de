export enum JobType {
  FULL_TIME = 'Vollzeit',
  PART_TIME = 'Teilzeit',
  APPRENTICESHIP = 'Ausbildung',
  FREELANCE = 'Selbstständig/Freelance'
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: string;
  type: JobType;
  postedDate: string;
  description: string;
  tags: string[];
  isPremium?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ViewState = 'HOME' | 'JOBS' | 'EMPLOYERS' | 'CAREER_GUIDE' | 'IMPRESSUM';