export interface MCPContext {
  trends: string;
  psychology: string;
  cultural: string;
}

export interface TrendAnalysis {
  trendingGenres: string[];
  explanation: string;
}

export interface PsychologyContext {
  moodToMusic: {
    [key: string]: {
      tempo: string;
      scale: string;
      characteristics: string[];
    };
  };
  research: string[];
}

export interface CulturalContext {
  turkishGenres: {
    name: string;
    emotionalContext: string;
    traditionalUse: string;
  }[];
  culturalInsights: string[];
}
