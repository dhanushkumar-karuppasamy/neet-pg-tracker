import React, { useState } from 'react';
import PomodoroTimer from './PomodoroTimer';

const PomodoroFloatingButton = () => {
  const [showTimer, setShowTimer] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setShowTimer(true)}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full shadow-2xl flex items-center justify-center z-40 transition-transform hover:scale-110 active:scale-95"
        aria-label="Open Pomodoro Timer"
      >
        <span className="text-3xl">⏱️</span>
      </button>

      {/* Timer Modal */}
      {showTimer && (
        <PomodoroTimer onClose={() => setShowTimer(false)} />
      )}
    </>
  );
};

export default PomodoroFloatingButton;