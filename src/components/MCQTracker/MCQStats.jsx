import React from 'react';
import { useMCQ } from '../../hooks/useMCQ';

const MCQStats = () => {
  const { 
    getTodayMCQCount, 
    getTodayTotalQuestions, 
    getTodayCorrectAnswers,
    getTodayAverageScore 
  } = useMCQ();

  const stats = [
    {
      label: 'Sessions Today',
      value: getTodayMCQCount(),
      icon: '📊',
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Total Questions',
      value: getTodayTotalQuestions(),
      icon: '❓',
      color: 'from-purple-500 to-purple-600'
    },
    {
      label: 'Correct Answers',
      value: getTodayCorrectAnswers(),
      icon: '✅',
      color: 'from-green-500 to-green-600'
    },
    {
      label: 'Average Score',
      value: `${getTodayAverageScore()}%`,
      icon: '🎯',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${stat.color} rounded-xl shadow-lg p-4 text-white`}
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <p className="text-2xl font-bold mb-1">{stat.value}</p>
          <p className="text-xs opacity-90">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default MCQStats;