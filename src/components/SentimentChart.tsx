import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { SentimentData } from '../types/sentiment';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface SentimentChartProps {
  data: SentimentData[];
}

export function SentimentChart({ data }: SentimentChartProps) {
  const chartRef = useRef<ChartJS<'line'>>(null);

  // Group data by time intervals (every 5 minutes)
  const groupedData = React.useMemo(() => {
    const groups: { [key: string]: SentimentData[] } = {};
    
    data.forEach(item => {
      const timeKey = format(item.timestamp, 'HH:mm');
      const roundedMinutes = Math.floor(item.timestamp.getMinutes() / 5) * 5;
      const roundedTime = new Date(item.timestamp);
      roundedTime.setMinutes(roundedMinutes, 0, 0);
      const key = format(roundedTime, 'HH:mm');
      
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(item);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([time, items]) => ({
        time,
        positive: items.filter(i => i.sentiment === 'positive').length,
        negative: items.filter(i => i.sentiment === 'negative').length,
        neutral: items.filter(i => i.sentiment === 'neutral').length,
        averageScore: items.reduce((sum, i) => sum + i.score, 0) / items.length,
      }));
  }, [data]);

  const chartData = {
    labels: groupedData.map(g => g.time),
    datasets: [
      {
        label: 'Positive',
        data: groupedData.map(g => g.positive),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Neutral',
        data: groupedData.map(g => g.neutral),
        borderColor: 'rgb(156, 163, 175)',
        backgroundColor: 'rgba(156, 163, 175, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Negative',
        data: groupedData.map(g => g.negative),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Real-Time Sentiment Trends',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Time',
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Number of Mentions',
        },
        beginAtZero: true,
      },
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false,
    },
    animation: {
      duration: 750,
    },
  };

  useEffect(() => {
    const chart = chartRef.current;
    if (chart) {
      chart.update('none');
    }
  }, [data]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="h-80">
        <Line ref={chartRef} data={chartData} options={options} />
      </div>
    </div>
  );
}