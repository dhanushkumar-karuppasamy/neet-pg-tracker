import React, { useState } from 'react';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import TopicCard from '../components/LearntTopics/TopicCard';
import AddTopicForm from '../components/LearntTopics/AddTopicForm';
import { useLearntTopics } from '../hooks/useLearntTopics';
import { SUBJECTS } from '../utils/constants';

const LearntTopicsPage = () => {
  const {
    filteredTopics,
    loading,
    selectedSubject,
    searchQuery,
    filterBySubject,
    searchTopics,
    loadTopics,
    getTopicsBySubject
  } = useLearntTopics();

  const [viewMode, setViewMode] = useState('all'); // 'all' or 'grouped'

  const handleRefresh = () => {
    loadTopics();
  };

  const groupedTopics = getTopicsBySubject();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            📚 Learnt Topics
          </h2>
          <p className="text-gray-600">
            Your complete learning library with revision tracking
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-4 text-white">
            <div className="text-3xl mb-2">📖</div>
            <p className="text-2xl font-bold">{filteredTopics.length}</p>
            <p className="text-xs opacity-90">Total Topics</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-4 text-white">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-2xl font-bold">
              {filteredTopics.filter(t => t.revisionCount > 0).length}
            </p>
            <p className="text-xs opacity-90">Revised</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-4 text-white">
            <div className="text-3xl mb-2">📅</div>
            <p className="text-2xl font-bold">
              {filteredTopics.filter(t => t.source === 'block_completion').length}
            </p>
            <p className="text-xs opacity-90">From Timetable</p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-4 text-white">
            <div className="text-3xl mb-2">✏️</div>
            <p className="text-2xl font-bold">
              {filteredTopics.filter(t => t. source === 'manual').length}
            </p>
            <p className="text-xs opacity-90">Manual Entry</p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => filterBySubject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus: border-transparent"
              >
                <option value="">All Subjects</option>
                {SUBJECTS.filter(s => s !== 'All Subjects').map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Topics
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => searchTopics(e.target.value)}
                placeholder="Search by topic name or subject..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-4 mt-4">
            <span className="text-sm font-medium text-gray-700">View: </span>
            <button
              onClick={() => setViewMode('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                viewMode === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Topics
            </button>
            <button
              onClick={() => setViewMode('grouped')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                viewMode === 'grouped'
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Grouped by Subject
            </button>
          </div>
        </div>

        {/* Topics Display */}
        {loading ?  (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
          </div>
        ) : filteredTopics.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <span className="text-6xl mb-4 block">📚</span>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              No topics yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start adding topics from your timetable or add them manually below
            </p>
          </div>
        ) : viewMode === 'all' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {filteredTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                onRefresh={handleRefresh}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-6 mb-6">
            {Object.entries(groupedTopics).map(([subject, topics]) => (
              <div key={subject}>
                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm mr-2">
                    {topics.length}
                  </span>
                  {subject}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {topics.map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      onRefresh={handleRefresh}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Topic Form */}
        <AddTopicForm onSuccess={handleRefresh} />
      </main>

      <Footer />
    </div>
  );
};

export default LearntTopicsPage;