import React from 'react';
import { TrendingUp, TrendingDown, Minus, MessageSquare } from 'lucide-react';
import { SentimentMetrics } from '../types/sentiment';
import { clsx } from 'clsx';

interface MetricsCardsProps {
  metrics: SentimentMetrics;
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  const getTrendIcon = () => {
    switch (metrics.trendDirection) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-red-500" />;
      default:
        return <Minus className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (metrics.trendDirection) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Mentions */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Mentions</p>
            <p className="text-3xl font-bold text-gray-900">{metrics.totalMentions.toLocaleString()}</p>
          </div>
          <div className="p-3 bg-blue-100 rounded-full">
            <MessageSquare className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="mt-4 flex items-center">
          {getTrendIcon()}
          <span className={clsx('ml-2 text-sm', getTrendColor())}>
            Sentiment trend {metrics.trendDirection}
          </span>
        </div>
      </div>

      {/* Positive Sentiment */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Positive</p>
            <p className="text-3xl font-bold text-green-600">{metrics.positivePercentage}%</p>
          </div>
          <div className="p-3 bg-green-100 rounded-full">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>
        <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${metrics.positivePercentage}%` }}
          />
        </div>
      </div>

      {/* Negative Sentiment */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Negative</p>
            <p className="text-3xl font-bold text-red-600">{metrics.negativePercentage}%</p>
          </div>
          <div className="p-3 bg-red-100 rounded-full">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
        </div>
        <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-red-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${metrics.negativePercentage}%` }}
          />
        </div>
      </div>

      {/* Average Score */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Average Score</p>
            <p className={clsx(
              'text-3xl font-bold',
              metrics.averageScore > 0 ? 'text-green-600' : 
              metrics.averageScore < 0 ? 'text-red-600' : 'text-gray-600'
            )}>
              {metrics.averageScore > 0 ? '+' : ''}{metrics.averageScore}
            </p>
          </div>
          <div className="p-3 bg-purple-100 rounded-full">
            <div className="w-6 h-6 text-purple-600 font-bold flex items-center justify-center">
              {metrics.averageScore > 0 ? '+' : metrics.averageScore < 0 ? '-' : '~'}
            </div>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-500">
          Scale: -1.0 (very negative) to +1.0 (very positive)
        </div>
      </div>
    </div>
  );
}