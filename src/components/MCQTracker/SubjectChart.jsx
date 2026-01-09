import React, { useEffect, useState } from 'react';
import { useMCQ } from '../../hooks/useMCQ';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SubjectChart = () => {
  const { loadAllMCQStats, getSubjectPerformance } = useMCQ();
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      await loadAllMCQStats();
      const performance = getSubjectPerformance();
      
      if (performance && performance.length > 0) {
        // Sort by average score descending
        const sorted = performance.sort((a, b) => b.averageScore - a.averageScore);
        
        setChartData({
          labels:  sorted.map(item => item.subject),
          datasets: [
            {
              label: 'Average Score (%)',
              data: sorted.map(item => item.averageScore),
              backgroundColor: sorted.map((_, index) => {
                const colors = [
                  'rgba(79, 70, 229, 0.8)',   // Indigo
                  'rgba(124, 58, 237, 0.8)',  // Purple
                  'rgba(16, 185, 129, 0.8)',  // Green
                  'rgba(245, 158, 11, 0.8)',  // Orange
                  'rgba(239, 68, 68, 0.8)',   // Red
                  'rgba(6, 182, 212, 0.8)',   // Cyan
                  'rgba(236, 72, 153, 0.8)',  // Pink
                  'rgba(99, 102, 241, 0.8)',  // Indigo
                  'rgba(139, 92, 246, 0.8)',  // Violet
                  'rgba(20, 184, 166, 0.8)'   // Teal
                ];
                return colors[index % colors.length];
              }),
              borderRadius: 8
            }
          ]
        });
      }
    };

    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Subject-wise Performance',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `Score: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value) => `${value}%`
        }
      },
      x: {
        ticks: {
          font: {
            size: 10
          }
        }
      }
    }
  };

  if (!chartData) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <p className="text-center text-gray-600">
          No MCQ data available yet. Start adding your MCQ sessions!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div style={{ height: '400px' }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default SubjectChart;