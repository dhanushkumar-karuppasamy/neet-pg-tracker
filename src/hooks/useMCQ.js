import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import { addMCQStats, getAllMCQStats } from '../services/firestoreService';
import { getTodayDate } from '../utils/dateUtils';
import { getSubjectWisePerformance } from '../services/dataService';

export const useMCQ = () => {
  const { currentUser } = useContext(AuthContext);
  const { mcqStats, refreshData } = useContext(AppContext);
  const [submitting, setSubmitting] = useState(false);
  const [allStats, setAllStats] = useState([]);

  const submitMCQStats = async (subject, totalQuestions, correctAnswers, timeTaken = null) => {
    if (!currentUser) return { success: false, error: 'Not authenticated' };
    
    setSubmitting(true);
    const today = getTodayDate();
    const result = await addMCQStats(
      currentUser.uid, 
      today, 
      subject, 
      totalQuestions, 
      correctAnswers,
      timeTaken
    );
    setSubmitting(false);
    
    if (result.success) {
      refreshData();
    }
    
    return result;
  };

  const loadAllMCQStats = async () => {
    if (!currentUser) return;
    
    const result = await getAllMCQStats(currentUser.uid);
    if (result.success) {
      setAllStats(result.data);
    }
  };

  const getSubjectPerformance = () => {
    return getSubjectWisePerformance(allStats);
  };

  const getTodayMCQCount = () => {
    return mcqStats.length;
  };

  const getTodayTotalQuestions = () => {
    return mcqStats.reduce((sum, stat) => sum + stat.totalQuestions, 0);
  };

  const getTodayCorrectAnswers = () => {
    return mcqStats.reduce((sum, stat) => sum + stat.correctAnswers, 0);
  };

  const getTodayAverageScore = () => {
    if (mcqStats.length === 0) return 0;
    const totalScore = mcqStats.reduce((sum, stat) => sum + stat.score, 0);
    return Math.round(totalScore / mcqStats.length);
  };

  const getAllMCQSessions = () => {
    return allStats;
  };

  return {
    mcqStats,
    allStats,
    submitMCQStats,
    loadAllMCQStats,
    getSubjectPerformance,
    getTodayMCQCount,
    getTodayTotalQuestions,
    getTodayCorrectAnswers,
    getTodayAverageScore,
    getAllMCQSessions,
    submitting
  };
};