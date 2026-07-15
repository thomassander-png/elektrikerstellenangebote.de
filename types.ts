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
  datePostedISO: string;
  description: string;
  tags: string[];
  isPremium?: boolean;
  isExample?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}
