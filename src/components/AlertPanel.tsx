import React from 'react';
import { AlertTriangle, TrendingUp, Target, X, Clock } from 'lucide-react';
import { Alert } from '../types/sentiment';
import { format } from 'date-fns';
import { clsx } from 'clsx';

interface AlertPanelProps {
  alerts: Alert[];
  onDismissAlert: (alertId: string) => void;
}

export function AlertPanel({ alerts, onDismissAlert }: AlertPanelProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'crisis':
        return <AlertTriangle className="w-5 h-5" />;
      case 'trend':
        return <TrendingUp className="w-5 h-5" />;
      case 'opportunity':
        return <Target className="w-5 h-5" />;
    }
  };

  const getSeverityColors = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'high':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low':
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getTypeColors = (type: Alert['type']) => {
    switch (type) {
      case 'crisis':
        return 'text-red-600 bg-red-100';
      case 'trend':
        return 'text-blue-600 bg-blue-100';
      case 'opportunity':
        return 'text-green-600 bg-green-100';
    }
  };

  const unreadAlerts = alerts.filter(alert => !alert.isRead);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Real-Time Alerts</h3>
          {unreadAlerts.length > 0 && (
            <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {unreadAlerts.length} new
            </span>
          )}
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No alerts at this time</p>
            <p className="text-sm text-gray-400 mt-1">The system will notify you of any emerging trends or issues</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={clsx(
                  'p-4 transition-all duration-200',
                  getSeverityColors(alert.severity),
                  !alert.isRead && 'border-l-4 border-l-blue-500'
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={clsx('p-2 rounded-full', getTypeColors(alert.type))}>
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-sm font-semibold">{alert.title}</p>
                        <span className={clsx(
                          'text-xs px-2 py-1 rounded-full capitalize',
                          alert.severity === 'critical' ? 'bg-red-200 text-red-800' :
                          alert.severity === 'high' ? 'bg-orange-200 text-orange-800' :
                          alert.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                          'bg-blue-200 text-blue-800'
                        )}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                      <div className="flex items-center text-xs text-gray-500 space-x-4">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {format(alert.timestamp, 'MMM dd, HH:mm')}
                        </div>
                        <div>Source: {alert.source}</div>
                        <div className="capitalize">{alert.type}</div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onDismissAlert(alert.id)}
                    className="ml-4 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Dismiss alert"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}