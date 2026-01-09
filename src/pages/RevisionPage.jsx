import React from 'react';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import RevisionList from '../components/Revision/RevisionList';
import TopicNotes from '../components/Revision/TopicNotes';
import { useRevision } from '../hooks/useRevision';

const RevisionPage = () => {
  const { getTodayRevisionsCount, getCompletedRevisionsCount } = useRevision();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-6xl mx-auto px-4 py-6 w-full">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            📚 Revision Queue
          </h2>
          <p className="text-gray-600">
            All your scheduled revisions sorted by date
          </p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl mb-2">📋</div>
            <p className="text-3xl font-bold">{getTodayRevisionsCount()}</p>
            <p className="text-sm opacity-90">Pending Revisions</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-3xl font-bold">{getCompletedRevisionsCount()}</p>
            <p className="text-sm opacity-90">Completed Today</p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Revision List (2/3 width) */}
          <div className="md:col-span-2">
            <RevisionList />
          </div>

          {/* Add Topic Form (1/3 width) */}
          <div>
            <TopicNotes />
            
            {/* Info Card */}
            <div className="mt-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-3">🧠 Spaced Repetition</h3>
              <p className="text-sm leading-relaxed mb-3">
                Schedule your revisions at optimal intervals to maximize retention. 
              </p>
              <p className="text-sm leading-relaxed">
                Review topics multiple times over increasing intervals to move information from short-term to long-term memory effectively.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RevisionPage;