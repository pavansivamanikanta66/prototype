import { SentimentData, Alert } from '../types/sentiment';

const platforms = ['Twitter', 'Instagram', 'Facebook', 'Google Reviews', 'Yelp', 'TrustPilot'];
const sampleContent = [
  'Amazing product! Highly recommend to everyone.',
  'Not satisfied with the customer service.',
  'Good value for money, decent quality.',
  'Exceptional experience, will buy again!',
  'Product arrived damaged, very disappointed.',
  'Fast delivery and great packaging.',
  'Could be better, average performance.',
  'Outstanding quality, exceeded expectations!',
  'Poor communication from support team.',
  'Excellent user interface and functionality.',
];

const locations = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney', 'Toronto'];

export function generateMockSentiment(): SentimentData {
  const sentiments: Array<'positive' | 'negative' | 'neutral'> = ['positive', 'negative', 'neutral'];
  const sources: Array<'social_media' | 'reviews' | 'feedback'> = ['social_media', 'reviews', 'feedback'];
  
  const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
  let score: number;
  
  switch (sentiment) {
    case 'positive':
      score = 0.3 + Math.random() * 0.7; // 0.3 to 1.0
      break;
    case 'negative':
      score = -1 + Math.random() * 0.7; // -1.0 to -0.3
      break;
    default:
      score = -0.3 + Math.random() * 0.6; // -0.3 to 0.3
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    source: sources[Math.floor(Math.random() * sources.length)],
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    content: sampleContent[Math.floor(Math.random() * sampleContent.length)],
    sentiment,
    score: Math.round(score * 100) / 100,
    timestamp: new Date(),
    author: `User${Math.floor(Math.random() * 1000)}`,
    location: locations[Math.floor(Math.random() * locations.length)],
    engagement: Math.floor(Math.random() * 500),
  };
}

export function generateAlert(): Alert {
  const types: Array<'crisis' | 'trend' | 'opportunity'> = ['crisis', 'trend', 'opportunity'];
  const severities: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  const alerts = {
    crisis: [
      'Negative sentiment spike detected',
      'Customer complaint trend rising',
      'Service outage mentions increasing'
    ],
    trend: [
      'New product mention surge',
      'Seasonal sentiment pattern detected',
      'Competitor comparison trending'
    ],
    opportunity: [
      'High engagement opportunity detected',
      'Positive sentiment momentum building',
      'Viral content potential identified'
    ]
  };

  return {
    id: Math.random().toString(36).substr(2, 9),
    type,
    severity: severities[Math.floor(Math.random() * severities.length)],
    title: alerts[type][Math.floor(Math.random() * alerts[type].length)],
    description: 'Automated detection based on real-time sentiment analysis patterns.',
    timestamp: new Date(),
    source: platforms[Math.floor(Math.random() * platforms.length)],
    isRead: false,
  };
}