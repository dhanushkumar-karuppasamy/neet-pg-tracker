import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Layout/Header';
import Navigation from '../components/Layout/Navigation';
import Footer from '../components/Layout/Footer';
import TimetableView from '../components/Timetable/TimetableView';
import { useTimetable } from '../hooks/useTimetable';
import { TIMETABLE_BLOCKS } from '../utils/constants';
import { deleteScheduleForDate, initializeDailySchedule } from '../services/firestoreService';

const TimetablePage = () => {
  const { todayDate, currentBlock } = useContext(AppContext);
  const { currentUser } = useContext(AuthContext);
  const { getCompletedBlocksCount, getPendingBlocksCount } = useTimetable();
  const [isResetting, setIsResetting] = useState(false);

  // Count only trackable blocks
  const totalTrackableBlocks = TIMETABLE_BLOCKS.filter(b => b.trackable === true).length;

  const handleResetSchedule = async () => {
    if (!window.confirm('⚠️ This will delete today\'s schedule and create a fresh one with updated blocks. Continue?')) {
      return;
    }

    setIsResetting(true);
    try {
      // Delete old schedule
      const deleteResult = await deleteScheduleForDate(currentUser.uid, todayDate);
      console.log('Delete result:', deleteResult);

      // Initialize new schedule
      const initResult = await initializeDailySchedule(currentUser.uid, todayDate);
      console.log('Init result:', initResult);

      if (initResult.success) {
        alert('✅ Schedule reset successfully! Reloading...');
        window.location.reload();
      } else {
        alert('❌ Failed to reset schedule. Check console.');
      }
    } catch (error) {
      console.error('Reset error:', error);
      alert('❌ Error: ' + error.message);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-4xl mx-auto px-4 py-6 w-full pb-24">
        {/* Page Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              📅 Today's Timetable
            </h2>
            <p className="text-gray-600">
              {new Date(todayDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <button
            onClick={handleResetSchedule}
            disabled={isResetting}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 text-sm font-medium"
          >
            {isResetting ? '🔄 Resetting...' : '🔄 Reset Schedule'}
          </button>
        </div>

        {/* Progress Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-green-600">
                {getCompletedBlocksCount()}
              </p>
              <p className="text-sm text-gray-600 mt-1">Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-yellow-600">
                {getPendingBlocksCount()}
              </p>
              <p className="text-sm text-gray-600 mt-1">Pending</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600">{totalTrackableBlocks}</p>
              <p className="text-sm text-gray-600 mt-1">Total Blocks</p>
            </div>
          </div>
        </div>

        {/* Current Block Alert */}
        {currentBlock && currentBlock.trackable && (
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-4 mb-6">
            <div className="flex items-center">
              <span className="text-3xl mr-3">⚡</span>
              <div>
                <p className="font-bold">NOW: {currentBlock.name}</p>
                <p className="text-sm opacity-90">
                  {currentBlock.startTime} - {currentBlock.endTime}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Timetable Blocks */}
        <TimetableView />
      </main>

      <Footer />
    </div>
  );
};

export default TimetablePage;