import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import MotivationCard from '../components/Motivation/MotivationCard';
import StatsOverview from '../components/Dashboard/StatsOverview';

const Home = () => {
  const { todayDate, currentBlock, loading } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {/* Date Display */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome Back!  👋
          </h2>
          <p className="text-gray-600 mt-1">
            {new Date(todayDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month:  'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        {/* Current Block Indicator */}
        {currentBlock && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-3">⚡</span>
              <div>
                <p className="text-sm font-semibold text-yellow-800">
                  Current Block: {currentBlock.name}
                </p>
                <p className="text-xs text-yellow-700">
                  {currentBlock.startTime} - {currentBlock.endTime}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Motivation Card */}
        <MotivationCard />

        {/* Stats Overview */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-primary"></div>
          </div>
        ) : (
          <StatsOverview />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Home;