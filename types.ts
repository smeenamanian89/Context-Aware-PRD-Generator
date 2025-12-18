export interface PrdInputData {
  competitorData: string;
  userFeedback: string;
  analyticsData: string;
  pastPrds: string;
  customPrompt: string;
  competitorDataWeight: number;
  userFeedbackWeight: number;
  analyticsDataWeight: number;
  pastPrdsWeight: number;
}

export interface PrdFeature {
  featureName: string;
  description: string;
  userStories: string[];
  acceptanceCriteria: string[];
  potentialKpis: string[];
  businessImpactScore: number; // e.g., 1-10
  risks: string[];
  dependencies: string[];
}

export interface GeneratedPrd {
  title: string;
  introduction: string;
  features: PrdFeature[];
  conclusion: string;
  summaryOfRisksAndDependencies: string;
}

export interface DomainSampleData {
  competitorData: string;
  userFeedback: string;
  analyticsData: string;
  pastPrds: string;
  customPrompt: string;
}