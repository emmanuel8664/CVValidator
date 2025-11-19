export enum CandidateStatus {
  MATCH = 'Cumple',
  PARTIAL = 'Casi cumple',
  NO_MATCH = 'No cumple'
}

export enum Recommendation {
  INTERVIEW = 'Entrevistar',
  DOUBTFUL = 'Dudoso',
  REJECT = 'No entrevistar'
}

export interface Vacancy {
  title: string;
  roleType: string;
  minExperience: number;
  educationLevel: string;
  requiredSkills: string;
  desirableSkills: string;
  keywords: string;
}

export interface CandidateAnalysis {
  id: string;
  filename: string;
  candidateName: string;
  language: 'ES' | 'EN';
  yearsExperienceTotal: number;
  yearsExperienceRelevant: number;
  educationLevelFound: string;
  skillsMatchPercentage: number;
  desirableSkillsIntensity: 'Bajo' | 'Medio' | 'Alto';
  score: number;
  status: CandidateStatus;
  recommendation: Recommendation;
  summary: string;
  missingSkills: string[];
}

export interface GlobalAnalysis {
  totalProcessed: number;
  interviewCount: number;
  doubtfulCount: number;
  rejectCount: number;
  recommendations: string[];
}