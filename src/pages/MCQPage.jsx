import React, { useState } from 'react';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import MCQForm from '../components/MCQTracker/MCQForm';
import MCQStats from '../components/MCQTracker/MCQStats';
import EnhancedMCQCharts from '../components/MCQTracker/EnhancedMCQCharts';
import MCQHistoryList from '../components/MCQTracker/MCQHistoryList';

const MCQPage = () => {
  const [activeTab, setActiveTab] = useState('form'); // 'form', 'analytics', or 'history'

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            ✍️ MCQ Tracker
          </h2>
          <p className="text-gray-600">
            Track your MCQ performance across all subjects
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-md p-2 mb-6 flex space-x-2">
          <button
            onClick={() => setActiveTab('form')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'form'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📝 Add MCQ Session
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'analytics'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📊 Analytics
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'history'
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            📋 History
          </button>
        </div>

        {activeTab === 'form' ? (
          <>
            {/* Today's Stats */}
            <MCQStats />

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* MCQ Form */}
              <MCQForm />

              {/* Quick Tips */}
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <span className="mr-2">💡</span>
                  Pro Tips
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      Aim for at least <strong>100 MCQs daily</strong> across different subjects
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      Focus on <strong>weak subjects</strong> identified in analytics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      Review <strong>incorrect answers</strong> immediately after each session
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      Target <strong>80%+ accuracy</strong> consistently before exam
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      <strong>Time yourself</strong> to build exam speed (1.2 min/question)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span className="text-sm">
                      Use <strong>"All Subjects"</strong> option for mixed practice
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </>
        ) : activeTab === 'analytics' ? (
          <EnhancedMCQCharts />
        ) : (
          <MCQHistoryList />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MCQPage;