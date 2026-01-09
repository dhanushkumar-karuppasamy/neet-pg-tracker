import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { getWeeklyReportData } from '../../services/dataService';
import { getLastNDays, getCurrentWeek, formatDateForDisplay } from '../../utils/dateRangeUtils';
import { Bar } from 'react-chartjs-2';

const WeeklyReport = () => {
  const { currentUser } = useContext(AuthContext);
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('7');

  const loadReport = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    
    let dates = [];
    if (dateRange === '7') {
      dates = getLastNDays(7);
    } else if (dateRange === '30') {
      dates = getLastNDays(30);
    } else if (dateRange === 'week') {
      dates = getCurrentWeek();
    }
    
    const data = await getWeeklyReportData(currentUser.uid, dates);
    setReportData(data);
    setLoading(false);
  };

  useEffect(() => {
    loadReport();
  }, [currentUser, dateRange]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <span className="text-6xl mb-4 block">📋</span>
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          No Report Data
        </h3>
        <p className="text-gray-600">
          Start tracking your study sessions to generate reports
        </p>
      </div>
    );
  }

  // Prepare daily MCQ chart data
  const dailyMCQChartData = {
    labels: reportData.dateRange.map(formatDateForDisplay),
    datasets: [
      {
        label: 'Questions Attempted',
        data: reportData.dateRange.map(date => 
          reportData.dailyMCQCounts[date]?.totalQuestions || 0
        ),
        backgroundColor: 'rgba(79, 70, 229, 0.8)',
        borderRadius: 6
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header with Date Range Selector */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            📊 Performance Report
          </h2>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="week">Current Week</option>
          </select>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
            <div className="text-3xl mb-2">⏱️</div>
            <p className="text-3xl font-bold">{reportData.totalStudyHours}h</p>
            <p className="text-sm opacity-90">Study Hours</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="text-3xl mb-2">✍️</div>
            <p className="text-3xl font-bold">{reportData.totalMCQs}</p>
            <p className="text-sm opacity-90">MCQs Solved</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
            <div className="text-3xl mb-2">🎯</div>
            <p className="text-3xl font-bold">{reportData.averageMCQScore}%</p>
            <p className="text-sm opacity-90">Avg Score</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-3xl font-bold">{reportData.topicsLearnt}</p>
            <p className="text-sm opacity-90">Topics Learnt</p>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          📈 Progress Overview
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Timetable Completion Rate</p>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-green-500 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${reportData.completionRate}%` }}
                ></div>
              </div>
              <span className="text-2xl font-bold text-green-600">
                {reportData.completionRate}%
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {reportData.completedBlocks} of {reportData.totalBlocks} blocks completed
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-2">MCQ Accuracy</p>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-blue-500 h-4 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${reportData.totalMCQs > 0 ? Math.round((reportData.correctMCQs / reportData.totalMCQs) * 100) : 0}%` 
                  }}
                ></div>
              </div>
              <span className="text-2xl font-bold text-blue-600">
                {reportData.totalMCQs > 0 ? Math.round((reportData.correctMCQs / reportData.totalMCQs) * 100) : 0}%
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {reportData.correctMCQs} correct out of {reportData.totalMCQs} questions
            </p>
          </div>
        </div>
      </div>

      {/* Daily MCQ Activity Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          📊 Daily MCQ Activity
        </h3>
        <div style={{ height: '300px' }}>
          <Bar 
            data={dailyMCQChartData} 
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: false
                }
              }
            }} 
          />
        </div>
      </div>

      {/* Subject Performance Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          📚 Subject-wise Performance
        </h3>
        {reportData.subjectPerformance.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rank</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Subject</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Sessions</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Questions</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Avg Score</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reportData.subjectPerformance.map((subject, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' : 
                        index === 1 ? 'bg-gray-400' :
                        index === 2 ? 'bg-orange-600' :
                        'bg-gray-300'
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{subject.subject}</td>
                    <td className="px-4 py-3 text-sm text-center text-gray-600">{subject.sessions}</td>
                    <td className="px-4 py-3 text-sm text-center text-gray-600">{subject.totalQuestions}</td>
                    <td className="px-4 py-3 text-sm text-center font-bold text-primary">
                      {subject.averageScore}%
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        subject.averageScore >= 80 ? 'bg-green-100 text-green-700' :
                        subject.averageScore >= 60 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {subject.averageScore >= 80 ? '💪 Strong' :
                         subject.averageScore >= 60 ? '📈 Improving' :
                         '⚠️ Needs Focus'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-600 py-8">
            No MCQ data available for this period
          </p>
        )}
      </div>

      {/* Insights & Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <span className="mr-2">💪</span>
            Your Strengths
          </h3>
          <ul className="space-y-2">
            {reportData.subjectPerformance.slice(0, 3).map((subject, index) => (
              <li key={index} className="flex items-center">
                <span className="mr-2">✓</span>
                <span>{subject.subject} - {subject.averageScore}% avg</span>
              </li>
            ))}
            {reportData.completionRate >= 80 && (
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                <span>Excellent timetable consistency</span>
              </li>
            )}
          </ul>
        </div>

        {/* Areas to Improve */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <span className="mr-2">🎯</span>
            Focus Areas
          </h3>
          <ul className="space-y-2">
            {reportData.subjectPerformance.filter(s => s.averageScore < 70).slice(0, 3).map((subject, index) => (
              <li key={index} className="flex items-center">
                <span className="mr-2">→</span>
                <span>Increase {subject.subject} practice</span>
              </li>
            ))}
            {reportData.completionRate < 70 && (
              <li className="flex items-center">
                <span className="mr-2">→</span>
                <span>Improve daily block completion</span>
              </li>
            )}
            {reportData.totalMCQs < 50 * reportData.dateRange.length && (
              <li className="flex items-center">
                <span className="mr-2">→</span>
                <span>Aim for 100+ MCQs daily</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WeeklyReport;
