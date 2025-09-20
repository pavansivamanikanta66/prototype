import React, { useState, useEffect } from 'react';
import { BarChart, AlertCircle, Play, Pause, Settings, Download } from 'lucide-react';
import { SentimentData, Alert } from './types/sentiment';
import { DataStreamingService } from './services/dataStreaming';
import { SentimentAnalysisEngine } from './services/sentimentAnalysis';
import { MetricsCards } from './components/MetricsCards';
import { SentimentChart } from './components/SentimentChart';
import { AlertPanel } from './components/AlertPanel';
import { DataSources } from './components/DataSources';
import { RecentMentions } from './components/RecentMentions';

function App() {
  const [sentimentData, setSentimentData] = useState<SentimentData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  
  const streamingService = React.useRef(new DataStreamingService());
  const analysisEngine = React.useRef(new SentimentAnalysisEngine());

  // Initialize with mock data
  useEffect(() => {
    const initialData = streamingService.current.generateInitialData();
    setSentimentData(initialData);
    
    // Set all sources as selected initially
    const uniqueSources = [...new Set(initialData.map(d => d.platform))];
    setSelectedSources(uniqueSources);
  }, []);

  // Set up streaming
  useEffect(() => {
    const unsubscribeSentiment = streamingService.current.onSentimentData((data) => {
      setSentimentData(prev => [...prev, data].slice(-200)); // Keep last 200 items
    });

    const unsubscribeAlert = streamingService.current.onAlert((alert) => {
      setAlerts(prev => [alert, ...prev].slice(0, 20)); // Keep last 20 alerts
    });

    return () => {
      unsubscribeSentiment();
      unsubscribeAlert();
    };
  }, []);

  const toggleStreaming = () => {
    if (isStreaming) {
      streamingService.current.stopStreaming();
    } else {
      streamingService.current.startStreaming();
    }
    setIsStreaming(!isStreaming);
  };

  const handleSourceToggle = (source: string) => {
    setSelectedSources(prev =>
      prev.includes(source)
        ? prev.filter(s => s !== source)
        : [...prev, source]
    );
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  // Filter data by selected sources
  const filteredData = sentimentData.filter(item =>
    selectedSources.length === 0 || selectedSources.includes(item.platform)
  );

  // Calculate metrics
  const metrics = analysisEngine.current.calculateMetrics(filteredData);

  // Get unread alerts count
  const unreadAlertsCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <BarChart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sentiment Analysis Platform</h1>
                <p className="text-sm text-gray-600">Real-time customer sentiment monitoring</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {unreadAlertsCount > 0 && (
                <div className="flex items-center space-x-2 text-sm text-orange-600">
                  <AlertCircle className="w-4 h-4" />
                  <span>{unreadAlertsCount} alerts</span>
                </div>
              )}
              
              <button
                onClick={toggleStreaming}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isStreaming
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                {isStreaming ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isStreaming ? 'Stop' : 'Start'} Streaming</span>
              </button>

              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Bar */}
        <div className="mb-6 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isStreaming ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                <span className="text-sm font-medium text-gray-700">
                  {isStreaming ? 'Live Streaming' : 'Paused'}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                Last updated: {filteredData.length > 0 ? new Date(Math.max(...filteredData.map(d => d.timestamp.getTime()))).toLocaleTimeString() : 'Never'}
              </div>
              <div className="text-sm text-gray-600">
                Showing {filteredData.length} of {sentimentData.length} mentions
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Sources: {selectedSources.length} active
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <MetricsCards metrics={metrics} />

        {/* Charts and Data */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          <div className="xl:col-span-2">
            <SentimentChart data={filteredData} />
          </div>
          <div>
            <DataSources
              data={sentimentData}
              selectedSources={selectedSources}
              onSourceToggle={handleSourceToggle}
            />
          </div>
        </div>

        {/* Alerts and Recent Mentions */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <AlertPanel alerts={alerts} onDismissAlert={dismissAlert} />
          <RecentMentions data={filteredData} />
        </div>
      </main>
    </div>
  );
}

export default App;