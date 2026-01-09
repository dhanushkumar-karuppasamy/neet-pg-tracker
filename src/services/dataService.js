import { getTodayDate } from '../utils/dateUtils';
import { getLastNDays, groupByDate } from '../utils/dateRangeUtils';
import { 
  getDailySchedule, 
  getAllMCQStats, 
  getAllPendingRevisions 
} from './firestoreService';

// Calculate daily completion percentage
export const calculateDailyProgress = (scheduleData) => {
  if (!scheduleData || scheduleData.length === 0) return 0;
  
  const completed = scheduleData.filter(
    block => block.status === 'completed'
  ).length;
  
  return Math.round((completed / scheduleData.length) * 100);
};

// Calculate study hours for a day
export const calculateStudyHours = (scheduleData) => {
  if (!scheduleData || scheduleData.length === 0) return 0;
  
  const completedBlocks = scheduleData.filter(
    block => block.status === 'completed' || block.status === 'partial'
  );
  
  let totalMinutes = 0;
  completedBlocks.forEach(block => {
    const [startHour, startMin] = block.startTime.split(':').map(Number);
    const [endHour, endMin] = block.endTime.split(':').map(Number);
    
    const startInMinutes = startHour * 60 + startMin;
    const endInMinutes = endHour * 60 + endMin;
    
    totalMinutes += (endInMinutes - startInMinutes);
  });
  
  return (totalMinutes / 60).toFixed(1); // Return hours with 1 decimal
};

// Calculate MCQ average score
export const calculateAverageMCQScore = (mcqData) => {
  if (!mcqData || mcqData.length === 0) return 0;
  
  const totalScore = mcqData.reduce((sum, mcq) => sum + mcq.score, 0);
  return Math.round(totalScore / mcqData.length);
};

// Get subject-wise MCQ performance
export const getSubjectWisePerformance = (mcqData) => {
  if (!mcqData || mcqData.length === 0) return [];
  
  const subjectMap = {};
  
  mcqData.forEach(mcq => {
    if (!subjectMap[mcq.subject]) {
      subjectMap[mcq.subject] = {
        subject: mcq.subject,
        totalQuestions: 0,
        correctAnswers: 0,
        attempts: 0
      };
    }
    
    subjectMap[mcq.subject].totalQuestions += mcq.totalQuestions;
    subjectMap[mcq.subject].correctAnswers += mcq.correctAnswers;
    subjectMap[mcq.subject].attempts += 1;
  });
  
  return Object.values(subjectMap).map(item => ({
    ...item,
    averageScore: Math.round((item.correctAnswers / item.totalQuestions) * 100)
  }));
};

// Get dashboard stats
export const getDashboardStats = async (userId) => {
  try {
    const today = getTodayDate();
    
    // Get today's schedule
    const scheduleResult = await getDailySchedule(userId, today);
    const schedule = scheduleResult.success ? scheduleResult.data : [];
    
    // Get all MCQ stats
    const mcqResult = await getAllMCQStats(userId);
    const mcqStats = mcqResult.success ? mcqResult.data : [];
    
    // Get pending revisions
    const revisionResult = await getAllPendingRevisions(userId);
    const revisions = revisionResult.success ? revisionResult.data : [];
    
    return {
      todayProgress: calculateDailyProgress(schedule),
      studyHours: calculateStudyHours(schedule),
      averageMCQScore: calculateAverageMCQScore(mcqStats),
      pendingRevisions: revisions.length,
      completedBlocks: schedule.filter(b => b.status === 'completed').length,
      totalBlocks: schedule.length
    };
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    return null;
  }
};

// Get MCQ stats for date range
export const getMCQStatsForDateRange = (allMCQStats, dateRange) => {
  let dates = [];
  
  if (dateRange === 'all') {
    return allMCQStats;
  } else {
    const days = parseInt(dateRange);
    dates = getLastNDays(days);
    
    return allMCQStats.filter(stat => dates.includes(stat.date));
  }
};

// Get daily MCQ counts
export const getDailyMCQCounts = (mcqStats) => {
  const grouped = groupByDate(mcqStats, 'date');
  const dailyCounts = {};
  
  Object.keys(grouped).forEach(date => {
    const dayStats = grouped[date];
    dailyCounts[date] = {
      totalQuestions: dayStats.reduce((sum, s) => sum + s.totalQuestions, 0),
      correctAnswers: dayStats.reduce((sum, s) => sum + s.correctAnswers, 0),
      sessions: dayStats.length,
      averageScore: Math.round(
        dayStats.reduce((sum, s) => sum + s.score, 0) / dayStats.length
      )
    };
  });
  
  return dailyCounts;
};

// Get MCQ accuracy trend
export const getMCQAccuracyTrend = (mcqStats) => {
  const grouped = groupByDate(mcqStats, 'date');
  const trend = [];
  
  Object.keys(grouped).sort().forEach(date => {
    const dayStats = grouped[date];
    const totalQuestions = dayStats.reduce((sum, s) => sum + s.totalQuestions, 0);
    const correctAnswers = dayStats.reduce((sum, s) => sum + s.correctAnswers, 0);
    const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    
    trend.push({
      date,
      accuracy,
      questions: totalQuestions
    });
  });
  
  return trend;
};

// Get subject-wise performance for date range
export const getSubjectPerformanceForRange = (mcqStats) => {
  const subjectMap = {};
  
  mcqStats.forEach(mcq => {
    const subject = mcq.subject;
    
    if (!subjectMap[subject]) {
      subjectMap[subject] = {
        subject,
        totalQuestions: 0,
        correctAnswers: 0,
        sessions: 0,
        scores: []
      };
    }
    
    subjectMap[subject].totalQuestions += mcq.totalQuestions;
    subjectMap[subject].correctAnswers += mcq.correctAnswers;
    subjectMap[subject].sessions += 1;
    subjectMap[subject].scores.push(mcq.score);
  });
  
  return Object.values(subjectMap).map(item => ({
    subject: item.subject,
    totalQuestions: item.totalQuestions,
    correctAnswers: item.correctAnswers,
    sessions: item.sessions,
    averageScore: Math.round(item.scores.reduce((a, b) => a + b, 0) / item.scores.length),
    accuracy: Math.round((item.correctAnswers / item.totalQuestions) * 100)
  })).sort((a, b) => b.averageScore - a.averageScore);
};

// Get weekly report data
export const getWeeklyReportData = async (userId, dates) => {
  try {
    // Get all MCQ stats
    const mcqResult = await getAllMCQStats(userId);
    const allMCQStats = mcqResult.success ? mcqResult.data : [];
    
    // Filter for date range
    const weekMCQStats = allMCQStats.filter(stat => dates.includes(stat.date));
    
    // Get schedule data for each day
    const schedulePromises = dates.map(date => getDailySchedule(userId, date));
    const scheduleResults = await Promise.all(schedulePromises);
    
    const weekSchedules = scheduleResults
      .filter(r => r.success)
      .flatMap(r => r.data);
    
    // Calculate stats
    const totalStudyHours = weekSchedules
      .filter(b => b.status === 'completed' || b.status === 'partial')
      .reduce((sum, block) => {
        const [startHour, startMin] = block.startTime.split(':').map(Number);
        const [endHour, endMin] = block.endTime.split(':').map(Number);
        const duration = (endHour * 60 + endMin) - (startHour * 60 + startMin);
        return sum + duration;
      }, 0) / 60;
    
    const totalMCQs = weekMCQStats.reduce((sum, s) => sum + s.totalQuestions, 0);
    const correctMCQs = weekMCQStats.reduce((sum, s) => sum + s.correctAnswers, 0);
    const averageMCQScore = weekMCQStats.length > 0
      ? Math.round(weekMCQStats.reduce((sum, s) => sum + s.score, 0) / weekMCQStats.length)
      : 0;
    
    const completedBlocks = weekSchedules.filter(b => b.status === 'completed').length;
    const totalBlocks = weekSchedules.length;
    
    const topicsLearnt = weekSchedules
      .filter(b => b.topics && b.topics.length > 0)
      .reduce((sum, b) => sum + b.topics.length, 0);
    
    return {
      dateRange: dates,
      totalStudyHours: totalStudyHours.toFixed(1),
      totalMCQs,
      correctMCQs,
      averageMCQScore,
      completedBlocks,
      totalBlocks,
      completionRate: totalBlocks > 0 ? Math.round((completedBlocks / totalBlocks) * 100) : 0,
      topicsLearnt,
      subjectPerformance: getSubjectPerformanceForRange(weekMCQStats),
      dailyMCQCounts: getDailyMCQCounts(weekMCQStats),
      accuracyTrend: getMCQAccuracyTrend(weekMCQStats)
    };
  } catch (error) {
    console.error('Error getting weekly report:', error);
    return null;
  }
};