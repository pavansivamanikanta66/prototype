import React from 'react';
import { SentimentData } from '../types/sentiment';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { MessageSquare, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';

interface RecentMentionsProps {
  data: SentimentData[];
}

export function RecentMentions({ data }: RecentMentionsProps) {
  const recentData = data.slice(-10).reverse(); // Show 10 most recent

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <ThumbsUp className="w-4 h-4 text-green-600" />;
      case 'negative':
        return <ThumbsDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-50 text-green-800 border-green-200';
      case 'negative':
        return 'bg-red-50 text-red-800 border-red-200';
      default:
        return 'bg-gray-50 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Recent Mentions</h3>
        </div>
        <p className="text-sm text-gray-600 mt-1">Latest customer feedback and mentions</p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {recentData.length === 0 ? (
          <div className="p-8 text-center">
            <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No recent mentions</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {recentData.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={clsx(
                      'px-2 py-1 text-xs font-medium rounded-full border capitalize',
                      getSentimentColor(item.sentiment)
                    )}>
                      {item.sentiment}
                    </span>
                    <span className="text-sm text-gray-600">{item.platform}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getSentimentIcon(item.sentiment)}
                    <span className={clsx(
                      'text-sm font-medium',
                      item.score > 0 ? 'text-green-600' :
                      item.score < 0 ? 'text-red-600' : 'text-gray-600'
                    )}>
                      {item.score > 0 ? '+' : ''}{item.score}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-900 text-sm mb-3 leading-relaxed">
                  {item.content}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-3">
                    {item.author && <span>@{item.author}</span>}
                    {item.location && <span>{item.location}</span>}
                    <span className="capitalize">{item.source.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.engagement && (
                      <span>{item.engagement} interactions</span>
                    )}
                    <span>{format(item.timestamp, 'MMM dd, HH:mm')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}