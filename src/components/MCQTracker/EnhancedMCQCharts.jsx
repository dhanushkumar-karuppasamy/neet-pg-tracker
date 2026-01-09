import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { useMCQ } from '../../hooks/useMCQ';
import { 
  getMCQStatsForDateRange, 
  getDailyMCQCounts, 
  getMCQAccuracyTrend,
  getSubjectPerformanceForRange 
} from '../../services/dataService';
import { formatDateForDisplay } from '../../utils/dateRangeUtils';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const EnhancedMCQCharts = () => {
  const { loadAllMCQStats, allStats } = useMCQ();
  const [dateRange, setDateRange] = useState('7');
  const [filteredStats, setFilteredStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await loadAllMCQStats();
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    if (allStats && allStats.length > 0) {
      const filtered = getMCQStatsForDateRange(allStats, dateRange);
      setFilteredStats(filtered);
    }
  }, [allStats, dateRange]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (filteredStats.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <span className="text-6xl mb-4 block">📊</span>
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          No MCQ Data Yet
        </h3>
        <p className="text-gray-600">
          Start adding your MCQ sessions to see detailed analytics
        </p>
      </div>
    );
  }

  // Prepare data
  const dailyCounts = getDailyMCQCounts(filteredStats);
  const accuracyTrend = getMCQAccuracyTrend(filteredStats);
  const subjectPerformance = getSubjectPerformanceForRange(filteredStats);

  // Chart 1: Daily MCQ Count (Bar Chart)
  const dailyCountData = {
    labels: Object.keys(dailyCounts).sort().map(formatDateForDisplay),
    datasets: [
      {
        label: 'Questions Attempted',
        data: Object.keys(dailyCounts).sort().map(date => dailyCounts[date].totalQuestions),
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderRadius: 6
      },
      {
        label: 'Correct Answers',
        data: Object.keys(dailyCounts).sort().map(date => dailyCounts[date].correctAnswers),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderRadius: 6
      }
    ]
  };

  // Chart 2: Accuracy Trend (Line Chart)
  const accuracyTrendData = {
    labels: accuracyTrend.map(t => formatDateForDisplay(t.date)),
    datasets: [
      {
        label: 'Accuracy %',
        data: accuracyTrend.map(t => t.accuracy),
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  };

  // Chart 3: Subject-wise Performance (Horizontal Bar)
  const subjectPerformanceData = {
    labels: subjectPerformance.map(s => s.subject),
    datasets: [
      {
        label: 'Average Score %',
        data: subjectPerformance.map(s => s.averageScore),
        backgroundColor: subjectPerformance.map((_, index) => {
          const colors = [
            'rgba(79, 70, 229, 0.8)',
            'rgba(124, 58, 237, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(6, 182, 212, 0.8)',
            'rgba(236, 72, 153, 0.8)',
            'rgba(99, 102, 241, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(20, 184, 166, 0.8)'
          ];
          return colors[index % colors.length];
        }),
        borderRadius: 6
      }
    ]
  };

  // Chart 4: Overall Performance (Doughnut)
  const totalQuestions = filteredStats.reduce((sum, s) => sum + s.totalQuestions, 0);
  const correctAnswers = filteredStats.reduce((sum, s) => sum + s.correctAnswers, 0);
  const incorrectAnswers = totalQuestions - correctAnswers;

  const overallPerformanceData = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        data: [correctAnswers, incorrectAnswers],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      }
    }
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: (value) => `${value}%`
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Date Range Selector */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h3 className="text-lg font-bold text-gray-800">
            📊 MCQ Performance Analytics
          </h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Date Range:</span>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs text-blue-600 mb-1">Total Questions</p>
            <p className="text-2xl font-bold text-blue-700">{totalQuestions}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <p className="text-xs text-green-600 mb-1">Correct Answers</p>
            <p className="text-2xl font-bold text-green-700">{correctAnswers}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <p className="text-xs text-purple-600 mb-1">Overall Accuracy</p>
            <p className="text-2xl font-bold text-purple-700">
              {totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0}%
            </p>
          </div>
          <div className="bg-orange-50 rounded-lg p-3">
            <p className="text-xs text-orange-600 mb-1">Sessions</p>
            <p className="text-2xl font-bold text-orange-700">{filteredStats.length}</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Daily MCQ Count */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-800 mb-4">
            Daily MCQ Activity
          </h4>
          <div style={{ height: '300px' }}>
            <Bar data={dailyCountData} options={chartOptions} />
          </div>
        </div>

        {/* Accuracy Trend */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-800 mb-4">
            Accuracy Trend
          </h4>
          <div style={{ height: '300px' }}>
            <Line data={accuracyTrendData} options={lineChartOptions} />
          </div>
        </div>

        {/* Subject Performance */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-800 mb-4">
            Subject-wise Performance
          </h4>
          <div style={{ height: '300px' }}>
            <Bar 
              data={subjectPerformanceData} 
              options={{
                ...chartOptions,
                indexAxis: 'y',
                scales: {
                  x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                      callback: (value) => `${value}%`
                    }
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* Overall Performance */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-800 mb-4">
            Overall Performance
          </h4>
          <div style={{ height: '300px' }} className="flex items-center justify-center">
            <Doughnut 
              data={overallPerformanceData} 
              options={{
                ...chartOptions,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Subject Details Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h4 className="text-lg font-bold text-gray-800 mb-4">
          Detailed Subject Breakdown
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Subject</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Sessions</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Questions</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Correct</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Accuracy</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Avg Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {subjectPerformance.map((subject, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{subject.subject}</td>
                  <td className="px-4 py-3 text-sm text-center text-gray-600">{subject.sessions}</td>
                  <td className="px-4 py-3 text-sm text-center text-gray-600">{subject.totalQuestions}</td>
                  <td className="px-4 py-3 text-sm text-center text-green-600 font-semibold">{subject.correctAnswers}</td>
                  <td className="px-4 py-3 text-sm text-center">
                    <span className={`font-semibold ${
                      subject.accuracy >= 80 ? 'text-green-600' : 
                      subject.accuracy >= 60 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {subject.accuracy}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-center font-semibold text-primary">
                    {subject.averageScore}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EnhancedMCQCharts;
