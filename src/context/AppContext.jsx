import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { 
  getDailySchedule, 
  getAllPendingRevisions,
  getMCQStatsByDate,
  getDailyMotivation,
  setDailyMotivation,
  initializeDailySchedule
} from '../services/firestoreService';
import { getTodayDate, getCurrentBlock } from '../utils/dateUtils';
import { TIMETABLE_BLOCKS } from '../utils/constants';
import { getRandomMotivation } from '../utils/motivationQuotes';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  
  // State
  const [todayDate, setTodayDate] = useState(getTodayDate());
  const [dailySchedule, setDailySchedule] = useState([]);
  const [currentBlock, setCurrentBlock] = useState(null);
  const [revisions, setRevisions] = useState([]);
  const [mcqStats, setMcqStats] = useState([]);
  const [motivation, setMotivation] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Refresh data function
  const refreshData = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Load daily schedule
  const loadDailySchedule = async () => {
    if (!currentUser) return;
    
    const result = await getDailySchedule(currentUser.uid, todayDate);
    
    if (result.success && result.data.length > 0) {
      // Schedule exists
      setDailySchedule(result.data);
    } else {
      // Initialize schedule for today
      await initializeDailySchedule(currentUser.uid, todayDate, TIMETABLE_BLOCKS);
      const newResult = await getDailySchedule(currentUser.uid, todayDate);
      if (newResult.success) {
        setDailySchedule(newResult.data);
      }
    }
  };

  // Load revision queue
  const loadRevisions = async () => {
    if (!currentUser) return;
    
    const result = await getAllPendingRevisions(currentUser.uid);
    if (result.success) {
      setRevisions(result.data);
    }
  };

  // Load MCQ stats
  const loadMCQStats = async () => {
    if (!currentUser) return;
    
    const result = await getMCQStatsByDate(currentUser.uid, todayDate);
    if (result.success) {
      setMcqStats(result.data);
    }
  };

  // Load daily motivation
  const loadMotivation = async () => {
    const result = await getDailyMotivation(todayDate);
    
    if (result.success) {
      setMotivation(result.data.text);
    } else {
      // Generate new motivation for today
      const newMotivation = getRandomMotivation();
      await setDailyMotivation(todayDate, newMotivation);
      setMotivation(newMotivation);
    }
  };

  // Update current block every minute
  useEffect(() => {
    const updateCurrentBlock = () => {
      const block = getCurrentBlock(TIMETABLE_BLOCKS);
      setCurrentBlock(block);
    };

    updateCurrentBlock();
    const interval = setInterval(updateCurrentBlock, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  // Load all data when user is authenticated
  useEffect(() => {
    const loadAllData = async () => {
      if (currentUser) {
        setLoading(true);
        await Promise.all([
          loadDailySchedule(),
          loadRevisions(),
          loadMCQStats(),
          loadMotivation()
        ]);
        setLoading(false);
      }
    };

    loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, todayDate, refreshTrigger]);

  // Check for date change at midnight
  useEffect(() => {
    const checkDateChange = () => {
      const newDate = getTodayDate();
      if (newDate !== todayDate) {
        setTodayDate(newDate);
      }
    };

    const interval = setInterval(checkDateChange, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [todayDate]);

  const value = {
    todayDate,
    dailySchedule,
    currentBlock,
    revisions,
    mcqStats,
    motivation,
    loading,
    refreshData,
    loadDailySchedule,
    loadRevisions,
    loadMCQStats
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};