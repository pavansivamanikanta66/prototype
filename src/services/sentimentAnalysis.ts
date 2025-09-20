import { SentimentData } from '../types/sentiment';

export class SentimentAnalysisEngine {
  private positiveWords = [
    'amazing', 'excellent', 'great', 'good', 'fantastic', 'wonderful', 'outstanding',
    'perfect', 'love', 'awesome', 'brilliant', 'superb', 'impressive', 'satisfied',
    'recommend', 'happy', 'pleased', 'delighted'
  ];

  private negativeWords = [
    'terrible', 'awful', 'bad', 'horrible', 'disappointed', 'poor', 'worst',
    'hate', 'disgusting', 'useless', 'broken', 'damaged', 'frustrated',
    'angry', 'annoyed', 'dissatisfied', 'unhappy'
  ];

  analyzeSentiment(text: string): { sentiment: 'positive' | 'negative' | 'neutral'; score: number } {
    const words = text.toLowerCase().split(/\s+/);
    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
      if (this.positiveWords.some(pos => word.includes(pos))) {
        positiveCount++;
      }
      if (this.negativeWords.some(neg => word.includes(neg))) {
        negativeCount++;
      }
    });

    const totalWords = words.length;
    const positiveScore = positiveCount / totalWords;
    const negativeScore = negativeCount / totalWords;
    const netScore = positiveScore - negativeScore;

    let sentiment: 'positive' | 'negative' | 'neutral';
    if (netScore > 0.1) {
      sentiment = 'positive';
    } else if (netScore < -0.1) {
      sentiment = 'negative';
    } else {
      sentiment = 'neutral';
    }

    return {
      sentiment,
      score: Math.max(-1, Math.min(1, netScore * 5)) // Scale to -1 to 1
    };
  }

  calculateMetrics(data: SentimentData[]) {
    if (data.length === 0) {
      return {
        totalMentions: 0,
        positivePercentage: 0,
        neutralPercentage: 0,
        negativePercentage: 0,
        averageScore: 0,
        trendDirection: 'stable' as const
      };
    }

    const total = data.length;
    const positive = data.filter(d => d.sentiment === 'positive').length;
    const negative = data.filter(d => d.sentiment === 'negative').length;
    const neutral = data.filter(d => d.sentiment === 'neutral').length;
    const averageScore = data.reduce((sum, d) => sum + d.score, 0) / total;

    // Simple trend calculation based on recent data
    const recentData = data.slice(-10);
    const olderData = data.slice(-20, -10);
    const recentAvg = recentData.reduce((sum, d) => sum + d.score, 0) / recentData.length;
    const olderAvg = olderData.length > 0 ? olderData.reduce((sum, d) => sum + d.score, 0) / olderData.length : recentAvg;
    
    let trendDirection: 'up' | 'down' | 'stable' = 'stable';
    if (recentAvg > olderAvg + 0.1) trendDirection = 'up';
    else if (recentAvg < olderAvg - 0.1) trendDirection = 'down';

    return {
      totalMentions: total,
      positivePercentage: Math.round((positive / total) * 100),
      neutralPercentage: Math.round((neutral / total) * 100),
      negativePercentage: Math.round((negative / total) * 100),
      averageScore: Math.round(averageScore * 100) / 100,
      trendDirection
    };
  }
}