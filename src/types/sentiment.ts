export interface SentimentData {
  id: string;
  source: 'social_media' | 'reviews' | 'feedback';
  platform: string;
  content: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number; // -1 to 1
  timestamp: Date;
  author?: string;
  location?: string;
  engagement?: number;
}

export interface Alert {
  id: string;
  type: 'crisis' | 'trend' | 'opportunity';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: Date;
  source: string;
  isRead: boolean;
}

export interface SentimentMetrics {
  totalMentions: number;
  positivePercentage: number;
  neutralPercentage: number;
  negativePercentage: number;
  averageScore: number;
  trendDirection: 'up' | 'down' | 'stable';
}