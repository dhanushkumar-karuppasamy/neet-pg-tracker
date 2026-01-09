import React, { useState, useEffect, useRef } from 'react';
import { TIMETABLE_BLOCKS } from '../../utils/constants';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { savePomodoroSession } from '../../services/pomodoroService';

const PomodoroTimer = ({ onClose }) => {
    const { currentUser } = useContext(AuthContext);
  // Timer settings
  const [duration, setDuration] = useState(25); // minutes
  const [timeLeft, setTimeLeft] = useState(duration * 60); // seconds
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'
  const [sessions, setSessions] = useState(0);
  const [linkedBlock, setLinkedBlock] = useState('');
  
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Preset durations
  const presets = {
    work: [25, 30, 45, 50, 60, 75, 90],
    break: [5, 10, 15]
  };

  // Update timeLeft when duration changes
  useEffect(() => {
    if (! isRunning) {
      setTimeLeft(duration * 60);
    }
  }, [duration, isRunning]);

  // Timer countdown logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef. current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  // Handle timer completion
  // Handle timer completion
const handleTimerComplete = async () => {
  setIsRunning(false);
  
  // Save session if it's a work session
  if (mode === 'work' && currentUser) {
    await savePomodoroSession(
      currentUser.uid,
      duration,
      mode,
      linkedBlock
    );
  }
  
  // Play notification sound
  playNotificationSound();
  
  // Show browser notification
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('⏱️ Timer Complete!', {
      body:  mode === 'work' 
        ? `Great work! Time for a ${mode === 'work' ? 5 : 5} minute break. `
        : 'Break over! Ready to get back to work? ',
      icon: '/logo192.png',
      badge: '/logo192.png'
    });
  }
  
  // Update session count
  if (mode === 'work') {
    setSessions(prev => prev + 1);
  }
};
  // Play notification sound
  const playNotificationSound = () => {
    // Using browser's built-in beep (simple approach)
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator. start(audioContext.currentTime);
    oscillator.stop(audioContext. currentTime + 0.5);
  };

  // Start/Pause timer
  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(duration * 60);
  };

  // Switch between work and break modes
  const switchMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
    const newDuration = newMode === 'work' ? 25 : 5;
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const progressPercentage = ((duration * 60 - timeLeft) / (duration * 60)) * 100;

  // Get current block info
  const getCurrentBlockInfo = () => {
    if (!linkedBlock) return null;
    return TIMETABLE_BLOCKS. find(block => block.id === linkedBlock);
  };

  const currentBlockInfo = getCurrentBlockInfo();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="mr-2">⏱️</span>
            Pomodoro Timer
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex space-x-3 mb-6">
          <button
            onClick={() => switchMode('work')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              mode === 'work'
                ?  'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            💪 Work
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              mode === 'break'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            ☕ Break
          </button>
        </div>

        {/* Timer Display */}
        <div className="relative mb-6">
          {/* Circular Progress */}
          <div className="relative w-64 h-64 mx-auto">
            <svg className="transform -rotate-90 w-64 h-64">
              {/* Background circle */}
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="#E5E7EB"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress circle */}
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke={mode === 'work' ? '#4F46E5' : '#10B981'}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progressPercentage / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            
            {/* Time Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-6xl font-bold text-gray-800">
                {formatTime(timeLeft)}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                {duration} min {mode === 'work' ? 'Work' : 'Break'}
              </p>
            </div>
          </div>
        </div>

        {/* Duration Presets */}
        {! isRunning && (
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Quick Set Duration:
            </p>
            <div className="flex flex-wrap gap-2">
              {presets[mode].map(preset => (
                <button
                  key={preset}
                  onClick={() => setDuration(preset)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    duration === preset
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {preset}m
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Link to Block */}
        {mode === 'work' && ! isRunning && (
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Link to Study Block (Optional):
            </label>
            <select
              value={linkedBlock}
              onChange={(e) => setLinkedBlock(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">No block linked</option>
              {TIMETABLE_BLOCKS. filter(b => b.trackable).map(block => (
                <option key={block.id} value={block.id}>
                  {block.name} ({block.startTime} - {block.endTime})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Current Block Info */}
        {currentBlockInfo && isRunning && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">📚 Linked Block:</span> {currentBlockInfo.name}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              {currentBlockInfo.startTime} - {currentBlockInfo.endTime}
            </p>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex space-x-3 mb-6">
          <button
            onClick={toggleTimer}
            className={`flex-1 py-4 px-6 rounded-lg font-bold text-lg transition ${
              isRunning
                ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                : 'bg-primary hover:bg-indigo-700 text-white'
            }`}
          >
            {isRunning ? '⏸️ Pause' : '▶️ Start'}
          </button>
          <button
            onClick={resetTimer}
            className="px-6 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-lg transition"
          >
            🔄 Reset
          </button>
        </div>

        {/* Session Counter */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white text-center">
          <p className="text-sm opacity-90 mb-1">Sessions Completed Today</p>
          <p className="text-4xl font-bold">{sessions}</p>
          <p className="text-xs opacity-75 mt-1">
            {sessions * 25} minutes of focused work
          </p>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">💡 Tip:</span> Use Pomodoro for intense focus sessions.  
            Take breaks to avoid burnout and maintain productivity! 
          </p>
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;