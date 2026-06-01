export interface JobProfile {
  jobTitle: string;
  competency1: string;
  competency2: string;
  competency3: string;
  workExperience1: string;
  workExperience2: string;
  workExperience3: string;
  highSchoolGraduate: 'Y' | 'N';
  professionalDiploma: string;
  degree: string;
  masters: string;
  phd: 'Y' | 'N';
  certification1: string;
  certification2: string;
  certification3: string;
}

export interface RiskProfile {
  riskPercentage: number;
  timeline: string;
}

export interface TransformedJob {
  newJobTitle: string;
  recommendedTrainingInstitute: string;
  course: string;
  skillsGained: { category: string; skill: string }[];
  toolsLearned: { category: string; tool: string }[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
