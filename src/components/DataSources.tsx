import React from 'react';
import { Twitter, Instagram, Facebook, Star, MessageCircle, Globe } from 'lucide-react';
import { SentimentData } from '../types/sentiment';

interface DataSourcesProps {
  data: SentimentData[];
  selectedSources: string[];
  onSourceToggle: (source: string) => void;
}

export function DataSources({ data, selectedSources, onSourceToggle }: DataSourcesProps) {
  const getSourceIcon = (platform: string) => {
    const iconClass = "w-5 h-5";
    switch (platform.toLowerCase()) {
      case 'twitter':
        return <Twitter className={iconClass} />;
      case 'instagram':
        return <Instagram className={iconClass} />;
      case 'facebook':
        return <Facebook className={iconClass} />;
      case 'google reviews':
      case 'yelp':
      case 'trustpilot':
        return <Star className={iconClass} />;
      default:
        return <MessageCircle className={iconClass} />;
    }
  };

  const sourceStats = React.useMemo(() => {
    const stats: { [key: string]: { total: number; positive: number; negative: number; neutral: number } } = {};
    
    data.forEach(item => {
      if (!stats[item.platform]) {
        stats[item.platform] = { total: 0, positive: 0, negative: 0, neutral: 0 };
      }
      stats[item.platform].total++;
      stats[item.platform][item.sentiment]++;
    });

    return Object.entries(stats).map(([platform, counts]) => ({
      platform,
      ...counts,
      positivePercentage: Math.round((counts.positive / counts.total) * 100),
    })).sort((a, b) => b.total - a.total);
  }, [data]);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Sources</h3>
        <p className="text-sm text-gray-600">Filter by platform to focus your analysis</p>
      </div>

      <div className="p-4">
        <div className="space-y-3">
          {sourceStats.map(({ platform, total, positive, negative, neutral, positivePercentage }) => (
            <div
              key={platform}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id={`source-${platform}`}
                  checked={selectedSources.includes(platform)}
                  onChange={() => onSourceToggle(platform)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor={`source-${platform}`} className="flex items-center space-x-2 cursor-pointer">
                  {getSourceIcon(platform)}
                  <span className="font-medium text-gray-900">{platform}</span>
                </label>
              </div>
              
              <div className="flex items-center space-x-4 text-sm">
                <div className="text-gray-600">
                  <span className="font-medium">{total}</span> mentions
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${positivePercentage}%` }}
                    />
                  </div>
                  <span className="text-green-600 font-medium text-xs min-w-[2rem]">
                    {positivePercentage}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm">
            <button
              onClick={() => sourceStats.forEach(s => onSourceToggle(s.platform))}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Select All
            </button>
            <button
              onClick={() => selectedSources.forEach(source => onSourceToggle(source))}
              className="text-gray-600 hover:text-gray-700 font-medium"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}