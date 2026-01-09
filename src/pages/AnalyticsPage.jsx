import React, { useState } from 'react';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import WeeklyReport from '../components/Reports/WeeklyReport';
import EnhancedMCQCharts from '../components/MCQTracker/EnhancedMCQCharts';

const AnalyticsPage = () => {
  const [activeView, setActiveView] = useState('report'); // 'report' or 'charts'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            📊 Analytics & Reports
          </h2>
          <p className="text-gray-600">
            Comprehensive performance tracking and insights
          </p>
        </div>

        {/* View Toggle */}
        <div className="bg-white rounded-xl shadow-md p-2 mb-6 flex space-x-2">
          <button
            onClick={() => setActiveView('report')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeView === 'report'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📋 Weekly Report
          </button>
          <button
            onClick={() => setActiveView('charts')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeView === 'charts'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📈 Detailed Charts
          </button>
        </div>

        {/* Content */}
        {activeView === 'report' ? <WeeklyReport /> : <EnhancedMCQCharts />}
      </main>

      <Footer />
    </div>
  );
};

export default AnalyticsPage;