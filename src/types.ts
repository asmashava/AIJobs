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
  professionalSynopsis: string;
  futuristicSkillsMatrix: { category: string; skills: string[] }[];
  certifiedEducation: { credential: string; institution: string; focus: string; year: string }[];
  professionalExperience: { title: string; organization: string; duration: string; achievements: string[] }[];
  projects: { title: string; description: string }[];
  technicalTools: { category: string; tools: string }[];
  adaptabilityMetrics: string[];
  languagesAndInterfaces: string[];
  philosophy: string;
  
  // Optional legacy fields for fallback or logic that relies on them
  recommendedTrainingInstitute?: string;
  course?: string;
  skillsGained?: { category: string; skill: string }[];
  toolsLearned?: { category: string; tool: string }[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
