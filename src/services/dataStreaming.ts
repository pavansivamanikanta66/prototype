import { SentimentData, Alert } from '../types/sentiment';
import { generateMockSentiment, generateAlert } from '../utils/mockData';

export class DataStreamingService {
  private sentimentCallbacks: ((data: SentimentData) => void)[] = [];
  private alertCallbacks: ((alert: Alert) => void)[] = [];
  private isStreaming = false;

  startStreaming() {
    if (this.isStreaming) return;
    this.isStreaming = true;

    // Simulate real-time sentiment data
    const sentimentInterval = setInterval(() => {
      if (!this.isStreaming) {
        clearInterval(sentimentInterval);
        return;
      }
      const data = generateMockSentiment();
      this.sentimentCallbacks.forEach(callback => callback(data));
    }, 2000 + Math.random() * 3000); // Random interval between 2-5 seconds

    // Simulate alerts less frequently
    const alertInterval = setInterval(() => {
      if (!this.isStreaming) {
        clearInterval(alertInterval);
        return;
      }
      if (Math.random() < 0.3) { // 30% chance of alert
        const alert = generateAlert();
        this.alertCallbacks.forEach(callback => callback(alert));
      }
    }, 10000 + Math.random() * 10000); // Random interval between 10-20 seconds
  }

  stopStreaming() {
    this.isStreaming = false;
  }

  onSentimentData(callback: (data: SentimentData) => void) {
    this.sentimentCallbacks.push(callback);
    return () => {
      const index = this.sentimentCallbacks.indexOf(callback);
      if (index > -1) {
        this.sentimentCallbacks.splice(index, 1);
      }
    };
  }

  onAlert(callback: (alert: Alert) => void) {
    this.alertCallbacks.push(callback);
    return () => {
      const index = this.alertCallbacks.indexOf(callback);
      if (index > -1) {
        this.alertCallbacks.splice(index, 1);
      }
    };
  }

  // Generate initial data for dashboard
  generateInitialData(): SentimentData[] {
    const data: SentimentData[] = [];
    for (let i = 0; i < 50; i++) {
      const sentiment = generateMockSentiment();
      sentiment.timestamp = new Date(Date.now() - (50 - i) * 60000); // Spread over last 50 minutes
      data.push(sentiment);
    }
    return data;
  }
}