export interface KeywordData {
  term: string;
  volume: string;
  difficulty: string;
  relevance: number;
}

export interface TechnicalCheck {
  id: string;
  name: string;
  status: 'pass' | 'fail' | 'warning';
  details: string;
}

export interface RankingStrategy {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface SeoResult {
  url: string;
  overallScore: number;
  summary: string;
  niche: string;
  keywords: KeywordData[];
  technicalChecks: TechnicalCheck[];
  rankingStrategies: RankingStrategy[];
  competitors: string[];
}

export interface AnalysisRequest {
  url: string;
  content?: string; // Optional pasted content for deeper analysis
  targetKeywords?: string;
}
